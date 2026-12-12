const test = require('node:test');
const assert = require('node:assert/strict');
const { locate } = require('./chapters.js');

// 另一集仅 9 秒，第 2 章只有 1 秒。
const teaser = { duration: 9, marks: [[0, '风'], [3, '钟'], [4, '雨']] };
test('预告片每一秒都能找到正确章节', () => {
  const indices = Array.from({ length: 9 }, (_, s) => locate(teaser, s));
  assert.deepEqual(indices, [0, 0, 0, 1, 2, 2, 2, 2, 2]);
});
test('预告片前后都没有章节', () => {
  for (const s of [-1, 9, 10]) assert.equal(locate(teaser, s), -1);
});
test('只有一个章节时，最后一秒仍属于它', () => {
  const one = { duration: 2, marks: [[0, '题记']] };
  assert.equal(locate(one, 1), 0);
  assert.equal(locate(one, 2), -1);
});
