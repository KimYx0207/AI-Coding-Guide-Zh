const { test } = require('node:test');
const assert = require('node:assert/strict');
const { review, sample } = require('./replay.cjs');

test('同批旧答卷不能通过，晚到的答复和重复结果都不能改变当前单据', () => {
  assert.deepEqual(review(sample, 'sat-2'), {
    status: '可复核', problems: [], estimate: '0.014', foreign: 1, repeated: 1
  });
  assert.equal(review(sample, 'sat-1').status, '待更正');
});

test('只有草稿、没有对应任务或只有错误结果时，费用也不能凭空写零', () => {
  assert.equal(review(sample.slice(0, 2), 'sat-2').status, '未完成');
  assert.equal(review(sample, 'sun').estimate, '未知');
  assert.equal(review([{ run: 'a', type: 'result', subtype: 'error' }], 'a').status, '失败');
  assert.equal(review([{ ...sample[2], is_error: true }], 'sat-2').status, '失败');
});

test('缺值与零费用分别显示，结果中缺少五项答卷不能标为可复核', () => {
  const end = sample[2];
  assert.equal(review([{ ...end, total_cost_usd: 0 }], 'sat-2').estimate, '0');
  assert.equal(review([{ ...end, total_cost_usd: null }], 'sat-2').estimate, '未知');
  assert.equal(review([{ ...end, structured_output: null }], 'sat-2').status, '待更正');
});

test('同次运行出现不一致的结束记录，暂不采信任何一份', () => {
  const end = sample[2];
  const out = review([end, { ...end, total_cost_usd: 0.08 }], 'sat-2');
  assert.equal(out.status, '结果冲突');
  assert.equal(out.estimate, '未知');
});
