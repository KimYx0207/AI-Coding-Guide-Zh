# 老金的 AI 编程与办公教程

<div align="center">

<p>
  <a href="https://github.com/KimYx0207/AI-Coding-Guide-Zh"><img alt="Stars" src="https://img.shields.io/github/stars/KimYx0207/AI-Coding-Guide-Zh?style=flat-square&amp;logo=github&amp;label=Stars"></a>
  <a href="https://github.com/KimYx0207/AI-Coding-Guide-Zh/forks"><img alt="Forks" src="https://img.shields.io/github/forks/KimYx0207/AI-Coding-Guide-Zh?style=flat-square&amp;logo=github&amp;label=Forks"></a>
  <a href="LICENSE"><img alt="License" src="https://img.shields.io/github/license/KimYx0207/AI-Coding-Guide-Zh?style=flat-square&amp;label=License"></a>
</p>

</div>

助手说“修好了”，你怎么知道它真的跑过测试？上午 10 人报名，出席率 90%。下午 30 人报名，出席率 50%。为什么全天的出席率是 60%？这里有六套中文教程。先挑一件你想做的事，用文里的虚构材料试一次，再对照原始记录、文件或测试结果判断答案能不能用。

[飞书知识库](https://my.feishu.cn/wiki/WWTowljKriTaDzkqH8mc2Hv8nnh) · [练习材料](examples/README.md) · [更新记录](CHANGELOG.md) · [旧版案例与工具版本](#版本与适用范围) · [作者与许可](NOTICE)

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

已经做过表格题？试试[独立核对两份发放率相同的报表](docs/doubao-work/DW-03-表格与汇报.md#独立练习核对资料发放表)。两份报告都写着 85%，但只有一份能对上原始记录。

想看一次完整的核对过程，可以从[七行订单的逐笔图解](docs/claude-code/07-Skills定制完整指南.md#先把计算规则讲清楚)开始。已经会算合计了，再试试[座位总数正确、分组却有错的表](docs/grok-bot/GB-02-文件交接与复核.md#试一份每行都算得通的错表)。喜欢用程序验证，可以下载[展馆交班练习](examples/dsh-lab/README.md)，看看哪些图片需要重做、哪些还得等回执。

打开订单表等单个材料后，可以点 GitHub 文件工具栏里的 **Download raw file** 下载原文件，也可以直接复制课程里的表格。

前两项用的是[同一份代码](examples/progress-lab/README.md)。第一次运行时会看到 `NaN`，它表示算不出有效的数值。已经用 Claude Code 修过的读者，请为 Codex 另建一个目录，用原始文件[保存一次修改前的版本](docs/codex/CX-02-Codex-App桌面工作流完整指南.md#把练习目录交给-app)，才能对照两种工具各自改了什么。

想继续练习，可以打开 [10 个编程练习，分成 5 组](examples/ai-coding-lab/README.md) 和 [一页速查卡](docs/ai-coding/速查卡.md)。配套脚本可以离线核对样例。要知道你自己的助手做得怎样，还需要把它的实际输出和参考结果逐项比较。

## 教程目录

### Claude Code

第一次使用，先读前两篇。已经在项目里使用，可以按问题查[快速导航卡](docs/claude-code/快速导航卡.md)。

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

### Codex

前两篇从桌面应用开始。第 10 篇讲怎样在合并前审阅代码。要在命令行运行同一类任务，直接看第 12 篇。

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

### WorkBuddy

[按任务选课](docs/workbuddy/WB-00-阅读指南.md)。如果你只需要起草周报，可以直接复制第 1 篇里的材料，不用先连接邮箱。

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

### Grok Bot

把需要持续跟进的工作交给云端助手。先做一次短任务，再考虑开启会消耗额度的定时任务。

1. [安装和登录，核对失物招领表](docs/grok-bot/GB-01-第一次交办任务.md)
2. [让两个 Bot 分别排座、复核和交接文件](docs/grok-bot/GB-02-文件交接与复核.md)
3. [创建、检查和暂停巡检任务](docs/grok-bot/GB-03-例行任务与审批.md)

### 豆包工作

可以直接粘贴材料跟练。需要读取团队资料时，再核对登录的飞书组织和文档权限。

1. [从三条笔记写一份交接单](docs/doubao-work/DW-01-从记录到交接单.md)
2. [对照两份飞书文档，写一份有出处的回复](docs/doubao-work/DW-02-飞书资料与出处.md)
3. [核对出席率，把表格做成一页汇报](docs/doubao-work/DW-03-表格与汇报.md)

### DeepSeek Harness（DSH）

适合想了解助手如何读文件、运行命令和留下记录的读者。已有 Node.js 的读者可以先做第 2 篇的离线练习。

1. [启动本机服务，选择模型和工作区](docs/dsh/DS-01-启动与配置.md)
2. [复核乱序日志，找出仍然失败的任务](docs/dsh/DS-02-文件审查与验证.md)
3. [看执行轨迹，分清推算结果和实际运行](docs/dsh/DS-03-轨迹与插件.md)

## 版本与适用范围

本版为 v5.10，修订于 2026 年 12 月 12 日。需要查找旧版的完整案例时，可以打开 [v5.6 历史目录](https://github.com/KimYx0207/AI-Coding-Guide-Zh/tree/cf095df7d05f74be15c6f72bb35f06f97b81d369/docs)。

六个系列共 47 篇，另有编程练习速查卡和 Claude Code 导航卡。下面列出本次核对的版本或官方说明。安装版本、所在地区和团队设置都可能影响你看到的功能。

| 工具 | 本次参考 | 跟练时注意 |
|---|---|---|
| Claude Code | [2.1.346](https://github.com/anthropics/claude-code/releases/tag/v2.1.346) | 在终端运行 `claude --version`，再对照所用命令的帮助 |
| Codex | [桌面版 26.1209、命令行 0.177.3](https://learn.chatgpt.com/docs/changelog) | 桌面版看应用信息，命令行用 `codex --version`，两者的版本号各自独立 |
| WorkBuddy | [5.12.3、灰度版 5.13.0 和 5.13.1](https://www.workbuddy.cn/docs/workbuddy/Changelog) | 新版从输入框旁的“＋”管理插件。灰度功能只对部分用户开放 |
| Grok Bot | [入门与桌面端说明](https://docs.grok.com/grok-bot/get-started) | 先核对订阅与云端电脑的文件范围 |
| 豆包工作 | [个人与企业入口](https://www.feishu.cn/content/article/7677519271848610746) | 飞书组织、账号身份和授权范围会影响可读资料 |
| DeepSeek Harness | [0.2.2-rc.5](https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.2.2-rc.5) | 本课按指定的开发者预览版本演示，需 Node.js 24.9.0 或更高版本 |

**停止维护** · [OpenClaw 的 12 篇历史教程](docs/停止维护/README.md) 已单独归档。飞书侧栏原第 03 栏已移到这里，其他栏目保留原编号。文中的安装和安全配置保留了当时的写法，使用前请查阅[上游现行文档](https://docs.openclaw.ai/)。

文中的产品操作图来自相应产品的官方资料，示例数据图按本课材料绘制。官方界面的文字和布局可能随版本变化。第三方产品截图及标识归各自权利人所有。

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
