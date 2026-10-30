/**
 * Central Real-Time Tracker Engine for Vercel Serverless
 * Synchronized with Indian Standard Time (IST - Asia/Kolkata)
 *
 * Supports:
 *  1. Upstash Redis / Vercel KV (via REST API - zero dependencies)
 *  2. In-Memory fallback (if Redis env vars are not configured yet)
 */

// In-memory fallback structures
const memorySessions = new Map(); // sessionId -> timestamp
const memoryDaily = new Map();    // dateKey -> Set of ids
const memoryMonthly = new Map();  // monthKey -> Set of ids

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
 * Resolves Vercel KV or Upstash Redis configuration
 */
function getRedisConfig() {
  const url = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
  if (url && token) {
    return { url: url.replace(/\/$/, ''), token };
  }
  return null;
}

/**
 * Executes a pipeline of commands against the Upstash Redis REST API
 */
async function execRedisPipeline(commands) {
  const config = getRedisConfig();
  if (!config) return null;

  try {
    const res = await fetch(`${config.url}/pipeline`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${config.token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(commands),
    });

    if (!res.ok) {
      console.warn('[Tracker] Redis pipeline returned status:', res.status);
      return null;
    }

    const data = await res.json();
    return Array.isArray(data) ? data : null;
  } catch (err) {
    console.warn('[Tracker] Redis pipeline error:', err.message);
    return null;
  }
}

/**
 * Records an active heartbeat / visit and returns real-time metrics
 */
export async function recordHeartbeat({ sessionId, visitorId }) {
  const now = Date.now();
  const { dateKey, monthKey, istTime, resetCountdown } = getISTDateParts(new Date(now));
  const cutoff = now - 35000; // Active within the last 35 seconds
  const effectiveVisitorId = visitorId || sessionId;
  const effectiveSessionId = sessionId || `ses_${now}_${Math.random().toString(36).substring(2, 7)}`;

  const redis = getRedisConfig();
  if (redis) {
    const commands = [
      // 0: Add/update active session timestamp
      ['ZADD', 'gmd:online_sessions', now, effectiveSessionId],
      // 1: Clean up inactive sessions older than 35s
      ['ZREMRANGEBYSCORE', 'gmd:online_sessions', 0, cutoff],
      // 2: Get active online count
      ['ZCARD', 'gmd:online_sessions'],
      // 3: Record daily unique visitor
      ['SADD', `gmd:daily:${dateKey}`, effectiveVisitorId],
      // 4: Expire daily key after 48h
      ['EXPIRE', `gmd:daily:${dateKey}`, 172800],
      // 5: Get daily unique count
      ['SCARD', `gmd:daily:${dateKey}`],
      // 6: Record monthly unique visitor
      ['SADD', `gmd:monthly:${monthKey}`, effectiveVisitorId],
      // 7: Expire monthly key after 60d
      ['EXPIRE', `gmd:monthly:${monthKey}`, 5184000],
      // 8: Get monthly unique count
      ['SCARD', `gmd:monthly:${monthKey}`],
    ];

    const results = await execRedisPipeline(commands);
    if (results && results.length >= 9) {
      const onlineCount = Math.max(1, results[2]?.result ?? 1);
      const dailyCount = Math.max(onlineCount, results[5]?.result ?? 1);
      const monthlyCount = Math.max(dailyCount, results[8]?.result ?? 1);

      return {
        onlineCount,
        dailyCount,
        monthlyCount,
        istDate: dateKey,
        istMonth: monthKey,
        istTime,
        resetCountdown,
        serverTimestamp: now,
        storage: 'redis',
      };
    }
  }

  // Fallback: In-memory store (when KV is not yet connected)
  if (effectiveSessionId) {
    memorySessions.set(effectiveSessionId, now);
  }
  for (const [sid, ts] of memorySessions.entries()) {
    if (ts < cutoff) {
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
    serverTimestamp: now,
    storage: 'memory',
  };
}

/**
 * Removes an active session immediately on tab close / beacon
 */
export async function recordLeave({ sessionId }) {
  if (!sessionId) return { ok: true, onlineCount: 0 };

  const now = Date.now();
  const cutoff = now - 35000;
  const redis = getRedisConfig();

  if (redis) {
    const commands = [
      ['ZREM', 'gmd:online_sessions', sessionId],
      ['ZREMRANGEBYSCORE', 'gmd:online_sessions', 0, cutoff],
      ['ZCARD', 'gmd:online_sessions'],
    ];
    const results = await execRedisPipeline(commands);
    const remaining = results ? (results[2]?.result ?? 0) : 0;
    return { ok: true, onlineCount: Math.max(0, remaining) };
  }

  memorySessions.delete(sessionId);
  return { ok: true, onlineCount: Math.max(0, memorySessions.size) };
}

/**
 * Retrieves snapshot metrics without registering a new visit
 */
export async function getStatsSnapshot() {
  const now = Date.now();
  const { dateKey, monthKey, istTime, resetCountdown } = getISTDateParts(new Date(now));
  const cutoff = now - 35000;
  const redis = getRedisConfig();

  if (redis) {
    const commands = [
      ['ZREMRANGEBYSCORE', 'gmd:online_sessions', 0, cutoff],
      ['ZCARD', 'gmd:online_sessions'],
      ['SCARD', `gmd:daily:${dateKey}`],
      ['SCARD', `gmd:monthly:${monthKey}`],
    ];
    const results = await execRedisPipeline(commands);
    if (results && results.length >= 4) {
      const onlineCount = Math.max(0, results[1]?.result ?? 0);
      const dailyCount = Math.max(onlineCount, results[2]?.result ?? 0);
      const monthlyCount = Math.max(dailyCount, results[3]?.result ?? 0);

      return {
        onlineCount,
        dailyCount,
        monthlyCount,
        istDate: dateKey,
        istMonth: monthKey,
        istTime,
        resetCountdown,
        serverTimestamp: now,
        storage: 'redis',
      };
    }
  }

  for (const [sid, ts] of memorySessions.entries()) {
    if (ts < cutoff) {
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
    serverTimestamp: now,
    storage: 'memory',
  };
}
