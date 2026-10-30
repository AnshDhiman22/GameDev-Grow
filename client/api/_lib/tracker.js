/**
 * Central Real-Time Tracker Engine for Vercel Serverless
 * Synchronized with Indian Standard Time (IST - Asia/Kolkata)
 *
 * Primary Database: MongoDB Atlas
 * Fallback: In-Memory (if MONGODB_URI is not set or connecting)
 */

import { getDatabase } from './mongodb.js';

// In-memory fallback structures
const memorySessions = new Map(); // sessionId -> timestamp
const memoryDaily = new Map();    // dateKey -> Set of ids
const memoryMonthly = new Map();  // monthKey -> Set of ids

let indexesInitialized = false;

async function ensureIndexes(db) {
  if (indexesInitialized || !db) return;
  indexesInitialized = true;
  try {
    const sessionsColl = db.collection('gmd_active_sessions');
    const dailyColl = db.collection('gmd_daily_visitors');
    const monthlyColl = db.collection('gmd_monthly_visitors');

    await Promise.allSettled([
      sessionsColl.createIndex({ lastSeen: 1 }, { expireAfterSeconds: 60 }),
      sessionsColl.createIndex({ sessionId: 1 }),
      dailyColl.createIndex({ dateKey: 1 }),
      dailyColl.createIndex({ createdAt: 1 }, { expireAfterSeconds: 2592000 }), // 30 days
      monthlyColl.createIndex({ monthKey: 1 }),
      monthlyColl.createIndex({ createdAt: 1 }, { expireAfterSeconds: 15552000 }), // 180 days
    ]);
  } catch (err) {
    console.warn('[Tracker] Error ensuring MongoDB indexes:', err.message);
  }
}

/**
 * Calculates current IST Date, Month, Time, and Countdown until midnight IST
 */
export function getISTDateParts(d = new Date()) {
  const formatter = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  });
  const dateKey = formatter.format(d); // "YYYY-MM-DD"
  const monthKey = dateKey.substring(0, 7); // "YYYY-MM"

  const istTime = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  }).format(d) + ' IST';

  const istOffsetMs = (5 * 60 + 30) * 60 * 1000;
  const istNowMs = d.getTime() + istOffsetMs;
  const currentISTDay = Math.floor(istNowMs / 86400000);
  const nextISTMidnightMs = (currentISTDay + 1) * 86400000;
  const msUntilMidnight = Math.max(0, nextISTMidnightMs - istNowMs);

  const countdownHours = Math.floor(msUntilMidnight / 3600000);
  const countdownMinutes = Math.floor((msUntilMidnight % 3600000) / 60000);
  const countdownSeconds = Math.floor((msUntilMidnight % 60000) / 1000);

  return {
    dateKey,
    monthKey,
    istTime,
    resetCountdown: {
      hours: countdownHours,
      minutes: countdownMinutes,
      seconds: countdownSeconds,
      formatted: `${String(countdownHours).padStart(2, '0')}h ${String(countdownMinutes).padStart(2, '0')}m ${String(countdownSeconds).padStart(2, '0')}s`,
      msRemaining: msUntilMidnight,
    },
    nowMs: d.getTime(),
  };
}

/**
 * Records an active heartbeat / visit and returns real-time metrics
 */
export async function recordHeartbeat({ sessionId, visitorId }) {
  const now = new Date();
  const nowMs = now.getTime();
  const { dateKey, monthKey, istTime, resetCountdown } = getISTDateParts(now);
  const cutoff = new Date(nowMs - 35000); // 35-second sliding window for active users
  const effectiveVisitorId = visitorId || sessionId || `vis_${nowMs}`;
  const effectiveSessionId = sessionId || `ses_${nowMs}_${Math.random().toString(36).substring(2, 7)}`;

  let dbError = null;

  try {
    const db = await getDatabase();
    if (db) {
      ensureIndexes(db);

      const sessionsColl = db.collection('gmd_active_sessions');
      const dailyColl = db.collection('gmd_daily_visitors');
      const monthlyColl = db.collection('gmd_monthly_visitors');

      // Execute updates and count queries concurrently
      const [_, __, ___, onlineCountRaw, dailyCountRaw, monthlyCountRaw] = await Promise.all([
        // 1. Update active session timestamp
        sessionsColl.updateOne(
          { _id: effectiveSessionId },
          { $set: { sessionId: effectiveSessionId, lastSeen: now } },
          { upsert: true }
        ),
        // 2. Insert daily unique visitor if not present
        dailyColl.updateOne(
          { _id: `${dateKey}:${effectiveVisitorId}` },
          { $setOnInsert: { dateKey, visitorId: effectiveVisitorId, createdAt: now } },
          { upsert: true }
        ),
        // 3. Insert monthly unique visitor if not present
        monthlyColl.updateOne(
          { _id: `${monthKey}:${effectiveVisitorId}` },
          { $setOnInsert: { monthKey, visitorId: effectiveVisitorId, createdAt: now } },
          { upsert: true }
        ),
        // 4. Count online sessions active within 35s
        sessionsColl.countDocuments({ lastSeen: { $gte: cutoff } }),
        // 5. Count daily visitors today
        dailyColl.countDocuments({ dateKey }),
        // 6. Count monthly visitors this month
        monthlyColl.countDocuments({ monthKey }),
      ]);

      const onlineCount = Math.max(1, onlineCountRaw);
      const dailyCount = Math.max(onlineCount, dailyCountRaw);
      const monthlyCount = Math.max(dailyCount, monthlyCountRaw);

      // Background cleanup of stale sessions
      sessionsColl.deleteMany({ lastSeen: { $lt: cutoff } }).catch(() => {});

      return {
        onlineCount,
        dailyCount,
        monthlyCount,
        istDate: dateKey,
        istMonth: monthKey,
        istTime,
        resetCountdown,
        serverTimestamp: nowMs,
        storage: 'mongodb',
      };
    } else {
      dbError = 'MONGODB_URI is not set in environment variables';
    }
  } catch (err) {
    dbError = err.message;
    console.error('[Tracker MongoDB Heartbeat Error]:', err.message);
  }

  // Fallback: In-memory store (when MONGODB_URI is not yet provided or failing)
  const cutoffMs = nowMs - 35000;
  if (effectiveSessionId) {
    memorySessions.set(effectiveSessionId, nowMs);
  }
  for (const [sid, ts] of memorySessions.entries()) {
    if (ts < cutoffMs) {
      memorySessions.delete(sid);
    }
  }

  if (!memoryDaily.has(dateKey)) {
    memoryDaily.set(dateKey, new Set());
  }
  if (effectiveVisitorId) {
    memoryDaily.get(dateKey).add(effectiveVisitorId);
  }

  if (!memoryMonthly.has(monthKey)) {
    memoryMonthly.set(monthKey, new Set());
  }
  if (effectiveVisitorId) {
    memoryMonthly.get(monthKey).add(effectiveVisitorId);
  }

  const onlineCount = Math.max(1, memorySessions.size);
  const dailyCount = Math.max(onlineCount, memoryDaily.get(dateKey)?.size || 1);
  const monthlyCount = Math.max(dailyCount, memoryMonthly.get(monthKey)?.size || 1);

  return {
    onlineCount,
    dailyCount,
    monthlyCount,
    istDate: dateKey,
    istMonth: monthKey,
    istTime,
    resetCountdown,
    serverTimestamp: nowMs,
    storage: 'memory',
    dbError,
  };
}

/**
 * Removes an active session immediately on tab close / beacon
 */
export async function recordLeave({ sessionId }) {
  if (!sessionId) return { ok: true, onlineCount: 0 };

  const nowMs = Date.now();
  const cutoff = new Date(nowMs - 35000);

  try {
    const db = await getDatabase();
    if (db) {
      const sessionsColl = db.collection('gmd_active_sessions');
      await sessionsColl.deleteOne({ _id: sessionId });
      const remaining = await sessionsColl.countDocuments({ lastSeen: { $gte: cutoff } });
      return { ok: true, onlineCount: Math.max(0, remaining) };
    }
  } catch (err) {
    console.warn('[Tracker MongoDB Leave Error]:', err.message);
  }

  memorySessions.delete(sessionId);
  return { ok: true, onlineCount: Math.max(0, memorySessions.size) };
}

/**
 * Retrieves snapshot metrics without registering a new visit
 */
export async function getStatsSnapshot() {
  const now = new Date();
  const nowMs = now.getTime();
  const { dateKey, monthKey, istTime, resetCountdown } = getISTDateParts(now);
  const cutoff = new Date(nowMs - 35000);

  try {
    const db = await getDatabase();
    if (db) {
      const sessionsColl = db.collection('gmd_active_sessions');
      const dailyColl = db.collection('gmd_daily_visitors');
      const monthlyColl = db.collection('gmd_monthly_visitors');

      const [onlineCountRaw, dailyCountRaw, monthlyCountRaw] = await Promise.all([
        sessionsColl.countDocuments({ lastSeen: { $gte: cutoff } }),
        dailyColl.countDocuments({ dateKey }),
        monthlyColl.countDocuments({ monthKey }),
      ]);

      const onlineCount = Math.max(0, onlineCountRaw);
      const dailyCount = Math.max(onlineCount, dailyCountRaw);
      const monthlyCount = Math.max(dailyCount, monthlyCountRaw);

      return {
        onlineCount,
        dailyCount,
        monthlyCount,
        istDate: dateKey,
        istMonth: monthKey,
        istTime,
        resetCountdown,
        serverTimestamp: nowMs,
        storage: 'mongodb',
      };
    }
  } catch (err) {
    console.warn('[Tracker MongoDB Snapshot Error]:', err.message);
  }

  const cutoffMs = nowMs - 35000;
  for (const [sid, ts] of memorySessions.entries()) {
    if (ts < cutoffMs) {
      memorySessions.delete(sid);
    }
  }
  const onlineCount = memorySessions.size;
  const dailyCount = Math.max(onlineCount, memoryDaily.get(dateKey)?.size || 0);
  const monthlyCount = Math.max(dailyCount, memoryMonthly.get(monthKey)?.size || 0);

  return {
    onlineCount,
    dailyCount,
    monthlyCount,
    istDate: dateKey,
    istMonth: monthKey,
    istTime,
    resetCountdown,
    serverTimestamp: nowMs,
    storage: 'memory',
  };
}
