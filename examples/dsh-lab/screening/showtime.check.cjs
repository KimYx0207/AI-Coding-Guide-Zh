const test = require('node:test');
const assert = require('node:assert/strict');
const showCount = require('./showtime.cjs');

// 放映 12 分钟，只在相邻两场之间清场 3 分钟。
for (const [minutes, expected] of [[0, 0], [11, 0], [12, 1], [26, 1], [27, 2], [42, 3], [45, 3]]) {
  test(minutes + ' 分钟能放完 ' + expected + ' 场', () => {
    assert.equal(showCount(minutes), expected);
  });
}
