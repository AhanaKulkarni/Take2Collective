const { getAdminSession } = require('../_lib/auth');

module.exports = async function handler(req, res) {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  const session = getAdminSession(req);
  if (!session) {
    res.statusCode = 401;
    return res.end(JSON.stringify({ ok: false, authenticated: false }));
  }
  res.statusCode = 200;
  return res.end(JSON.stringify({ ok: true, authenticated: true, email: session.email }));
};
