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
      const views = await incrementArticleViews(slug);
      res.statusCode = 200;
      return res.end(JSON.stringify({ ok: true, slug, views }));
    }

    res.statusCode = 405;
    return res.end(JSON.stringify({ ok: false, error: 'Method not allowed' }));
  } catch (err) {
    res.statusCode = 500;
    return res.end(JSON.stringify({ ok: false, error: 'Unable to track article view.' }));
  }
};
