const { clearSessionCookie } = require('../_lib/auth');

module.exports = async function handler(req, res) {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  clearSessionCookie(res);
  res.statusCode = 200;
  return res.end(JSON.stringify({ ok: true }));
};
