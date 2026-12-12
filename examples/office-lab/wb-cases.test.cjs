const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const { test } = require('node:test');

const read = name => fs.readFileSync(path.join(__dirname, 'wb-' + name), 'utf8').trim();
const rows = name => read(name).split(/\r?\n/).slice(1).map(r => r.split(','));

test('WB-12 两份资料按编号核对，保留仍有效的事实', () => {
  const original = read('first.txt');
  const change = read('change.txt');
  assert.match(original, /A-12/);
  assert.match(change, /B-09/);
  assert.match(original, /14:00、15:00/);
  assert.match(change, /14:35/);
  assert.match(change, /14 套/);
  assert.match(original, /8 人/);
  assert.match(original, /25 分钟/);
  assert.match(original, /10 分钟/);
  assert.match(change, /只供内部/);
});

test('WB-13 两场使用同一批材料，单场空位并非可接待人数', () => {
  const [[first, n], [second, m]] = rows('bookings.csv');
  const seats = Number(read('first.txt').match(/每场最多 (\d+) 人/)[1]);
  const total = Number(read('change.txt').match(/共 (\d+) 套/)[1]) - 1;
  assert.deepEqual([first, second], ['14:00', '14:35']);
  assert.deepEqual([seats - n, seats - m, total - n - m], [3, 2, 2]);
  assert.deepEqual([14 * 60 + 25 + 10, 14 * 60 + 35 + 25], [875, 900]);
});

test('WB-14 创作报价须分开计算新交付和已含项目', () => {
  const text = read('studio.txt');
  const values = Array.from(text.matchAll(/(\d+) 元/g), m => Number(m[1]));
  assert.deepEqual(values, [560, 150, 90, 760]);
  const [base, video, revision, limit] = values;
  assert.deepEqual([base + video, limit - base - video, base + video + revision - limit], [710, 50, 40]);
  assert.match(text, /不公开/);
});

test('WB-15 课程样本按有效笔数加权，缺失值不变成零', () => {
  const data = rows('returns.csv');
  const known = data.filter(([, a, b]) => a !== '' && b !== '');
  const sum = k => known.reduce((s, r) => s + Number(r[k]), 0);
  assert.deepEqual([known.length, data.length, sum(1), sum(2)], [2, 3, 25, 20]);
  assert.equal(known.reduce((s, r) => s + r[2] / r[1], 0) / known.length, 0.65);
  assert.equal(sum(2) / sum(1), 0.8);
  assert.equal((sum(2) + 1) / sum(1), 0.84);
  assert.match(read('seminar.txt'), /海报由队友/);
});

test('WB-16 印量上取整，并按送达时间和预算筛选', () => {
  const quotes = rows('print.csv');
  const total = n => quotes.map(([, pack, price, setup, delivery]) =>
    Math.ceil(n / pack) * pack * Number(price) + Number(setup) + Number(delivery)
  );
  assert.deepEqual(total(36), [98, 94, 89]);
  assert.deepEqual(total(41), [108, 125, 99]);
  assert.deepEqual(quotes.map(r => r[5]), ['10:30', '11:30', '待定']);
  assert.match(read('press.txt'), /11:00/);
});

test('WB-17 译文要保留时间码、否定语气与场次', () => {
  const subtitles = read('demo-en.srt');
  assert.equal((subtitles.match(/-->/g) || []).length, 3);
  assert.match(subtitles, /does not reserve/);
  assert.match(subtitles, /2:35 p\.m\./);
  assert.match(subtitles, /00:00:12,000/);
});
