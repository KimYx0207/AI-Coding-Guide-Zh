const element = name => document.getElementById(name);
const ctx = element('scene').getContext('2d');
ctx.scale(2,2);
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const beacons = [];
const reefs = [];
for (let z = 0; z < chart.length; z++) {
  for (let x = 0; x < chart[z].length; x++) {
    if (chart[z][x] === '*') beacons.push(cell({x,z}));
    if (chart[z][x] === '#') reefs.push(cell({x,z}));
  }
}
element('map').textContent = '浮标 ' + beacons.join('、') + '。岩岛 ' + reefs.join('、') + '。其余可航，灯塔在 G1。';

let game = createGame();
let before = game;
let start = 0;
let lastFrame = 0;

// 相机位于南面上方。离相机近的行更宽，高度沿竖直轴向上投影。
function project([x, y, z]) {
  const depth = 18 - (z - 3) * 0.68 - y * 0.73;
  const unit = 73 * 18 / depth;
  return [340 + (x - 3) * unit, 332 + ((z - 3) * 0.73 - y * 0.68) * unit];
}
function face(points, color, edge) {
  ctx.beginPath();
  for (const vertex of points) ctx.lineTo(...project(vertex));
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();
  if (edge) { ctx.strokeStyle = edge; ctx.lineWidth = 1; ctx.stroke(); }
}
function line(a, b, color, weight = 1) {
  ctx.beginPath();ctx.moveTo(...project(a));ctx.lineTo(...project(b));
  ctx.strokeStyle = color;ctx.lineWidth = weight;ctx.stroke();
}
function block(x, z, base, high, lower, upper, colors, n = 8) {
  const ring = (y, radius) => Array.from({length:n}, (_, i) => {
    const a = (i + 0.5) * 2 * Math.PI / n;
    return [x + radius * Math.cos(a), y, z + radius * Math.sin(a)];
  });
  const a = ring(base,lower);
  const b = ring(high,upper);
  // 背面先画。光从左侧照过来。
  const sides = a.map((p,i) => ({i, z:p[2] + a[(i+1)%n][2]})).sort((l,r) => l.z - r.z);
  for (const {i} of sides) {
    const j = (i + 1) % n;
    const shade = a[i][0] + a[j][0] < 2*x ? colors[1] : colors[2];
    face([a[i],a[j],b[j],b[i]], shade,shade);
  }
  if (upper) face(b,colors[0]);
}
const stone = ['#ead9a8','#8bb29e','#598782'];
const green = ['#bdda78','#469969','#277962'];
const white = ['#fffee2','#fff1c3','#9eb9b7'];
const red = ['#ffd186','#f66a42','#bd3e32'];
const dark = ['#285165','#163b4b','#102c3b'];

function island(x,z,port) {
  block(x,z,0,0.13,0.53,0.45,stone,7);
  block(x,z,0.13,0.17,0.39,0.35,green,7);
  if (port) {
    block(x,z,.17,.74,.22,.15,white);
    block(x,z,.37,.53,.21,.184,red);
    block(x,z,.74,.82,.22,.22,dark);
    block(x,z,.82,1.01,.14,.14,game.done ? ['#fff','#fff798','#ffb340'] : white);
    block(x,z,1.01,1.22,.22,0,red);
    return;
  }
  for (const [dx,dz,size] of [[-.1,-.07,.7],[.16,.08,.46]]) {
    const top = size + ((x+z) % 3) * .06;
    block(x+dx,z+dz,.16,.29,.036,.036,dark,5);
    block(x+dx,z+dz,.28,top,.18,0,green,6);
    block(x+dx,z+dz,.4,top+.13,.145,0,green,6);
  }
}
function beacon(x,z,lift) {
  const on = game.lights.has(cell({x,z}));
  const [cx,cy] = project([x,.23+lift,z]);
  const glow = ctx.createRadialGradient(cx,cy,0,cx,cy,44);
  glow.addColorStop(0,on ? '#85ffd8cc' : '#ffdc5799');
  glow.addColorStop(1,'transparent');
  ctx.fillStyle=glow;ctx.fillRect(cx-45,cy-45,90,90);
  block(x,z,lift,.08+lift,.26,.26,dark);
  block(x,z,.08+lift,.24+lift,.23,.14,on ? green : red);
  block(x,z,.24+lift,.39+lift,.08,.08,white);
  block(x,z,.39+lift,.5+lift,.15,.1,on ? ['#dcfff5','#4dffc8','#008977'] : ['#fffbd3','#ffdc65','#ff9e32']);
  const [tx,ty]=project([x,.76+lift,z]);
  ctx.fillStyle='#0b3c4e';ctx.fillRect(tx-16,ty-12,32,20);
  ctx.fillStyle='#fbf8d9';ctx.textAlign='center';ctx.font='bold 16px monospace';ctx.fillText(on?'✓':cell({x,z}),tx,ty+4);
}
function boat(x,z,y) {
  const [dx,dz]=sides[game.heading];
  const spot=(r,h,f)=>[x+dx*f-dz*r,y+h,z+dz*f+dx*r];
  const hull=[[-.18,-.3],[.18,-.3],[.2,.12],[0,.42],[-.2,.12]];
  const top=hull.map(([r,f])=>spot(r,.15,f));
  const bottom=hull.map(([r,f])=>spot(r*.7,0,f*.8));
  for (let i=0;i<5;i++) {
    const j=(i+1)%5;
    face([top[i],top[j],bottom[j],bottom[i]],'#d95034');
  }
  face(top,'#fff2b6','#f67546');
  block(x,z,.15+y,.27+y,.154,.146,red,6);
  block(x,z,.27+y,.42+y,.14,.14,white,6);
  block(x,z,.42+y,.47+y,.17,.17,dark,6);
  line([x,.47+y,z],[x,.75+y,z],'#ffecc2',2);
  face([[x,.74+y,z],[x+.27,.66+y,z],[x,.57+y,z]],'#ff6a44');
}
function label(text,x,z) {
  const [px,py]=project([x,0,z]);
  ctx.fillStyle='#a4d9d3';ctx.font='bold 17px monospace';ctx.textAlign='center';ctx.fillText(text,px,py+5);
}
function frame(now) {
  if (!calm.matches) requestAnimationFrame(frame);
  if (!calm.matches && now - lastFrame < 1000/36) return;
  lastFrame = now;
  const time = calm.matches ? 0 : now / 1000;
  const sky=ctx.createLinearGradient(0,0,0,680);
  sky.addColorStop(0,'#09283b');sky.addColorStop(.6,'#064456');sky.addColorStop(1,'#092c3e');
  ctx.fillStyle=sky;ctx.fillRect(0,0,680,680);
  for (let k=0;k<100;k++) {
    ctx.fillStyle='rgba(142,214,215,.15)';
    ctx.fillRect((k*211)%680+Math.sin(time+k)*3,(k*51.73)%680,9+(k%13),1.8);
  }
  const f=calm.matches ? 1 : Math.min(1, Math.max(0,(now-start)/185));
  const ease=f*f*(3-2*f);
  const sx=before.x+(game.x-before.x)*ease;
  const sz=before.z+(game.z-before.z)*ease;
  for(let x=0;x<7;x++)label('ABCDEFG'[x],x,-1.64);
  for(let z=0;z<7;z++){
    label(z+1,-.84,z);
    for(let x=0;x<7;x++){
      const d=.491;
      face([[x-d,0,z-d],[x+d,0,z-d],[x+d,0,z+d],[x-d,0,z+d]],['#096480','#096f85','#0b7788','#107e89'][(x*13+z*7)%4],'#318799');
      for(let k=0;k<3;k++) {
        const wave=Math.sin(x*4+z+time*1.4+k)*.09+k*.18-.25;
        line([x+wave,0,z+(k-1)*.24],[x+wave+.14,0,z+(k-1)*.24],'#6ac2c34d',2);
      }
    }
    for(let x=0;x<7;x++){
      const tile=chart[z][x];
      if (tile === '#' || tile === 'L') island(x,z,tile === 'L');
      if (tile === '*' && Math.hypot(sx-x,sz-z)>.37) beacon(x,z,Math.sin(time*2+x)*.028);
    }
    if (Math.round(sz)===z) boat(sx,sz,.045+Math.sin(time*3)*.027);
  }
  ctx.font='bold 14px monospace';ctx.textAlign='left';ctx.fillStyle='#d1efe2';
  ctx.fillText('N ↑     SOUTHWIND BAY',26,36);
  ctx.fillText('G1   /   LIGHTHOUSE',452,36);
  ctx.textAlign='center';ctx.font='bold 17px sans-serif';
  ctx.fillText(game.done ? '航行完成' : '小船 ' + cell(game) + '    ·    灯塔 G1',340,638);
}
function refresh(message) {
  element('position').textContent='位置 '+cell(game);
  element('count').textContent='亮灯 '+game.lights.size+' / '+lightCount;
  element('steps').textContent=game.steps+' 步';
  element('message').textContent=message;
  element('lights').replaceChildren(...beacons.map(code=>{
    const span=document.createElement('span');
    const on=game.lights.has(code);
    span.textContent=code+(on?' 已亮':' 待点亮');
    if (on) span.className='on';
    return span;
  }));
  if (calm.matches) frame(performance.now());
}
function navigate(key) {
  before={x:game.x,z:game.z};
  start=performance.now();
  refresh(move(game,key));
}
for (const button of document.querySelectorAll('[data-key]')) button.onclick=()=>navigate(button.dataset.key);
document.addEventListener('keydown', e=>{
  const key={ArrowUp:'U',ArrowDown:'D',ArrowLeft:'L',ArrowRight:'R'}[e.key];
  if (!key || e.altKey || e.metaKey || e.ctrlKey) return;
  e.preventDefault();
  navigate(key);
});
element('reset').onclick=()=>{
  game=createGame();
  before=game;
  refresh('回到 B6。试着向北走两格。');
};
calm.addEventListener('change',()=>requestAnimationFrame(frame));
refresh('向北走两格，先点亮 B4。');
if (!calm.matches) requestAnimationFrame(frame);
