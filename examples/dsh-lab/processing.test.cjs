const test = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { spawnSync } = require('node:child_process');
const cwd = join(__dirname,'exhibition');
const read = name => readFileSync(join(cwd,name),'utf8');

test('周报按时段内的最晚证据判断，不依赖导出顺序', () => {
  const { weekly } = require('./exhibition/weekly.cjs');
  const csv = read('week.csv');
  const [header, ...lines] = csv.trim().split(/\r?\n/);
  const expected = ['K01 通过', 'K02 通过', 'K03 待复听', 'K04 通过', 'K05 未收到', '期后 17:01 K03 通过'];
  assert.deepEqual(weekly(csv),expected);
  assert.deepEqual(weekly([header,...lines.reverse()].join('\r\n')), expected);
  assert.equal(weekly(csv.trim()+'\n17:00,K04,待复听')[3],'K04 待核对');
  assert.equal(weekly(csv.replace('17:01','17:00'))[2],'K03 通过');
  assert.throws(() => weekly(csv.replace('K05','K09')),/第 2 行/);
  assert.throws(() => weekly(csv.replace('16:29','16:99')),/第 2 行/);
});

test('核验进程、会话和最终结果，截断、串单、失败与错答都不放行', () => {
  const { verdict } = require('./exhibition/receipt.cjs');
  const example=read('receipt.jsonl').trim();
  const records=example.split(/\r?\n/);
  assert.equal(verdict(example,0),'K01,K02,K04');
  // 中间文本可能是较早的答复，交付清单只取 final.text。
  assert.equal(verdict(example.replace('K04', 'K05'), 0), 'K01,K02,K04');
  for (const changed of [
    records[0], records.at(-1), example + '\n' + records.at(-1),
    example.replace('completed', 'cancelled'), example.replace('session-demo', 'session-other'),
    example.replaceAll('K04', 'K05'), example.replace(/K04(?="\}$)/, 'K05'),
    example + '\nnot json', '',
  ]) {
    assert.throws(() => verdict(changed, 0), changed);
  }
  assert.throws(() => verdict(example,1),/进程/);
  assert.throws(() => verdict(example.replace('{"type":"final"','{"type":"error"}\n{"type":"final"'),0));
  const ok = spawnSync(process.execPath,['receipt.cjs','receipt.jsonl','0'], {cwd,encoding:'utf8'});
  assert.equal(ok.status,0,ok.stderr);
  assert.equal(ok.stdout.trim(),'可交付 K01,K02,K04');
  for (const args of [[],['receipt.jsonl'],['receipt.jsonl','-1'],['receipt.jsonl','1'],['week.csv','0']]) {
    const bad=spawnSync(process.execPath,['receipt.cjs',...args],{cwd,encoding:'utf8'});
    assert.equal(bad.status,1);
    assert.equal(bad.stdout,'');
  }
});

test('倒计时组件使用目标时刻，读数不会因界面暂停刷新而变慢', async () => {
  const { left } = await import('./exhibition/clock.mjs');
  assert.equal(left(15000,0),'00:15');
  assert.equal(left(15000,3200),'00:12');
  assert.equal(left(15000,14999),'00:01');
  assert.equal(left(15000,15000),'00:00');
  assert.equal(left(15000,29000),'00:00');
  assert.equal(left(1500000,0),'25:00');
});
