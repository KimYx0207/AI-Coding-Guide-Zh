const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const read = name => fs.readFileSync(path.join(__dirname, name), 'utf8').trim();
const rows = name => read(name).split(/\r?\n/).slice(1).map(s => s.split(','));

test('DW-07 一轮十二人，原时间只能接待两轮', () => {
  const note = read('dw-brief.txt');
  assert.match(note, /12:10.*13:00/);
  assert.match(note, /3 张桌子.*4 人/);
  assert.match(note, /20 分钟.*5 分钟/);
  assert.match(note, /28 人/);
  const capacity = (duration, desks) => Math.floor((duration + 5) / 25) * desks * 4;
  assert.equal(capacity(50, 3), 24);
  assert.equal(capacity(44, 3), 12);
  assert.equal(capacity(50, 4), 32);
});

test('DW-08 同行去重、冲突暂停，退款沿原单价扣减，待确认不计业绩', () => {
  const orders = rows('dw-orders.csv');
  function account(entries) {
    const unique = new Map();
    for (const row of entries) {
      if (unique.has(row[0])) assert.deepEqual(row, unique.get(row[0]), '同号冲突');
      unique.set(row[0], row);
    }
    let signed = 0, pending = 0;
    for (const [id, ref, , units, price, status] of unique.values()) {
      if (status === '待确认') pending += units * price;
      else if (status === '已退') {
        assert.equal(unique.get(ref)[4], price);
        signed -= units * price;
      } else {
        assert.equal(status, '已签收');
        signed += units * price;
      }
    }
    return { signed, pending };
  }
  assert.deepEqual(account(orders), { signed: 246, pending: 96 });
  const confirmed = orders.map(row => row[0] === 'O12' ? [...row.slice(0, -1), '已签收'] : row);
  assert.deepEqual(account(confirmed), { signed: 342, pending: 0 });
  assert.throws(() => account([...orders, ['O11', '-', '东站', '9', '12', '已签收']]), /同号冲突/);
});

test('DW-09 门槛先于价格，报价与获批条件分开核算', () => {
  const quote = rows('dw-booths.csv');
  const qualified = quote.filter(([, , , seats, power]) => Number(seats) >= 24 && power === '已包含');
  assert.deepEqual(qualified.map(([id, rent, freight]) => [id, Number(rent) + Number(freight)]), [['A', 680], ['C', 700]]);
});

test('DW-10 完播率与收藏率按各自播放量计算，筛选后排序', () => {
  const data = rows('dw-clips.csv');
  function first(column, views) {
    return data.filter(r => r[2] >= views).sort((a,b) => b[column] / b[2] - a[column] / a[2])[0][0];
  }
  assert.equal(first(3, 500), 'B');
  assert.equal(first(4, 500), 'A');
  assert.equal(first(3, 100), 'C');
  assert.equal(first(4, 100), 'C');
});

test('DW-14 收到的本数与路上的包裹分开，进度按两站合计数算', () => {
  const counts = rows('dw-books.csv');
  const progress = entries => {
    const sum = col => entries.reduce((n, row) => n + Number(row[col]), 0);
    return [sum(1), sum(2), sum(3), Number((100 * sum(2) / sum(1)).toFixed(1))];
  };
  assert.deepEqual(progress(counts), [70, 50, 5, 71.4]);
  const received = counts.map(([name, target, here, road]) => [name, target, Number(here) + Number(road), 0]);
  assert.deepEqual(progress(received), [70, 55, 0, 78.6]);
  assert.deepEqual(rows('dw-board.csv').filter(r => r[2] !== '已完成').map(r => r[1]), ['施言', '何来']);
});
