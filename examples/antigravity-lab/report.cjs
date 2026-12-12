// This exercise compares a single agy JSON result with the original, fixed-format log.
const { readFileSync } = require('node:fs');
const { join } = require('node:path');

const rows = readFileSync(join(__dirname, 'events.log'), 'utf8').trim().split(/\r?\n/);
const expected = { requests: rows.length, accepted: 0, seats: 0 };
for (const row of rows) {
  const match = /^\d\d:\d\d \w+ request=(\d+) before=\d+ accepted=(yes|no) after=\d+$/.exec(row);
  if (!match) throw new Error('请使用练习提供的原始 events.log。');
  if (match[2] === 'yes') {
    expected.accepted++;
    expected.seats += Number(match[1]);
  }
}

let result;
try {
  result = JSON.parse(readFileSync(0, 'utf8').trim());
} catch {
  console.error('没有读到完整的 JSON。请检查上一条命令和输出格式。');
  process.exitCode = 1;
}
if (!process.exitCode) {
  if (result?.status !== 'SUCCESS' || !result.structured_output) {
    console.error('没有可校验的结果，请核对 status 和 structured_output。');
    process.exitCode = 1;
  } else {
    for (const [key, value] of Object.entries(expected)) {
      if (result.structured_output[key] !== value) {
        console.error(key + ' 与流水不符，预期为整数 ' + value);
        process.exitCode = 1;
      }
    }
    if (!process.exitCode) {
      console.log(expected.requests + ' 笔申请，接受 ' + expected.accepted + ' 笔，共 ' + expected.seats + ' 张。');
    }
  }
}
