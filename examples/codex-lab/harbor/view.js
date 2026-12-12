const form = document.querySelector('form');
const stamp = document.querySelector('#stamp');
const heading = document.querySelector('#chapter');
const detail = document.querySelector('#detail');
const list = document.querySelector('ol');
const needle = document.querySelector('.needle');
const wave = document.querySelector('.wave');

document.querySelector('#duration').textContent = clock(harbor.duration);
for (let i = 0; i < 92; i++) {
  const bar = document.createElement('i');
  bar.style.height = (6 + Math.abs(54 * Math.sin(i / 9) * Math.cos(i * 3.6)) + 27 * Math.abs(Math.sin(i))) + '%';
  wave.append(bar);
}

const buttons = harbor.marks.map(([start, title]) => {
  const item = document.createElement('li');
  const button = document.createElement('button');
  const time = document.createElement('span');
  time.textContent = clock(start);
  button.append(time, title);
  button.addEventListener('click', () => {
    stamp.value = clock(start);
    show();
  });
  item.append(button);
  list.append(item);
  return button;
});

function show() {
  const seconds = readTime(stamp.value);
  const index = locate(harbor, seconds);
  for (const [i, button] of buttons.entries()) {
    if (i === index) button.setAttribute('aria-current', 'true');
    else button.removeAttribute('aria-current');
  }
  stamp.setAttribute('aria-invalid', String(index === -1));
  needle.hidden = index === -1;
  if (index === -1) {
    heading.textContent = seconds === null ? '时间格式有误' : '已到片尾或超出时长';
    detail.textContent = seconds === null ? '请把 1 分钟写成 01:00 或 60。'
      : '本集最后一个可定位的时刻是 ' + clock(harbor.duration - 1) + '。';
    return;
  }
  needle.style.left = seconds / harbor.duration * 100 + '%';
  const [, title, description] = harbor.marks[index];
  heading.textContent = clock(seconds) + '　' + title;
  detail.textContent = description;
}
form.addEventListener('submit', event => {
  event.preventDefault();
  show();
});
show();
