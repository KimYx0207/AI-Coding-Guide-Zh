const { isDeepStrictEqual } = require('node:util');
const { orders, verifyDraft } = require('./darkroom.js');

// 教学用的事件摘录。run 是交班应用分配的编号，金额是虚构的。
const accepted = {
  run: 'sat-2', type: 'result', subtype: 'success', is_error: false, total_cost_usd: 0.014,
  structured_output: {
    printing: ['007', '7', 'A08'], waiting: ['B12', 'N20'], held: ['H03'], sheets: 7, free: 1
  }
};
const sample = [
  { run: 'sat-2', type: 'preview', text: '本批已经排好' },
  {
    run: 'sat-1', type: 'result', subtype: 'success', is_error: false, total_cost_usd: 0.009,
    structured_output: {
      printing: ['007', '7', 'A08', 'N20'], waiting: ['B12'], held: ['H03'], sheets: 8, free: 0
    }
  },
  accepted,
  { ...accepted }
];

function review(events, run) {
  const runs = events.filter(event => event.run === run);
  const ends = runs.filter(event => event.type === 'result');
  const report = {
    status: '未完成', problems: [], estimate: '未知',
    foreign: events.length - runs.length, repeated: 0
  };
  const [result, ...others] = ends;
  if (!result) return report;
  if (others.some(item => !isDeepStrictEqual(item, result))) {
    return { ...report, status: '结果冲突' };
  }
  report.repeated = others.length;
  if (Number.isFinite(result.total_cost_usd) && result.total_cost_usd >= 0) {
    report.estimate = String(result.total_cost_usd);
  }
  if (result.subtype !== 'success' || result.is_error !== false) {
    return { ...report, status: '失败' };
  }
  report.problems = verifyDraft(orders, result.structured_output);
  report.status = report.problems.length ? '待更正' : '可复核';
  return report;
}

if (require.main === module) {
  for (const [run, length] of [['sat-2', 2], ['sat-1', 2], ['sat-2', 4]]) {
    console.log(run, '读取前 ' + length + ' 条', review(sample.slice(0, length), run));
  }
}

module.exports = { review, sample };
