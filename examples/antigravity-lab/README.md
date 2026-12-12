# 剧场、影像馆与海岸实验室

同一部戏有两场。14 点还有 2 张，16 点半还有 5 张。有人想把下午两点剩下的两张都选走，页面却让他重新选。试着查出是规则写错、页面传错了数字，还是程序在判断时少算了一个边界。

这是专门给 [Google Antigravity 系列](../../docs/antigravity/AG-01-选对入口和项目.md)制作的本地样例。题目不需要登录、付款或网络接口。你可以只用 Node.js 24 先把题做完，再看看助手能帮你省哪一步。原始版本有一条故意失败的测试。

## 先准备练习副本

如果你刚打开 GitHub，可以下载[整套课程的压缩包](https://github.com/KimYx0207/AI-Coding-Guide-Zh/archive/refs/heads/main.zip)。解压后把 `examples/antigravity-lab` 整个文件夹复制到另一个位置。只打开这个副本，保留原件方便重做。文件名和层级保持不变。

在副本里打开终端。Windows 用户可以在文件资源管理器里打开文件夹，点击地址栏输入 `powershell`，按回车。先看版本和练习结果。

```bash
node --version
node --test seats.test.mjs
```

第一条应输出版本号。第二条中，`余票刚好够时可以全部订完` 会失败，另外三组应通过。若报找不到文件，先确认当前目录直接包含 `seats.test.mjs` 和 `seats.mjs`。这里没有 `package.json`，不需要运行安装命令。

## 想看页面，可以再做一次

```bash
node serve.cjs
```

保持这个终端打开，用浏览器访问 [本机练习页](http://127.0.0.1:4173/)。服务只在本机监听，只提供页面及其脚本和样式。直接双击 HTML 文件可能载入不了模块。端口已被占用时，检查自己是否已启动过一份服务。用另一个终端运行测试，结束时在启动服务的终端按 Ctrl+C。

1. 找到 A17，选 2 张，点击“选座”。看页面下方的回复，再看 A17 和 B06 各还有几张。
2. 刷新一次重新开始。这次让 A17 先选 1 张，再选 1 张。哪一次失败？这两次操作和直接选 2 张有什么共同点？
3. 先读[售票说明](brief.md)，再读[测试](seats.test.mjs)。不要先把测试改到通过。

## 哪份材料有什么用

| 想确认的事 | 打开这里 |
|---|---|
| 场次、限额和订票判断 | [seats.mjs](seats.mjs) |
| 点完按钮以后，页面怎样更新 | [app.mjs](app.mjs)、[index.html](index.html)、[style.css](style.css) |
| 先后六位访客各申请了几张 | [desk.csv](desk.csv) |
| 旧程序当时怎样处理 | [events.log](events.log) |
| 程序改对了，怎样用浏览器复测 | [第 3 课](../../docs/antigravity/AG-03-浏览器验收.md) |
| 想核对训练样例本身 | [独立复核程序](verify.cjs) |

`events.log` 是故障发生时的记录。修代码后不用改写这份历史资料。想重放当时的六次申请，请看[并行调查](../../docs/antigravity/AG-07-并行调查与工作树.md)。

`node verify.cjs` 专供原版练习使用。它先确认原始错误确实存在，再在临时副本中验证参考修复和六次申请，退出时移除测试副本。已经修好自己的 `seats.mjs` 后，请运行 `node --test seats.test.mjs` 检查四组结果。

## 拿到回复就能报数吗

第 8 课的[字段说明](report.schema.json)和[核对程序](report.cjs)专门检查旧流水。执行 `node --test report.test.cjs` 可以在本机看到正确回执、缺字段、类型不对和数字错误的区别。单独执行 `node report.cjs` 时程序会等你送入数据，完整的离线演示命令在[终端练习](../../docs/antigravity/AG-08-命令行与自动检查.md)。

## 做办公练习，只需打开 studio

[旧海报](studio/poster.txt)、[场务确认单](studio/approved.txt)、[内部讨论](studio/meeting.txt)对应[三份材料互相矛盾时怎样发通知](../../docs/antigravity/AG-06-插件与数据来源.md)。再加上[团队报名表](studio/teams.csv)，就能做[一页简报](../../docs/antigravity/AG-10-办公数据与调研.md)。想自己试，先不要看同目录的[答案笔记本](studio/attendance.ipynb)。确认过名单以后再打开它，逐项对照时间、人数和渠道。

## 三个可以带走的作品

保留整个 [harbor](harbor/) 目录。在电脑上双击 [island.html](harbor/island.html) 可以开船找灯塔，双击 [poster.html](harbor/poster.html) 可以换掉海报主体并导出离线卡片。对应[海岛寻路](../../docs/antigravity/AG-12-海岛灯塔寻路.md)和[海报拆层](../../docs/antigravity/AG-14-分层海报工作室.md)。

[实时弹珠](../../docs/antigravity/AG-13-实时弹珠与重连.md)需要运行本地服务。在本目录执行 `node harbor/server.cjs`，用两个窗口打开终端打印的同一地址，先猜落点，再故意让一边断开重连。结束时在终端按 Ctrl+C。运行 `node --test harbor/harbor.test.cjs` 可以复查航线、碰撞与计分。

## 把结果交给 Python 复核

[SDK 练习说明](sdk/README.md)从重复的申请和错误交班稿开始。先试离线回放，再按需要决定是否连接服务。安装官方开发包、登录和真实模型调用都有额外条件。
