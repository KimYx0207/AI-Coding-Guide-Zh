const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const { makeBall, advance } = require('./bounce.js');

function createServer() {
  const assets = new Map([
    ['/', ['bounce.html', 'text/html']],
    ['/bounce.js', ['bounce.js', 'text/javascript']],
    ['/panel.css', ['panel.css', 'text/css']]
  ]);
  const listeners = new Set();
  let ball = makeBall(1);
  let hold = 0;
  const snapshot = () => 'data: ' + JSON.stringify(ball) + '\n\n';
  const server = http.createServer((req, res) => {
    if (req.url === '/events') {
      res.writeHead(200, { 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-store' });
      res.write(snapshot());
      listeners.add(res);
      res.on('close', () => listeners.delete(res));
      return;
    }
    const file = assets.get(req.url);
    if (!file) return res.writeHead(404).end();
    res.setHeader('Content-Type', file[1] + '; charset=utf-8');
    fs.createReadStream(path.join(__dirname, file[0])).on('error', () => res.writeHead(500).end()).pipe(res);
  });
  let timer;
  server.on('listening', () => {
    timer = setInterval(() => {
      if (ball.lane === null) {
        for (let i = 0; i < 4; i++) advance(ball);
      } else if (++hold >= 54) {
        ball = makeBall(ball.round + 1);
        hold = 0;
      }
      const frame = snapshot();
      for (const client of listeners) {
        if (!client.writableNeedDrain) client.write(frame);
      }
    }, 1000 / 30);
  });
  server.on('close', () => clearInterval(timer));
  return server;
}

if (require.main === module) {
  const server = createServer();
  server.listen(Number(process.env.PORT || 4186), '127.0.0.1', () => {
    console.log('打开 http://127.0.0.1:' + server.address().port + '/  按 Ctrl+C 结束');
  });
}
module.exports = { createServer };
