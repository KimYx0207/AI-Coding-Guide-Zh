const test = require('node:test');
const assert = require('node:assert/strict');
const { spawnSync } = require('node:child_process');

function check(input) {
  return spawnSync(process.execPath, ['report.cjs'], { cwd: __dirname, encoding: 'utf8', input });
}

const correct = { requests: 6, accepted: 2, seats: 5 };
function answer(data, status = 'SUCCESS') {
  return JSON.stringify({ status, structured_output: data });
}

test('逐项核实旧流水，不把申请张数或修复后张数当成实际售出', () => {
  const run = check(answer(correct));
  assert.equal(run.status, 0, run.stderr);
  assert.match(run.stdout, /6 笔申请，接受 2 笔，共 5 张/);
  for (const seats of [11, 7, '5']) {
    const wrong = check(answer({ ...correct, seats }));
    assert.equal(wrong.status, 1);
    assert.match(wrong.stderr, /seats/);
  }
});

test('请求失败、字段缺失或输出损坏时不给出通过结果', () => {
  for (const input of [answer(correct, 'ERROR'), '{"status":"SUCCESS"}', answer({ seats: 5 }), 'bad', '']) {
    const run = check(input);
    assert.equal(run.status, 1);
    assert.equal(run.stdout, '');
    assert.doesNotMatch(run.stderr, /MODULE_NOT_FOUND/);
  }
});
