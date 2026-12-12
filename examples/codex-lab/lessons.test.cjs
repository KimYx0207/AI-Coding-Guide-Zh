const test = require('node:test');
const assert = require('node:assert/strict');
const { spawnSync } = require('node:child_process');
const { join } = require('node:path');
const pick = require('./classroom/pick.cjs');
const { readTime, locate, harbor } = require('./harbor/chapters.js');

function run(folder, args) {
  const env = { ...process.env };
  delete env.NODE_TEST_CONTEXT;
  return spawnSync(process.execPath, args, {
    cwd: join(__dirname, folder), env, encoding: 'utf8'
  });
}

test('CX-03 原题有三种导出顺序不符且不会改写原报名表', () => {
  const result = run('classroom', ['replay.cjs']);
  assert.equal(result.status, 1, result.stderr);
  assert.match(result.stdout, /与报名规则一致 3\/6/);
  const rows = [11, 2, 30].map(id => ({ id, time: '10:05' }));
  assert.deepEqual(pick(rows), [11, 2]);
  assert.deepEqual(rows.map(row => row.id), [11, 2, 30]);
  const mixed = [{ id: 42, time: '10:06' }, ...rows];
  assert.deepEqual(pick(mixed), [11, 2]);
  assert.deepEqual(mixed.map(row => row.id), [42, 11, 2, 30]);
});

test('CX-06 与 CX-08 区分目录差异、记录一致和参照表冲突', () => {
  const check = (first, second) => run('catalog', ['catalog-proof/scripts/compare.cjs', first, second]);
  const wrong = check('listed.txt', 'approved.txt');
  assert.equal(wrong.status, 2, wrong.stderr);
  assert.deepEqual(wrong.stdout.trim().split(/\r?\n/), [
    'S02 目录第 2 行标题不符，签发第 2 行为「老街新声」',
    'S02 重复，目录第 2、3 行',
    'S06 目录第 5 行未见签发记录',
    'S03 目录漏列，见签发第 3 行'
  ]);
  const ok = check('approved.txt', 'approved.txt');
  assert.equal(ok.status, 0, ok.stderr);
  assert.match(ok.stdout, /节目目录与签发清单一致/);
  const conflict = check('approved.txt', 'listed.txt');
  assert.equal(conflict.status, 1);
  assert.match(conflict.stderr, /签发清单有重复编号 S02/);
});

test('CX-15 原始章节定位只在后五章的第一秒选错', () => {
  const wrong = [];
  for (let second = 0; second < harbor.duration; second++) {
    const expected = harbor.marks.findLastIndex(([start]) => start <= second);
    if (locate(harbor, second) !== expected) wrong.push(second);
  }
  assert.deepEqual(wrong, [37, 60, 113, 125, 162]);
  assert.equal(readTime('01:00'), 60);
  assert.equal(readTime('01:60'), null);
  assert.equal(locate(harbor, 183), -1);
});

test('CX-15 学员拿到的两套题会在指定用例失败，保留其余检查', () => {
  for (const [file, passes, failures, evidence] of [
    ['chapters', 9, 3, ['00:37', '01:00', '02:42']],
    ['short', 2, 1, ['预告片每一秒']]
  ]) {
    const result = run('harbor', ['--test', '--test-reporter=tap', file + '.check.cjs']);
    assert.equal(result.status, 1, result.stderr);
    assert.match(result.stdout, new RegExp('# pass ' + passes + '\\b'));
    assert.match(result.stdout, new RegExp('# fail ' + failures + '\\b'));
    for (const name of evidence) assert.match(result.stdout, new RegExp('not ok [0-9]+ - ' + name));
  }
});
