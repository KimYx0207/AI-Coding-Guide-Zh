const { test } = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { spawnSync } = require('node:child_process');
const { reconcile } = require('./reconcile.cjs');

const sample = file => readFileSync(join(__dirname, file), 'utf8');
const jobs = sample('jobs.txt');
const log = sample('handover.log');

test('六行练习按时间选取结果，不能直接取文件中最后一行', () => {
  const report = reconcile('badge\ncover\nmap', sample('render.log'));
  assert.equal(report.failures, 3);
  assert.deepEqual(report.tasks.map(task => task.status), ['OK', 'FAIL', 'FAIL']);
  assert.deepEqual(report.tasks.map(task => task.lines), [[4], [5], [3]]);
});

test('相同回执按行计入失败数，重做清单中只保留一项', () => {
  const report = reconcile(jobs, log);
  assert.equal(report.failures, 5);
  assert.deepEqual(report.tasks.filter(task => task.status === 'FAIL'), [
    { name: 'cover', status: 'FAIL', time: '14:05:15', lines: [5, 9] }
  ]);
});

test('同秒的冲突和完全没有回执是两种原因', () => {
  const report = reconcile(jobs, log);
  assert.deepEqual(report.tasks.slice(3), [
    { name: 'panel', status: 'CONFLICT', time: '14:05:18', lines: [7, 8] },
    { name: 'poster', status: 'MISSING' }
  ]);
});

test('收到更晚的回执后，用新结果替换旧冲突', () => {
  const added = ['14:05:31 panel OK', '14:05:32 poster FAIL', '14:05:35 cover OK'];
  const updated = [log.trimEnd(), ...added].join('\n');
  for (const text of [updated, updated.split(/\r?\n/).reverse().join('\n')]) {
    const report = reconcile(jobs, text);
    assert.equal(report.failures, 6);
    assert.deepEqual(report.tasks.map(task => task.status), ['OK', 'OK', 'OK', 'OK', 'FAIL']);
  }
});

test('Windows 换行和 UTF-8 文件头不影响行号', () => {
  const report = reconcile('\ufeffmap\r\n', '\ufeff00:00:00 map FAIL\r\n23:59:59 map OK\r\n');
  assert.deepEqual(report.tasks[0].lines, [2]);
});

test('空日志代表每个任务都缺少记录', () => {
  const report = reconcile(jobs, '');
  assert.equal(report.tasks.length, 5);
  assert.ok(report.tasks.every(task => task.status === 'MISSING'));
});

test('无效时间、未知状态和空白行都指出原始行号', () => {
  for (const row of ['24:00:00 map OK', '19:60:00 map FAIL', '20:00:60 map OK', '20:00:10 map DONE', '']) {
    assert.throws(() => reconcile(jobs, '14:05:02 map OK\n' + row + '\n14:06:00 map FAIL'), /日志第 2 行/);
  }
});

test('重复、缺失或不属于当前批次的任务名不能混进清单', () => {
  assert.throws(() => reconcile('map\nmap', log), /清单第 2 行/);
  assert.throws(() => reconcile('', log), /清单为空/);
  assert.throws(() => reconcile('cover', log), /日志第 1 行.*badge/);
});

test('在练习目录运行时，待核对以 2 退出，读错材料以 1 退出', () => {
  const run = file => spawnSync(process.execPath, ['reconcile.cjs', 'jobs.txt', file],
    { cwd: __dirname, encoding: 'utf8' });
  const report = run('handover.log');
  assert.equal(report.status, 2);
  assert.match(report.stdout, /待核对 panel/);
  assert.match(report.stdout, /需重做 cover/);
  const invalid = run('jobs.txt');
  assert.equal(invalid.status, 1);
  assert.equal(invalid.stdout, '');
  assert.match(invalid.stderr, /日志第 1 行/);
});
