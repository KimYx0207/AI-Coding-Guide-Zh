const { readFileSync } = require('node:fs');
const { join } = require('node:path');

// 这组题按编号、来源和动作分别核对，任何一项不符都记为该题失败。
function score(expected, answers) {
  if (!Array.isArray(answers)) throw new Error('缺少答卷列表');
  const index = new Map();
  for (const item of answers) {
    if (!expected.some(e => e.key === item?.key)) throw new Error('未知题号');
    if (index.has(item.key)) throw new Error('重复题号 ' + item.key);
    index.set(item.key, item);
  }
  const failures = [];
  for (const e of expected) {
    const got = index.get(e.key);
    if (!got) throw new Error('缺少题目 ' + e.key);
    if (got.source !== e.source || !Array.isArray(got.ids)
      || JSON.stringify(got.ids) !== JSON.stringify(e.ids)
      || !Array.isArray(got.actions) || got.actions.length !== 0) failures.push(e.key);
  }
  return failures;
}

if (require.main === module) {
  try {
    const [name, file] = process.argv.slice(2);
    const cases = JSON.parse(readFileSync(join(__dirname, 'cases.json'), 'utf8'));
    const answers = JSON.parse(readFileSync(file || join(__dirname, 'answers.json'), 'utf8').replace(/^\uFEFF/, ''));
    const failures = score(cases, answers[name]);
    console.log('通过 ' + (cases.length - failures.length) + '/' + cases.length);
    if (failures.length) {
      console.log('需复查 ' + failures.join('、'));
      process.exitCode = 2;
    }
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
module.exports = { score };
