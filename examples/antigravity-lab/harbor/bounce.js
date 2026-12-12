const width = 330;
const height = 420;
const radius = 9;
const pegRadius = 6;
const step = 1 / 120;
const pegs = [];
for (let row = 0; row < 6; row++) {
  for (let x = row % 2 ? 27.5 : 55; x < width; x += 55) pegs.push({ x, y: 116 + 45 * row });
}
const deadline = 102;

function makeBall(round) {
  // 同一轮的出发点与初速度固定，不随网页刷新而改变。
  return {
    round, tick: 0, x: 117 + round * 37 % 97, y: 18,
    vx: round * 29 % 87 - 43, vy: 0, bounces: 0, lane: null
  };
}

function advance(ball) {
  if (ball.lane !== null) return;
  ball.tick++;
  if (ball.tick <= 180) return;
  ball.vy += 410 * step;
  ball.x += ball.vx * step;
  ball.y += ball.vy * step;
  for (const peg of pegs) {
    const dx = ball.x - peg.x;
    const dy = ball.y - peg.y;
    const distance = Math.hypot(dx, dy);
    if (distance >= radius + pegRadius) continue;
    const nx = dx / distance;
    const ny = dy / distance;
    ball.x = peg.x + nx * (radius + pegRadius);
    ball.y = peg.y + ny * (radius + pegRadius);
    const speed = ball.vx * nx + ball.vy * ny;
    if (speed >= 0) continue;
    // 沿碰撞法线反弹，切线方向不变。每次碰撞损失一部分能量。
    ball.vx -= 1.64 * speed * nx;
    ball.vy -= 1.64 * speed * ny;
    // 球正好垂直落在钉顶时，按轮次给微小偏移，避免模型中的完全对称平衡。
    if (Math.abs(dx) < 0.001 && Math.abs(ball.vx) < 0.001) ball.vx = ball.round % 2 ? -2 : 2;
    ball.bounces++;
  }
  if (ball.x < radius || ball.x > width - radius) {
    ball.x = Math.max(radius, Math.min(width - radius, ball.x));
    ball.vx *= -0.78;
  }
  if (ball.y >= height - radius) {
    ball.y = height - radius;
    ball.lane = Math.floor(3 * ball.x / width);
  }
}

function makeScore() {
  return { frame: null, pick: null, correct: 0, attempts: 0 };
}

function canPredict(frame) {
  return frame.lane === null && frame.y < deadline && !frame.bounces;
}

function predict(score, lane) {
  const f = score.frame;
  if (!f || !canPredict(f) || score.pick !== null) return false;
  score.pick = lane;
  return true;
}

function receive(score, frame) {
  const previous = score.frame;
  if (previous) {
    if (frame.round < previous.round) return false;
    if (frame.round === previous.round && (frame.tick <= previous.tick || previous.lane !== null)) return false;
    if (frame.round > previous.round) score.pick = null;
  }
  score.frame = frame;
  if (frame.lane !== null && score.pick !== null) {
    score.attempts++;
    if (score.pick === frame.lane) score.correct++;
  }
  return true;
}

if (typeof module !== 'undefined') {
  module.exports = { makeBall, advance, makeScore, receive, predict, pegs, width, height, radius, pegRadius };
}
