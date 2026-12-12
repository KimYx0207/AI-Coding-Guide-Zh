const test = require('node:test');
const assert = require('node:assert/strict');
const { spawnSync } = require('node:child_process');
const { join } = require('node:path');
const { readFileSync } = require('node:fs');
const showCount = require('./screening/showtime.cjs');

const cwd = join(__dirname, 'screening');

test('DS-04 原题在影片恰好放完时少算一场，包含讲解用的三个反例', () => {
  const wrong = [];
  for (let minutes = 0; minutes <= 90; minutes++) {
    let shows = 0;
    for (let end = 12; end <= minutes; end += 15) shows++;
    if (showCount(minutes) !== shows) wrong.push(minutes);
  }
  assert.deepEqual(wrong, [12, 13, 14, 27, 28, 29, 42, 43, 44, 57, 58, 59, 72, 73, 74, 87, 88, 89]);
  const env = { ...process.env };
  delete env.NODE_TEST_CONTEXT;
  const run = spawnSync(process.execPath, ['--test', '--test-reporter=tap', 'showtime.check.cjs'], { cwd, env, encoding: 'utf8' });
  assert.equal(run.status, 1, run.stderr);
  assert.match(run.stdout, /# pass 4\b/);
  assert.match(run.stdout, /# fail 3\b/);
  for (const minutes of [12, 27, 42]) {
    assert.match(run.stdout, new RegExp('not ok [0-9]+ - ' + minutes + ' 分钟'));
  }
});

test('DS-05 到 DS-07 的材料分别保留签发依据、改场理由和未完成交接', () => {
  const read = name => readFileSync(join(cwd, name + '.txt'), 'utf8');
  const plan = read('plan');
  assert.match(plan, /14:42/);
  assert.match(plan, /入口为东门.*仅凭纸质票/);
  assert.doesNotMatch(plan, /耳机/);
  assert.match(read('poster'), /南门.*截图[\s\S]*24 副耳机/);
  assert.match(read('changes'), /3 号确认单[\s\S]*14:40/);
  assert.match(read('desk'), /批次 A[\s\S]*尚未更换导览牌/);
});

test('DS-08 重复投递也会命中筛选，不能直接把行数当成评审次数', () => {
  const run = spawnSync(process.execPath, ['review-check.cjs'], { cwd, encoding: 'utf8' });
  assert.equal(run.status, 0, run.stderr);
  const lines = run.stdout.trim().split(/\r?\n/);
  assert.equal(lines.length, 10);
  assert.deepEqual(lines.filter(row => row.includes(' 命中 ')).map(row => row.split(' ')[0]), ['J2', 'J2', 'J7']);
  assert.match(lines[2], /重复投递/);
  assert.deepEqual(lines.slice(-2), ['命中 3 行，投递编号 2 个', '要核对的版本 21@A、22@C']);
});
