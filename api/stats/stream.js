import { recordHeartbeat, recordLeave, getStatsSnapshot } from '../_lib/tracker.js';

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }

  const visitorId = req.query?.visitorId;
  const sessionId = req.query?.sessionId;

  // Set SSE Headers
  res.writeHead(200, {
    'Content-Type': 'text/event-stream',
    'Cache-Control': 'no-cache, no-transform',
    'Connection': 'keep-alive',
  });

  try {
    const initialStats = await recordHeartbeat({ sessionId, visitorId });
    res.write(`data: ${JSON.stringify(initialStats)}\n\n`);

    // Keep alive ping interval
    const pingInterval = setInterval(async () => {
      try {
        const fresh = await getStatsSnapshot();
        res.write(`data: ${JSON.stringify(fresh)}\n\n`);
      } catch {
        clearInterval(pingInterval);
      }
    }, 5000);

    const cleanup = async () => {
      clearInterval(pingInterval);
      if (sessionId) {
        await recordLeave({ sessionId });
      }
    };

    req.on('close', cleanup);
    res.on('close', cleanup);
  } catch {
    res.end();
  }
}
