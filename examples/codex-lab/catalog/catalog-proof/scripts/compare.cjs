const { readFileSync } = require('node:fs');

function entries(file) {
  const rows = readFileSync(file, 'utf8').trimEnd().split(/\r?\n/);
  return rows.map((line, i) => {
    const match = /^(S\d{2}) (\S.*)$/.exec(line);
    if (!match) throw new Error(file + ' 第 ' + (i + 1) + ' 行应为两位编号和标题，例如 S01 序章');
    return { id: match[1], title: match[2], line: i + 1 };
  });
}

const [listedFile, approvedFile] = process.argv.slice(2);
if (!listedFile || !approvedFile) throw new Error('请依次指定节目目录和签发清单');
const approved = new Map();
for (const row of entries(approvedFile)) {
  if (approved.has(row.id)) throw new Error('签发清单有重复编号 ' + row.id);
  approved.set(row.id, row);
}
const first = new Map();
const issues = [];
for (const row of entries(listedFile)) {
  const { id, title, line } = row;
  if (first.has(id)) issues.push(id + ' 重复，目录第 ' + first.get(id) + '、' + line + ' 行');
  else first.set(id, line);
  const expected = approved.get(id);
  if (!expected) issues.push(id + ' 目录第 ' + line + ' 行未见签发记录');
  else if (title !== expected.title) {
    issues.push(id + ' 目录第 ' + line + ' 行标题不符，签发第 ' + expected.line + ' 行为「' + expected.title + '」');
  }
}
for (const row of approved.values()) {
  if (!first.has(row.id)) issues.push(row.id + ' 目录漏列，见签发第 ' + row.line + ' 行');
}
console.log(issues.length ? issues.join('\n') : '节目目录与签发清单一致');
if (issues.length) process.exitCode = 2;
