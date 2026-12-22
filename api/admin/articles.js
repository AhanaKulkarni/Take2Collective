const { requireAdmin } = require('../_lib/auth');
const { getAllArticles, saveArticle, deleteArticle } = require('../_lib/store');

module.exports = async function handler(req, res) {
  if (!requireAdmin(req, res)) return;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');

  let body = req.body;
  if (typeof body === 'string') {
    try { body = JSON.parse(body || '{}'); } catch { body = {}; }
  }

  try {
    if (req.method === 'GET') {
      res.statusCode = 200;
      return res.end(JSON.stringify({ ok: true, articles: await getAllArticles() }));
    }

    if (req.method === 'POST' || req.method === 'PUT') {
      const isUpdate = Boolean(body && body.id);
      if (!body || (!isUpdate && !body.title)) {
        res.statusCode = 400;
        return res.end(JSON.stringify({ ok: false, error: 'Article title is required.' }));
      }
      const article = await saveArticle(body);
      res.statusCode = req.method === 'POST' && !isUpdate ? 201 : 200;
      return res.end(JSON.stringify({ ok: true, article }));
    }

    if (req.method === 'DELETE') {
      const id = (req.query && req.query.id) || (body && body.id);
      if (!id || !(await deleteArticle(id))) {
        res.statusCode = 404;
        return res.end(JSON.stringify({ ok: false, error: 'Article not found.' }));
      }
      res.statusCode = 200;
      return res.end(JSON.stringify({ ok: true }));
    }

    res.statusCode = 405;
    return res.end(JSON.stringify({ ok: false, error: 'Method not allowed' }));
  } catch (err) {
    res.statusCode = 500;
    return res.end(JSON.stringify({ ok: false, error: err.message || 'Unable to process articles request.' }));
  }
};
