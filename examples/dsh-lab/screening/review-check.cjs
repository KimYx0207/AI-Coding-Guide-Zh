const { readFileSync } = require('node:fs');

// 练习表只有 8 列，单元格里没有引号、逗号或换行。这里不解析通用 CSV。
const [header, ...rows] = readFileSync(process.argv[2] || 'reviews.csv', 'utf8').trim().split(/\r?\n/);
if (header !== '投递,来源,仓库,事件,动作,请求号,提交代号,回执') {
  throw new Error('第一行应是 reviews.csv 中的八个列名');
}
let count = 0;
const deliveries = new Set();
const versions = new Set();
for (const [index, row] of rows.entries()) {
  const cells = row.split(',');
  if (cells.length !== 8 || cells.includes('')) throw new Error('第 ' + (index + 2) + ' 行应有八项');
  const [id, source, repository, event, action, number, sha] = cells;
  const reason = source !== 'primary-github' ? '来源'
    : event !== 'pull_request' ? '事件'
    : action !== 'ready_for_review' ? '动作'
    : repository !== 'museum/screen' ? '仓库' : '';
  if (reason) {
    console.log(id, reason + '不符');
    continue;
  }
  count++;
  console.log(id, '命中', number + '@' + sha, deliveries.has(id) ? '（重复投递）' : '');
  deliveries.add(id);
  versions.add(number + '@' + sha);
}
console.log('命中 ' + count + ' 行，投递编号 ' + deliveries.size + ' 个');
console.log('要核对的版本 ' + [...versions].join('、'));
