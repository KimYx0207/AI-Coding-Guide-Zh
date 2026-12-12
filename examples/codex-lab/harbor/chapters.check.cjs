const { test } = require('node:test');
const assert = require('node:assert/strict');
const { harbor, readTime, clock, locate } = require('./chapters.js');

test('总秒数、分秒和首尾空格', () => {
  for (const input of ['60', '1:00', ' 01:00 ']) assert.equal(readTime(input), 60);
});
test('空输入、负数、缺位、满 60 秒和小数都是格式错误', () => {
  for (const input of ['', '-1', '1:0', '01:60', '1.5']) assert.equal(readTime(input), null);
});
test('分秒显示需要补齐两位', () => {
  assert.equal(clock(60), '01:00');
  assert.equal(clock(183), '03:03');
});
for (const [time, expected] of [
  ['00:00', 0], ['00:36', 0], ['00:37', 1], ['00:59', 1],
  ['01:00', 2], ['01:01', 2], ['02:42', 5], ['03:02', 5], ['03:03', -1]
]) {
  const name = expected === -1 ? '节目已结束' : harbor.marks[expected][1];
  test(time + ' 应定位到' + name, () => {
    assert.equal(locate(harbor, readTime(time)), expected);
  });
}
