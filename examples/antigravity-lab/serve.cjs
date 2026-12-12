const http = require('node:http');
const { readFile } = require('node:fs/promises');
const { join } = require('node:path');

const assets = new Map([
  ['/', ['index.html', 'text/html']],
  ['/index.html', ['index.html', 'text/html']],
  ['/style.css', ['style.css', 'text/css']],
  ['/app.mjs', ['app.mjs', 'text/javascript']],
  ['/seats.mjs', ['seats.mjs', 'text/javascript']],
]);

http.createServer(async (request, response) => {
  if (request.url === '/favicon.ico') return response.writeHead(204).end();
  const asset = assets.get(request.url);
  if (!asset || request.method !== 'GET') return response.writeHead(404).end();
  try {
    const body = await readFile(join(__dirname, asset[0]));
    response.writeHead(200, { 'Content-Type': asset[1] + '; charset=utf-8', 'Cache-Control': 'no-store' });
    response.end(body);
  } catch (error) {
    console.error(error.message);
    response.writeHead(500).end('Cannot read practice file');
  }
}).listen(4173, '127.0.0.1', () => console.log('http://127.0.0.1:4173/'));
