const assert = require('node:assert/strict');
const test = require('node:test');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { spawnSync } = require('node:child_process');

const sample = JSON.parse(readFileSync(join(__dirname, 'sample.json'), 'utf8'));

function check(envelope) {
  return spawnSync(process.execPath, ['review.cjs'], {
    cwd: __dirname, encoding: 'utf8', input: JSON.stringify(envelope)
  });
}

test('可以核对乱序结果，按原材料顺序交接', () => {
  const copy = structuredClone(sample);
  copy.structured_output.items.reverse();
  const run = check(copy);
  assert.equal(run.status, 0, run.stderr);
  assert.match(run.stdout, /P11.*待补.*\nP12.*可交.*\nP13.*待核.*\nP14.*待补/);
});

test('总数正确也要核对每个编号、结论和证据', () => {
  for (const change of [
    items => items.pop(),
    items => { items[3].id = 'P11'; },
    items => { items[1].id = 'P99'; },
    items => { items[2].quote = '权限已批准'; },
    items => { items[0].quote = 'P11'; },
    items => { items[1].quote = items[0].quote; },
    items => { [items[0].state, items[1].state] = [items[1].state, items[0].state]; },
  ]) {
    const copy = structuredClone(sample);
    change(copy.structured_output.items);
    const run = check(copy);
    assert.equal(run.status, 1);
    assert.match(run.stderr, /材料|编号|缺少|依据|结论/);
    assert.equal(run.stdout, '');
  }
});

test('不能把错误响应、旧格式或缺少结构化字段的输出当作可交接的答案', () => {
  for (const input of [null, {}, { ...sample, is_error: true }, { ...sample, subtype: 'error_max_turns' },
    { ...sample, type: 'assistant' }, { ...sample, structured_output: null }, { ...sample, structured_output: { items: [null] } }]) {
    const run = check(input);
    assert.equal(run.status, 1);
    assert.match(run.stderr, /回执|编号|结果/);
    assert.equal(run.stdout, '');
  }
});
