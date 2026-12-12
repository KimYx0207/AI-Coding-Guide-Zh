# 老金的 AI 编程教程 · Claude Code、Codex 和 WorkBuddy

<div align="center">

<p>
  <a href="https://github.com/KimYx0207/AI-Coding-Guide-Zh"><img alt="Stars" src="https://img.shields.io/github/stars/KimYx0207/AI-Coding-Guide-Zh?style=flat-square&amp;logo=github&amp;label=Stars"></a>
  <a href="https://github.com/KimYx0207/AI-Coding-Guide-Zh/forks"><img alt="Forks" src="https://img.shields.io/github/forks/KimYx0207/AI-Coding-Guide-Zh?style=flat-square&amp;logo=github&amp;label=Forks"></a>
  <a href="LICENSE"><img alt="License" src="https://img.shields.io/github/license/KimYx0207/AI-Coding-Guide-Zh?style=flat-square&amp;label=License"></a>
</p>

</div>

大家好，我是老金。刚装好一个 AI 工具，最容易卡住的地方，往往是打开它以后，不知道该把哪个文件交给它、第一句话该怎么说。于是我把平时做项目会碰到的问题拆开，一步一步写进这三套教程里。

比如看板上冒出来一个 `NaN%`，用 Claude Code 可以在终端里追到出错的那行代码，用 Codex 可以在桌面上把修改前后的文件放在一起看。平时不写代码的朋友，直接从 WorkBuddy 开始，拿五条工作记录写一份周报。三套课各自都能从头学，选一套就能开始。

[飞书知识库](https://my.feishu.cn/wiki/WWTowljKriTaDzkqH8mc2Hv8nnh) · [练习材料](examples/README.md) · [更新记录](CHANGELOG.md) · [作者与许可](NOTICE)

[Claude Code](#claude-code) · [Codex](#codex) · [WorkBuddy](#workbuddy) · [版本与适用范围](#版本与适用范围)

## 今天想做什么

| 从一个任务开始 | 先准备 | 跟着做 |
|---|---|---|
| 在终端里修一个小错误 | [安装 Claude Code](docs/claude-code/01-Claude-Code完整安装指南.md) | [让空任务列表显示 0%](docs/claude-code/02-基础使用完整指南.md#先修一个小-bug空任务列表为什么显示-nan) |
| 在桌面上查看代码改了哪几行 | [安装 Codex](docs/codex/CX-01-Codex-App安装与认证完整指南.md) | [修同一个错误，再审阅改动](docs/codex/CX-02-Codex-App桌面工作流完整指南.md#先用-app-修一个小-bug) |
| 把工作记录写成周报 | [安装 WorkBuddy](docs/workbuddy/WB-02-WorkBuddy安装与登录完整指南.md) | [保留改期和未完成的事项](docs/workbuddy/WB-01-WorkBuddy项目介绍完整指南.md#13-把任务交给它) |
| 查一张总数对、明细却可能错的表 | [下载七行订单](examples/office-lab/orders.csv) | [按渠道核对订单和退款](docs/workbuddy/WB-03-WorkBuddy专家与专家团完整指南.md#13-第一次实战让数据分析师帮你看表格) |
| 解决几份产品说明互相矛盾的问题 | [打开三份新旧资料](examples/README.md) | [查清哪份已经生效](docs/workbuddy/WB-06-WorkBuddy知识库完整指南.md#第二步同一个问题查三份资料) |

前两行用的是[同一份代码](examples/progress-lab/README.md)。第一次运行测试时，你会看到 `NaN`，它表示算出来的值不是有效数字。修好后，空列表应该返回 `0`。再试试完成 3 项、共 8 项的情况。如果结果是 `38`，就说明这个例子里的四舍五入也保留了下来。

想继续练习，可以打开 [10 个编程练习，分成 5 组](examples/ai-coding-lab/README.md) 和 [一页速查卡](docs/ai-coding/速查卡.md)。配套脚本可以离线核对样例。要知道你自己的助手做得怎样，还需要把它的实际输出和参考结果逐项比较。

## 教程目录

Claude Code 有 13 篇，Codex 有 14 篇，WorkBuddy 含阅读指南共 11 篇。每篇都可以按标题查找操作步骤、例子和常见问题。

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

## 版本与适用范围

更新于 2026 年 12 月 12 日。下表列的是编写教程时核对的版本，读者不必为了跟练降级。遇到菜单或命令不同，先看自己的版本，再点表中的官方记录核对。

| 工具 | 本次参考 | 跟练时注意 |
|---|---|---|
| Claude Code | [2.1.346](https://github.com/anthropics/claude-code/releases/tag/v2.1.346) | 在终端运行 `claude --version`，再对照所用命令的帮助 |
| Codex | [桌面版 26.1209、命令行 0.177.3](https://learn.chatgpt.com/docs/changelog) | 桌面版看应用信息，命令行用 `codex --version`，两者的版本号各自独立 |
| WorkBuddy | [5.12.3、灰度版 5.13.0 和 5.13.1](https://www.workbuddy.cn/docs/workbuddy/Changelog) | 新版从输入框旁的“＋”管理插件。灰度功能只对部分用户开放 |

## 停止维护

[OpenClaw 的 12 篇历史教程](docs/停止维护/README.md) 已单独归档。文中的安装和安全配置保留了当时的写法，使用前请查阅[上游现行文档](https://docs.openclaw.ai/)。

## 关于作者和配套项目

我是老金。过去做游戏研发和项目管理时，我经常需要核对进度、协调分工、判断一份报告能不能用。这些也是我选练习题时最关心的问题。

要把任务分工和结果复核用在自己的项目里，可以看 [Meta_Kim 中文说明](https://github.com/KimYx0207/Meta_Kim/blob/main/README.zh-CN.md)。需要具体的技能或自动检查示例，可以浏览 [Kim_Service](https://github.com/KimYx0207/Kim_Service)。两者都无需预先安装。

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

欢迎提交 Issue 和 Pull Request！

- 发现错误或过时信息，请提交 Issue
- 有改进建议，欢迎提交 PR
- 想分享使用经验，欢迎在 Discussions 讨论

---

## 📄 许可证

本项目采用 [MIT License](LICENSE) 开源协议。你可以复制、修改、分发和商用，但必须在副本或重要片段中保留版权声明与许可声明。教程作者为老金，原始仓库为 [KimYx0207/AI-Coding-Guide-Zh](https://github.com/KimYx0207/AI-Coding-Guide-Zh)，署名与原始来源见 [NOTICE](NOTICE)。
