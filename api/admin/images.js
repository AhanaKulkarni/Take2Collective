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

  try {
    if (req.method === 'GET') {
      res.statusCode = 200;
      return res.end(JSON.stringify({ ok: true, images: await getImages() }));
    }

    if (req.method === 'POST') {
      const dataUrl = body && body.dataUrl ? String(body.dataUrl) : '';
      const isAllowed = /^data:(image\/(png|jpe?g|webp|gif)|application\/pdf);base64,/i.test(dataUrl);
      if (!isAllowed) {
        res.statusCode = 400;
        return res.end(JSON.stringify({ ok: false, error: 'Upload a valid PNG, JPG, WebP, GIF image or PDF file.' }));
      }
      if (dataUrl.length > 12 * 1024 * 1024) {
        res.statusCode = 413;
        return res.end(JSON.stringify({ ok: false, error: 'File is too large (max ~8 MB).' }));
      }
      const image = await saveImage(body);
      res.statusCode = 201;
      return res.end(JSON.stringify({ ok: true, image }));
    }

    if (req.method === 'DELETE') {
      const id = (req.query && req.query.id) || (body && body.id);
      if (!id || !(await deleteImage(id))) {
        res.statusCode = 404;
        return res.end(JSON.stringify({ ok: false, error: 'Image not found.' }));
      }
      res.statusCode = 200;
      return res.end(JSON.stringify({ ok: true }));
    }

    res.statusCode = 405;
    return res.end(JSON.stringify({ ok: false, error: 'Method not allowed' }));
  } catch (err) {
    res.statusCode = 500;
    return res.end(JSON.stringify({ ok: false, error: err.message || 'Unable to process media request.' }));
  }
};
