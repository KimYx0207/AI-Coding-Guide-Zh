# 南湾观察站 · 离线练习包

南湾观察站是课程自编的虚构案例。以下命令在本机运行，不用密钥，不访问网络。网页可单独练习，命令行题建议使用 Node.js 22 或更新版本。

## 拿到材料

在 GitHub 仓库主页选择 **Code → Download ZIP**，解压后进入 `examples/codex-lab`。保留原件，再把整个 `rangers` 文件夹复制到另一处做题。终端进入副本，运行 `node -p "process.cwd()"` 确认末尾为自己的练习目录。只下载单页时，GitHub 上的预览不会把相邻文件一起带下来。

| 从哪一题开始 | 需要的原件 | 第一步和预期结果 |
|---|---|---|
| [CX-16 工单](../../../docs/codex/CX-16-工单分流与修复验证.md) | [值班记录](notes.md)、[日期函数](day.cjs)、[五项检查](day.check.cjs)和下一行的数据与程序 | `node --test day.check.cjs`。原件 3 项通过、2 项失败，按正文修后应为 5 项通过 |
| [CX-17 迁移](../../../docs/codex/CX-17-接口迁移与命令行工具.md) | [约定](api.md)、[旧数据](old.json)、[新数据](new.json)、[冲突数据](conflict.json)、[参考工具](records.cjs)及日期函数 | 先修日期。运行 `node records.cjs new.json --day 2026-05-02 --json`，应返回 L02、L03、L04 |
| [CX-18 评测](../../../docs/codex/CX-18-评测集与失败轨迹.md) | [题目与模拟过程](prompts.md)、上面四份业务原件、[答卷](answers.json)、[答案](cases.json)、[判卷器](score.cjs) | `node score.cjs base` 和 `node score.cjs next` 应得到 2/5、4/5，两次都退出 2 |
| [CX-19 展台](../../../docs/codex/CX-19-前端交付和多端验收.md) | [开放日简报](brief.md)、[展台](index.html)与下一行的游戏文件 | 双击本地 `index.html`，选择林缘，看到零条后点“查看全部” |
| [CX-20 游戏](../../../docs/codex/CX-20-浏览器游戏与状态测试.md) | [游戏页](game.html)、[规则](fireflies.js) | 双击本地 `game.html`，右、右、下、下应点亮两盏灯并获胜 |

## 检查原件和检查自己的答案是两次不同的操作

[课程自检](../rangers.test.cjs)放在 `rangers` 外层。回到原件所在的 `examples/codex-lab`，运行 `node --test rangers.test.cjs`，应为四组通过。它既要确认日期原题仍然能失败，又要确认给临时副本应用参考改法后可以通过。它不会给你在其他位置做的副本打分。

做完可用 [CX-21](../../../docs/codex/CX-21-编辑器与工程接入.md) 检查自己的交接记录，按 [CX-22](../../../docs/codex/CX-22-官方工程案例地图.md) 找对应官方案例。若桌面和终端结果不一样，先回到 [CX-23](../../../docs/codex/CX-23-工作区与用量排查.md) 确认运行位置，再查 [CX-24](../../../docs/codex/CX-24-配置与团队参考.md) 的设置入口。
