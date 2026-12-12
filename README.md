# 老金的 AI 编程与办公教程

<div align="center">

<p>
  <a href="https://github.com/KimYx0207/AI-Coding-Guide-Zh"><img alt="Stars" src="https://img.shields.io/github/stars/KimYx0207/AI-Coding-Guide-Zh?style=flat-square&amp;logo=github&amp;label=Stars"></a>
  <a href="https://github.com/KimYx0207/AI-Coding-Guide-Zh/forks"><img alt="Forks" src="https://img.shields.io/github/forks/KimYx0207/AI-Coding-Guide-Zh?style=flat-square&amp;logo=github&amp;label=Forks"></a>
  <a href="LICENSE"><img alt="License" src="https://img.shields.io/github/license/KimYx0207/AI-Coding-Guide-Zh?style=flat-square&amp;label=License"></a>
</p>

</div>

剧场明明还剩两张票，为什么一次选两张却被拒绝？两场活动分别有 10 人和 30 人报名，出席率是 90% 和 50%，为什么全天的出席率只有 60%？这套课从这些具体问题出发，带你给助手准备材料、检查它做了什么，再拿原始数据或测试结果核对答案。

[飞书知识库](https://my.feishu.cn/wiki/WWTowljKriTaDzkqH8mc2Hv8nnh) · [练习材料](examples/README.md) · [更新记录](CHANGELOG.md) · [逐项对照](examples/official-index/README.md) · [版本与适用范围](#版本与适用范围) · [作者与许可](NOTICE)

**按工具选课**　[Claude Code](#claude-code) · [Codex](#codex) · [WorkBuddy](#workbuddy) · [Grok Bot](#grok-bot) · [豆包工作](#豆包工作) · [DeepSeek Harness](#deepseek-harnessdsh) · [Google Antigravity](#google-antigravity)

## 今天想做什么

**还没选工具？** 可以先读[读书会的三条笔记](docs/doubao-work/DW-01-从记录到交接单.md)，自己写一句交接说明，再对照文中的答案。想在电脑上动手，也可以直接做[六行日志练习](docs/dsh/DS-02-文件审查与验证.md)。只需 Node.js，无需配置模型。

| 从一个任务开始 | 先准备 | 跟着做 |
|---|---|---|
| 在终端里修一个小错误 | [安装 Claude Code](docs/claude-code/01-Claude-Code完整安装指南.md) | [让空任务列表显示 0%](docs/claude-code/02-基础使用完整指南.md#先修一个小-bug空任务列表为什么显示-nan) |
| 在桌面上查看代码改了哪几行 | [安装 Codex](docs/codex/CX-01-Codex-App安装与认证完整指南.md) | [修同一个错误，再审阅改动](docs/codex/CX-02-Codex-App桌面工作流完整指南.md#先用-app-修一个小-bug) |
| 把工作记录写成周报 | [安装 WorkBuddy](docs/workbuddy/WB-02-WorkBuddy安装与登录完整指南.md) | [保留改期和未完成的事项](docs/workbuddy/WB-01-WorkBuddy项目介绍完整指南.md#13-把任务交给它) |
| 查一张总数对、明细却可能错的表 | [打开七行订单表](examples/office-lab/orders.csv) | [按渠道核对订单和退款](docs/workbuddy/WB-03-WorkBuddy专家与专家团完整指南.md#13-第一次实战让数据分析师帮你看表格) |
| 解决几份产品说明互相矛盾的问题 | [打开三份新旧资料](examples/README.md) | [查清哪份已经生效](docs/workbuddy/WB-06-WorkBuddy知识库完整指南.md#第二步同一个问题查三份资料) |
| 让云端助手整理登记表 | [安装和登录 Grok Bot](docs/grok-bot/GB-01-第一次交办任务.md) | [找出还在保管的物品](docs/grok-bot/GB-01-第一次交办任务.md#把下面这段话粘进对话) |
| 根据报名记录做一页汇报 | [打开豆包工作](docs/doubao-work/DW-01-从记录到交接单.md) | [核对两场活动的整体出席率](docs/doubao-work/DW-03-表格与汇报.md#先做一张能复算的表) |
| 查报错后哪些任务还得重做 | [启动 DeepSeek Harness](docs/dsh/DS-01-启动与配置.md) | [按时间读六行日志](docs/dsh/DS-02-文件审查与验证.md#准备一份只有六行的日志) |
| 一步步查明剧场为什么有票却选不了 | [打开 Antigravity 和练习目录](docs/antigravity/AG-01-选对入口和项目.md) | [用手机宽度复测售完后的页面](docs/antigravity/AG-03-浏览器验收.md) |
| 从不断变动的报名表里还原傍晚六点的名单 | [报名流水](examples/antigravity-lab/studio/teams.csv) | [解释还有两席却不能叫候补的原因](docs/antigravity/AG-10-办公数据与调研.md) |

想做出能直接打开的成品，可以做[播客章节定位器](docs/codex/CX-15-播客章节定位器.md)、[互动排班页](docs/doubao-work/DW-06-互动排班页.md)，或[一份能追到原文的竞品比较页](docs/grok-bot/GB-06-竞品调研与页面.md)。还可以在[按岗位整理的 20 个案例](docs/antigravity/AG-11-官方案例实战地图.md)中选一道题，先写答案，再看反例。

需要完整项目，请下载[配套练习压缩包](https://github.com/KimYx0207/AI-Coding-Guide-Zh/archive/refs/heads/main.zip)，解压后保留文件夹结构。只想拿一份表格，可以点 GitHub 文件工具栏的 **Download raw file**。

Claude Code 和 Codex 入门课用的是[同一份代码](examples/progress-lab/README.md)。第一次运行时会看到 `NaN`，它表示算不出有效的数值。已经用 Claude Code 修过的读者，请为 Codex 另建一个目录，用原始文件[保存一次修改前的版本](docs/codex/CX-02-Codex-App桌面工作流完整指南.md#把练习目录交给-app)，才能对照两种工具各自改了什么。

想继续练习，可以打开 [10 个编程练习，分成 5 组](examples/ai-coding-lab/README.md) 和 [一页速查卡](docs/ai-coding/速查卡.md)。配套脚本可以离线核对样例。要知道你自己的助手做得怎样，还需要把它的实际输出和参考结果逐项比较。

## 教程目录

初次使用，从每组前两课开始。有具体问题，可以直接点每组后面的专题。想查某个官方功能，点各组的“官方功能与案例索引”。表中列出了原文、对应课号、练习结果或使用条件。

### Claude Code

第一次使用，先读前两篇。已经在项目里使用，可以按问题查[快速导航卡](docs/claude-code/快速导航卡.md)。 [官方功能与案例索引](examples/official-index/claude-code.md)

1. [安装、登录和启动 Claude Code](docs/claude-code/01-Claude-Code完整安装指南.md)
2. [读懂项目，修复第一个错误](docs/claude-code/02-基础使用完整指南.md)
3. [用斜杠命令处理日常任务](docs/claude-code/03-Commands系统完整指南.md)
4. [用 MCP 连接外部工具](docs/claude-code/04-MCP集成完整指南.md)
5. [用 Hooks 在指定步骤触发检查](docs/claude-code/05-Hooks系统完整指南.md)
6. [把独立任务交给子代理](docs/claude-code/06-Subagent子代理完整指南.md)
7. [把常用做法写成技能](docs/claude-code/07-Skills定制完整指南.md)
8. [安装和管理插件](docs/claude-code/08-Plugins生态完整指南.md)
9. [用 Agent SDK 把助手接进程序](docs/claude-code/09-Agent-SDK完整指南.md)
10. [让助手参与项目开发与检查](docs/claude-code/10-综合实战完整指南.md)
11. [管理团队权限和项目约定](docs/claude-code/11-企业实战完整指南.md)
12. [从手机或浏览器继续本地会话](docs/claude-code/12-Remote-Control完整指南.md)
13. [接收外部事件，安排定时任务](docs/claude-code/13-Channels与计划任务完整指南.md)
14. [批量检查交接单，拦住缺失和错误的答案](docs/claude-code/14-命令行批量核对.md)
15. [用检查点撤回一次改动，再去浏览器复测](docs/claude-code/15-撤回修改与浏览器复测.md)

**排单实战**　[16 会议记录和店长的回电](docs/claude-code/16-把会议记录变成排单规则.md) · [17 从截图复现窄屏错位](docs/claude-code/17-从截图复现窄屏问题.md) · [18 分工核对与工作树](docs/claude-code/18-并行会话与工作树.md) · [19 用两次错误练代码审查](docs/claude-code/19-审查一份看似正确的改动.md) · [20 插件计数和对照评测](docs/claude-code/20-插件评测与界面扩展.md) · [21 复核 SDK 交班答卷](docs/claude-code/21-SDK交班答卷与示例.md)

**按案例练习**　[22 十支团队的做法](docs/claude-code/22-十个团队的实战练习.md) · [23 从问题到原型的 20 道题](docs/claude-code/23-从问题到原型的提示练习.md) · [24 从测试到发布的 32 道题](docs/claude-code/24-从测试到发布的提示练习.md)

**交接与排障**　[25 电脑、手机与云端](docs/claude-code/25-桌面移动与云端接力.md) · [26 权限和团队试用](docs/claude-code/26-权限部署与团队试用.md) · [27 排查找不到的命令](docs/claude-code/27-命令配置与排障索引.md) · [28 迟到的答卷与重复费用](docs/claude-code/28-SDK运行与成本追踪.md) · [29 交付插件与查官方资料](docs/claude-code/29-官方目录与选课路线.md)

### Codex

前两篇从桌面应用开始。第 10 篇讲怎样在合并前审阅代码。要在命令行运行同一类任务，直接看第 12 篇。 [官方功能与案例索引](examples/official-index/codex.md)

1. [安装、登录和打开本地项目](docs/codex/CX-01-Codex-App安装与认证完整指南.md)
2. [修复错误，查看文件差异](docs/codex/CX-02-Codex-App桌面工作流完整指南.md)
3. [查找和使用命令](docs/codex/CX-03-Codex-Commands工作流入口完整指南.md)
4. [设置项目指令和操作权限](docs/codex/CX-04-Codex项目指令权限配置完整指南.md)
5. [通过 MCP 接入外部工具](docs/codex/CX-05-Codex-MCP外部工具完整指南.md)
6. [编写和使用技能](docs/codex/CX-06-Codex-Skills可复用工作流完整指南.md)
7. [管理插件和账号连接](docs/codex/CX-07-Codex-Plugins连接器完整指南.md)
8. [让多个助手分工](docs/codex/CX-08-Codex-Subagents多Agent协作完整指南.md)
9. [设置定时任务与提醒](docs/codex/CX-09-Codex-Automations后台任务完整指南.md)
10. [审阅改动和 GitHub 合并请求](docs/codex/CX-10-Codex-Review-GitHub-PR完整指南.md)
11. [把任务交给云端执行](docs/codex/CX-11-Codex-Web-Cloud辅助指南.md)
12. [使用 Codex 命令行](docs/codex/CX-12-Codex-CLI辅助完整指南.md)
13. [核对团队的安全设置](docs/codex/CX-13-Codex安全企业完整指南.md)
14. [在 Codex 和 Claude Code 之间选择](docs/codex/CX-14-Codex与Claude-Code对比指南.md)
15. [做一个播客章节定位器，再用一段九秒预告片复查](docs/codex/CX-15-播客章节定位器.md)

**做一个巡护工具**　[16 从三条工单定位故障](docs/codex/CX-16-工单分流与修复验证.md) · [17 兼容两版上报格式](docs/codex/CX-17-接口迁移与命令行工具.md) · [18 为失败任务补评测](docs/codex/CX-18-评测集与失败轨迹.md) · [19 验收开放日网页](docs/codex/CX-19-前端交付和多端验收.md) · [20 测试萤火巡线小游戏](docs/codex/CX-20-浏览器游戏与状态测试.md)

**接入自己的项目**　[21 编辑器与工程接入](docs/codex/CX-21-编辑器与工程接入.md) · [22 官方工程案例地图](docs/codex/CX-22-官方工程案例地图.md) · [23 工作区与用量排查](docs/codex/CX-23-工作区与用量排查.md) · [24 配置与功能入口](docs/codex/CX-24-配置与团队参考.md) · [25 团队权限与接入验收](docs/codex/CX-25-团队权限与接入验收.md)

### WorkBuddy

[按任务选课](docs/workbuddy/WB-00-阅读指南.md)。如果你只需要起草周报，可以直接复制第 1 篇里的材料，不用先连接邮箱。 [官方功能与案例索引](examples/official-index/workbuddy.md)

1. [从五条记录写出一份周报](docs/workbuddy/WB-01-WorkBuddy项目介绍完整指南.md)
2. [安装、登录和验证文件访问](docs/workbuddy/WB-02-WorkBuddy安装与登录完整指南.md)
3. [让专家核算订单，再独立复查](docs/workbuddy/WB-03-WorkBuddy专家与专家团完整指南.md)
4. [把每周要交代的要求保存成技能](docs/workbuddy/WB-04-WorkBuddy技能与技能市场完整指南.md)
5. [连接腾讯文档或 QQ 邮箱](docs/workbuddy/WB-05-WorkBuddy连接器与腾讯生态完整指南.md)
6. [从三份资料里找出有效规则](docs/workbuddy/WB-06-WorkBuddy知识库完整指南.md)
7. [每天生成摘要，避免重复处理](docs/workbuddy/WB-07-WorkBuddy自动化与计划任务完整指南.md)
8. [从手机继续桌面任务](docs/workbuddy/WB-08-WorkBuddy多端协同完整指南.md)
9. [写报表脚本，在不同目录并行修改](docs/workbuddy/WB-09-WorkBuddy-Coding-Mode编程模式完整指南.md)
10. [团队试用前核对账号、费用和权限](docs/workbuddy/WB-10-WorkBuddy企业账号安全与对比完整指南.md)
11. [整理三场会议，查出改期后谁会撞时间](docs/workbuddy/WB-11-会议与任务交接.md)

**项目交付**　[12 工作台与文件交接](docs/workbuddy/WB-12-新版工作台与文件交接.md) · [13 从海报到报名原型](docs/workbuddy/WB-13-从海报到报名原型.md) · [14 用 ima 分开处理报价与文案](docs/workbuddy/WB-14-用ima接单与创作.md) · [15 把课程作业做成求职作品](docs/workbuddy/WB-15-从课程笔记到求职作品.md)

**独立复核**　[16 三份报价和两轮审稿](docs/workbuddy/WB-16-多人审稿与文件交付.md) · [17 用一段英语选技能](docs/workbuddy/WB-17-十种技能怎么选.md) · [18 按官方场景找练习](docs/workbuddy/WB-18-官方实战与功能地图.md)

### Grok Bot

把需要持续跟进的工作交给云端助手。先做一次短任务，再考虑开启会消耗额度的定时任务。 [官方功能与案例索引](examples/official-index/grok-bot.md)

1. [安装和登录，核对失物招领表](docs/grok-bot/GB-01-第一次交办任务.md)
2. [让两个 Bot 分别排座、复核和交接文件](docs/grok-bot/GB-02-文件交接与复核.md)
3. [创建、检查和暂停巡检任务](docs/grok-bot/GB-03-例行任务与审批.md)
4. [在邮件、日历和资料之间核对接待安排](docs/grok-bot/GB-04-跨应用晨报.md)
5. [核对分批到货，把检查方法保存成技能](docs/grok-bot/GB-05-收货核对与技能.md)
6. [比较三种语音导览工具的报价，补证后修改分享页](docs/grok-bot/GB-06-竞品调研与页面.md)

**跟进日常工作**　[7 收件箱和会议行动项](docs/grok-bot/GB-07-收件箱与会前会后.md) · [8 行程、票价和住宿](docs/grok-bot/GB-08-出差方案与行程.md) · [9 询单报价与续约](docs/grok-bot/GB-09-询单报价与续约.md) · [10 志愿者招募与更正](docs/grok-bot/GB-10-招募与入场.md) · [11 发票、报销与月结](docs/grok-bot/GB-11-发票报销与月结.md)

**跨岗位交接**　[12 广告投放算哪种成本](docs/grok-bot/GB-12-投放与发布.md) · [13 把客服反馈交给工程师](docs/grok-bot/GB-13-客服与复现.md) · [14 共享 Bot 能看什么](docs/grok-bot/GB-14-团队权限与交接.md) · [15 官方模板与岗位案例](docs/grok-bot/GB-15-官方案例地图.md)

### 豆包工作

可以直接粘贴材料跟练。需要读取团队资料时，再核对登录的飞书组织和文档权限。 [官方功能与案例索引](examples/official-index/doubao-work.md)

1. [从三条笔记写一份交接单](docs/doubao-work/DW-01-从记录到交接单.md)
2. [对照两份飞书文档，写一份有出处的回复](docs/doubao-work/DW-02-飞书资料与出处.md)
3. [核对出席率，把表格做成一页汇报](docs/doubao-work/DW-03-表格与汇报.md)
4. [做公开调研，追查一条过期的活动信息](docs/doubao-work/DW-04-公开调研与来源.md)
5. [从改稿意见到幻灯片，检查每一页的数据](docs/doubao-work/DW-05-改稿与幻灯片.md)
6. [做一张能点的排班页，留出处理冲突的余地](docs/doubao-work/DW-06-互动排班页.md)

**把材料做成成品**　[7 从周报到客户方案](docs/doubao-work/DW-07-从周报到客户方案.md) · [8 经销政策和经营复盘](docs/doubao-work/DW-08-经销政策与经营复盘.md) · [9 五份报价做三页决策稿](docs/doubao-work/DW-09-研究材料与决策演示.md) · [10 短片选题与成片复核](docs/doubao-work/DW-10-短片选题与成片复核.md) · [11 用表格做借还应用](docs/doubao-work/DW-11-从表格到借还应用.md)

**把同事接进来**　[12 跨端交接与定时任务](docs/doubao-work/DW-12-跨端接力与定时任务.md) · [13 技能、连接器和 AI 同事](docs/doubao-work/DW-13-技能连接器与AI同事.md) · [14 在四份飞书文件里改同一个数](docs/doubao-work/DW-14-文档批注与四份交付.md) · [15 工作台和资料库](docs/doubao-work/DW-15-工作台与资料库.md) · [16 会议记录与外部分享](docs/doubao-work/DW-16-会议交接与协作权限.md) · [17 个人助理与今日看板](docs/doubao-work/DW-17-个人助理与今日看板.md) · [18 官方功能与案例地图](docs/doubao-work/DW-18-官方功能与案例地图.md)

### DeepSeek Harness（DSH）

适合想了解助手如何读文件、运行命令和留下记录的读者。已有 Node.js 的读者可以先做第 2 篇的离线练习。 [官方功能与案例索引](examples/official-index/dsh.md)

1. [启动本机服务，选择模型和工作区](docs/dsh/DS-01-启动与配置.md)
2. [复核乱序日志，找出仍然失败的任务](docs/dsh/DS-02-文件审查与验证.md)
3. [看执行轨迹，分清推算结果和实际运行](docs/dsh/DS-03-轨迹与插件.md)
4. [把排片约束写进计划和目标](docs/dsh/DS-04-计划和目标.md)
5. [给项目编写一项能发现错漏的校对技能](docs/dsh/DS-05-项目技能和校对.md)
6. [让多个助手分工，再核对各自的证据](docs/dsh/DS-06-团队与工作流.md)
7. [设置提醒，检查交接记录和停止条件](docs/dsh/DS-07-定时提醒和交接.md)
8. [按 GitHub 事件核对两批评审记录](docs/dsh/DS-08-GitHub评审事件.md)

**从原件做交付**　[9 核对旧会话与新通知](docs/dsh/DS-09-会话引用与历史导入.md) · [10 票务季报与办公文件](docs/dsh/DS-10-票务季报与办公文件.md) · [11 从四行日志认出三段音轨](docs/dsh/DS-11-周报与后台任务.md)

**接入与排障**　[12 命令行与 Python](docs/dsh/DS-12-命令行与Python接入.md) · [13 修复倒计时并做成工具](docs/dsh/DS-13-插件与工具实战.md) · [14 预览版本差异和升级](docs/dsh/DS-14-版本升级与环境排查.md) · [15 官方案例地图](docs/dsh/DS-15-官方案例地图.md)

### Google Antigravity

想学编程，可以在[桥下剧场](examples/antigravity-lab/README.md)亲手复现一次选座错误。做运营或产品，可以从第 6、10、11 课开始。练习中的售票和报名资料都是虚构的。 [官方功能与案例索引](examples/official-index/antigravity.md)

1. [选对 App、编辑器和项目，查清剧场投诉](docs/antigravity/AG-01-选对入口和项目.md)
2. [批注实施计划，判断该改哪一行](docs/antigravity/AG-02-实施计划与差异审查.md)
3. [在浏览器和手机宽度下重走选座流程](docs/antigravity/AG-03-浏览器验收.md)
4. [只改一句提示，给编辑器正确的上下文](docs/antigravity/AG-04-编辑器与上下文.md)
5. [区分长期规则和可复用技能，找出缺失的流水](docs/antigravity/AG-05-项目规则与技能.md)
6. [从本地文件到云文档，核实换场通知](docs/antigravity/AG-06-插件与数据来源.md)
7. [并行调查六次申请，隔离不同修法](docs/antigravity/AG-07-并行调查与工作树.md)
8. [用 agy 传回结果，由程序核对数字](docs/antigravity/AG-08-命令行与自动检查.md)
9. [选择本机远控或云端任务，交接未提交的工作](docs/antigravity/AG-09-远程任务与交接.md)
10. [根据四份材料和报名表，核清候补与空位](docs/antigravity/AG-10-办公数据与调研.md)
11. [按岗位选题，练习换场原型、观测数据和并发订票](docs/antigravity/AG-11-官方案例实战地图.md)

**三个创作项目**　[12 海岛寻路与灯塔](docs/antigravity/AG-12-海岛灯塔寻路.md) · [13 实时弹珠与断线重连](docs/antigravity/AG-13-实时弹珠与重连.md) · [14 替换海报的一层](docs/antigravity/AG-14-分层海报工作室.md)

**日常开发**　[15 命令行与编辑器接力](docs/antigravity/AG-15-命令行与编辑器接力.md) · [16 浏览器复核库存](docs/antigravity/AG-16-项目与浏览器现场复核.md) · [17 按任务挑命令](docs/antigravity/AG-17-按任务选择斜杠命令.md) · [18 迁移规则并审查插件](docs/antigravity/AG-18-迁移规则与插件审查.md)

**从 Python 调用助手**　[19 SDK 第一份答卷](docs/antigravity/AG-19-SDK第一份答卷.md) · [20 流式回复与恢复](docs/antigravity/AG-20-流式回复与会话恢复.md) · [21 并行核对库存](docs/antigravity/AG-21-工具与并行工作流.md) · [22 权限与故障恢复](docs/antigravity/AG-22-权限与异常恢复.md) · [23 十个综合示例](docs/antigravity/AG-23-十个综合示例怎么选.md)

## 版本与适用范围

本版为 v5.12，修订于 2026 年 12 月 12 日。需要查找旧版的完整案例时，可以打开 [v5.6 历史目录](https://github.com/KimYx0207/AI-Coding-Guide-Zh/tree/cf095df7d05f74be15c6f72bb35f06f97b81d369/docs)。

七个系列共 144 篇（含各系列的导读与案例地图），另有编程练习速查卡和 Claude Code 导航卡。下面列出本次核对的版本或官方说明。安装版本、所在地区和团队设置都可能影响你看到的功能。

| 工具 | 本次参考 | 跟练时注意 |
|---|---|---|
| Claude Code | [2.1.346](https://github.com/anthropics/claude-code/releases/tag/v2.1.346) | 在终端运行 `claude --version`，再对照所用命令的帮助 |
| Codex | [桌面版 26.1209、命令行 0.177.3](https://learn.chatgpt.com/docs/changelog) | 桌面版看应用信息，命令行用 `codex --version`，两者的版本号各自独立 |
| WorkBuddy | [5.12.3、灰度版 5.13.0 和 5.13.1](https://www.workbuddy.cn/docs/workbuddy/Changelog) | 新版从输入框旁的“＋”管理插件。灰度功能只对部分用户开放 |
| Grok Bot | [桌面版 1.11.1](https://grok.com/product/bot/changelog) 和[入门说明](https://docs.grok.com/grok-bot/get-started) | 先核对订阅与云端电脑的文件范围 |
| 豆包工作 | [个人与企业入口](https://www.feishu.cn/content/article/7677519271848610746) | 飞书组织、账号身份和授权范围会影响可读资料 |
| DeepSeek Harness | [0.2.2-rc.5](https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.2.2-rc.5) 和 [0.3.0-rc.1](https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.3.0-rc.1) | 基础练习按前一版演示。[新版差异](docs/dsh/DS-14-版本升级与环境排查.md)单独对照，先核对所用版本与 Node.js 要求 |
| Google Antigravity | [App 2.40.0](https://antigravity.google/docs/changelog/) 和[各入口说明](https://antigravity.google/docs/getting-started/) | App、CLI、IDE 和云端环境的能力不同，先核对正在用的入口 |

**停止维护** · [OpenClaw 的 12 篇历史教程](docs/停止维护/README.md) 已单独归档。飞书侧栏原第 03 栏已移到这里，其他栏目保留原编号。文中的安装和安全配置保留了当时的写法，使用前请查阅[上游现行文档](https://docs.openclaw.ai/)。

文中的产品操作图取自官方资料，练习页面截图和数据图来自本教程的示例。官方界面的文字和布局可能随版本变化。第三方产品截图及标识归各自权利人所有。

## 关于作者和配套项目

我是老金。过去做游戏研发和项目管理时，我经常需要核对进度、协调分工、判断一份报告能不能用。这些也是我选练习题时最关心的问题。

要把任务分工和结果复核用在自己的项目里，可以看 [Meta_Kim 中文说明](https://github.com/KimYx0207/Meta_Kim/blob/main/README.zh-CN.md)。需要具体的技能或自动检查示例，可以按需浏览 [Kim_Service](https://github.com/KimYx0207/Kim_Service)。两者都无需预先安装。

本教程和练习材料免费开放。工具账号、模型调用和部署可能产生费用，请在使用前查看对应服务的用量和计费说明。

## 📞 联系方式

<div align="center">
  <img src="images/二维码基础款.png" alt="联系方式" width="600"/>
  <p><strong>获取更多 AI 资讯、企业落地和高校培训支持</strong></p>
  <p>
    👤 <strong>作者：老金</strong> | 🔗 <a href="https://github.com/KimYx0207">GitHub</a> | 🌐 <a href="https://aiking.dev/">aiking.dev</a> | 𝕏 <a href="https://x.com/KimYx0207">老金带你玩AI</a> | 📱 微信公众号：<strong>老金带你玩AI</strong>
  </p>
  <p>老金的开源知识库，实时更新群二维码：https://my.feishu.cn/wiki/OhQ8wqntFihcI1kWVDlcNdpznFf</p>
</div>

### ☕ 请我喝杯咖啡

<div align="center">
  <p><strong>如果这个教程对你有帮助，欢迎打赏支持！</strong></p>
  <table align="center">
    <tr>
      <td align="center">
        <img src="images/微信.jpg" alt="微信收款码" width="300"/>
        <br/>
        <strong>微信支付</strong>
      </td>
      <td align="center">
        <img src="images/支付宝.jpg" alt="支付宝收款码" width="300"/>
        <br/>
        <strong>支付宝</strong>
      </td>
    </tr>
  </table>
</div>

---

## 🤝 贡献指南

欢迎到 [GitHub Issues](https://github.com/KimYx0207/AI-Coding-Guide-Zh/issues) 反馈问题或分享跟练经验。请附上篇号、操作系统、工具版本、做了哪一步、预期结果和实际结果。发截图或日志前，请遮住账号、密钥和私人资料。也欢迎直接提交修改建议（Pull Request）。

---

## 📄 许可证

本项目的原创内容采用 [MIT License](LICENSE) 开源协议。你可以复制、修改、分发和商用，但必须在副本或重要片段中保留版权声明与许可声明。教程作者为老金，原始仓库为 [KimYx0207/AI-Coding-Guide-Zh](https://github.com/KimYx0207/AI-Coding-Guide-Zh)，署名与原始来源见 [NOTICE](NOTICE)。文中引用的产品界面图来自各自的官方说明，转载时请另行核对原站的使用条件。
