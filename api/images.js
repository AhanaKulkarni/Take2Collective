const { getImageById } = require('./_lib/store');

module.exports = async function handler(req, res) {
  const id = req.query && req.query.id ? String(req.query.id).trim() : '';
  if (!id) {
    res.statusCode = 400;
    return res.end('Missing image id');
  }
  const img = await getImageById(id);
  if (!img || !img.dataUrl) {
    res.statusCode = 404;
    return res.end('Image not found');
  }
  const match = /^data:([^;]+);base64,(.+)$/.exec(img.dataUrl);
  if (!match) {
    res.statusCode = 500;
    return res.end('Invalid image data');
  }
  const mime = match[1];
  const buf = Buffer.from(match[2], 'base64');
  res.setHeader('Content-Type', mime);
  res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
  res.statusCode = 200;
  return res.end(buf);
};
