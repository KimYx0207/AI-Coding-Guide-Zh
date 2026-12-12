const { test } = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const fs = require('node:fs');

const read = name => fs.readFileSync(path.join(__dirname, 'gb-' + name), 'utf8').trim();
const lines = name => read(name).split(/\r?\n/);
const rows = name => lines(name).slice(1).map(line => line.split(','));
const sum = values => values.reduce((total, value) => total + Number(value), 0);

test('GB-07 同一线程不重复派发，区分会前要求与会后承诺', () => {
  const mail = lines('inbox.txt');
  const messages = mail.filter(line => /^M\d/.test(line));
  assert.equal(messages.length, 5);
  const threads = messages.map(line => /回复 (M\d)/.exec(line)?.[1] || line.slice(0, 2));
  assert.equal(new Set(threads).size, 4);
  assert.match(messages[3], /只提供一楼小厅/);
  assert.match(messages[4], /09:45/);
  assert.match(mail.at(-1), /^N1 10:32 .*马唯.*今天 15:00.*阿今.*明天 15:00.*先留空/);
});

test('GB-08 同时算上往返、两晚房费与接驳，保留恰好赶到的方案', () => {
  const list = lines('travel.txt');
  const choices = prefix => list.filter(s => s.startsWith(prefix))
    .map(s => [s.slice(0, 2), ...s.slice(2).match(/\d+/g).map(Number)]);
  const feasible = [];
  for (const [out, h1, m1, h2, m2, fare] of choices('F')) {
    const margin = 13 * 60 - (h2 * 60 + m2 + 75);
    if (h1 * 60 + m1 < 7 * 60 || margin < 0) continue;
    for (const [back, h3, m3, h4, m4, cost] of choices('R')) {
      if (h3 * 60 + m3 < 18 * 60 || h4 * 60 + m4 > 21 * 60) continue;
      for (const [hotel, base, service, transfer, walk] of choices('H')) {
        const price = fare + cost + 2 * (base + service) + transfer;
        if (walk <= 15 && price <= 1600) feasible.push([out + back + hotel, price, margin]);
      }
    }
  }
  assert.deepEqual(feasible.sort((a, b) => a[1] - b[1]), [
    ['F2R2H1', 1430, 0], ['F2R2H3', 1460, 0], ['F1R2H1', 1490, 145], ['F1R2H3', 1520, 145]
  ]);
});

test('GB-09 询单更正后再计价，续约提醒须同时满足三项条件', () => {
  const deals = lines('deals.txt');
  assert.equal(deals.filter(s => /^L\d \d\d:\d\d \S+?\s+\d+ 人/.test(s)).length, 4);
  const count = Number(deals.find(s => s.startsWith('L5')).match(/改为 (\d+) 人/)[1]);
  const base = 900 * 0.9 + (count - 12) * 60;
  assert.deepEqual([base, base + 180], [1170, 1350]);
  const risk = deals.filter(s => /^K\d/.test(s)).filter(line => {
    const [, previous, current, open, days] = line.match(/\d+/g).map(Number);
    return days <= 15 && current <= previous * 0.5 && open > 0;
  });
  assert.deepEqual(risk.map(s => s.slice(0, 2)), ['K1']);
});

test('GB-10 有编号的申请按人合并，未编号记录单列', () => {
  const crew = lines('crew.txt').filter(s => /^S\d/.test(s)).map(s => s.split('｜'));
  const byId = new Map(crew.filter(r => /^V/.test(r[1])).map(r => [r[1], r]));
  assert.equal(byId.size, 6);
  assert.equal(byId.get('V02')[0], 'S5');
  const updates = [...byId].filter(([id, row]) =>
    !['V01', 'V06'].includes(id) && row[2].includes('本人校对，明确全程到场')
  );
  assert.deepEqual(updates.map(([id]) => id), ['V05']);
  assert.deepEqual(crew.filter(r => r[1] === '无编号').map(r => r[0]), ['S8']);
});

test('GB-11 月结合计相同也可能有单笔错配，分别核对发票和凭据', () => {
  const ledger = rows('month.csv');
  const kind = type => ledger.filter(r => r[0] === type);
  const invoices = [...new Map(kind('发票').map(r => [r[1], r])).values()];
  const total = entries => sum(entries.map(r => r[4]));
  assert.deepEqual([total(kind('采购单')), total(kind('发票')), total(invoices)], [1950, 2350, 1950]);
  const deltas = kind('采购单').map(r => total(invoices.filter(i => i[2] === r[1])) - r[4]);
  assert.deepEqual(deltas, [0, 50, -450]);
  assert.equal(total(invoices.filter(i => i[2] === 'P14')), 400);
  const claims = kind('报销');
  const proofs = kind('凭据');
  const pairs = claims.filter(c => proofs.some(p => p[1] === c[2] && c[1] === p[2] && c[4] === p[4]));
  assert.deepEqual([total(claims), total(proofs), total(pairs)], [433, 345, 113]);
  assert.equal(total(pairs.filter(c => c[5] !== '未填类别')), 68);
  assert.equal(Number(claims[1][4]) - Number(proofs[1][4]), 8);
});

test('GB-12 按最终状态分组，人数、组数与费用分别核算', () => {
  const applicants = new Map(rows('campaign.csv').map(r => [r[0], r]));
  const confirmed = [...applicants.values()].filter(r => r[2] === '已确认');
  assert.deepEqual([confirmed.length, sum(confirmed.map(r => r[3]))], [5, 10]);
  const costs = [180, 180, 60];
  const perGroup = ['搜索', '社群', '短片'].map((source, i) => {
    const count = confirmed.filter(r => r[1] === source).length;
    return count ? costs[i] / count : null;
  });
  assert.deepEqual(perGroup, [90, 60, null]);
  assert.equal(sum(costs) / confirmed.length, 84);
  assert.equal(sum([120, 240, 60]), sum(costs));
  assert.match(read('launch.txt'), /film-dec.*film-nov/);
});

test('GB-13 两次各测两回，第二环节平均多用 150 毫秒', () => {
  const stages = lines('support.txt').filter(s => /^R[12] 第/.test(s))
    .map(s => s.match(/\d+/g).slice(1).map(Number));
  assert.deepEqual(stages.map(sum), [240, 240, 390, 400]);
  const changes = [0, 1, 2].map(i => (stages[2][i] + stages[3][i] - stages[0][i] - stages[1][i]) / 2);
  assert.deepEqual(changes, [5, 150, 0]);
  assert.doesNotMatch(read('replay.html'), /https?:\/\/|fetch\(|XMLHttpRequest/);
});

test('GB-14 公开消息只用允许发布的信息，第三轮没有换号证据', () => {
  const source = read('access.txt');
  assert.match(source, /公开频道/);
  assert.match(source, /13:20 一楼服务台集合，14:00 开场/);
  assert.match(source, /无人确认第三轮换过测试账号/);
  assert.equal(lines('access.txt').filter(s => /^请求/.test(s)).length, 4);
});

test('GB-15 租金不可漏算服务费，扣款看流水号，展示作品先核范围', () => {
  const data = lines('weekend.txt');
  const rooms = data.filter(s => s.startsWith('楼')).map(s => {
    const nums = s.match(/\d+/g).map(Number);
    return nums.length === 3 ? [nums[0] + nums[1], nums[2]] : null;
  });
  assert.deepEqual(rooms, [[3350, 10], [3300, 15], null]);
  const ids = new Set(data.map(s => s.match(/流水号 (N\d+)/)?.[1]).filter(Boolean));
  assert.equal(ids.size, 2);
  assert.equal(data.at(-1).split('第三部')[0].match(/《/g).length, 2);
});
