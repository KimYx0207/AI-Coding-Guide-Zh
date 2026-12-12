const { readFileSync } = require('node:fs');
const { weekly } = require('./weekly.cjs');

// 针对本次交接约定的结果复核，不能据此推断工具调用是否完整。
function verdict(text, exit) {
  if (exit !== 0) throw new Error('进程没有正常退出');
  const stream = text.trim().split(/\r?\n/).map(line => JSON.parse(line));
  const first = stream[0];
  const final = stream.at(-1);
  if (first?.type !== 'session' || !first.sessionId || typeof first.sessionId !== 'string') {
    throw new Error('缺少开头的会话记录');
  }
  if (stream.slice(1, -1).some(e => !['status','text','thinking','tool_call','tool_result'].includes(e?.type))) {
    throw new Error('中间出现错误、重复边界或未知事件');
  }
  if (final?.type !== 'final' || final.reason?.kind !== 'completed' || first.sessionId !== final.sessionId) {
    throw new Error('未取得同一会话的完成记录');
  }
  const expected = weekly(readFileSync(__dirname + '/week.csv', 'utf8'))
    .filter(line => /^K\d\d 通过$/.test(line)).map(line => line.split(' ')[0]).join(',');
  if (final.text !== expected) throw new Error('最终清单与当前 week.csv 不符');
  return expected;
}
if (require.main === module) {
  try {
    const [file, status] = process.argv.slice(2);
    if (!file || !/^\d+$/.test(status)) throw new Error('用法 node receipt.cjs 事件文件 原进程退出码');
    console.log('可交付 ' + verdict(readFileSync(file, 'utf8'), Number(status)));
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
module.exports = { verdict };
