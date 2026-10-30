/**
 * Instant Real-time Visitor Tracker Service for GameDev Grow
 * Synchronized with Indian Standard Time (IST - Asia/Kolkata)
 * 
 * Works seamlessly in both:
 *  - Local development (Vite dev server)
 *  - Production (Vercel Serverless Functions + Vercel KV / Upstash Redis)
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
 * Real-time visitor subscriber:
 * Combines immediate cache, cross-tab BroadcastChannel, adaptive heartbeat polling,
 * and SSE streaming for zero-lag live statistics on Vercel and locally.
 */
export function subscribeToVisitorStats(onStatsUpdate) {
  if (typeof window === 'undefined') return () => {};

  const visitorId = getVisitorId();
  const sessionId = getSessionId();
  let eventSource = null;
  let broadcastChannel = null;
  let isUnsubscribed = false;
  let reconnectTimeout = null;
  let heartbeatTimer = null;

  // 1. Cross-tab instant communication
  if ('BroadcastChannel' in window) {
    try {
      broadcastChannel = new BroadcastChannel('gamedev_grow_visitor_channel');
      broadcastChannel.onmessage = (event) => {
        if (!isUnsubscribed && event.data) {
          if (event.data.type === 'STATS_UPDATE') {
            onStatsUpdate(event.data.payload);
          } else if (event.data.type === 'TAB_LEAVING') {
            onStatsUpdate((prev) => ({
              ...prev,
              onlineCount: Math.max(1, (prev?.onlineCount || 1) - 1),
            }));
          }
        }
      };
    } catch {
      // Ignore
    }
  }

  // 2. Initial state from local storage cache for instant render
  try {
    const cached = localStorage.getItem(LOCAL_STORE_KEY);
    if (cached) {
      onStatsUpdate(JSON.parse(cached));
    }
  } catch {
    // Ignore cache error
  }

  // 3. Heartbeat caller: works uniformly on Vercel Serverless and local dev
  const sendHeartbeat = async () => {
    if (isUnsubscribed) return;
    try {
      const res = await fetch('/api/stats', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'heartbeat',
          visitorId,
          sessionId,
          page: window.location.pathname || '/',
        }),
      });

      const contentType = res.headers.get('content-type') || '';
      if (!contentType.includes('application/json')) {
        console.warn('[VisitorTracker] API returned non-JSON content (Vercel rewrite may have served HTML):', contentType);
        return;
      }

      if (res.ok) {
        const stats = await res.json();
        if (stats && typeof stats === 'object') {
          if (stats.dbError) {
            console.warn('[VisitorTracker] MongoDB Notice:', stats.dbError);
          } else {
            console.log(`[VisitorTracker] Synced (${stats.storage || 'server'}): Online=${stats.onlineCount}, 24h=${stats.dailyCount}, Month=${stats.monthlyCount}`);
          }

          try {
            localStorage.setItem(LOCAL_STORE_KEY, JSON.stringify(stats));
          } catch {}

          onStatsUpdate(stats);

          if (broadcastChannel) {
            broadcastChannel.postMessage({
              type: 'STATS_UPDATE',
              payload: stats,
            });
          }
        }
      } else {
        console.warn(`[VisitorTracker] API error HTTP ${res.status}`);
      }
    } catch (err) {
      console.warn('[VisitorTracker] Heartbeat fetch error:', err.message);
    }
  };

  // Immediate registration on mount
  sendHeartbeat();

  // 4. Fast Real-time Heartbeat loop (every 3.5s active, 12s background)
  const scheduleNextHeartbeat = () => {
    if (isUnsubscribed) return;
    clearTimeout(heartbeatTimer);
    const delay = document.visibilityState === 'hidden' ? 12000 : 3500;
    heartbeatTimer = setTimeout(async () => {
      await sendHeartbeat();
      scheduleNextHeartbeat();
    }, delay);
  };
  scheduleNextHeartbeat();

  const handleVisibilityChange = () => {
    if (document.visibilityState === 'visible') {
      sendHeartbeat();
      scheduleNextHeartbeat();
    }
  };
  document.addEventListener('visibilitychange', handleVisibilityChange);

  // 5. Connect to SSE stream (instant broadcasts in dev and streaming-capable envs)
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
            } catch {}

            onStatsUpdate(stats);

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
          reconnectTimeout = setTimeout(connectSSE, 10000);
        }
      };
    } catch {
      if (!isUnsubscribed) {
        clearTimeout(reconnectTimeout);
        reconnectTimeout = setTimeout(connectSSE, 15000);
      }
    }
  }

  connectSSE();

  // 6. Instant leave detection: Decrements live count immediately in MongoDB and UI
  const handleLeave = () => {
    try {
      if (broadcastChannel) {
        broadcastChannel.postMessage({
          type: 'TAB_LEAVING',
          sessionId,
        });
      }

      if (eventSource) {
        eventSource.close();
        eventSource = null;
      }

      const payload = JSON.stringify({ action: 'leave', visitorId, sessionId });
      if (navigator.sendBeacon) {
        const blob = new Blob([payload], { type: 'application/json' });
        navigator.sendBeacon('/api/stats', blob);
        navigator.sendBeacon('/api/stats/leave', blob);
      }
      if (window.fetch) {
        fetch('/api/stats', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: payload,
          keepalive: true,
        }).catch(() => {});
      }
    } catch {
      // Ignore
    }
  };

  window.addEventListener('pagehide', handleLeave);
  window.addEventListener('beforeunload', handleLeave);

  // Return unsubscribe cleanup
  return () => {
    isUnsubscribed = true;
    clearTimeout(reconnectTimeout);
    clearTimeout(heartbeatTimer);
    document.removeEventListener('visibilitychange', handleVisibilityChange);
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
    fetch('/api/stats', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'track', visitorId, sessionId, page }),
      keepalive: true,
    }).catch(() => {});
  } catch {
    // Ignore fetch error
  }
}
