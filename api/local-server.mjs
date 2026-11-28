import http from 'node:http';
import { handleRegistration } from './register-handler.mjs';

const server = http.createServer((req, res) => {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Access-Control-Allow-Origin', 'http://localhost:5173');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');

  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    return res.end();
  }
  if (req.url === '/api/health' && req.method === 'GET') {
    res.writeHead(200);
    return res.end(JSON.stringify({ ok: true }));
  }
  if (req.url !== '/api/register') {
    res.writeHead(404);
    return res.end(JSON.stringify({ error: 'NOT_FOUND' }));
  }
  if (req.method !== 'POST') {
    res.writeHead(405);
    return res.end(JSON.stringify({ error: 'METHOD_NOT_ALLOWED' }));
  }

  let rawBody = '';
  req.on('data', (chunk) => {
    rawBody += chunk;
    if (rawBody.length > 16384) {
      res.writeHead(413);
      res.end(JSON.stringify({ success: false, error: 'PAYLOAD_TOO_LARGE' }));
      req.destroy();
    }
  });
  req.on('end', () => {
    let body;
    try {
      body = JSON.parse(rawBody);
    } catch {
      res.writeHead(400);
      return res.end(JSON.stringify({ success: false, error: 'MALFORMED_JSON' }));
    }
    const result = handleRegistration(body);
    res.writeHead(result.status);
    return res.end(JSON.stringify(result.body));
  });
});

server.listen(4174, '127.0.0.1', () => {
  console.log('Nexa registration API listening at http://127.0.0.1:4174');
});
