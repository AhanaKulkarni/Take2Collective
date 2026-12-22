const { getPublishedTestimonials } = require('../_lib/store');

module.exports = async function handler(req, res) {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'GET') {
    res.statusCode = 405;
    return res.end(JSON.stringify({ ok: false, error: 'Method not allowed' }));
  }
  try {
    const category = req.query && req.query.category ? String(req.query.category).trim() : '';
    const testimonials = await getPublishedTestimonials(category);
    res.statusCode = 200;
    return res.end(JSON.stringify({ ok: true, testimonials }));
  } catch (err) {
    res.statusCode = 500;
    return res.end(JSON.stringify({ ok: false, error: 'Unable to load testimonials.' }));
  }
};
