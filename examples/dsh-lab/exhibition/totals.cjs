const { readFileSync } = require('node:fs');

const periods = ['2025Q3', '2026Q2', '2026Q3'];
const channels = ['网售', '柜台', '巡展'];

function rate(now, then) {
  return then === 0 ? '无基数' : ((now - then) * 100 / then).toFixed(2) + '%';
}

// 只读随课的四列简表。这里的金额是小额整数，字段不含逗号、引号或换行。
function report(csv) {
  const [header, ...rows] = csv.trim().split(/\r?\n/);
  if (header !== '季度,渠道,收款,退款') throw new Error('表头应为 季度,渠道,收款,退款');
  const net = new Map();
  for (const row of rows) {
    if (!row.trim()) continue;
    const cells = row.split(',');
    const [period, channel, gross, refund] = cells;
    const key = period + ' ' + channel;
    if (cells.length !== 4 || !periods.includes(period) || !channels.includes(channel)) {
      throw new Error('请核对列数、季度和渠道 ' + key);
    }
    if (net.has(key)) throw new Error('重复记录 ' + key);
    if (![gross, refund].every(value => /^\d+$/.test(value) && Number.isSafeInteger(+value)) || +refund > +gross) {
      throw new Error('金额不符合统计约定 ' + key);
    }
    net.set(key, Number(gross) - Number(refund));
  }
  const totals = [0, 0, 0];
  const lines = ['渠道 | 去年同期 | 上季度 | 本季度 | 同比 | 环比'];
  for (const channel of channels) {
    const values = periods.map((period, i) => {
      const key = period + ' ' + channel;
      if (!net.has(key)) throw new Error('缺少记录 ' + key);
      totals[i] += net.get(key);
      return net.get(key);
    });
    lines.push(summary(channel, values));
  }
  lines.push(summary('合计', totals));
  return lines.join('\n');
}

function summary(label, [yearAgo, last, now]) {
  return [label, yearAgo, last, now, rate(now, yearAgo), rate(now, last)].join(' | ');
}

if (require.main === module) {
  try {
    console.log(report(readFileSync(process.argv[2] || 'sales.csv', 'utf8')));
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
module.exports = { report };
