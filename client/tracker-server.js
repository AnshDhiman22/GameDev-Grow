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
  // visitorId -> { visitorId, displayId, firstSeen, lastSeen, userAgent, device, page, pageViews }
  visitors: {},
  // dateKey (YYYY-MM-DD in IST) -> array of visitorIds
  daily: {},
  // monthKey (YYYY-MM in IST) -> array of visitorIds
  monthly: {},
};

// Load saved data if present
if (fs.existsSync(DATA_FILE)) {
  try {
    const raw = fs.readFileSync(DATA_FILE, 'utf-8');
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed === 'object') {
      store = {
        visitors: parsed.visitors || {},
        daily: parsed.daily || {},
        monthly: parsed.monthly || {},
      };
    }
  } catch (err) {
    console.warn('[Tracker] Error loading existing stats:', err.message);
  }
}

// Debounced save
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
// Map<sessionId, { res, visitorId, userAgent, device, page, connectedAt, lastPing }>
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

function parseDevice(ua = '') {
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

// Generate human-friendly visitor label
function getDisplayId(visitorId) {
  if (!visitorId) return 'Visitor #0001';
  const clean = visitorId.replace(/^vis_/, '').toUpperCase();
  return `Visitor #${clean.substring(0, 4)}`;
}

// Compute snapshot of current real-time stats (Numbers only, no personal list)
function getStatsPayload() {
  const now = new Date();
  const { dateKey, monthKey } = getISTDateParts(now);

  // Online unique persons (distinct visitorIds among active SSE connections)
  const onlineVisitorIds = new Set();
  for (const session of activeSessions.values()) {
    if (session.visitorId) {
      onlineVisitorIds.add(session.visitorId);
    }
  }
  const onlineCount = onlineVisitorIds.size;

  // Daily visits (24h IST)
  const dailySet = new Set(store.daily[dateKey] || []);
  const dailyCount = dailySet.size;

  // Monthly visits (IST)
  const monthlySet = new Set(store.monthly[monthKey] || []);
  const monthlyCount = monthlySet.size;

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

// Broadcast updated stats to all active SSE streams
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

// Register or update visitor activity
function recordVisitorActivity(visitorId, sessionId, userAgent, page = '/') {
  if (!visitorId) return;

  const now = new Date();
  const nowMs = now.getTime();
  const { dateKey, monthKey } = getISTDateParts(now);

  // Initialize or update visitor record
  if (!store.visitors[visitorId]) {
    store.visitors[visitorId] = {
      visitorId,
      displayId: getDisplayId(visitorId),
      firstSeen: nowMs,
      lastSeen: nowMs,
      userAgent,
      device: parseDevice(userAgent),
      page,
      pageViews: 1,
    };
  } else {
    store.visitors[visitorId].lastSeen = nowMs;
    store.visitors[visitorId].page = page;
    store.visitors[visitorId].pageViews = (store.visitors[visitorId].pageViews || 1) + 1;
    if (userAgent && (!store.visitors[visitorId].device || store.visitors[visitorId].device === 'Unknown OS • Browser')) {
      store.visitors[visitorId].userAgent = userAgent;
      store.visitors[visitorId].device = parseDevice(userAgent);
    }
  }

  // Record daily (24h IST)
  if (!store.daily[dateKey]) {
    store.daily[dateKey] = [];
  }
  if (!store.daily[dateKey].includes(visitorId)) {
    store.daily[dateKey].push(visitorId);
  }

  // Record monthly (IST)
  if (!store.monthly[monthKey]) {
    store.monthly[monthKey] = [];
  }
  if (!store.monthly[monthKey].includes(visitorId)) {
    store.monthly[monthKey].push(visitorId);
  }

  persistStore();
}

/**
 * Vite Dev Server Plugin for Real-time Visitor Tracking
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

        // 2. GET /api/stats/stream (Server-Sent Events)
        if (pathname === '/api/stats/stream' && req.method === 'GET') {
          const visitorId = url.searchParams.get('visitorId');
          const sessionId = url.searchParams.get('sessionId') || `ses_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
          const page = url.searchParams.get('page') || '/';
          const userAgent = req.headers['user-agent'] || '';

          // Record visit in store
          if (visitorId) {
            recordVisitorActivity(visitorId, sessionId, userAgent, page);
          }

          // Setup SSE response
          res.writeHead(200, {
            'Content-Type': 'text/event-stream',
            'Cache-Control': 'no-cache, no-transform',
            'Connection': 'keep-alive',
          });

          // Register active session
          activeSessions.set(sessionId, {
            res,
            visitorId,
            userAgent,
            device: parseDevice(userAgent),
            page,
            connectedAt: Date.now(),
            lastPing: Date.now(),
          });

          // Send initial snapshot immediately to this client
          const initialPayload = getStatsPayload();
          res.write(`data: ${JSON.stringify(initialPayload)}\n\n`);

          // Broadcast updated online presence to other connected clients
          broadcastStats();

          // Keep connection alive with periodic comment pings
          const pingInterval = setInterval(() => {
            try {
              res.write(': keep-alive\n\n');
            } catch {
              clearInterval(pingInterval);
            }
          }, 15000);

          // Handle client disconnect
          req.on('close', () => {
            clearInterval(pingInterval);
            activeSessions.delete(sessionId);
            // Broadcast new presence count immediately
            broadcastStats();
          });

          return;
        }

        // 3. POST /api/stats/track (Heartbeat / page navigation)
        if (pathname === '/api/stats/track' && req.method === 'POST') {
          let body = '';
          req.on('data', chunk => {
            body += chunk;
          });
          req.on('end', () => {
            try {
              const data = JSON.parse(body || '{}');
              if (data.visitorId) {
                recordVisitorActivity(data.visitorId, data.sessionId, req.headers['user-agent'] || '', data.page || '/');
                if (data.sessionId && activeSessions.has(data.sessionId)) {
                  const s = activeSessions.get(data.sessionId);
                  s.page = data.page || s.page;
                  s.lastPing = Date.now();
                }
                broadcastStats();
              }
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({ ok: true }));
            } catch (err) {
              res.statusCode = 400;
              res.end(JSON.stringify({ error: err.message }));
            }
          });
          return;
        }

        // 4. POST /api/stats/leave (Beacon on unload)
        if (pathname === '/api/stats/leave' && req.method === 'POST') {
          let body = '';
          req.on('data', chunk => {
            body += chunk;
          });
          req.on('end', () => {
            try {
              const data = JSON.parse(body || '{}');
              if (data.sessionId && activeSessions.has(data.sessionId)) {
                activeSessions.delete(data.sessionId);
                broadcastStats();
              }
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({ ok: true }));
            } catch {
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
