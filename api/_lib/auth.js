const crypto = require('crypto');

const COOKIE_NAME = 'take2_admin_session';
const SESSION_TTL_MS = 1000 * 60 * 60 * 12; // 12 hours

function getSecret() {
  return process.env.TAKE2_SESSION_SECRET || 'take2-collective-local-dev-secret-change-in-prod';
}

function getAdminEmail() {
  return String(process.env.TAKE2_ADMIN_EMAIL || 'connectwithprachiti@gmail.com').trim().toLowerCase();
}

function getAdminPassword() {
  return process.env.TAKE2_ADMIN_PASSWORD || 'Take2Admin!2026';
}

function signPayload(payloadObj) {
  const data = Buffer.from(JSON.stringify(payloadObj)).toString('base64url');
  const sig = crypto.createHmac('sha256', getSecret()).update(data).digest('base64url');
  return `${data}.${sig}`;
}

function verifyToken(token) {
  if (!token || typeof token !== 'string' || !token.includes('.')) return null;
  const [data, sig] = token.split('.');
  const expected = crypto.createHmac('sha256', getSecret()).update(data).digest('base64url');
  const a = Buffer.from(sig);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;
  try {
    const parsed = JSON.parse(Buffer.from(data, 'base64url').toString('utf8'));
    if (!parsed || !parsed.exp || Date.now() > parsed.exp) return null;
    return parsed;
  } catch {
    return null;
  }
}

function parseCookies(req) {
  const header = req.headers && req.headers.cookie ? req.headers.cookie : '';
  const out = {};
  header.split(';').forEach(part => {
    const idx = part.indexOf('=');
    if (idx > 0) {
      const k = part.slice(0, idx).trim();
      const v = part.slice(idx + 1).trim();
      out[k] = decodeURIComponent(v);
    }
  });
  return out;
}

function getAdminSession(req) {
  const cookies = parseCookies(req);
  const token = cookies[COOKIE_NAME];
  return verifyToken(token);
}

function requireAdmin(req, res) {
  const session = getAdminSession(req);
  if (!session) {
    res.statusCode = 401;
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.end(JSON.stringify({ ok: false, error: 'Authentication required.' }));
    return null;
  }
  return session;
}

function setSessionCookie(res, adminEmail) {
  const token = signPayload({
    role: 'admin',
    email: adminEmail || 'connectwithprachiti@gmail.com',
    exp: Date.now() + SESSION_TTL_MS
  });
  const isProd = Boolean(process.env.VERCEL);
  const flags = [
    `${COOKIE_NAME}=${encodeURIComponent(token)}`,
    'Path=/',
    'HttpOnly',
    'SameSite=Lax',
    `Max-Age=${Math.floor(SESSION_TTL_MS / 1000)}`
  ];
  if (isProd) flags.push('Secure');
  res.setHeader('Set-Cookie', flags.join('; '));
}

function clearSessionCookie(res) {
  res.setHeader('Set-Cookie', `${COOKIE_NAME}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0`);
}

function verifyPassword(input) {
  const expected = getAdminPassword();
  const a = Buffer.from(String(input || ''));
  const b = Buffer.from(String(expected));
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

function verifyCredentials(email, password) {
  const expectedEmail = getAdminEmail();
  const providedEmail = String(email || '').trim().toLowerCase();
  if (providedEmail && providedEmail !== expectedEmail) return false;
  return verifyPassword(password);
}

module.exports = {
  getAdminEmail,
  getAdminSession,
  requireAdmin,
  setSessionCookie,
  clearSessionCookie,
  verifyPassword,
  verifyCredentials
};
