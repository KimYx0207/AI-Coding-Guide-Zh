const pick = require('./pick.cjs');

const signups = [
  { id: 15, time: '09:00' },
  { id: 8, time: '09:00' },
  { id: 3, time: '09:01' }
];
const expected = '8,15';
let matched = 0;
const orders = ['012', '021', '102', '120', '201', '210'];
for (const order of orders) {
  const rows = Array.from(order, i => signups[Number(i)]);
  const actual = pick(rows).join(',');
  const ok = actual === expected;
  console.log(rows.map(r => r.id).join(','), '=>', actual, ok ? '一致' : '顺序不符');
  if (ok) matched++;
}
console.log('与报名规则一致', matched + '/' + orders.length);
if (matched !== orders.length) process.exitCode = 1;
