const chart = [
  '..##..L',
  '....#*.',
  '.##.#..',
  '.*..##.',
  '..#....',
  '#S..*#.',
  '..#....'
];

const sides = { U: [0,-1], D: [0,1], L: [-1,0], R: [1,0] };
const lightCount = chart.join('').split('*').length - 1;
const cell = state => String.fromCharCode(65 + state.x) + (state.z + 1);

function createGame() {
  const z = chart.findIndex(row => row.includes('S'));
  return { x: chart[z].indexOf('S'), z, steps: 0, done: false, lights: new Set(), heading: 'U' };
}

function move(state, key) {
  if (state.done) return '已靠岸。再出航可以重玩。';
  const [dx, dz] = sides[key];
  const x = state.x + dx;
  const z = state.z + dz;
  const tile = chart[z]?.[x];
  if (!tile) return '到航图边缘了，请换方向。';
  if (tile === '#') return '前方是岩岛，请绕行。';
  if (tile === 'L' && state.lights.size < lightCount) {
    return '入口尚未点亮，还差 ' + (lightCount - state.lights.size) + ' 盏灯。';
  }
  state.x = x;
  state.z = z;
  state.heading = key;
  state.steps++;
  if (tile === 'L') {
    state.done = true;
    return '三盏灯全部亮起。小船安全抵达灯塔！';
  }
  if (tile === '*') {
    if (state.lights.has(cell(state))) return '这盏灯已经点亮。';
    state.lights.add(cell(state));
    return state.lights.size === lightCount ? '灯已集齐，请驶往 G1。' : cell(state) + ' 已点亮。';
  }
  return '航道畅通。';
}

if (typeof module !== 'undefined') module.exports = { createGame, move, cell, chart };
