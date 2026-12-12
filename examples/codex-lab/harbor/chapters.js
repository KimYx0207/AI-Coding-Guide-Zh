// 所有时间都用从节目开头算起的整数秒。章节起点由剪辑师给出。
const harbor = {
  duration: 183,
  marks: [
    [0, '开场，码头还没亮灯', '录音机里的潮声，来自防波堤的这一侧。'],
    [37, '最后一班渡轮', '三声短笛之后，师傅收回了跳板。'],
    [60, '修船铺的雨棚', '水滴落在两种铁皮上，能听出新旧。'],
    [113, '收网', '渔网晾上了横杆，浮球还在摇。'],
    [125, '夜市第一盏灯', '借着卖馄饨的小车，旧码头又亮起来。'],
    [162, '片尾，风往北吹', '回家路上，再听一次岸边的风。']
  ]
};

// 录入框接受总秒数或“分:秒”。时长范围由 locate 判断。
function readTime(raw) {
  const parts = raw.trim().match(/^(\d+)(?::([0-5]\d))?$/);
  if (!parts) return null;
  const seconds = parts[2] === undefined ? Number(parts[1]) : Number(parts[1]) * 60 + Number(parts[2]);
  return Number.isSafeInteger(seconds) ? seconds : null;
}

function clock(seconds) {
  return [Math.floor(seconds / 60), seconds % 60].map(n => String(n).padStart(2, '0')).join(':');
}

function locate(episode, seconds) {
  if (!Number.isInteger(seconds) || seconds < 0 || seconds >= episode.duration) return -1;
  return episode.marks.findIndex((row, index) => {
    const end = episode.marks[index + 1]?.[0] ?? episode.duration;
    return row[0] <= seconds && seconds <= end;
  });
}

if (typeof module !== 'undefined') module.exports = { harbor, readTime, clock, locate };
