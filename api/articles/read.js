const { getAdminSession } = require('../_lib/auth');
const { recordArticleEvent } = require('../_lib/store');

module.exports = async function handler(req, res) {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') {
    res.statusCode = 405;
    return res.end(JSON.stringify({ ok: false, error: 'Method not allowed' }));
  }
  let body = req.body;
  if (typeof body === 'string') {
    try { body = JSON.parse(body || '{}'); } catch { body = {}; }
  }
  const slug = body && body.slug ? body.slug : '';
  if (!slug) {
    res.statusCode = 400;
    return res.end(JSON.stringify({ ok: false, error: 'Missing article slug.' }));
  }
  if (getAdminSession(req)) {
    res.statusCode = 200;
    return res.end(JSON.stringify({ ok: true, recorded: false, reason: 'admin_session' }));
  }
  const result = await recordArticleEvent({
    type: 'read',
    slug,
    visitorId: body.visitorId || 'anon',
    language: body.language || 'en',
    collection: body.collection || '',
    durationMs: body.durationMs || 0,
    scrollDepth: body.scrollDepth || 0,
    userAgent: req.headers ? req.headers['user-agent'] : ''
  });
  res.statusCode = 200;
  return res.end(JSON.stringify({ ok: true, recorded: result.recorded }));
};
