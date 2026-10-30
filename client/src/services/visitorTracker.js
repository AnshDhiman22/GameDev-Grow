/**
 * Instant Real-time Visitor Tracker Service for GameDev Grow
 * Synchronized with Indian Standard Time (IST - Asia/Kolkata)
 */

const VISITOR_ID_KEY = 'gmd_grow_visitor_id';
const LOCAL_STORE_KEY = 'gmd_grow_local_stats';

// Unique visitor ID (persisted across sessions)
export function getVisitorId() {
  if (typeof window === 'undefined') return 'vis_server';
  let id = localStorage.getItem(VISITOR_ID_KEY);
  if (!id) {
    id = 'vis_' + Math.random().toString(36).substring(2, 9) + Date.now().toString(36).substring(4);
    try {
      localStorage.setItem(VISITOR_ID_KEY, id);
    } catch {
      // Ignore
    }
  }
  return id;
}

// Unique session ID strictly PER TAB (changes for every open tab/window)
let currentTabSessionId = null;
export function getSessionId() {
  if (typeof window === 'undefined') return 'ses_server';
  if (!currentTabSessionId) {
    currentTabSessionId = 'ses_' + Math.random().toString(36).substring(2, 9) + Date.now().toString(36).substring(4);
  }
  return currentTabSessionId;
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

/**
 * Real-time SSE subscriber with instantaneous connect & disconnect broadcasts
 */
export function subscribeToVisitorStats(onStatsUpdate) {
  if (typeof window === 'undefined') return () => {};

  const visitorId = getVisitorId();
  const sessionId = getSessionId();
  let eventSource = null;
  let broadcastChannel = null;
  let isUnsubscribed = false;
  let reconnectTimeout = null;

  // 1. Cross-tab instant communication
  if ('BroadcastChannel' in window) {
    try {
      broadcastChannel = new BroadcastChannel('gamedev_grow_visitor_channel');
      broadcastChannel.onmessage = (event) => {
        if (!isUnsubscribed && event.data) {
          if (event.data.type === 'STATS_UPDATE') {
            onStatsUpdate(event.data.payload);
          } else if (event.data.type === 'TAB_LEAVING') {
            // Immediately drop local count by 1 if another tab closed
            onStatsUpdate((prev) => ({
              ...prev,
              onlineCount: Math.max(0, (prev?.onlineCount || 1) - 1),
            }));
          }
        }
      };
    } catch {
      // Ignore BroadcastChannel error
    }
  }

  // 2. Initial state from local storage cache
  try {
    const cached = localStorage.getItem(LOCAL_STORE_KEY);
    if (cached) {
      onStatsUpdate(JSON.parse(cached));
    }
  } catch {
    // Ignore cache error
  }

  // 3. Connect to Server-Sent Events (SSE)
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
            try {
              localStorage.setItem(LOCAL_STORE_KEY, JSON.stringify(stats));
            } catch {
              // Ignore
            }

            onStatsUpdate(stats);

            // Notify other open tabs immediately
            if (broadcastChannel) {
              broadcastChannel.postMessage({
                type: 'STATS_UPDATE',
                payload: stats,
              });
            }
          }
        } catch {
          // Ignore
        }
      };

      eventSource.onerror = () => {
        if (eventSource) {
          eventSource.close();
          eventSource = null;
        }
        if (!isUnsubscribed) {
          clearTimeout(reconnectTimeout);
          reconnectTimeout = setTimeout(connectSSE, 2000);
        }
      };
    } catch {
      if (!isUnsubscribed) {
        clearTimeout(reconnectTimeout);
        reconnectTimeout = setTimeout(connectSSE, 3000);
      }
    }
  }

  connectSSE();

  // 4. Instant Leave detection on tab close / unload / navigation
  const handleLeave = () => {
    try {
      // Immediately notify sister tabs
      if (broadcastChannel) {
        broadcastChannel.postMessage({
          type: 'TAB_LEAVING',
          sessionId,
        });
      }

      // Explicitly close EventSource socket
      if (eventSource) {
        eventSource.close();
        eventSource = null;
      }

      // Send beacon & fetch keepalive to guarantee server handles disconnection immediately
      const payload = JSON.stringify({ visitorId, sessionId });
      if (navigator.sendBeacon) {
        const blob = new Blob([payload], { type: 'application/json' });
        navigator.sendBeacon('/api/stats/leave', blob);
      }
      if (window.fetch) {
        fetch('/api/stats/leave', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: payload,
          keepalive: true,
        }).catch(() => {});
      }
    } catch {
      // Ignore unload error
    }
  };

  window.addEventListener('pagehide', handleLeave);
  window.addEventListener('beforeunload', handleLeave);

  // Return unsubscribe cleanup
  return () => {
    isUnsubscribed = true;
    clearTimeout(reconnectTimeout);
    window.removeEventListener('pagehide', handleLeave);
    window.removeEventListener('beforeunload', handleLeave);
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

// Track route navigation changes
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
