/**
 * Real-time Visitor Tracker Service for GameDev Grow
 * Synchronized with Indian Standard Time (IST - Asia/Kolkata)
 */

const VISITOR_ID_KEY = 'gmd_grow_visitor_id';
const SESSION_ID_KEY = 'gmd_grow_session_id';
const LOCAL_STORE_KEY = 'gmd_grow_local_stats';

// Get or generate persistent unique visitor ID
export function getVisitorId() {
  if (typeof window === 'undefined') return 'vis_server';
  let id = localStorage.getItem(VISITOR_ID_KEY);
  if (!id) {
    id = 'vis_' + Math.random().toString(36).substring(2, 8) + Date.now().toString(36).substring(4);
    localStorage.setItem(VISITOR_ID_KEY, id);
  }
  return id;
}

// Get or generate per-tab session ID
export function getSessionId() {
  if (typeof window === 'undefined') return 'ses_server';
  let id = sessionStorage.getItem(SESSION_ID_KEY);
  if (!id) {
    id = 'ses_' + Math.random().toString(36).substring(2, 9);
    sessionStorage.setItem(SESSION_ID_KEY, id);
  }
  return id;
}

// Compute Indian Standard Time (IST) Date & Month keys
export function getISTDateParts(d = new Date()) {
  try {
    const formatter = new Intl.DateTimeFormat('en-CA', {
      timeZone: 'Asia/Kolkata',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    });
    const dateKey = formatter.format(d);
    const monthKey = dateKey.substring(0, 7);
    return { dateKey, monthKey };
  } catch {
    const iso = d.toISOString().split('T')[0];
    return { dateKey: iso, monthKey: iso.substring(0, 7) };
  }
}

// Format IST timestamp
export function getISTFormattedTime(d = new Date()) {
  try {
    return new Intl.DateTimeFormat('en-US', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true,
    }).format(d) + ' IST';
  } catch {
    return d.toLocaleTimeString() + ' IST';
  }
}

// Live Countdown until 00:00:00 IST Midnight
export function getISTCountdown() {
  const now = new Date();
  const istOffsetMs = (5 * 60 + 30) * 60 * 1000;
  const istNowMs = now.getTime() + istOffsetMs;
  const currentISTDay = Math.floor(istNowMs / 86400000);
  const nextISTMidnightMs = (currentISTDay + 1) * 86400000;
  const diff = Math.max(0, nextISTMidnightMs - istNowMs);

  const hours = Math.floor(diff / 3600000);
  const minutes = Math.floor((diff % 3600000) / 60000);
  const seconds = Math.floor((diff % 60000) / 1000);

  return {
    hours,
    minutes,
    seconds,
    formatted: `${String(hours).padStart(2, '0')}h ${String(minutes).padStart(2, '0')}m ${String(seconds).padStart(2, '0')}s`,
    msRemaining: diff,
  };
}

// Detect client device/OS & browser
export function detectClientDevice() {
  if (typeof navigator === 'undefined') return 'Web Browser';
  const ua = navigator.userAgent;

  let os = 'Unknown OS';
  if (/windows/i.test(ua)) os = 'Windows';
  else if (/macintosh|mac os x/i.test(ua)) os = 'macOS';
  else if (/android/i.test(ua)) os = 'Android';
  else if (/iphone|ipad|ipod/i.test(ua)) os = 'iOS';
  else if (/linux/i.test(ua)) os = 'Linux';

  let browser = 'Browser';
  if (/edg/i.test(ua)) browser = 'Edge';
  else if (/chrome|crios/i.test(ua)) browser = 'Chrome';
  else if (/firefox|fxios/i.test(ua)) browser = 'Firefox';
  else if (/safari/i.test(ua) && !/chrome/i.test(ua)) browser = 'Safari';
  else if (/opr\//i.test(ua)) browser = 'Opera';

  return `${os} • ${browser}`;
}

/**
 * Main subscription function that establishes real-time Server-Sent Events (SSE)
 * and synchronizes across tabs using BroadcastChannel.
 */
export function subscribeToVisitorStats(onStatsUpdate) {
  if (typeof window === 'undefined') return () => {};

  const visitorId = getVisitorId();
  const sessionId = getSessionId();
  let eventSource = null;
  let broadcastChannel = null;
  let isUnsubscribed = false;
  let reconnectTimeout = null;

  // Initialize BroadcastChannel for instant multi-tab sync
  if ('BroadcastChannel' in window) {
    try {
      broadcastChannel = new BroadcastChannel('gamedev_grow_visitor_channel');
      broadcastChannel.onmessage = (event) => {
        if (event.data && event.data.type === 'STATS_UPDATE' && !isUnsubscribed) {
          onStatsUpdate(event.data.payload);
        }
      };
    } catch (err) {
      console.warn('[Tracker] BroadcastChannel initialization failed:', err);
    }
  }

  // Fallback initial state from localStorage if available
  try {
    const cached = localStorage.getItem(LOCAL_STORE_KEY);
    if (cached) {
      onStatsUpdate(JSON.parse(cached));
    }
  } catch {
    // Ignore cache parse error
  }

  // Connect to Real-time SSE stream
  function connectSSE() {
    if (isUnsubscribed) return;

    const page = encodeURIComponent(window.location.pathname || '/');
    const streamUrl = `/api/stats/stream?visitorId=${visitorId}&sessionId=${sessionId}&page=${page}`;

    try {
      eventSource = new EventSource(streamUrl);

      eventSource.onmessage = (event) => {
        try {
          const stats = JSON.parse(event.data);
          if (stats) {
            // Save cache
            try {
              localStorage.setItem(LOCAL_STORE_KEY, JSON.stringify(stats));
            } catch {
              // Ignore localStorage quota
            }

            // Trigger caller callback
            onStatsUpdate(stats);

            // Broadcast to other open tabs
            if (broadcastChannel) {
              broadcastChannel.postMessage({
                type: 'STATS_UPDATE',
                payload: stats,
              });
            }
          }
        } catch (err) {
          console.error('[Tracker] Error parsing SSE payload:', err);
        }
      };

      eventSource.onerror = () => {
        if (eventSource) {
          eventSource.close();
          eventSource = null;
        }
        // Try reconnecting in 5s
        if (!isUnsubscribed) {
          clearTimeout(reconnectTimeout);
          reconnectTimeout = setTimeout(connectSSE, 5000);
        }
      };
    } catch (err) {
      console.warn('[Tracker] Could not open EventSource connection:', err);
      if (!isUnsubscribed) {
        clearTimeout(reconnectTimeout);
        reconnectTimeout = setTimeout(connectSSE, 7000);
      }
    }
  }

  connectSSE();

  // Send leave beacon when page unloads
  const handleUnload = () => {
    try {
      const payload = JSON.stringify({ visitorId, sessionId });
      if (navigator.sendBeacon) {
        navigator.sendBeacon('/api/stats/leave', payload);
      }
    } catch {
      // Ignore unload error
    }
  };
  window.addEventListener('beforeunload', handleUnload);

  // Return unsubscribe cleanup handler
  return () => {
    isUnsubscribed = true;
    clearTimeout(reconnectTimeout);
    window.removeEventListener('beforeunload', handleUnload);
    if (eventSource) {
      eventSource.close();
      eventSource = null;
    }
    if (broadcastChannel) {
      broadcastChannel.close();
      broadcastChannel = null;
    }
  };
}

// Notify backend when route changes
export function trackPageView(page) {
  if (typeof window === 'undefined') return;
  const visitorId = getVisitorId();
  const sessionId = getSessionId();

  try {
    fetch('/api/stats/track', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ visitorId, sessionId, page }),
      keepalive: true,
    }).catch(() => {});
  } catch {
    // Ignore fetch error
  }
}
