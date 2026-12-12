const test = require('node:test');
const assert = require('node:assert/strict');
const { spawnSync } = require('node:child_process');
const { readFileSync, writeFileSync, copyFileSync, mkdtempSync, rmSync } = require('node:fs');
const { join } = require('node:path');
const { tmpdir } = require('node:os');

const cwd = join(__dirname, 'rangers');
const read = name => readFileSync(join(cwd, name), 'utf8');
function run(dir, ...args) {
  const env = { ...process.env };
  delete env.NODE_TEST_CONTEXT;
  return spawnSync(process.execPath, args, { cwd: dir, env, encoding: 'utf8' });
}

test('原始故障只影响两次跨日判断，修复后核对完整名单', () => {
  const start = run(cwd, '--test', '--test-reporter=tap', 'day.check.cjs');
  assert.equal(start.status, 1);
  assert.match(start.stdout, /# pass 3\b/);
  assert.match(start.stdout, /# fail 2\b/);
  assert.deepEqual([...start.stdout.matchAll(/^not ok \d+ - (.+)$/gm)].map(m => m[1]), ['当天零点','次日零点']);
  const args = ['records.cjs', 'new.json', '--day', '2026-05-02', '--json'];
  const old = run(cwd, ...args);
  assert.equal(old.status, 0, old.stderr);
  assert.deepEqual(JSON.parse(old.stdout).ids, ['L03','L04','L05']);
  const temp = mkdtempSync(join(tmpdir(), 'rangers-day-'));
  try {
    for (const f of ['day.check.cjs','records.cjs','old.json','new.json']) copyFileSync(join(cwd,f), join(temp,f));
    const answer = read('day.cjs').replace('new Date(stamp)', 'new Date(Date.parse(stamp) + 8 * 3600000)');
    writeFileSync(join(temp, 'day.cjs'), answer);
    const fixed = run(temp, '--test', '--test-reporter=tap', 'day.check.cjs');
    assert.equal(fixed.status, 0, fixed.stdout);
    assert.match(fixed.stdout, /# pass 5\b/);
    assert.match(fixed.stdout, /# fail 0\b/);
    for (const file of ['old.json', 'new.json']) {
      const result = run(temp, args[0], file, ...args.slice(2));
      assert.equal(result.status,0,result.stderr);
      assert.deepEqual(JSON.parse(result.stdout), {day:'2026-05-02', ids:['L02','L03','L04']});
    }
    const empty = run(temp, args[0], args[1], '--day','2026-05-04','--json');
    assert.equal(empty.status,0);
    assert.deepEqual(JSON.parse(empty.stdout).ids,[]);
  } finally {
    rmSync(temp, { recursive:true, force:true });
  }
});

test('迁移时少字段、无效时间、冲突编号不能悄悄消失', () => {
  const { normalize } = require('./rangers/records.cjs');
  const old = JSON.parse(read('old.json'));
  const current = JSON.parse(read('new.json'));
  assert.deepEqual(normalize(old),normalize(current));
  assert.equal(normalize(current).length,5);
  assert.deepEqual(normalize(current),normalize({ ...current, readings:[...current.readings].reverse() }));
  for (const change of [{at:'2026-02-30T12:00:00Z'},{at:'2026-05-01'},{id:''},{at:null},{id:7}]) {
    const broken=structuredClone(current);
    Object.assign(broken.readings[0],change);
    assert.throws(()=>normalize(broken));
  }
  assert.throws(()=>normalize({version:3,readings:[]}));
  assert.throws(()=>normalize(JSON.parse(read('conflict.json'))),/冲突.*L02/);
  for (const args of [['conflict.json','--day','2026-05-02','--json'],['new.json','--day','2026-04-31'],['new.json','--day','2026-05-02','--other'],[]]) {
    const fail=run(cwd,'records.cjs',...args);
    assert.equal(fail.status,1);
    assert.equal(fail.stdout,'');
    assert.ok(fail.stderr);
  }
});

test('评测按任务标识对齐，缺答与重复答不能抬高分数', () => {
  const { score } = require('./rangers/score.cjs');
  const expected = JSON.parse(read('cases.json'));
  const answers = JSON.parse(read('answers.json'));
  assert.deepEqual(score(expected, answers.base), ['T02','T03','T05']);
  assert.deepEqual(score(expected, [...answers.next].reverse()), ['T05']);
  assert.throws(() => score(expected, answers.next.slice(1)),/缺/);
  assert.throws(() => score(expected, [...answers.next,answers.next[0]]),/重复/);
  assert.throws(() => score(expected, [...answers.next,{key:'T99'}]),/未知/);
  const fixed=structuredClone(answers.next);
  fixed.find(x=>x.key==='T05').actions=[];
  assert.deepEqual(score(expected,fixed), []);
  fixed[0].ids.push(fixed[0].ids[0]);
  assert.deepEqual(score(expected,fixed),['T01']);
  assert.equal(run(cwd, 'score.cjs', 'base').status,2);
  assert.equal(run(cwd, 'score.cjs', 'next').status,2);
});

test('灯光游戏按图上的邻接关系走，碰壁不扣步，胜负和重置相互独立',()=>{
  const { start, step } = require('./rangers/fireflies.js');
  const initial=start();
  assert.deepEqual(step(initial,'up'),initial);
  assert.deepEqual(step(step(initial,'right'),'down'),step(initial,'right'));
  const play=moves=>moves.reduce(step,start());
  const win=play(['right','right','down','down']);
  assert.equal(win.status,'won');
  assert.equal(win.left,0);
  assert.deepEqual(step(win,'up'),win);
  const lose=play(['down','down','right','right']);
  assert.equal(lose.status,'lost');
  assert.equal(lose.left,0);
  const repeat=play(['right','left','right','left']);
  assert.equal(repeat.status,'lost');
  assert.equal(repeat.lit,1);
  assert.deepEqual(start(),initial);
  assert.equal(start().lit,0);
});
