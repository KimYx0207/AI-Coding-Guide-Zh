// 练习原件。先运行 day.check.cjs，保留一份未修改的副本。
module.exports = function dayOf(stamp) {
  return new Date(stamp).toISOString().slice(0, 10);
};
