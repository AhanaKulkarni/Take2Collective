const { getPublishedArticles } = require('../_lib/store');

module.exports = async function handler(req, res) {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'GET') {
    res.statusCode = 405;
    return res.end(JSON.stringify({ ok: false, error: 'Method not allowed' }));
  }
  try {
    const slug = req.query && req.query.slug ? String(req.query.slug).trim() : '';
    const articles = await getPublishedArticles();
    if (slug) {
      const found = articles.find(a => a.slug === slug);
      if (!found) {
        res.statusCode = 404;
        return res.end(JSON.stringify({ ok: false, error: 'Article not found.' }));
      }
      res.statusCode = 200;
      return res.end(JSON.stringify({ ok: true, article: found }));
    }
    res.statusCode = 200;
    return res.end(JSON.stringify({ ok: true, articles }));
  } catch (err) {
    res.statusCode = 500;
    return res.end(JSON.stringify({ ok: false, error: err.message || 'Unable to load articles.' }));
  }
};
