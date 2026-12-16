const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');

const origin = 'http://127.0.0.1:8765';
const editorOrigin = 'http://127.0.0.1:5500';
const assets = new Map([
  ['/', ['index.html', 'text/html; charset=utf-8']],
  ['/style.css', ['style.css', 'text/css; charset=utf-8']],
  ['/app.js', ['app.js', 'text/javascript; charset=utf-8']]
]);
let room = null;
let version = 0;

http.createServer(async (request, response) => {
  if (request.headers.host !== '127.0.0.1:8765') {
    response.writeHead(403).end();
    return;
  }
  const url = new URL(request.url, origin);
  const requestOrigin = request.headers.origin;
  response.setHeader('Cache-Control', 'no-store');
  if (url.pathname === '/room-state' && requestOrigin === editorOrigin) {
    response.setHeader('Access-Control-Allow-Origin', editorOrigin);
    response.setHeader('Vary', 'Origin');
    if (request.method === 'OPTIONS') {
      response.writeHead(204, {
        'Access-Control-Allow-Methods': 'POST',
        'Access-Control-Allow-Headers': 'Content-Type'
      }).end();
      return;
    }
  }
  if (request.method === 'GET' && url.pathname === '/room-state') {
    response.writeHead(200, { 'Content-Type': 'application/json' }).end(JSON.stringify({ version, room }));
  } else if (request.method === 'POST' && url.pathname === '/room-state' &&
    (requestOrigin === origin || requestOrigin === editorOrigin) &&
    request.headers['content-type'] === 'application/json') {
    try {
      let body = '';
      for await (const chunk of request) {
        body += chunk;
        if (body.length > 1_000_000) throw new Error('Payload too large');
      }
      room = JSON.parse(body);
      version += 1;
      response.writeHead(204).end();
    } catch {
      response.writeHead(400).end();
    }
  } else if (request.method === 'GET' && assets.has(url.pathname)) {
    const [file, type] = assets.get(url.pathname);
    response.writeHead(200, { 'Content-Type': type });
    fs.createReadStream(path.join(__dirname, file)).pipe(response);
  } else {
    response.writeHead(404).end();
  }
}).listen(8765, '127.0.0.1', () => console.log(origin));
