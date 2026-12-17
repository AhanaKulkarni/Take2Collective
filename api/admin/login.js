const { verifyPassword, setSessionCookie } = require('../_lib/auth');

module.exports = async function handler(req, res) {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') {
    res.statusCode = 405;
    return res.end(JSON.stringify({ ok: false, error: 'Method not allowed' }));
  }
  let body = req.body;
  if (typeof body === 'string') {
    try { body = JSON.parse(body || '{}'); } catch { body = {}; }
  }
  const password = body && body.password ? body.password : '';
  if (!verifyPassword(password)) {
    res.statusCode = 401;
    return res.end(JSON.stringify({ ok: false, error: 'Invalid administrator password.' }));
  }
  setSessionCookie(res, 'connectwithprachiti@gmail.com');
  res.statusCode = 200;
  return res.end(JSON.stringify({ ok: true, email: 'connectwithprachiti@gmail.com' }));
};
