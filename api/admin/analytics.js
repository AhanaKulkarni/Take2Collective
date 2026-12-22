const { requireAdmin } = require('../_lib/auth');
const { getAnalyticsSummary } = require('../_lib/store');

module.exports = async function handler(req, res) {
  if (!requireAdmin(req, res)) return;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'GET') {
    res.statusCode = 405;
    return res.end(JSON.stringify({ ok: false, error: 'Method not allowed' }));
  }
  try {
    res.statusCode = 200;
    return res.end(JSON.stringify({ ok: true, analytics: await getAnalyticsSummary() }));
  } catch (err) {
    res.statusCode = 500;
    return res.end(JSON.stringify({ ok: false, error: err.message || 'Unable to load analytics.' }));
  }
};
