const { readFileSync } = require('node:fs');
const dayOf = require('./day.cjs');

function validStamp(s) {
  return typeof s === 'string' && /^\d{4}-\d{2}-\d{2}T\d\d:\d\d:\d\dZ$/.test(s)
    && Number.isFinite(Date.parse(s)) && new Date(s).toISOString() === s.slice(0, -1) + '.000Z';
}

function normalize(data) {
  const legacy = Array.isArray(data);
  if (!legacy && (data?.version !== 2 || !Array.isArray(data.readings))) {
    throw new Error('需要旧版数组或 version 为 2 的 readings 列表');
  }
  const rows = new Map();
  for (const [i, row] of (legacy ? data : data.readings).entries()) {
    const id = legacy ? row?.ticket : row?.id;
    const at = legacy ? row?.observedAt : row?.at;
    if (typeof id !== 'string' || !/^L\d\d$/.test(id) || !validStamp(at)) {
      throw new Error('第 ' + (i + 1) + ' 条编号或 UTC 时间不合法');
    }
    if (rows.has(id) && rows.get(id) !== at) throw new Error('同号时刻冲突 ' + id);
    rows.set(id, at);
  }
  return [...rows.keys()].sort().map(id => ({id, at: rows.get(id)}));
}

if (require.main === module) {
  try {
    const [file, option, day, format, ...rest] = process.argv.slice(2);
    if (!file || option !== '--day' || !validStamp(day + 'T00:00:00Z')
        || (format !== undefined && format !== '--json') || rest.length) {
      throw new Error('用法 node records.cjs 文件名 --day YYYY-MM-DD [--json]');
    }
    const rows = normalize(JSON.parse(readFileSync(file, 'utf8').replace(/^\uFEFF/, '')));
    const ids = rows.filter(row => dayOf(row.at) === day).map(row => row.id);
    console.log(format ? JSON.stringify({ day, ids }) : day + '  ' + ids.length + ' 条  ' + ids.join('、'));
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
module.exports = { normalize };
