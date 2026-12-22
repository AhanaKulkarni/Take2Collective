const { requireAdmin } = require('./_lib/auth');
const {
  getPublishedTestimonials,
  getAllTestimonials,
  saveTestimonial,
  deleteTestimonial
} = require('./_lib/store');

module.exports = async function handler(req, res) {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');

  let body = req.body;
  if (typeof body === 'string') {
    try { body = JSON.parse(body || '{}'); } catch { body = {}; }
  }

  try {
    if (req.method === 'GET') {
      const isAdmin = req.query && (req.query.admin === '1' || req.query.admin === 'true');
      if (isAdmin) {
        if (!requireAdmin(req, res)) return;
        res.statusCode = 200;
        return res.end(JSON.stringify({ ok: true, testimonials: await getAllTestimonials() }));
      }
      const category = req.query && req.query.category ? String(req.query.category).trim() : '';
      res.statusCode = 200;
      return res.end(JSON.stringify({ ok: true, testimonials: await getPublishedTestimonials(category) }));
    }

    if (!requireAdmin(req, res)) return;

    if (req.method === 'POST' || req.method === 'PUT') {
      const isUpdate = Boolean(body && body.id);
      if (!body || (!isUpdate && !body.quote)) {
        res.statusCode = 400;
        return res.end(JSON.stringify({ ok: false, error: 'Feedback quote is required.' }));
      }
      const testimonial = await saveTestimonial(body);
      res.statusCode = req.method === 'POST' && !isUpdate ? 201 : 200;
      return res.end(JSON.stringify({ ok: true, testimonial }));
    }

    if (req.method === 'DELETE') {
      const id = (req.query && req.query.id) || (body && body.id);
      if (!id || !(await deleteTestimonial(id))) {
        res.statusCode = 404;
        return res.end(JSON.stringify({ ok: false, error: 'Testimonial not found.' }));
      }
      res.statusCode = 200;
      return res.end(JSON.stringify({ ok: true }));
    }

    res.statusCode = 405;
    return res.end(JSON.stringify({ ok: false, error: 'Method not allowed' }));
  } catch (err) {
    res.statusCode = 500;
    return res.end(JSON.stringify({ ok: false, error: err.message || 'Unable to process testimonials.' }));
  }
};
