const test = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { spawnSync } = require('node:child_process');
const cwd = join(__dirname, 'exhibition');
const read = name => readFileSync(join(cwd, name), 'utf8');

test('DS-09 两次修订分别约束时间和设备，后发的提案不能覆盖签发单', () => {
  assert.match(read('call.md'), /R1.*已批准[\s\S]*9 月 26 日[\s\S]*14:30[\s\S]*自带有线耳机/);
  assert.match(read('change.md'), /R2.*已批准[\s\S]*15:10[\s\S]*15:30[\s\S]*其余沿用 R1/);
  assert.match(read('ideas.md'), /未批准[\s\S]*蓝牙耳机/);
});

test('DS-10 净收入先合计再算增幅，巡展零基期不生成百分比', () => {
  const { report } = require('./exhibition/totals.cjs');
  const csv = read('sales.csv');
  const answer = [
    '渠道 | 去年同期 | 上季度 | 本季度 | 同比 | 环比',
    '网售 | 100 | 160 | 200 | 100.00% | 25.00%',
    '柜台 | 200 | 160 | 160 | -20.00% | 0.00%',
    '巡展 | 0 | 0 | 30 | 无基数 | 无基数',
    '合计 | 300 | 320 | 390 | 30.00% | 21.88%',
  ].join('\n');
  assert.equal(report(csv), answer);
  const [head, ...rows] = csv.trim().split(/\r?\n/);
  assert.equal(report([head, ...rows.reverse()].join('\r\n')), answer);
  const run = spawnSync(process.execPath, ['totals.cjs'], { cwd, encoding: 'utf8' });
  assert.equal(run.status, 0, run.stderr);
  assert.equal(run.stdout.trim().replace(/\r\n/g, '\n'), answer);
  assert.match(report(csv.replace('网售,240,40', '网售,240,50')), /合计 \| 300 \| 320 \| 380 \| 26\.67% \| 18\.75%/);
});

test('DS-10 缺行、重复行、空数值都不能当作零，校验失败不输出报表', () => {
  const { report } = require('./exhibition/totals.cjs');
  const csv = read('sales.csv').trim();
  assert.throws(() => report(csv.replace('2026Q2,巡展,0,0', '')), /缺少.*2026Q2.*巡展/);
  assert.throws(() => report(csv + '\n2026Q3,网售,240,40'), /重复/);
  for (const wrong of ['', '-1', '241', '2.5', 'bad']) {
    assert.throws(() => report(csv.replace('网售,240,40', '网售,240,' + wrong)), /金额/);
  }
  const run = spawnSync(process.execPath, ['totals.cjs', 'ideas.md'], { cwd, encoding: 'utf8' });
  assert.equal(run.status, 1);
  assert.equal(run.stdout, '');
  assert.match(run.stderr, /表头/);
});

test('DS-11 周报保留截点、重复编号和下一期回执', () => {
  assert.match(read('week.csv'), /16:58,K03,待复听[\s\S]*17:00,K04,通过[\s\S]*17:01,K03,通过/);
  assert.equal((read('week.csv').match(/16:49,K02,通过/g) || []).length, 2);
  assert.match(read('week.md'), /16:30[\s\S]*17:00[\s\S]*K05/);
});
