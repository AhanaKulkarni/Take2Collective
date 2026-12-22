const http = require('http');
const fs = require('fs');
const path = require('path');
const { URL } = require('url');

const routes = {
  '/api/newsletter/subscribe': require('./api/newsletter/subscribe'),
  '/api/articles/view': require('./api/articles/view'),
  '/api/articles/read': require('./api/articles/read'),
  '/api/articles/public': require('./api/articles/public'),
  '/api/images': require('./api/images'),
  '/api/admin/login': require('./api/admin/login'),
  '/api/admin/logout': require('./api/admin/logout'),
  '/api/admin/session': require('./api/admin/session'),
  '/api/admin/articles': require('./api/admin/articles'),
  '/api/admin/images': require('./api/admin/images'),
  '/api/admin/analytics': require('./api/admin/analytics'),
  '/api/testimonials/public': require('./api/testimonials/public'),
  '/api/admin/testimonials': require('./api/admin/testimonials')
};

const ROOT = __dirname;
const PORT = Number(process.env.PORT || 8000);

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.pdf': 'application/pdf',
  '.ico': 'image/x-icon'
};

function readBody(req) {
  return new Promise((resolve) => {
    const chunks = [];
    req.on('data', c => chunks.push(c));
    req.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')));
  });
}

const server = http.createServer(async (req, res) => {
  const urlObj = new URL(req.url, `http://127.0.0.1:${PORT}`);
  const pathname = decodeURIComponent(urlObj.pathname);

  if (routes[pathname]) {
    req.query = Object.fromEntries(urlObj.searchParams.entries());
    req.body = (req.method === 'POST' || req.method === 'PUT' || req.method === 'DELETE')
      ? await readBody(req)
      : undefined;
    return routes[pathname](req, res);
  }

  let relPath = pathname === '/' ? '/index.html' : pathname;
  let fullPath = path.normalize(path.join(ROOT, relPath));
  if (!fullPath.startsWith(ROOT)) {
    res.statusCode = 403;
    return res.end('Forbidden');
  }

  if (!fs.existsSync(fullPath) || fs.statSync(fullPath).isDirectory()) {
    if (fs.existsSync(`${fullPath}.html`)) {
      fullPath = `${fullPath}.html`;
    } else if (fs.existsSync(path.join(fullPath, 'index.html'))) {
      fullPath = path.join(fullPath, 'index.html');
    } else {
      res.statusCode = 404;
      return res.end('Not found');
    }
  }

  const ext = path.extname(fullPath).toLowerCase();
  res.setHeader('Content-Type', MIME[ext] || 'application/octet-stream');
  if (['.html', '.css', '.js', '.json'].includes(ext)) {
    res.setHeader('Cache-Control', 'no-store');
  }
  fs.createReadStream(fullPath).pipe(res);
});

server.listen(PORT, '127.0.0.1', () => {
  console.log(`Take2Collective server listening on http://127.0.0.1:${PORT}`);
});
