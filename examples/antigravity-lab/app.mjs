import { chooseSeats, shows } from './seats.mjs';

const list = document.querySelector('#shows');
const available = document.querySelector('#available');
const message = document.querySelector('#message');
const empty = document.querySelector('#empty');

function filter() {
  for (const form of list.children) {
    form.hidden = available.checked && form.dataset.soldOut === 'true';
  }
  empty.hidden = Boolean(list.querySelector('form:not([hidden])'));
}

for (const show of shows) {
  const form = document.querySelector('#show').content.firstElementChild.cloneNode(true);
  form.setAttribute('aria-label', show.id + ' ' + show.name);
  form.querySelector('time').textContent = show.time;
  form.querySelector('.id').textContent = show.id;
  form.querySelector('h3').textContent = show.name;
  form.querySelector('.room').textContent = show.room;
  const quantity = form.elements.quantity;
  quantity.setAttribute('aria-label', show.id + ' 张数');
  const button = form.querySelector('button');
  function refresh() {
    const soldOut = show.left === 0;
    form.dataset.soldOut = String(soldOut);
    form.querySelector('strong').textContent = soldOut ? '已满座' : '余 ' + show.left + ' 张';
    button.disabled = quantity.disabled = soldOut;
  }
  form.addEventListener('submit', event => {
    event.preventDefault();
    const count = Number(quantity.value);
    const result = chooseSeats(show.left, count);
    if (!result.accepted) {
      message.textContent = show.id + ' 未选座，还剩 ' + show.left + ' 张，请核对张数。';
      quantity.focus();
      return;
    }
    show.left = result.remaining;
    refresh();
    filter();
    message.textContent = show.id + ' 已选 ' + count + ' 张，还剩 ' + show.left + ' 张。';
    if (button.disabled) available.focus();
  });
  refresh();
  list.append(form);
}
available.addEventListener('change', filter);
filter();
