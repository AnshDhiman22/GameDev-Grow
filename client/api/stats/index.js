import { recordHeartbeat, recordLeave, getStatsSnapshot } from '../_lib/tracker.js';

function parseBody(req) {
  if (!req.body) return {};
  if (typeof req.body === 'object') return req.body;
  try {
    return JSON.parse(req.body);
  } catch {
    return {};
  }
}

export default async function handler(req, res) {
  // CORS configuration
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }

  try {
    if (req.method === 'POST') {
      const body = parseBody(req);
      if (body.action === 'leave' || req.url?.includes('/leave')) {
        const sessionId = body.sessionId || req.query?.sessionId;
        const result = await recordLeave({ sessionId });
        return res.status(200).json(result);
      }

      const stats = await recordHeartbeat({
        sessionId: body.sessionId || req.query?.sessionId,
        visitorId: body.visitorId || req.query?.visitorId,
      });
      return res.status(200).json(stats);
    }

    if (req.method === 'GET') {
      const visitorId = req.query?.visitorId;
      const sessionId = req.query?.sessionId;

      if (sessionId || visitorId) {
        const stats = await recordHeartbeat({ sessionId, visitorId });
        return res.status(200).json(stats);
      }

      const stats = await getStatsSnapshot();
      return res.status(200).json(stats);
    }

    return res.status(405).json({ error: 'Method not allowed' });
  } catch (err) {
    console.error('[Tracker API Error]:', err);
    return res.status(500).json({ error: 'Internal server error', message: err.message });
  }
}
