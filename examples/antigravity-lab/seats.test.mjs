import test from 'node:test';
import assert from 'node:assert/strict';
import { chooseSeats, shows } from './seats.mjs';

test('余票刚好够时可以全部订完', () => {
  assert.deepEqual(chooseSeats(2, 2), { accepted: true, remaining: 0 });
});

test('订一张、超额申请和已满的场次', () => {
  assert.deepEqual(chooseSeats(2, 1), { accepted: true, remaining: 1 });
  assert.deepEqual(chooseSeats(2, 3), { accepted: false, remaining: 2 });
  assert.deepEqual(chooseSeats(0, 1), { accepted: false, remaining: 0 });
});

test('每次限订一到四张，拒绝零、负数、小数和字符串', () => {
  for (const quantity of [0, -1, 1.5, '2', NaN, 5]) {
    assert.deepEqual(chooseSeats(8, quantity), { accepted: false, remaining: 8 });
  }
  assert.deepEqual(chooseSeats(8, 4), { accepted: true, remaining: 4 });
});

test('同名两场按场次编号区分，不能把余票合起来使用', () => {
  const sessions = shows.filter(show => show.name === '潮汐来信');
  assert.deepEqual(sessions.map(s => [s.id, s.left]), [['A17', 2], ['B06', 5]]);
  assert.equal(chooseSeats(sessions[0].left, 3).accepted, false);
  assert.equal(chooseSeats(sessions[1].left, 3).accepted, true);
});
