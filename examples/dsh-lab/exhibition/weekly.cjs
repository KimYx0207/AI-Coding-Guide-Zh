const { readFileSync } = require('node:fs');
const ids = ['K01', 'K02', 'K03', 'K04', 'K05'];

function weekly(csv) {
  const [header, ...rows] = csv.trim().split(/\r?\n/);
  if (header !== '北京时间,编号,结论') throw new Error('请使用听音展交接表');
  const latest = new Map();
  const later = [];
  for (const [i,row] of rows.entries()) {
    const fields = row.split(',');
    const [time,id,status] = fields;
    if (fields.length !== 3 || !/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(time)
      || !ids.includes(id) || !['通过', '待复听'].includes(status)) {
      throw new Error('请核对第 ' + (i+2) + ' 行');
    }
    if (time < '16:30') continue;
    if (time > '17:00') {
      later.push('期后 ' + time + ' ' + id + ' ' + status);
      continue;
    }
    const prior = latest.get(id);
    if (!prior || prior.time < time) latest.set(id, { time, status });
    else if (prior.time === time && status !== prior.status) prior.status = '待核对';
  }
  return [...ids.map(id => id + ' ' + (latest.get(id)?.status ?? '未收到')), ...later.sort()];
}

if (require.main === module) {
  try {
    const [file = 'week.csv', flag] = process.argv.slice(2);
    const output = weekly(readFileSync(file, 'utf8'));
    // 演示后台任务时才延时，便于观察任务列表和停止操作。
    if (flag === '--demo') {
      output.forEach((line, i) => setTimeout(() => console.log(line), i*3000));
    } else {
      console.log(output.join('\n'));
    }
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
module.exports = { weekly };
