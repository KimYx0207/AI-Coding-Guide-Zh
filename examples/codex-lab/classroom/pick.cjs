// 第一版只按报名时间排序。请用同一批记录的不同导出顺序验证它。
module.exports = function pick(entries) {
  return [...entries]
    .sort((a, b) => a.time.localeCompare(b.time))
    .slice(0, 2)
    .map(entry => entry.id);
};
