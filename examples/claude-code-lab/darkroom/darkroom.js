// 订单按首次登记排队。同一编号的后续消息可以更正张数或状态。
const orders = [
  { id: '007', revision: 1, quantity: 3, state: 'ready' },
  { id: '7',   revision: 1, quantity: 2, state: 'ready' },
  { id: 'A08', revision: 1, quantity: 3, state: 'ready' },
  { id: 'H03', revision: 1, quantity: 1, state: 'hold' },
  { id: 'B12', revision: 1, quantity: 4, state: 'ready' },
  { id: 'N20', revision: 1, quantity: 1, state: 'ready' },
  { id: 'A08', revision: 2, quantity: 2, state: 'ready' }
];

function schedule(rows) {
  const queue = new Map();
  const seen = new Map();
  for (const row of rows) {
    const { id, revision, quantity, state } = row;
    if (typeof id !== 'string' || !id.trim() || !Number.isSafeInteger(revision) || revision < 1 ||
        !Number.isInteger(quantity) || quantity < 1 || quantity > 8 ||
        !['ready', 'hold', 'cancelled'].includes(state)) {
      throw new Error('请核对订单 ' + id);
    }
    const key = id + ':' + revision;
    const previous = seen.get(key);
    if (previous && (previous.quantity !== quantity || previous.state !== state)) {
      throw new Error('同一版本有两种说法，请核对 ' + id);
    }
    seen.set(key, row);
    if (!queue.has(id) || revision > queue.get(id).revision) queue.set(id, row);
  }

  const printing = [], waiting = [], held = [];
  let sheets = 0;
  for (const { id, quantity, state } of queue.values()) {
    if (state === 'cancelled') continue;
    if (state === 'hold') {
      held.push(id);
    } else if (waiting.length || sheets + quantity > 8) {
      waiting.push(id);
    } else {
      printing.push(id);
      sheets += quantity;
    }
  }
  return { printing, waiting, held, sheets, free: 8 - sheets };
}

// 只核对 JSON 答卷，不执行答卷要求的任何动作。
function verifyDraft(rows, draft) {
  if (!draft || Array.isArray(draft) || typeof draft !== 'object') return ['格式'];
  const expected = schedule(rows);
  const fields = new Set([...Object.keys(expected), ...Object.keys(draft)]);
  return [...fields].filter(key => !Object.hasOwn(expected, key) ||
    JSON.stringify(expected[key]) !== JSON.stringify(draft[key]));
}

if (typeof module !== 'undefined') module.exports = { orders, schedule, verifyDraft };
