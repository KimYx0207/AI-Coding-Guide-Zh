// deadline 与 now 使用相同的毫秒时钟。读数显示尚未走完的整秒。
export function left(deadline, now) {
  const seconds = Math.max(0, Math.ceil((deadline - now) / 1000));
  return [Math.floor(seconds / 60), seconds % 60].map(n => String(n).padStart(2, '0')).join(':');
}
