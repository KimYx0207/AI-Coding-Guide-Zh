const assert = require('node:assert/strict');
const { test } = require('node:test');
const { createGame, move, cell, chart } = require('./island.js');
const { makeBall, advance, makeScore, receive, predict, pegs, width, height, radius } = require('./bounce.js');
const { createServer } = require('./server.cjs');

function sail(route, state = createGame()) {
  for (const key of route) move(state, key);
  return state;
}

test('岛屿、航道边界和回头路不会多算步数或重复点灯', () => {
  const state = sail('L');
  assert.equal(cell(state), 'B6');
  assert.equal(state.steps, 0);
  sail('UUUDU', state);
  assert.deepEqual([cell(state), state.lights.size, state.steps], ['B4', 1, 4]);
  sail('LL', state);
  assert.equal(cell(state), 'A4');
  assert.equal(state.steps, 5);
});

test('提前靠岸不算通关，三盏灯齐了才锁定终点，重玩只有初始状态', () => {
  const early = sail('RRRURRUUUU');
  assert.equal(cell(early), 'G2');
  assert.equal(early.done, false);
  const win = sail('UUDDRRRURRUUULRU');
  assert.deepEqual([...win.lights], ['B4', 'E6', 'F2']);
  assert.deepEqual([cell(win), win.lights.size, win.steps, win.done], ['G1', 3, 16, true]);
  sail('D', win);
  assert.equal(cell(win), 'G1');
  assert.equal(createGame().lights.size, 0);
  assert.equal(chart.join('').split('*').length - 1, 3);
});

function runRound(round) {
  const ball = makeBall(round);
  let impacts = 0;
  for (let i = 0; i < 2400; i++) {
    advance(ball);
    assert.ok(ball.x >= radius - 0.001 && ball.x <= width - radius + 0.001);
    assert.ok(Number.isFinite(ball.y) && ball.y >= radius && ball.y <= height + radius);
    if (ball.bounces) impacts = ball.bounces;
    if (ball.lane !== null) return [ball.lane, impacts, i + 1];
  }
  assert.fail('弹珠未在 20 秒内落下');
}

test('固定步长下同一轮可重放，三个落点都能到达，不会穿过钉子或卡死', () => {
  assert.ok(pegs.length > 10);
  const lanes = new Set();
  for (let round = 1; round <= 80; round++) {
    const first = runRound(round);
    assert.deepEqual(runRound(round), first);
    assert.ok(first[1] >= 1);
    lanes.add(first[0]);
  }
  assert.deepEqual([...lanes].sort(), [0, 1, 2]);
});

test('正对钉心且水平速度很小时也能完成本轮', () => {
  const straight = makeBall(1);
  straight.x = width / 2;
  straight.vx = 0;
  for (let i = 0; i < 2400; i++) advance(straight);
  assert.notEqual(straight.lane, null);
});

test('同一轮只计一次，旧包与重复包不能改分，错过截止线不可补选', () => {
  const score = makeScore();
  const start = { round: 7, tick: 1, lane: null, y: 20 };
  const end = { round: 7, tick: 580, lane: 2, y: height };
  assert.equal(predict(score, 0), false);
  assert.equal(receive(score, start), true);
  assert.equal(predict(score, 2), true);
  assert.equal(predict(score, 1), false);
  assert.equal(receive(score, end), true);
  for (const old of [end, start, { ...end, tick: 581 }, { ...end, round: 6 }]) {
    assert.equal(receive(score, old), false);
  }
  assert.deepEqual([score.correct, score.attempts], [1, 1]);
  receive(score, { ...start, round: 8, y: height / 2 });
  assert.equal(predict(score, 1), false);
  receive(score, { ...start, round: 8, tick: 50, bounces: 1, y: 87 });
  assert.equal(predict(score, 1), false);
  receive(score, { ...end, round: 8 });
  assert.equal(score.attempts, 1);
  receive(score, { ...start, round: 9 });
  predict(score, 0);
  receive(score, { ...start, round: 10 });
  assert.equal(score.attempts, 1);
  assert.equal(score.pick, null);
});

test('本机页面和实时数据可打开，断开后的新连接继续同一台弹珠机', async t => {
  const server = createServer();
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  t.after(() => { server.closeAllConnections(); server.close(); });
  const url = 'http://127.0.0.1:' + server.address().port;
  const page = await fetch(url);
  assert.equal(page.status, 200);
  assert.match(await page.text(), /弹珠/);
  assert.equal((await fetch(url + '/missing')).status, 404);
  async function frame() {
    const stream = await fetch(url + '/events', { signal: AbortSignal.timeout(5000) });
    assert.match(stream.headers.get('content-type'), /text\/event-stream/);
    const reader = stream.body.getReader();
    let text = '';
    try {
      while (!text.includes('\n\n')) {
        const { done, value } = await reader.read();
        assert.equal(done, false);
        text += new TextDecoder().decode(value);
      }
    } finally {
      await reader.cancel();
    }
    return JSON.parse(text.match(/^data: (.+)$/m)[1]);
  }
  const a = await frame();
  await new Promise(resolve => setTimeout(resolve, 80));
  const b = await frame();
  assert.ok(b.round > a.round || (b.round === a.round && b.tick >= a.tick));
  assert.ok(Number.isFinite(b.x) && Number.isFinite(b.y));
});
