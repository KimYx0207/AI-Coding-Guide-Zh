// Optional live request. Never run as part of the offline checks.
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { spawnSync } = require('node:child_process');

if (process.argv[2] !== '--live') {
  console.log('当前未发出请求。离线演练请运行 node review.cjs sample.json。');
} else {
  const prompt = readFileSync(join(__dirname, 'handover.txt'), 'utf8') +
    '\n请按以上条件输出各片的 id、state 和 quote。' +
    '引用应包含决定性的依据。可交时给两项的证据，待核时包含双方矛盾的原文。只用上述内容。';
  const schema = require('./result.schema.json');
  const run = spawnSync('claude', [
    '-p', prompt, '--output-format', 'json', '--json-schema', JSON.stringify(schema),
    '--tools', '', '--strict-mcp-config', '--no-session-persistence'
  ], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'inherit'] });
  if (run.error) throw run.error;
  if (run.status === 0) process.stdout.write(run.stdout);
  else process.exitCode = run.status ?? 1;
}
