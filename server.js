const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 3000;

// Load dataset once at startup
const dataPath = path.join(__dirname, 'data', 'pincodes.json');
let pincodes = [];
try {
  pincodes = JSON.parse(fs.readFileSync(dataPath, 'utf-8'));
} catch (err) {
  console.error('Failed to load pincodes.json', err);
}

const MIME_TYPES = {
  '.html': 'text/html',
  '.css': 'text/css',
  '.js': 'application/javascript',
  '.json': 'application/json',
};

function sendJSON(res, statusCode, data) {
  res.writeHead(statusCode, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(data));
}

function serveStatic(req, res) {
  let filePath = req.url === '/' ? '/index.html' : req.url;
  filePath = path.join(__dirname, 'public', filePath);

  fs.readFile(filePath, (err, content) => {
    if (err) {
      res.writeHead(404, { 'Content-Type': 'text/plain' });
      res.end('404 Not Found');
      return;
    }
    const ext = path.extname(filePath);
    res.writeHead(200, { 'Content-Type': MIME_TYPES[ext] || 'application/octet-stream' });
    res.end(content);
  });
}

const server = http.createServer((req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);

  // ---- API ROUTES ----
  if (url.pathname === '/api/pincode' && req.method === 'GET') {
    const code = (url.searchParams.get('code') || '').trim();
    if (!code) return sendJSON(res, 400, { error: 'Please provide a "code" query parameter.' });

    const matches = pincodes.filter((p) => p.pincode === code);
    if (matches.length === 0) {
      return sendJSON(res, 404, { error: `No area found for pincode ${code}.` });
    }
    return sendJSON(res, 200, { query: code, results: matches });
  }

  if (url.pathname === '/api/search' && req.method === 'GET') {
    const q = (url.searchParams.get('area') || '').trim().toLowerCase();
    if (!q) return sendJSON(res, 400, { error: 'Please provide an "area" query parameter.' });

    const matches = pincodes.filter((p) => p.area.toLowerCase().includes(q));
    return sendJSON(res, 200, { query: q, count: matches.length, results: matches });
  }

  if (url.pathname === '/api/pincodes' && req.method === 'GET') {
    return sendJSON(res, 200, { count: pincodes.length, results: pincodes });
  }

  // ---- STATIC FRONTEND ----
  return serveStatic(req, res);
});

server.listen(PORT, () => {
  console.log(`Bangalore Pincode Explorer running at http://localhost:${PORT}`);
});
