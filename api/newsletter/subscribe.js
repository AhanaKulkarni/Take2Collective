const { addSubscriber } = require('../_lib/store');

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

module.exports = async function handler(req, res) {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');

  if (req.method === 'OPTIONS') {
    res.statusCode = 204;
    return res.end();
  }

  if (req.method !== 'POST') {
    res.statusCode = 405;
    return res.end(JSON.stringify({ ok: false, error: 'Method not allowed' }));
  }

  try {
    let body = req.body;
    if (typeof body === 'string') {
      body = JSON.parse(body || '{}');
    }
    if (!body || typeof body !== 'object') {
      body = {};
    }

    const email = String(body.email || '').trim().toLowerCase();
    const name = String(body.name || '').trim();
    const edition = String(body.edition || 'english').trim();
    const source = String(body.source || 'newsletter').trim();
    const consent = body.consent !== false;

    if (!EMAIL_RE.test(email)) {
      res.statusCode = 400;
      return res.end(JSON.stringify({
        ok: false,
        error: 'Please enter a valid email address.'
      }));
    }

    if (!consent) {
      res.statusCode = 400;
      return res.end(JSON.stringify({
        ok: false,
        error: 'Please confirm your consent to receive Take2 Collective newsletter updates.'
      }));
    }

    const result = await addSubscriber({ name, email, edition, source });
    res.statusCode = result.status === 'subscribed' ? 201 : 200;
    return res.end(JSON.stringify({
      ok: true,
      status: result.status,
      email: result.email,
      totalSubscribers: result.totalSubscribers,
      message: result.status === 'already_subscribed'
        ? 'You are already subscribed to Take2 Collective notes & perspectives.'
        : 'Thank you for subscribing. You are now on the Take2 Collective mailing list.'
    }));
  } catch (err) {
    res.statusCode = 500;
    return res.end(JSON.stringify({
      ok: false,
      error: 'Unable to save your subscription right now. Please try again.'
    }));
  }
};
