# 课程练习材料

这里的项目、人物、订单和产品规则都是为本课程编写的虚构样例。可以直接拿来跟练，再换成你有权使用的工作材料。

| 今天练什么 | 材料 | 对应课程 |
|---|---|---|
| 修复空列表的进度计算 | [进度计算练习](progress-lab/README.md) | [Claude Code 02](../docs/claude-code/02-基础使用完整指南.md#先修一个小-bug空任务列表为什么显示-nan)、[Codex CX-02](../docs/codex/CX-02-Codex-App桌面工作流完整指南.md#先用-app-修一个小-bug) |
| 把零散记录写成周报 | [工作记录](office-lab/work-notes.md) | [WorkBuddy WB-01](../docs/workbuddy/WB-01-WorkBuddy项目介绍完整指南.md#13-把任务交给它) |
| 去重、处理缺失值、汇总净收入 | [订单样例 CSV](office-lab/orders.csv) | [WorkBuddy WB-03](../docs/workbuddy/WB-03-WorkBuddy专家与专家团完整指南.md#13-第一次实战让数据分析师帮你看表格) |
| 从新旧资料中找有依据的答案 | [旧版说明](office-lab/guide-v1.md)、[生效说明](office-lab/guide-v2.md)、[讨论草稿](office-lab/guide-draft.md) | [WorkBuddy WB-06](../docs/workbuddy/WB-06-WorkBuddy知识库完整指南.md#第二步同一个问题查三份资料) |
| 根据更正记录区分两把黑伞 | [闭馆登记表](office-lab/gb-counter.txt) | [Grok Bot GB-01](../docs/grok-bot/GB-01-第一次交办任务.md) |
| 两位 Bot 交叉复核名额 | [上午座位表](office-lab/seats.csv)、[下午变更单](office-lab/changes.txt)、[故意填错的表](office-lab/gb-seats-draft.csv)、[第二版变更单](office-lab/gb-changes-v2.txt) | [Grok Bot GB-02](../docs/grok-bot/GB-02-文件交接与复核.md) |
| 识别过期的巡检记录 | [第三批巡检表](office-lab/gb-inspection-r3.txt) | [Grok Bot GB-03](../docs/grok-bot/GB-03-例行任务与审批.md) |
| 根据报名人数制作一页汇报 | [两场活动记录](office-lab/events.csv)、[可改数字的参考工作簿](office-lab/dw-events-check.xlsx) | [豆包工作 DW-03](../docs/doubao-work/DW-03-表格与汇报.md) |
| 独立核对两份发放率相同的报表 | [发放记录](office-lab/handouts.csv) | [豆包工作 DW-03](../docs/doubao-work/DW-03-表格与汇报.md#独立练习核对资料发放表) |
| 查任务重试后是否仍然失败 | [展馆图片重试清单](./dsh-lab/README.md) | [DSH DS-02](../docs/dsh/DS-02-文件审查与验证.md) |
| 完成带评估的 AI Coding 实操 | [10 个练习与 5 条 Agent 评估流程](ai-coding-lab/README.md) | [一页速查卡](../docs/ai-coding/速查卡.md) |

## 用同一份材料再做一遍

下面都是为了练习而设计的失败现场。网页请先[下载压缩包](https://github.com/KimYx0207/AI-Coding-Guide-Zh/archive/refs/heads/main.zip)，解压后再打开，GitHub 文件预览只会显示源代码。想查看某一项官方功能的适用条件，可以按[系列查找原文和练习](official-index/README.md)。

| 从这个场景开始 | 打开什么 | 改一个条件再试 |
|---|---|---|
| [Claude Code 的暗房](../docs/claude-code/16-把会议记录变成排单规则.md) | [登记本](claude-code-lab/darkroom/notes.md)和[排单页](claude-code-lab/darkroom/board.html) | 推演取消 B12，检查 N20 能不能补上，再把原单切回来 |
| [Codex 的南湾观察站](../docs/codex/CX-16-工单分流与修复验证.md) | [工单、接口、网页和游戏](codex-lab/rangers/README.md) | 用第二批上报或换一条路线，检查修复是否只对原题有效 |
| [WorkBuddy 的客户交付](../docs/workbuddy/WB-16-多人审稿与文件交付.md) | [报价表](office-lab/wb-quotes.xlsx)与[审批稿](office-lab/wb-review.docx) | 一条反馈改变后，找出第二版要一起改动的数字和结论 |
| [Grok Bot 的故障复现](../docs/grok-bot/GB-13-客服与复现.md) | [客服材料](office-lab/gb-support.txt)与[复现页](office-lab/gb-replay.html) | 从普通场切到加映场，逐个检查页面和下载数据引用的场次 |
| [豆包工作的借还应用](../docs/doubao-work/DW-11-从表格到借还应用.md) | [借还记录](office-lab/dw-desk.csv)与[借还台](office-lab/dw-desk.html) | 换一张旧单号，确认在用的工具没有被错误归还 |
| [DSH 的听音展](../docs/dsh/DS-10-票务季报与办公文件.md) | [办公文件、回执与命令](dsh-lab/exhibition/README.md) | 只改一笔退款，重新核对季报合计和环比 |
| [Antigravity 的海报](../docs/antigravity/AG-14-分层海报工作室.md) | [四层海报](antigravity-lab/harbor/poster.html) | 换主体后导出，在空目录重开卡片，确认文字和其他图层保留 |

## 想从头做到交接，可以试这些项目

解压后只打开要用的子目录。第一次做题，先按正文要求拿材料，暂时把同一目录下的参考答案留给自己。

| 想练的任务 | 材料 | 对应课程 |
|---|---|---|
| 把四条放映交接记录分成可交、待补和待核 | [影展交接单和模拟回执](claude-code-lab/README.md) | [Claude Code 14](../docs/claude-code/14-命令行批量核对.md) |
| 修好售票逻辑后，只撤回影响提示的那一次修改 | [选座程序](antigravity-lab/README.md) | [Claude Code 15](../docs/claude-code/15-撤回修改与浏览器复测.md) |
| 用不同的报名顺序找出同分时的错误 | [六种排列](codex-lab/README.md) | [Codex CX-03](../docs/codex/CX-03-Codex-Commands工作流入口完整指南.md) |
| 区分相同名称与重复编号 | [待发目录](codex-lab/catalog/listed.txt)、[签发清单](codex-lab/catalog/approved.txt) | [Codex CX-06](../docs/codex/CX-06-Codex-Skills可复用工作流完整指南.md)、[CX-08](../docs/codex/CX-08-Codex-Subagents多Agent协作完整指南.md) |
| 找出播客换章的第一秒 | [章节定位器、正片和预告片](codex-lab/harbor/README.md) | [Codex CX-15](../docs/codex/CX-15-播客章节定位器.md) |
| 让一张报表指出输入中哪一行有问题 | [浏览器报表](office-lab/wb-report.html) | [WorkBuddy WB-09](../docs/workbuddy/WB-09-WorkBuddy-Coding-Mode编程模式完整指南.md) |
| 从三场同名会议里认出改期和承诺 | [会议记录](office-lab/wb-meetings.txt) | [WorkBuddy WB-11](../docs/workbuddy/WB-11-会议与任务交接.md) |
| 看日历、邮件和步行时间，判断能否赶上下一场 | [晨间材料](office-lab/gb-brief.txt) | [Grok Bot GB-04](../docs/grok-bot/GB-04-跨应用晨报.md) |
| 核对分批收货和重复扫描 | [采购单](office-lab/gb-purchase.csv)、[收货单](office-lab/gb-incoming.csv) | [Grok Bot GB-05](../docs/grok-bot/GB-05-收货核对与技能.md) |
| 用同一组要求比较三种语音导览工具 | [供应商材料和补充信息](office-lab/gb-vendors.txt) | [Grok Bot GB-06](../docs/grok-bot/GB-06-竞品调研与页面.md) |
| 查清五条活动信息中哪条还可以报名 | [活动资料](office-lab/dw-calendar.txt) | [豆包工作 DW-04](../docs/doubao-work/DW-04-公开调研与来源.md) |
| 修改幻灯片里的数字和相关结论 | [三页旧稿与更正](office-lab/dw-slides.txt) | [豆包工作 DW-05](../docs/doubao-work/DW-05-改稿与幻灯片.md) |
| 在四行排班表里改数字，看哪个岗位还缺人 | [原表](office-lab/dw-duty.csv)、[互动页](office-lab/dw-duty.html) | [豆包工作 DW-06](../docs/doubao-work/DW-06-互动排班页.md) |
| 调整放映场次，检查海报、交班和评审记录 | [东厅放映日](dsh-lab/screening/README.md) | [DSH DS-04](../docs/dsh/DS-04-计划和目标.md)、[DS-08](../docs/dsh/DS-08-GitHub评审事件.md) |
| 复现选座错误，检查同名场次的余票 | [剧场页面和测试](antigravity-lab/README.md) | [Antigravity AG-02](../docs/antigravity/AG-02-实施计划与差异审查.md)、[AG-03](../docs/antigravity/AG-03-浏览器验收.md) |
| 比较六次申请实际发生和按新规则重放的结果 | [申请表](antigravity-lab/desk.csv)、[历史流水](antigravity-lab/events.log) | [Antigravity AG-07](../docs/antigravity/AG-07-并行调查与工作树.md)、[AG-08](../docs/antigravity/AG-08-命令行与自动检查.md) |
| 找出活动通知里哪些是提案、哪些已批准 | [旧海报](antigravity-lab/studio/poster.txt)、[确认单](antigravity-lab/studio/approved.txt)、[会议记录](antigravity-lab/studio/meeting.txt) | [Antigravity AG-06](../docs/antigravity/AG-06-插件与数据来源.md) |
| 解释空着两个座位为何还不能叫人入场 | [报名表](antigravity-lab/studio/teams.csv)、[计算笔记本](antigravity-lab/studio/attendance.ipynb) | [Antigravity AG-10](../docs/antigravity/AG-10-办公数据与调研.md) |

在 GitHub 打开单个材料文件后，点文件工具栏里的下载按钮（Download raw file）。找不到时，选择 Raw 查看原文，再按原文件名保存。只做第一题的读者可以直接从对应课程复制材料。

先保留原始材料，在自己新建的练习目录中操作。办公练习可以从纯文本开始。要验证改一格后图表会不会变，请用支持公式和图表的表格软件打开工作簿。进度计算和展馆复核练习需要本机能运行 `node --version`。Codex App 的 Review 跟练还需要 Git 和本地初始提交，CX-02 已给出步骤。不需要真实客户数据、付费连接器或部署服务。

进度、播客、排片和选座练习的原版都留有需要你找出的错误。请从各自的说明进入，先确认失败位置吻合，再改代码。下载的 HTML 要保留 `.html` 后缀，播客页面需要同目录的脚本和样式。剧场页面请按说明用 `node serve.cjs` 启动。

所有样例采用仓库的 [MIT License](../LICENSE)。

## 一次核对三套办公练习

在仓库根目录使用 Node.js 24。下面三项分别核对豆包工作、Grok Bot 和 WorkBuddy 的练习材料。它们能帮你复算题目中的数据，不能代替在实际产品中查看文档、权限和界面。

```bash
node --test examples/office-lab/dw-cases.test.cjs
node --test examples/office-lab/gb-cases.test.cjs
node --test examples/office-lab/wb-cases.test.cjs
```
