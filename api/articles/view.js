const { requireAdmin, getAdminSession } = require('../_lib/auth');
const { getArticleViews, incrementArticleViews } = require('../_lib/store');

module.exports = async function handler(req, res) {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');

  if (req.method === 'OPTIONS') {
    res.statusCode = 204;
    return res.end();
  }

  try {
    if (req.method === 'GET') {
      if (!requireAdmin(req, res)) return;
      const slug = (req.query && req.query.slug) || '';
      if (!slug) {
        res.statusCode = 400;
        return res.end(JSON.stringify({ ok: false, error: 'Missing article slug.' }));
      }
      const views = await getArticleViews(slug);
      res.statusCode = 200;
      return res.end(JSON.stringify({ ok: true, slug, views }));
    }

    if (req.method === 'POST') {
      let body = req.body;
      if (typeof body === 'string') {
        body = JSON.parse(body || '{}');
      }
      const slug = (body && body.slug) || (req.query && req.query.slug) || '';
      if (!slug) {
        res.statusCode = 400;
        return res.end(JSON.stringify({ ok: false, error: 'Missing article slug.' }));
      }
      if (getAdminSession(req)) {
        res.statusCode = 200;
        return res.end(JSON.stringify({ ok: true, slug, skipped: 'admin_session' }));
      }
      await incrementArticleViews(slug, {
        visitorId: body && body.visitorId ? body.visitorId : 'anon',
        language: body && body.language ? body.language : 'en',
        collection: body && body.collection ? body.collection : '',
        userAgent: req.headers ? req.headers['user-agent'] : ''
      });
      res.statusCode = 200;
      return res.end(JSON.stringify({ ok: true, slug }));
    }

    res.statusCode = 405;
    return res.end(JSON.stringify({ ok: false, error: 'Method not allowed' }));
  } catch (err) {
    res.statusCode = 500;
    return res.end(JSON.stringify({ ok: false, error: 'Unable to track article view.' }));
  }
};
