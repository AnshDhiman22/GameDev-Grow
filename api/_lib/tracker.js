/**
 * Central Real-Time Tracker Engine for Vercel Serverless & Local Dev
 * Synchronized with Indian Standard Time (IST - Asia/Kolkata)
 *
 * Stores live numeric metrics in MongoDB Atlas collection `tracker_metrics`:
 *   - onlineRightNow: Active users right now (increases on enter, decreases on exit)
 *   - last24Hours: Unique visitors today (IST)
 *   - last1Month: Unique visitors this month (IST)
 */

import { getDatabase } from './mongodb.js';

// In-memory fallback structures (when MongoDB is connecting or fallback)
const memorySessions = new Map(); // sessionId -> timestamp
const memoryDaily = new Map();    // dateKey -> Set of ids
const memoryMonthly = new Map();  // monthKey -> Set of ids

let indexesInitialized = false;

async function ensureIndexes(db) {
  if (indexesInitialized || !db) return;
  indexesInitialized = true;
  try {
    const sessionsColl = db.collection('tracker_sessions');
    const dailyColl = db.collection('tracker_daily_visitors');
    const monthlyColl = db.collection('tracker_monthly_visitors');

    await Promise.allSettled([
      // Auto-prune stale sessions from DB after 45 seconds
      sessionsColl.createIndex({ lastSeen: 1 }, { expireAfterSeconds: 45 }),
      sessionsColl.createIndex({ sessionId: 1 }),
      dailyColl.createIndex({ dateKey: 1 }),
      dailyColl.createIndex({ createdAt: 1 }, { expireAfterSeconds: 2592000 }), // 30 days auto-cleanup
      monthlyColl.createIndex({ monthKey: 1 }),
      monthlyColl.createIndex({ createdAt: 1 }, { expireAfterSeconds: 15552000 }), // 180 days auto-cleanup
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
 * Records an active heartbeat / arrival and updates live numeric stats in MongoDB
 */
export async function recordHeartbeat({ sessionId, visitorId }) {
  const now = new Date();
  const nowMs = now.getTime();
  const { dateKey, monthKey, istTime, resetCountdown } = getISTDateParts(now);
  // Active window: 15 seconds (clients ping every 3-4s)
  const cutoff = new Date(nowMs - 15000);
  const effectiveVisitorId = visitorId || sessionId || `vis_${nowMs}`;
  const effectiveSessionId = sessionId || `ses_${nowMs}_${Math.random().toString(36).substring(2, 7)}`;

  let dbError = null;

  try {
    const db = await getDatabase();
    if (db) {
      ensureIndexes(db);

      const sessionsColl = db.collection('tracker_sessions');
      const dailyColl = db.collection('tracker_daily_visitors');
      const monthlyColl = db.collection('tracker_monthly_visitors');
      const metricsColl = db.collection('tracker_metrics');

      // 1. Update session timestamp & unique visitor records in parallel
      await Promise.all([
        sessionsColl.updateOne(
          { _id: effectiveSessionId },
          { $set: { sessionId: effectiveSessionId, lastSeen: now } },
          { upsert: true }
        ),
        dailyColl.updateOne(
          { _id: `${dateKey}:${effectiveVisitorId}` },
          { $setOnInsert: { dateKey, visitorId: effectiveVisitorId, createdAt: now } },
          { upsert: true }
        ),
        monthlyColl.updateOne(
          { _id: `${monthKey}:${effectiveVisitorId}` },
          { $setOnInsert: { monthKey, visitorId: effectiveVisitorId, createdAt: now } },
          { upsert: true }
        ),
      ]);

      // 2. Count live numbers
      const [onlineCountRaw, dailyCountRaw, monthlyCountRaw] = await Promise.all([
        sessionsColl.countDocuments({ lastSeen: { $gte: cutoff } }),
        dailyColl.countDocuments({ dateKey }),
        monthlyColl.countDocuments({ monthKey }),
      ]);

      const onlineCount = Math.max(1, onlineCountRaw);
      const dailyCount = Math.max(onlineCount, dailyCountRaw);
      const monthlyCount = Math.max(dailyCount, monthlyCountRaw);

      // 3. PERSIST THE EXACT NUMBERS IN MONGODB IN REAL TIME
      // Stored in `tracker_metrics` collection -> `_id: 'live_summary'`
      await metricsColl.updateOne(
        { _id: 'live_summary' },
        {
          $set: {
            onlineRightNow: onlineCount,
            last24Hours: dailyCount,
            last1Month: monthlyCount,
            istDate: dateKey,
            istMonth: monthKey,
            lastUpdated: now,
            lastUpdatedIST: istTime,
          },
        },
        { upsert: true }
      );

      // Background cleanup of dead sessions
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

  // Fallback: In-memory store (when MONGODB_URI is connecting or missing)
  const cutoffMs = nowMs - 15000;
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
 * Removes an active session immediately on tab close / leave and decrements onlineRightNow in MongoDB
 */
export async function recordLeave({ sessionId }) {
  if (!sessionId) return { ok: true, onlineCount: 0 };

  const now = new Date();
  const nowMs = now.getTime();
  const cutoff = new Date(nowMs - 15000);
  const { dateKey, monthKey, istTime } = getISTDateParts(now);

  try {
    const db = await getDatabase();
    if (db) {
      const sessionsColl = db.collection('tracker_sessions');
      const metricsColl = db.collection('tracker_metrics');

      // 1. Immediately delete session document
      await sessionsColl.deleteOne({ _id: sessionId });

      // 2. Count remaining online users right now
      const remainingOnline = await sessionsColl.countDocuments({ lastSeen: { $gte: cutoff } });

      // 3. IMMEDIATELY DECREMENT onlineRightNow IN MONGODB live_summary
      await metricsColl.updateOne(
        { _id: 'live_summary' },
        {
          $set: {
            onlineRightNow: remainingOnline,
            lastUpdated: now,
            lastUpdatedIST: istTime,
          },
        },
        { upsert: true }
      );

      return { ok: true, onlineCount: remainingOnline, storage: 'mongodb' };
    }
  } catch (err) {
    console.warn('[Tracker MongoDB Leave Error]:', err.message);
  }

  memorySessions.delete(sessionId);
  return { ok: true, onlineCount: Math.max(0, memorySessions.size), storage: 'memory' };
}

/**
 * Retrieves latest snapshot metrics directly from MongoDB
 */
export async function getStatsSnapshot() {
  const now = new Date();
  const nowMs = now.getTime();
  const { dateKey, monthKey, istTime, resetCountdown } = getISTDateParts(now);
  const cutoff = new Date(nowMs - 15000);

  try {
    const db = await getDatabase();
    if (db) {
      const metricsColl = db.collection('tracker_metrics');
      const sessionsColl = db.collection('tracker_sessions');
      const dailyColl = db.collection('tracker_daily_visitors');
      const monthlyColl = db.collection('tracker_monthly_visitors');

      // Quick read from live_summary if fresh within 3 seconds
      const summary = await metricsColl.findOne({ _id: 'live_summary' });
      if (summary && summary.lastUpdated && (nowMs - new Date(summary.lastUpdated).getTime() < 3000)) {
        return {
          onlineCount: summary.onlineRightNow ?? 0,
          dailyCount: summary.last24Hours ?? 0,
          monthlyCount: summary.last1Month ?? 0,
          istDate: dateKey,
          istMonth: monthKey,
          istTime,
          resetCountdown,
          serverTimestamp: nowMs,
          storage: 'mongodb',
        };
      }

      // Otherwise re-calculate live
      const [onlineCountRaw, dailyCountRaw, monthlyCountRaw] = await Promise.all([
        sessionsColl.countDocuments({ lastSeen: { $gte: cutoff } }),
        dailyColl.countDocuments({ dateKey }),
        monthlyColl.countDocuments({ monthKey }),
      ]);

      const onlineCount = Math.max(0, onlineCountRaw);
      const dailyCount = Math.max(onlineCount, dailyCountRaw);
      const monthlyCount = Math.max(dailyCount, monthlyCountRaw);

      // Update summary doc in MongoDB
      await metricsColl.updateOne(
        { _id: 'live_summary' },
        {
          $set: {
            onlineRightNow: onlineCount,
            last24Hours: dailyCount,
            last1Month: monthlyCount,
            istDate: dateKey,
            istMonth: monthKey,
            lastUpdated: now,
            lastUpdatedIST: istTime,
          },
        },
        { upsert: true }
      );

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

  const cutoffMs = nowMs - 15000;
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
