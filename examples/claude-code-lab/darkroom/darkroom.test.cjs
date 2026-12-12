const test = require('node:test');
const assert = require('node:assert/strict');
const { orders, schedule, verifyDraft } = require('./darkroom.js');

test('原单保留前导零，更正覆盖旧张数，后单不能越过大单', () => {
  assert.deepEqual(schedule(orders), {
    printing: ['007', '7', 'A08'], waiting: ['B12', 'N20'], held: ['H03'],
    sheets: 7, free: 1
  });
});

test('更正在明细末端到达，原有队位不变；取消 B12 后 N20 补上', () => {
  const cancellation = { id: 'B12', revision: 2, state: 'cancelled', quantity: 4 };
  assert.deepEqual(schedule([...orders, cancellation]), {
    printing: ['007', '7', 'A08', 'N20'], waiting: [], held: ['H03'],
    sheets: 8, free: 0
  });
  assert.equal(schedule(orders).free, 1);
});

test('重发不增加张数，过时的更正不会盖掉新记录，同版冲突必须交给人', () => {
  const old = orders.find(r => r.id === 'A08' && r.revision === 1);
  assert.deepEqual(schedule([...orders, ...orders, old]), schedule(orders));
  assert.throws(() => schedule([...orders, { ...old, quantity: 6 }]), /A08/);
});

test('空批次可排 8 张，错误张数、空编号、未知状态和小数版本都要报错', () => {
  assert.deepEqual(schedule([]), { printing: [], waiting: [], held: [], sheets: 0, free: 8 });
  for (const override of [{ quantity: 0 }, { quantity: '3' }, { quantity: 1.5 },
    { quantity: 9 }, { id: 7 }, { id: ' ' }, { state: 'sent' }, { revision: 1.5 }]) {
    assert.throws(() => schedule([{ ...orders[0], ...override }]));
  }
});

test('三笔订单的所有 512 种张数组合都只能取队首放得下的连续几单', () => {
  for (let a = 1; a <= 8; a++) for (let b = 1; b <= 8; b++) for (let c = 1; c <= 8; c++) {
    const rows = [a, b, c].map((quantity, i) => ({
      id: String(i), revision: 1, quantity, state: 'ready'
    }));
    const total = [a, a + b, a + b + c];
    const last = total.findLastIndex(x => x <= 8);
    const out = schedule(rows);
    assert.equal(out.sheets, total[last]);
    assert.equal(out.free + out.sheets, 8);
    assert.deepEqual(out.printing, ['0', '1', '2'].slice(0, last + 1));
    assert.deepEqual(out.waiting, ['0', '1', '2'].slice(last + 1));
  }
});

test('答卷结构正确也可能插队，漏掉待授权或多填一个发送动作都不能交付', () => {
  const right = schedule(orders);
  assert.deepEqual(verifyDraft(orders, right), []);
  assert.deepEqual(verifyDraft(orders, {
    ...right, printing: [...right.printing, 'N20'], waiting: ['B12'], sheets: 8, free: 0
  }), ['printing', 'waiting', 'sheets', 'free']);
  assert.deepEqual(verifyDraft(orders, { ...right, held: [], send: true }), ['held', 'send']);
  assert.deepEqual(verifyDraft(orders, null), ['格式']);
  assert.deepEqual(verifyDraft(orders, { ...right, sheets: '7' }), ['sheets']);
});
