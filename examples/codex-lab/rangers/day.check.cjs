const test = require('node:test');
const assert = require('node:assert/strict');
const dayOf = require('./day.cjs');

for (const [label, input, expected] of [
  ['零点前一秒', '2026-05-01T15:59:59Z', '2026-05-01'],
  ['当天零点', '2026-05-01T16:00:00Z', '2026-05-02'],
  ['当天中午', '2026-05-02T05:12:00Z', '2026-05-02'],
  ['次日零点前一秒', '2026-05-02T15:59:59Z', '2026-05-02'],
  ['次日零点', '2026-05-02T16:00:00Z', '2026-05-03'],
]) {
  test(label, () => assert.equal(dayOf(input), expected));
}
