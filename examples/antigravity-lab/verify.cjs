// Verify the learner's intentionally broken starting point and an isolated repair.
const assert = require('node:assert/strict');
const { spawnSync } = require('node:child_process');
const { readFileSync, writeFileSync, mkdtempSync, copyFileSync, unlinkSync, rmdirSync } = require('node:fs');
const { tmpdir } = require('node:os');
const { join } = require('node:path');
const { pathToFileURL } = require('node:url');

function read(name) {
  return readFileSync(join(__dirname, name), 'utf8').replace(/\r\n/g, '\n').trimEnd();
}

function checkTests(cwd, failing) {
  const run = spawnSync(process.execPath, ['--test', '--test-reporter=tap', 'seats.test.mjs'], {
    cwd, encoding: 'utf8'
  });
  assert.equal(run.status, failing ? 1 : 0, run.stderr + run.stdout);
  assert.match(run.stdout, /# tests 4\b/);
  assert.match(run.stdout, failing ? /# pass 3\b/ : /# pass 4\b/);
  assert.match(run.stdout, failing ? /# fail 1\b/ : /# fail 0\b/);
  if (failing) assert.match(run.stdout, /not ok 1 - 余票刚好够时可以全部订完/);
}

async function replay(path) {
  const { chooseSeats, shows } = await import(pathToFileURL(path).href);
  const left = new Map(shows.map(s => [s.id, s.left]));
  const log = read('desk.csv').split('\n').slice(1).map(row => {
    const [time, id, raw] = row.split(',');
    const before = left.get(id);
    const { accepted, remaining } = chooseSeats(before, Number(raw));
    left.set(id, remaining);
    return `${time} ${id} request=${raw} before=${before} accepted=${accepted ? 'yes' : 'no'} after=${remaining}`;
  });
  return log;
}

async function main() {
  checkTests(__dirname, true);
  const original = await replay(join(__dirname, 'seats.mjs'));
  assert.equal(original.join('\n'), read('events.log'));
  const dir = mkdtempSync(join(tmpdir(), 'bridge-theater-'));
  const created = [];
  try {
    const source = join(dir, 'seats.mjs');
    writeFileSync(source, read('seats.mjs').replace('quantity < left', 'quantity <= left'));
    created.push(source);
    const tests = join(dir, 'seats.test.mjs');
    copyFileSync(join(__dirname, 'seats.test.mjs'), tests);
    created.push(tests);
    checkTests(dir, false);
    const fixed = await replay(source);
    assert.deepEqual(fixed, [
      '13:01 A17 request=2 before=2 accepted=yes after=0',
      '13:02 B06 request=4 before=5 accepted=yes after=1',
      '13:03 A17 request=1 before=0 accepted=no after=0',
      '13:04 B06 request=2 before=1 accepted=no after=1',
      '13:05 B06 request=1 before=1 accepted=yes after=0',
      '13:06 C21 request=1 before=0 accepted=no after=0',
    ]);
    console.log('Original 3/4. Reference 4/4. All six requests match both timelines.');
  } finally {
    for (const file of created) unlinkSync(file);
    rmdirSync(dir);
  }
}

main().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
