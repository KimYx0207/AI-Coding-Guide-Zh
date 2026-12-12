// This is an answer key for the four fictional films, not a general permission check.
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const key = new Map([
  ['P11', ['待补', ['待签字']]],
  ['P12', ['可交', ['校验通过', '许可已确认']]],
  ['P13', ['待核', ['许可已确认', '不在许可范围']]],
  ['P14', ['待补', ['校验失败']]],
]);

function review(result) {
  const items = result?.structured_output?.items;
  if (result?.type !== 'result' || result.subtype !== 'success' || result.is_error !== false || !Array.isArray(items)) {
    throw new Error('回执没有完整的成功结果，请检查当前这次运行。');
  }
  const source = readFileSync(join(__dirname, 'handover.txt'), 'utf8').split(/\r?\n/);
  const seen = new Set();
  for (const item of items) {
    const id = item?.id;
    if (!key.has(id) || seen.has(id)) throw new Error('编号重复或不属于本批材料，请对照原表。');
    seen.add(id);
    const [state, terms] = key.get(id);
    if (item.state !== state) throw new Error(id + ' 结论与本题的接收条件不符。');
    const line = source.find(row => row.startsWith(id + ' '));
    if (typeof item.quote !== 'string' || item.quote.length < 4 ||
        !line.includes(item.quote) || !terms.every(term => item.quote.includes(term))) {
      throw new Error(id + ' 缺少能支持结论的连续原文依据。');
    }
  }
  for (const id of key.keys()) {
    if (!seen.has(id)) throw new Error('缺少编号 ' + id);
  }
  return Array.from(key, ([id, [state]]) => id + '　' + state).join('\n');
}

try {
  const raw = readFileSync(process.argv[2] ?? 0, 'utf8').trim();
  console.log(review(JSON.parse(raw)));
} catch (error) {
  console.error(error instanceof SyntaxError ? '回执不是完整的 JSON，请确认输入文件和输出格式。' : error.message);
  process.exitCode = 1;
}
