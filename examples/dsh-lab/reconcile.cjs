const { readFileSync } = require('node:fs');

function rows(text) {
  const lines = text.replace(/^\uFEFF/, '').split(/\r?\n/);
  if (lines.at(-1) === '') lines.pop();
  return lines;
}

function reconcile(jobText, logText) {
  const latest = new Map();
  for (const [index, name] of rows(jobText).entries()) {
    if (!/^[a-z][a-z0-9_-]*$/.test(name) || latest.has(name)) {
      throw new Error('清单第 ' + (index + 1) + ' 行任务名无效或重复');
    }
    latest.set(name, { name, status: 'MISSING' });
  }
  if (!latest.size) throw new Error('清单为空');

  let failures = 0;
  const log = rows(logText);
  for (const [index, row] of log.entries()) {
    const line = index + 1;
    const event = /^((?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d) (\S+) (OK|FAIL)$/.exec(row);
    if (!event) throw new Error('日志第 ' + line + ' 行格式不对');
    const [, time, name, status] = event;
    const previous = latest.get(name);
    if (!previous) throw new Error('日志第 ' + line + ' 行的任务不在清单中：' + name);
    if (status === 'FAIL') failures++;

    // 同一批次、同一天，固定为 HH:MM:SS，字符串顺序就是时间顺序。
    if (previous.status === 'MISSING' || time > previous.time) {
      latest.set(name, { name, status, time, lines: [line] });
    } else if (time === previous.time) {
      previous.lines.push(line);
      if (previous.status !== status) previous.status = 'CONFLICT';
    }
  }
  return { failures, tasks: [...latest.values()] };
}

if (require.main === module) {
  const [, , jobs, log] = process.argv;
  if (process.argv.length !== 4) throw new Error('用法：node reconcile.cjs 清单文件 日志文件');
  const report = reconcile(readFileSync(jobs, 'utf8'), readFileSync(log, 'utf8'));
  console.log('失败记录数', report.failures);
  for (const task of report.tasks) {
    if (task.status === 'MISSING') {
      console.log('待核对', task.name, '没有记录');
      process.exitCode = 2;
      continue;
    }
    const conflict = task.status === 'CONFLICT';
    if (conflict) process.exitCode = 2;
    const action = conflict ? '待核对' : task.status === 'OK' ? '已完成' : '需重做';
    console.log(action, task.name, task.time, conflict ? '状态冲突' : task.status, '行号', task.lines.join('、'));
  }
}

module.exports = { reconcile };
