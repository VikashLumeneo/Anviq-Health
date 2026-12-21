/**
 * Server for the ANVIQ website.
 *   npm install         (first time only)
 *   npm run build       → builds the React site into dist/
 *   npm start           → http://localhost:4545  (website + form backend)
 *
 * While developing, `npm run dev` alone is enough: Vite runs the same /api routes itself
 * (see vite.config.mjs), so you don't need a second terminal.
 */
const http = require('http');
const fs = require('fs');
const path = require('path');

require('./lib/env')(__dirname);

const { smtpConfigured, TO_EMAIL, SMTP_USER } = require('./lib/mailer');

const API = require('./lib/api-routes');

const ROOT = path.join(__dirname, 'dist');
const PORT = Number(process.env.PORT || 4545); // own port, so it doesn't clash with other apps on 3000
const TYPES = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.json': 'application/json',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.gif': 'image/gif',
  '.webp': 'image/webp', '.ico': 'image/x-icon', '.woff': 'font/woff', '.woff2': 'font/woff2',
};

function send(res, file) {
  fs.readFile(file, (err, buf) => {
    if (err) { res.statusCode = 404; return res.end('Not found'); }
    res.setHeader('Content-Type', TYPES[path.extname(file).toLowerCase()] || 'application/octet-stream');
    // built files have a hash in their name → cache them; index.html must always be fresh
    res.setHeader('Cache-Control', file.includes(`${path.sep}assets${path.sep}`) ? 'public, max-age=31536000' : 'no-store');
    return res.end(buf);
  });
}

http.createServer((req, res) => {
  const url = decodeURIComponent((req.url || '/').split('?')[0]);

  if (API[url]) return API[url](req, res);

  const file = path.normalize(path.join(ROOT, url));
  if (!file.startsWith(ROOT)) { res.statusCode = 403; return res.end('Forbidden'); }

  return fs.stat(file, (err, st) => {
    if (!err && st.isFile()) return send(res, file);
    // every other path (/scribe, /pricing …) is a React page → index.html
    return send(res, path.join(ROOT, 'index.html'));
  });
}).listen(PORT, () => {
  console.log(`\nANVIQ website running at http://localhost:${PORT}`);
  if (!fs.existsSync(path.join(ROOT, 'index.html'))) console.log('⚠  No build found — run "npm run build" first.');
  console.log(`Form emails go to: ${TO_EMAIL}`);
  if (!smtpConfigured()) console.log('⚠  SMTP_PASS missing in .env — emails will be printed here, not sent.');
  else console.log(`Sending with Gmail account: ${SMTP_USER}`);
});
