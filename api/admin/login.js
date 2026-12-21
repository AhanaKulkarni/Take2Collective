const { verifyCredentials, getAdminEmail, setSessionCookie } = require('../_lib/auth');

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
  const email = body && body.email ? body.email : '';
  const password = body && body.password ? body.password : '';
  if (!verifyCredentials(email, password)) {
    res.statusCode = 401;
    return res.end(JSON.stringify({ ok: false, error: 'Invalid administrator email or password.' }));
  }
  const adminEmail = getAdminEmail();
  setSessionCookie(res, adminEmail);
  res.statusCode = 200;
  return res.end(JSON.stringify({ ok: true, email: adminEmail }));
};
