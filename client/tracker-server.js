import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_DIR = path.join(__dirname, '.visitor-data');
const DATA_FILE = path.join(DATA_DIR, 'stats.json');

// Ensure storage directory exists
if (!fs.existsSync(DATA_DIR)) {
  try {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  } catch (err) {
    console.warn('[Tracker] Could not create .visitor-data directory:', err.message);
  }
}

// In-memory state with persistence
let store = {
  // dateKey (YYYY-MM-DD in IST) -> array of session/visitor IDs
  daily: {},
  // monthKey (YYYY-MM in IST) -> array of session/visitor IDs
  monthly: {},
};

// Load saved data if present
if (fs.existsSync(DATA_FILE)) {
  try {
    const raw = fs.readFileSync(DATA_FILE, 'utf-8');
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed === 'object') {
      store = {
        daily: parsed.daily || {},
        monthly: parsed.monthly || {},
      };
    }
  } catch (err) {
    console.warn('[Tracker] Error loading existing stats:', err.message);
  }
}

// Debounced persistence
let saveTimeout = null;
function persistStore() {
  if (saveTimeout) clearTimeout(saveTimeout);
  saveTimeout = setTimeout(() => {
    try {
      fs.writeFileSync(DATA_FILE, JSON.stringify(store, null, 2), 'utf-8');
    } catch (err) {
      console.warn('[Tracker] Error persisting stats:', err.message);
    }
  }, 1000);
}

// Active real-time SSE client connections
// Map<sessionId, { res, visitorId, page, connectedAt, lastPing }>
const activeSessions = new Map();

// Helper: IST time calculations
function getISTDateParts(d = new Date()) {
  const formatter = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  });
  const dateKey = formatter.format(d); // "YYYY-MM-DD"
  const monthKey = dateKey.substring(0, 7); // "YYYY-MM"
  return { dateKey, monthKey };
}

function getISTFormattedTime(d = new Date()) {
  return new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  }).format(d) + ' IST';
}

function getMsUntilMidnightIST(d = new Date()) {
  const istOffsetMs = (5 * 60 + 30) * 60 * 1000;
  const istNowMs = d.getTime() + istOffsetMs;
  const currentISTDay = Math.floor(istNowMs / 86400000);
  const nextISTMidnightMs = (currentISTDay + 1) * 86400000;
  return nextISTMidnightMs - istNowMs;
}

// Compute snapshot of current real-time stats
function getStatsPayload() {
  const now = new Date();
  const { dateKey, monthKey } = getISTDateParts(now);

  // Online count is the exact number of active open connections/tabs
  const onlineCount = activeSessions.size;

  // Daily visits (24h IST)
  const dailyList = store.daily[dateKey] || [];
  const dailySet = new Set(dailyList);
  const dailyCount = Math.max(dailySet.size, onlineCount);

  // Monthly visits (IST)
  const monthlyList = store.monthly[monthKey] || [];
  const monthlySet = new Set(monthlyList);
  const monthlyCount = Math.max(monthlySet.size, dailyCount);

  // Countdown until 00:00:00 IST
  const msUntilMidnight = getMsUntilMidnightIST(now);
  const countdownHours = Math.floor(msUntilMidnight / 3600000);
  const countdownMinutes = Math.floor((msUntilMidnight % 3600000) / 60000);
  const countdownSeconds = Math.floor((msUntilMidnight % 60000) / 1000);

  return {
    onlineCount,
    dailyCount,
    monthlyCount,
    istDate: dateKey,
    istMonth: monthKey,
    istTime: getISTFormattedTime(now),
    resetCountdown: {
      hours: countdownHours,
      minutes: countdownMinutes,
      seconds: countdownSeconds,
      formatted: `${String(countdownHours).padStart(2, '0')}h ${String(countdownMinutes).padStart(2, '0')}m ${String(countdownSeconds).padStart(2, '0')}s`,
      msRemaining: msUntilMidnight,
    },
    serverTimestamp: now.getTime(),
  };
}

// Broadcast updated stats to all active SSE streams immediately
function broadcastStats() {
  const payload = getStatsPayload();
  const dataString = `data: ${JSON.stringify(payload)}\n\n`;

  for (const [sessionId, session] of activeSessions.entries()) {
    try {
      session.res.write(dataString);
    } catch {
      activeSessions.delete(sessionId);
    }
  }
}

// Register visitor activity
function recordVisitorActivity(id) {
  if (!id) return;

  const now = new Date();
  const { dateKey, monthKey } = getISTDateParts(now);

  if (!store.daily[dateKey]) {
    store.daily[dateKey] = [];
  }
  if (!store.daily[dateKey].includes(id)) {
    store.daily[dateKey].push(id);
  }

  if (!store.monthly[monthKey]) {
    store.monthly[monthKey] = [];
  }
  if (!store.monthly[monthKey].includes(id)) {
    store.monthly[monthKey].push(id);
  }

  persistStore();
}

/**
 * Vite Dev Server Plugin for Instant Real-time Visitor Tracking
 */
export function viteRealtimeTrackerPlugin() {
  return {
    name: 'vite-realtime-tracker-plugin',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
        const pathname = url.pathname;

        // CORS headers
        res.setHeader('Access-Control-Allow-Origin', '*');
        res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
        res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

        if (req.method === 'OPTIONS') {
          res.statusCode = 204;
          return res.end();
        }

        // 1. GET /api/stats (Snapshot)
        if (pathname === '/api/stats' && req.method === 'GET') {
          res.setHeader('Content-Type', 'application/json');
          res.setHeader('Cache-Control', 'no-cache');
          res.end(JSON.stringify(getStatsPayload()));
          return;
        }

        // 1b. POST /api/stats (Heartbeat & sync)
        if (pathname === '/api/stats' && req.method === 'POST') {
          let body = '';
          req.on('data', chunk => {
            body += chunk;
          });
          req.on('end', () => {
            try {
              const data = JSON.parse(body || '{}');
              if (data.action === 'leave') {
                const sid = data.sessionId;
                if (sid && activeSessions.has(sid)) {
                  activeSessions.delete(sid);
                  broadcastStats();
                }
                res.setHeader('Content-Type', 'application/json');
                return res.end(JSON.stringify({ ok: true, onlineCount: activeSessions.size }));
              }
              if (data.sessionId) {
                recordVisitorActivity(data.sessionId);
              }
              if (data.visitorId) {
                recordVisitorActivity(data.visitorId);
              }
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify(getStatsPayload()));
            } catch {
              res.statusCode = 400;
              res.end(JSON.stringify({ ok: false }));
            }
          });
          return;
        }

        // 2. GET /api/stats/stream (Server-Sent Events)
        if (pathname === '/api/stats/stream' && req.method === 'GET') {
          const visitorId = url.searchParams.get('visitorId');
          const sessionId = url.searchParams.get('sessionId') || `ses_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
          const page = url.searchParams.get('page') || '/';

          // Record visit in store immediately
          recordVisitorActivity(sessionId);
          if (visitorId) {
            recordVisitorActivity(visitorId);
          }

          // Disable Nagle buffering on TCP socket for instant packet delivery
          if (req.socket) {
            req.socket.setKeepAlive(true, 1000);
            req.socket.setNoDelay(true);
          }

          // Setup SSE response
          res.writeHead(200, {
            'Content-Type': 'text/event-stream',
            'Cache-Control': 'no-cache, no-transform',
            'Connection': 'keep-alive',
          });
          if (typeof res.flushHeaders === 'function') {
            res.flushHeaders();
          }

          // Register active session
          activeSessions.set(sessionId, {
            res,
            visitorId,
            page,
            connectedAt: Date.now(),
            lastPing: Date.now(),
          });

          // Broadcast updated online presence to ALL connected clients IMMEDIATELY
          broadcastStats();

          // Rapid comment ping every 3s to detect abrupt drops immediately
          const pingInterval = setInterval(() => {
            try {
              res.write(': ping\n\n');
            } catch {
              clearInterval(pingInterval);
              if (activeSessions.has(sessionId)) {
                activeSessions.delete(sessionId);
                broadcastStats();
              }
            }
          }, 3000);

          // Handle client disconnect on any socket/request close event
          const handleClose = () => {
            clearInterval(pingInterval);
            if (activeSessions.has(sessionId)) {
              activeSessions.delete(sessionId);
              broadcastStats();
            }
          };

          req.on('close', handleClose);
          res.on('close', handleClose);
          if (req.socket) {
            req.socket.on('close', handleClose);
          }

          return;
        }

        // 3. POST /api/stats/leave (Immediate Beacon / Fetch on unload or tab close)
        if (pathname === '/api/stats/leave' && req.method === 'POST') {
          let body = '';
          req.on('data', chunk => {
            body += chunk;
          });
          req.on('end', () => {
            try {
              const data = JSON.parse(body || '{}');
              const sid = data.sessionId;
              if (sid && activeSessions.has(sid)) {
                try {
                  const s = activeSessions.get(sid);
                  s.res.end();
                } catch {
                  // Ignore
                }
                activeSessions.delete(sid);
                // Broadcast drop immediately to all remaining connected users
                broadcastStats();
              }
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({ ok: true, onlineCount: activeSessions.size }));
            } catch {
              res.end(JSON.stringify({ ok: false }));
            }
          });
          return;
        }

        // 4. POST /api/stats/track (Page navigation or heartbeat)
        if (pathname === '/api/stats/track' && req.method === 'POST') {
          let body = '';
          req.on('data', chunk => {
            body += chunk;
          });
          req.on('end', () => {
            try {
              const data = JSON.parse(body || '{}');
              if (data.sessionId && activeSessions.has(data.sessionId)) {
                const s = activeSessions.get(data.sessionId);
                s.page = data.page || s.page;
                s.lastPing = Date.now();
              }
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({ ok: true }));
            } catch {
              res.statusCode = 400;
              res.end(JSON.stringify({ ok: false }));
            }
          });
          return;
        }

        next();
      });
    },
  };
}
