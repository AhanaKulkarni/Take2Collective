const http = require('http');
const fs = require('fs');
const path = require('path');
const { URL } = require('url');

const subscribeHandler = require('./api/newsletter/subscribe');
const viewHandler = require('./api/articles/view');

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

  // API Routes
  if (pathname === '/api/newsletter/subscribe') {
    req.query = Object.fromEntries(urlObj.searchParams.entries());
    req.body = req.method === 'POST' ? await readBody(req) : undefined;
    return subscribeHandler(req, res);
  }

  if (pathname === '/api/articles/view') {
    req.query = Object.fromEntries(urlObj.searchParams.entries());
    req.body = req.method === 'POST' ? await readBody(req) : undefined;
    return viewHandler(req, res);
  }

  // Static file serving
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
