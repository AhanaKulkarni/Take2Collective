const { requireAdmin } = require('../_lib/auth');
const { getImages, saveImage, deleteImage } = require('../_lib/store');

module.exports = async function handler(req, res) {
  if (!requireAdmin(req, res)) return;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');

  let body = req.body;
  if (typeof body === 'string') {
    try { body = JSON.parse(body || '{}'); } catch { body = {}; }
  }

  if (req.method === 'GET') {
    res.statusCode = 200;
    return res.end(JSON.stringify({ ok: true, images: getImages() }));
  }

  if (req.method === 'POST') {
    if (!body || !body.dataUrl || !String(body.dataUrl).startsWith('data:image/')) {
      res.statusCode = 400;
      return res.end(JSON.stringify({ ok: false, error: 'Valid image dataUrl is required.' }));
    }
    const image = saveImage(body);
    res.statusCode = 201;
    return res.end(JSON.stringify({ ok: true, image }));
  }

  if (req.method === 'DELETE') {
    const id = (req.query && req.query.id) || (body && body.id);
    if (!id || !deleteImage(id)) {
      res.statusCode = 404;
      return res.end(JSON.stringify({ ok: false, error: 'Image not found.' }));
    }
    res.statusCode = 200;
    return res.end(JSON.stringify({ ok: true }));
  }

  res.statusCode = 405;
  return res.end(JSON.stringify({ ok: false, error: 'Method not allowed' }));
};
