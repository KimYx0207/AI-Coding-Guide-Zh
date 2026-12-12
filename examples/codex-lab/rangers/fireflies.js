function start() {
  return { x: 0, y: 0, left: 4, lights: [], lit: 0, status: 'playing' };
}

function step(state, move) {
  const moves = { right: [1,0], left: [-1,0], up: [0,-1], down: [0,1] };
  if (state.status !== 'playing' || !Object.hasOwn(moves, move)) return state;
  const [dx, dy] = moves[move];
  const x = state.x + dx;
  const y = state.y + dy;
  if (x < 0 || x > 2 || y < 0 || y > 2 || (x === 1 && y === 1)) return state;
  const cell = y * 3 + x;
  const lights = state.lights.slice();
  if ((cell === 1 || cell === 5) && !lights.includes(cell)) lights.push(cell);
  const left = state.left - 1;
  const won = cell === 8 && lights.length === 2;
  const status = won ? 'won' : (left ? 'playing' : 'lost');
  return { x, y, left, lights, lit: lights.length, status };
}

if (typeof module !== 'undefined') module.exports = { start, step };
