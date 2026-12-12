export const shows = [
  { id: 'A17', name: '潮汐来信', time: '14:00', room: '小剧场', left: 2 },
  { id: 'B06', name: '潮汐来信', time: '16:30', room: '小剧场', left: 5 },
  { id: 'C21', name: '风从桥下来', time: '19:00', room: '露台', left: 0 },
];

// 练习起点：这里保留了一处边界错误。请先用测试复现。
export function chooseSeats(left, quantity) {
  const accepted = Number.isInteger(quantity) && quantity >= 1 && quantity <= 4 && quantity < left;
  return { accepted, remaining: accepted ? left - quantity : left };
}
