# Claude Code 官方功能与案例索引

按官方目录核对 228 个英文文档入口，翻译版本只计一次。案例包括 16 项常用工作流、52 道提示词练习、十支团队的 45 种用法、8 个开发项目、8 份笔记本和商店的两种角色。涉及编程接口的说明和历史迁移页也在功能部分。命令和方案可能只适用于某一版本或团队设置。先在要使用的环境中核对入口，再选课。

表内列出 228 条功能资料和 131 个案例条目。点第一列看原文，点课号读中文教程。同一道练习能对应多个条目。

以 [v5.11](https://github.com/KimYx0207/AI-Coding-Guide-Zh/tree/747ddde22b7f81185b0282f9a98a05cacd795ae4) 为参照。“提及”表示旧版只讲过相关概念或部分步骤。“实操”表示课程有可跟做的任务和核对方法。“说明”适合查入口、版本或原理。“受限”需要特定账号、授权、系统或服务。标记描述的是课程内容，不代表已经在所有环境实测。

| 对照范围 | 旧版有练习 | 旧版仅提及 | 旧版缺失 | 本版可跟做 | 本版有说明 | 本版有使用条件 |
|---|---:|---:|---:|---:|---:|---:|
| 功能 | 58 | 71 | 99 | 87 | 49 | 92 |
| 案例 | 26 | 48 | 57 | 119 | 12 | 0 |
| 合计 | 84 | 119 | 156 | 206 | 61 | 92 |

[查功能](#功能) · [查案例](#案例) · [教程首页](../../README.md)

## 功能

| 官方条目 | v5.11 | 本版 | 课号 | 读到这里可以核对什么 |
|---|---|---|---|---|
| [产品总览](https://code.claude.com/docs/en/overview) | 提及 | 实操 | [第 2 课](../../docs/claude-code/02-基础使用完整指南.md) | 从阅读文件、提出修改到跑完测试 |
| [第一次使用](https://code.claude.com/docs/en/quickstart) | 实操 | 实操 | [第 1 课](../../docs/claude-code/01-Claude-Code完整安装指南.md) | 安装后用文件中的日期核对读取结果 |
| [更新日志](https://code.claude.com/docs/en/changelog) | 提及 | 实操 | [第 27 课](../../docs/claude-code/27-命令配置与排障索引.md) | 对照两个安装位置的版本与 2.1.346 变化 |
| [工具调用循环](https://code.claude.com/docs/en/how-claude-code-works) | 提及 | 说明 | [第 28 课](../../docs/claude-code/28-SDK运行与成本追踪.md) | 预览、工具请求和最终结果的区别 |
| [扩展能力选型](https://code.claude.com/docs/en/features-overview) | 提及 | 说明 | [第 29 课](../../docs/claude-code/29-官方目录与选课路线.md) | 从单个工具到共享扩展的分发选择 |
| [.claude 目录](https://code.claude.com/docs/en/claude-directory) | 提及 | 实操 | [第 27 课](../../docs/claude-code/27-命令配置与排障索引.md) | 找到个人、项目与本机配置的来源 |
| [上下文窗口](https://code.claude.com/docs/en/context-window) | 提及 | 实操 | [第 16 课](../../docs/claude-code/16-把会议记录变成排单规则.md) | 对照登记本和回电检查 /context |
| [提示缓存](https://code.claude.com/docs/en/prompt-caching) | 缺失 | 说明 | [第 16 课](../../docs/claude-code/16-把会议记录变成排单规则.md) | 解释切换模型和重新压缩的代价 |
| [项目记忆](https://code.claude.com/docs/en/memory) | 实操 | 实操 | [第 2 课](../../docs/claude-code/02-基础使用完整指南.md) | 写入约定后重开会话检查效果 |
| [会话与分支](https://code.claude.com/docs/en/sessions) | 提及 | 实操 | [第 16 课](../../docs/claude-code/16-把会议记录变成排单规则.md) | 分开保存店长决定和允许插队的假设 |
| [常用工作流](https://code.claude.com/docs/en/common-workflows) | 实操 | 实操 | [第 23 课](../../docs/claude-code/23-从问题到原型的提示练习.md) | 从读项目、定边界到交付可点的预览 |
| [提示词库](https://code.claude.com/docs/en/prompt-library) | 缺失 | 实操 | [第 23 课](../../docs/claude-code/23-从问题到原型的提示练习.md) | 分两课完成 52 道题，后半见第 24 课 |
| [使用建议](https://code.claude.com/docs/en/best-practices) | 实操 | 实操 | [第 19 课](../../docs/claude-code/19-审查一份看似正确的改动.md) | 先制造失败再验证修复，保留对照题 |
| [客户端与集成](https://code.claude.com/docs/en/platforms) | 提及 | 实操 | [第 25 课](../../docs/claude-code/25-桌面移动与云端接力.md) | 按材料所在地选择本机或云端 |
| [远程控制](https://code.claude.com/docs/en/remote-control) | 实操 | 实操 | [第 12 课](../../docs/claude-code/12-Remote-Control完整指南.md) | 从手机接入本地任务并检查掉线时的状态 |
| [Projects 项目协作](https://code.claude.com/docs/en/claude-projects) | 缺失 | 受限 | [第 25 课](../../docs/claude-code/25-桌面移动与云端接力.md) | 分开文案和测试两条云任务，核对共享范围和开通条件 |
| [手机客户端](https://code.claude.com/docs/en/mobile) | 提及 | 实操 | [第 25 课](../../docs/claude-code/25-桌面移动与云端接力.md) | 核对安装二维码、会话与本机运行位置 |
| [Chrome 浏览器](https://code.claude.com/docs/en/chrome) | 实操 | 实操 | [第 15 课](../../docs/claude-code/15-撤回修改与浏览器复测.md) | 用页面结果验证代码撤回是否生效 |
| [从终端操作其他应用](https://code.claude.com/docs/en/computer-use) | 缺失 | 受限 | [第 25 课](../../docs/claude-code/25-桌面移动与云端接力.md) | 识别 macOS 条件，区分网页和原生程序 |
| [JetBrains](https://code.claude.com/docs/en/jetbrains) | 提及 | 说明 | [第 1 课](../../docs/claude-code/01-Claude-Code完整安装指南.md) | 确认插件、选区与差异查看入口 |
| [Slack 中的 Claude Tag](https://code.claude.com/docs/en/claude-tag) | 缺失 | 受限 | [第 25 课](../../docs/claude-code/25-桌面移动与云端接力.md) | 在讨论串点名前检查接收者与附件范围 |
| [云端快速开始](https://code.claude.com/docs/en/web-quickstart) | 缺失 | 受限 | [第 25 课](../../docs/claude-code/25-桌面移动与云端接力.md) | 在获准仓库选分支，只读运行暗房测试 |
| [云端会话](https://code.claude.com/docs/en/claude-code-on-the-web) | 提及 | 受限 | [第 25 课](../../docs/claude-code/25-桌面移动与云端接力.md) | 区别新建云任务与取回已有会话 |
| [分享会话](https://code.claude.com/docs/en/share-sessions) | 缺失 | 受限 | [第 25 课](../../docs/claude-code/25-桌面移动与云端接力.md) | 先判断收件人能否看到过程与材料 |
| [云端计划任务](https://code.claude.com/docs/en/routines) | 提及 | 受限 | [第 25 课](../../docs/claude-code/25-桌面移动与云端接力.md) | 区分按时、接口和仓库事件触发 |
| [桌面版第一次使用](https://code.claude.com/docs/en/desktop-quickstart) | 提及 | 实操 | [第 25 课](../../docs/claude-code/25-桌面移动与云端接力.md) | 从 Code 标签打开练习并复述登记本 |
| [桌面版功能](https://code.claude.com/docs/en/desktop) | 提及 | 说明 | [第 25 课](../../docs/claude-code/25-桌面移动与云端接力.md) | 用会话菜单核对转移到云端的条件 |
| [Linux 桌面版](https://code.claude.com/docs/en/desktop-linux) | 缺失 | 受限 | [第 25 课](../../docs/claude-code/25-桌面移动与云端接力.md) | 核对测试版的适用系统 |
| [在 WSL 2 运行桌面任务](https://code.claude.com/docs/en/desktop-wsl) | 提及 | 受限 | [第 25 课](../../docs/claude-code/25-桌面移动与云端接力.md) | 仓库和工具需位于对应运行环境 |
| [桌面定时任务](https://code.claude.com/docs/en/desktop-scheduled-tasks) | 提及 | 受限 | [第 25 课](../../docs/claude-code/25-桌面移动与云端接力.md) | 区分错过七天内的多次运行与一次补跑 |
| [iOS 模拟器](https://code.claude.com/docs/en/desktop-ios-simulator) | 缺失 | 受限 | [第 25 课](../../docs/claude-code/25-桌面移动与云端接力.md) | 原生测试与网页窄屏验收的适用范围 |
| [VS Code 快速开始](https://code.claude.com/docs/en/vs-code) | 实操 | 实操 | [第 1 课](../../docs/claude-code/01-Claude-Code完整安装指南.md) | 安装扩展后核对项目与当前选区 |
| [编辑器会话](https://code.claude.com/docs/en/vs-code-guide) | 提及 | 实操 | [第 17 课](../../docs/claude-code/17-从截图复现窄屏问题.md) | 只传网格样式选区再用截图比对 |
| [编辑器快捷键](https://code.claude.com/docs/en/vs-code-settings) | 缺失 | 实操 | [第 17 课](../../docs/claude-code/17-从截图复现窄屏问题.md) | 用 Alt 或 Option 加 K 传入选中行 |
| [编辑器排障](https://code.claude.com/docs/en/vs-code-troubleshooting) | 缺失 | 说明 | [第 17 课](../../docs/claude-code/17-从截图复现窄屏问题.md) | 对照选区、快捷键冲突与登录故障 |
| [Claude Ship](https://code.claude.com/docs/en/claude-ship) | 缺失 | 说明 | [第 19 课](../../docs/claude-code/19-审查一份看似正确的改动.md) | 区分检查、推送修复和判断谁签字 |
| [自管 GitHub](https://code.claude.com/docs/en/github-enterprise-server) | 缺失 | 受限 | [第 29 课](../../docs/claude-code/29-官方目录与选课路线.md) | 先确认是企业服务器还是公共 GitHub |
| [GitHub 代码评审](https://code.claude.com/docs/en/code-review) | 缺失 | 受限 | [第 19 课](../../docs/claude-code/19-审查一份看似正确的改动.md) | 根据具体单号判断行内意见是否成立 |
| [配置代码评审](https://code.claude.com/docs/en/code-review-setup) | 缺失 | 受限 | [第 19 课](../../docs/claude-code/19-审查一份看似正确的改动.md) | 选择手动、首轮或按推送触发 |
| [定制审查要求](https://code.claude.com/docs/en/code-review-customize) | 缺失 | 实操 | [第 19 课](../../docs/claude-code/19-审查一份看似正确的改动.md) | 为恰好放满和小单越位写 REVIEW.md |
| [在 PR 上阅读与请求审查](https://code.claude.com/docs/en/code-review-pull-requests) | 缺失 | 受限 | [第 19 课](../../docs/claude-code/19-审查一份看似正确的改动.md) | 对照提交号检查意见是否还有效 |
| [审查费用与用量](https://code.claude.com/docs/en/code-review-costs) | 缺失 | 受限 | [第 19 课](../../docs/claude-code/19-审查一份看似正确的改动.md) | 频繁推送时按触发次数估算 |
| [审查未启动](https://code.claude.com/docs/en/code-review-troubleshooting) | 缺失 | 受限 | [第 19 课](../../docs/claude-code/19-审查一份看似正确的改动.md) | 看检查状态，区分没有新改动与预算问题 |
| [PR Steward 自动跟进](https://code.claude.com/docs/en/pr-steward) | 缺失 | 受限 | [第 19 课](../../docs/claude-code/19-审查一份看似正确的改动.md) | 辨认会产生写入的反馈处理 |
| [设置 PR Steward](https://code.claude.com/docs/en/pr-steward-setup) | 缺失 | 受限 | [第 19 课](../../docs/claude-code/19-审查一份看似正确的改动.md) | 核对手动或自动以及草稿范围 |
| [单条请求的跟进](https://code.claude.com/docs/en/pr-steward-pull-requests) | 缺失 | 受限 | [第 19 课](../../docs/claude-code/19-审查一份看似正确的改动.md) | 暂停前看这一条请求的监听标签 |
| [跟进任务权限](https://code.claude.com/docs/en/pr-steward-security) | 缺失 | 受限 | [第 19 课](../../docs/claude-code/19-审查一份看似正确的改动.md) | 核实应用实际可以写入哪些位置 |
| [无人跟进时排查](https://code.claude.com/docs/en/pr-steward-troubleshooting) | 缺失 | 受限 | [第 19 课](../../docs/claude-code/19-审查一份看似正确的改动.md) | 查手动触发条件、标签和仓库配置 |
| [Claude Approvals](https://code.claude.com/docs/en/approvals) | 缺失 | 受限 | [第 19 课](../../docs/claude-code/19-审查一份看似正确的改动.md) | 用观察结果区分改图注与改排单 |
| [试用审批策略](https://code.claude.com/docs/en/approvals-setup) | 缺失 | 受限 | [第 19 课](../../docs/claude-code/19-审查一份看似正确的改动.md) | 先跟踪观察模式，核对实际签字人 |
| [阅读审批状态](https://code.claude.com/docs/en/approvals-pull-requests) | 缺失 | 受限 | [第 19 课](../../docs/claude-code/19-审查一份看似正确的改动.md) | 根据检查标题查缺哪类批准 |
| [GitHub 合并规则](https://code.claude.com/docs/en/approvals-github-rules) | 缺失 | 受限 | [第 19 课](../../docs/claude-code/19-审查一份看似正确的改动.md) | 把策略判断与分支保护分别核对 |
| [审批文件](https://code.claude.com/docs/en/approvals-policy) | 缺失 | 受限 | [第 19 课](../../docs/claude-code/19-审查一份看似正确的改动.md) | 定位 .claude/approvals.yml 与命中规则 |
| [审批分类器](https://code.claude.com/docs/en/approvals-classifiers) | 缺失 | 受限 | [第 19 课](../../docs/claude-code/19-审查一份看似正确的改动.md) | 分别验证改变先后顺序和改变容量的反例 |
| [审批排障](https://code.claude.com/docs/en/approvals-troubleshooting) | 缺失 | 受限 | [第 19 课](../../docs/claude-code/19-审查一份看似正确的改动.md) | 先核对当前提交、检查标题与命中的规则 |
| [/ship 与 /steward](https://code.claude.com/docs/en/ship-command) | 缺失 | 受限 | [第 19 课](../../docs/claude-code/19-审查一份看似正确的改动.md) | 创建请求、审查和继续跟进的不同后果 |
| [跟进命令不可用](https://code.claude.com/docs/en/ship-command-troubleshooting) | 缺失 | 受限 | [第 19 课](../../docs/claude-code/19-审查一份看似正确的改动.md) | 先查是否在本地终端以及是否已有 PR |
| [本地代码审查](https://code.claude.com/docs/en/code-review-local) | 提及 | 实操 | [第 19 课](../../docs/claude-code/19-审查一份看似正确的改动.md) | 两次单行改动分别导致四项和两项失败 |
| [评审质量评测](https://code.claude.com/docs/en/eval-builder) | 缺失 | 受限 | [第 19 课](../../docs/claude-code/19-审查一份看似正确的改动.md) | 对比修改规则前后的两道错题和无害对照 |
| [云端深度审查](https://code.claude.com/docs/en/ultrareview) | 缺失 | 受限 | [第 19 课](../../docs/claude-code/19-审查一份看似正确的改动.md) | 先核对代码范围和可用条件 |
| [编写时的防护提醒](https://code.claude.com/docs/en/security-guidance) | 缺失 | 受限 | [第 21 课](../../docs/claude-code/21-SDK交班答卷与示例.md) | 区分编辑时提醒与独立检查，课堂只处理模拟报告 |
| [代码库安全复核](https://code.claude.com/docs/en/claude-security) | 缺失 | 受限 | [第 21 课](../../docs/claude-code/21-SDK交班答卷与示例.md) | 仅训练复查模拟报告，不对真实项目运行扫描 |
| [GitHub Actions](https://code.claude.com/docs/en/github-actions) | 实操 | 实操 | [第 10 课](../../docs/claude-code/10-综合实战完整指南.md) | 复现只有文档变动时检查不启动 |
| [云厂商与仓库自动化](https://code.claude.com/docs/en/github-actions-cloud-providers) | 提及 | 受限 | [第 26 课](../../docs/claude-code/26-权限部署与团队试用.md) | 接入前核实身份、上游和服务可用范围 |
| [GitLab 持续集成](https://code.claude.com/docs/en/gitlab-ci-cd) | 缺失 | 受限 | [第 29 课](../../docs/claude-code/29-官方目录与选课路线.md) | 分辨平台及测试版限制，不能照搬 GitHub 入口 |
| [并行运行](https://code.claude.com/docs/en/agents) | 实操 | 实操 | [第 18 课](../../docs/claude-code/18-并行会话与工作树.md) | 两份材料分别交给核算员和测试员 |
| [自定义子代理](https://code.claude.com/docs/en/sub-agents) | 实操 | 实操 | [第 6 课](../../docs/claude-code/06-Subagent子代理完整指南.md) | 只读审查员找出能区分两种算法的测试 |
| [代理视图](https://code.claude.com/docs/en/agent-view) | 缺失 | 实操 | [第 18 课](../../docs/claude-code/18-并行会话与工作树.md) | 用 claude agents 查看哪项在等人回答 |
| [会话团队](https://code.claude.com/docs/en/agent-teams) | 提及 | 说明 | [第 18 课](../../docs/claude-code/18-并行会话与工作树.md) | 判断何时需要共享任务与成员通信 |
| [跨会话通信](https://code.claude.com/docs/en/cross-session-messaging) | 缺失 | 实操 | [第 18 课](../../docs/claude-code/18-并行会话与工作树.md) | 用会话名转交一条已经确认的柜台决定 |
| [动态工作流](https://code.claude.com/docs/en/workflows) | 提及 | 受限 | [第 18 课](../../docs/claude-code/18-并行会话与工作树.md) | 先用两店拆分与交叉核算，再看阶段进度 |
| [Git 工作树](https://code.claude.com/docs/en/worktrees) | 实操 | 实操 | [第 18 课](../../docs/claude-code/18-并行会话与工作树.md) | 比较两处起始提交与未提交文件 |
| [MCP 服务接入](https://code.claude.com/docs/en/mcp-quickstart) | 实操 | 实操 | [第 4 课](../../docs/claude-code/04-MCP集成完整指南.md) | 核对外部服务与本机工具两条路线 |
| [使用 MCP 工具](https://code.claude.com/docs/en/mcp) | 实操 | 实操 | [第 4 课](../../docs/claude-code/04-MCP集成完整指南.md) | 在有授权的环境中辨别连接和实际查询 |
| [技能](https://code.claude.com/docs/en/skills) | 实操 | 实操 | [第 7 课](../../docs/claude-code/07-Skills定制完整指南.md) | 给核算技能喂一张缺金额的退款单 |
| [互动成果 Artifacts](https://code.claude.com/docs/en/artifacts) | 缺失 | 受限 | [第 25 课](../../docs/claude-code/25-桌面移动与云端接力.md) | 分清在线私有预览、分享过程和本地页面 |
| [自动执行的 Hooks](https://code.claude.com/docs/en/hooks-guide) | 实操 | 实操 | [第 5 课](../../docs/claude-code/05-Hooks系统完整指南.md) | 校验事件、匹配文件和失败反馈 |
| [事件渠道](https://code.claude.com/docs/en/channels) | 实操 | 实操 | [第 13 课](../../docs/claude-code/13-Channels与计划任务完整指南.md) | 用本机示例向当前会话传递一次事件 |
| [会话内计划](https://code.claude.com/docs/en/scheduled-tasks) | 实操 | 实操 | [第 13 课](../../docs/claude-code/13-Channels与计划任务完整指南.md) | 只监看指定构建并核对漏报条件 |
| [持续目标 /goal](https://code.claude.com/docs/en/goal) | 缺失 | 说明 | [第 25 课](../../docs/claude-code/25-桌面移动与云端接力.md) | 区分完成条件和按时触发，确认如何停止 |
| [程序化运行](https://code.claude.com/docs/en/headless) | 实操 | 实操 | [第 14 课](../../docs/claude-code/14-命令行批量核对.md) | 逐份检查交接稿和错误输出 |
| [从链接打开会话](https://code.claude.com/docs/en/deep-links) | 缺失 | 说明 | [第 27 课](../../docs/claude-code/27-命令配置与排障索引.md) | 识别跳转到的终端、目录和预填内容 |
| [大仓库](https://code.claude.com/docs/en/large-codebases) | 缺失 | 说明 | [第 27 课](../../docs/claude-code/27-命令配置与排障索引.md) | 区分通用说明和模块专有规则 |
| [安装与登录排障](https://code.claude.com/docs/en/troubleshoot-install) | 提及 | 实操 | [第 27 课](../../docs/claude-code/27-命令配置与排障索引.md) | 比较系统与编辑器终端的安装位置 |
| [一般排障](https://code.claude.com/docs/en/troubleshooting) | 提及 | 实操 | [第 27 课](../../docs/claude-code/27-命令配置与排障索引.md) | 辨认等待确认、命令不见和真正卡住 |
| [配置诊断](https://code.claude.com/docs/en/debug-your-config) | 实操 | 实操 | [第 27 课](../../docs/claude-code/27-命令配置与排障索引.md) | 两份练习副本分别查生效的规则 |
| [错误速查](https://code.claude.com/docs/en/errors) | 提及 | 说明 | [第 27 课](../../docs/claude-code/27-命令配置与排障索引.md) | 用原始错误区分路径、身份和服务问题 |
| [插件总览](https://code.claude.com/docs/en/plugins/overview) | 实操 | 实操 | [第 8 课](../../docs/claude-code/08-Plugins生态完整指南.md) | 把技能、事件和工具一起分发 |
| [安装与管理](https://code.claude.com/docs/en/plugins/install) | 实操 | 实操 | [第 8 课](../../docs/claude-code/08-Plugins生态完整指南.md) | 检查来源、命名、范围与停用路径 |
| [官方市场](https://code.claude.com/docs/en/plugins/anthropic-marketplaces) | 提及 | 说明 | [第 29 课](../../docs/claude-code/29-官方目录与选课路线.md) | 区分本地练习目录、托管市场和官方目录 |
| [代码智能](https://code.claude.com/docs/en/plugins/code-intelligence) | 缺失 | 说明 | [第 29 课](../../docs/claude-code/29-官方目录与选课路线.md) | 插件已安装仍需确认语言服务在启动路径上 |
| [扩展信任](https://code.claude.com/docs/en/plugins/security) | 实操 | 实操 | [第 8 课](../../docs/claude-code/08-Plugins生态完整指南.md) | 先核对运行代码和来源，再决定是否加载 |
| [制作插件](https://code.claude.com/docs/en/plugins/create) | 实操 | 实操 | [第 8 课](../../docs/claude-code/08-Plugins生态完整指南.md) | 按清单与技能目录完成第一个问候命令 |
| [组件布局](https://code.claude.com/docs/en/plugins/components) | 实操 | 实操 | [第 29 课](../../docs/claude-code/29-官方目录与选课路线.md) | 分别检查两处清单和钩子代码 |
| [依赖管理](https://code.claude.com/docs/en/plugins/dependencies) | 缺失 | 说明 | [第 29 课](../../docs/claude-code/29-官方目录与选课路线.md) | 只变一个版本，判断调用方何时失效 |
| [插件评测](https://code.claude.com/docs/en/plugin-evals) | 缺失 | 受限 | [第 20 课](../../docs/claude-code/20-插件评测与界面扩展.md) | 区分空白题、单边试跑和真正的对照，运行会扣用量 |
| [发布插件](https://code.claude.com/docs/en/plugins/publish) | 提及 | 说明 | [第 29 课](../../docs/claude-code/29-官方目录与选课路线.md) | 在交付前区分复制、内部市场和正式提交 |
| [插件使用分析](https://code.claude.com/docs/en/plugins/measure) | 缺失 | 受限 | [第 29 课](../../docs/claude-code/29-官方目录与选课路线.md) | 试用人数、用量和错误记录分开统计 |
| [由命令行推荐插件](https://code.claude.com/docs/en/plugins/cli-hints) | 缺失 | 受限 | [第 29 课](../../docs/claude-code/29-官方目录与选课路线.md) | 识别官方目录等适用条件 |
| [Mod 扩展](https://code.claude.com/docs/en/plugins/mods/overview) | 实操 | 实操 | [第 8 课](../../docs/claude-code/08-Plugins生态完整指南.md) | 用本机代码统计工具调用 |
| [创建 Mod](https://code.claude.com/docs/en/plugins/mods/create) | 实操 | 实操 | [第 8 课](../../docs/claude-code/08-Plugins生态完整指南.md) | 写好登记模块与计数命令 |
| [Mod 参考](https://code.claude.com/docs/en/plugins/mods/reference) | 实操 | 实操 | [第 8 课](../../docs/claude-code/08-Plugins生态完整指南.md) | 核对 register、事件匹配和回传 |
| [修改界面](https://code.claude.com/docs/en/plugins/mods/interface) | 实操 | 实操 | [第 8 课](../../docs/claude-code/08-Plugins生态完整指南.md) | 给等待动画加上数字并保留原有内容 |
| [界面示例](https://code.claude.com/docs/en/plugins/mods/gallery) | 提及 | 说明 | [第 20 课](../../docs/claude-code/20-插件评测与界面扩展.md) | 识别哪些需求要用终端交互而非普通技能 |
| [响应事件](https://code.claude.com/docs/en/plugins/mods/events) | 实操 | 实操 | [第 8 课](../../docs/claude-code/08-Plugins生态完整指南.md) | 分辨工具调用与命令查询是否触发计数 |
| [扩展接口](https://code.claude.com/docs/en/plugins/mods/api) | 实操 | 实操 | [第 8 课](../../docs/claude-code/08-Plugins生态完整指南.md) | 注册命令并让界面重绘 |
| [Mod 测试](https://code.claude.com/docs/en/plugins/mods/test) | 实操 | 实操 | [第 20 课](../../docs/claude-code/20-插件评测与界面扩展.md) | 两次模拟读取后重复查看，计数应保持为二 |
| [Mod 排障](https://code.claude.com/docs/en/plugins/mods/troubleshoot) | 提及 | 实操 | [第 20 课](../../docs/claude-code/20-插件评测与界面扩展.md) | 制造翻倍故障，检查结果与路径提示 |
| [创建市场](https://code.claude.com/docs/en/plugins/create-marketplace) | 缺失 | 实操 | [第 29 课](../../docs/claude-code/29-官方目录与选课路线.md) | 写一份只有计数器的本地清单并验证 |
| [维护与托管](https://code.claude.com/docs/en/plugins/host-marketplace) | 提及 | 说明 | [第 29 课](../../docs/claude-code/29-官方目录与选课路线.md) | 定位安装副本，判断两个人为何拿到不同版本 |
| [插件推荐](https://code.claude.com/docs/en/plugins/relevance) | 缺失 | 说明 | [第 29 课](../../docs/claude-code/29-官方目录与选课路线.md) | 区别没有推荐、没有列出和不允许安装 |
| [组织管理插件](https://code.claude.com/docs/en/plugins/org) | 提及 | 受限 | [第 11 课](../../docs/claude-code/11-企业实战完整指南.md) | 管理员核实策略，开发者检查生效范围 |
| [组织控制 Mod](https://code.claude.com/docs/en/plugins/mods/admin) | 提及 | 受限 | [第 11 课](../../docs/claude-code/11-企业实战完整指南.md) | 按实际权限判断哪些代码可以运行 |
| [插件排障](https://code.claude.com/docs/en/plugins/troubleshooting) | 实操 | 实操 | [第 8 课](../../docs/claude-code/08-Plugins生态完整指南.md) | 把命令不见、计数没有刷新和更新失败分开 |
| [加载方式](https://code.claude.com/docs/en/plugins/loading) | 实操 | 实操 | [第 29 课](../../docs/claude-code/29-官方目录与选课路线.md) | 比较临时加载、复制目录和市场安装 |
| [单个插件的清单](https://code.claude.com/docs/en/plugins/manifest-reference) | 实操 | 实操 | [第 8 课](../../docs/claude-code/08-Plugins生态完整指南.md) | 核对名称、版本和命令前缀 |
| [市场清单](https://code.claude.com/docs/en/plugins/marketplace-reference) | 缺失 | 实操 | [第 29 课](../../docs/claude-code/29-官方目录与选课路线.md) | 去掉说明字段，观察告警后补回 |
| [插件命令](https://code.claude.com/docs/en/plugins/cli-reference) | 实操 | 实操 | [第 29 课](../../docs/claude-code/29-官方目录与选课路线.md) | 分别验证市场、插件和测试 |
| [团队试用](https://code.claude.com/docs/en/admin-setup) | 提及 | 实操 | [第 26 课](../../docs/claude-code/26-权限部署与团队试用.md) | 分别给使用者、管理员和复核者安排验收 |
| [安装与更新管理](https://code.claude.com/docs/en/setup) | 实操 | 实操 | [第 1 课](../../docs/claude-code/01-Claude-Code完整安装指南.md) | 按系统选入口，核实正在运行的版本 |
| [账号与认证](https://code.claude.com/docs/en/authentication) | 实操 | 实操 | [第 1 课](../../docs/claude-code/01-Claude-Code完整安装指南.md) | 登录后确认身份与运行环境 |
| [受管设置](https://code.claude.com/docs/en/managed-settings) | 提及 | 受限 | [第 26 课](../../docs/claude-code/26-权限部署与团队试用.md) | 分辨设备下发的规则和项目偏好 |
| [服务端管理](https://code.claude.com/docs/en/server-managed-settings) | 提及 | 受限 | [第 26 课](../../docs/claude-code/26-权限部署与团队试用.md) | 检查工作区相同时仍有区别的设置来源 |
| [限制 MCP 接入](https://code.claude.com/docs/en/managed-mcp) | 提及 | 受限 | [第 26 课](../../docs/claude-code/26-权限部署与团队试用.md) | 区分服务未连接和组织禁止使用 |
| [自动模式配置](https://code.claude.com/docs/en/auto-mode-config) | 提及 | 受限 | [第 26 课](../../docs/claude-code/26-权限部署与团队试用.md) | 让管理员核对信任边界与试点规则 |
| [强制 Bash 沙盒](https://code.claude.com/docs/en/sandbox-admin-config) | 提及 | 受限 | [第 26 课](../../docs/claude-code/26-权限部署与团队试用.md) | 核对运维要求与目标系统支持情况 |
| [企业部署](https://code.claude.com/docs/en/third-party-integrations) | 提及 | 受限 | [第 26 课](../../docs/claude-code/26-权限部署与团队试用.md) | 确认使用入口、服务方与费用归属 |
| [功能可用性](https://code.claude.com/docs/en/feature-availability) | 提及 | 受限 | [第 26 课](../../docs/claude-code/26-权限部署与团队试用.md) | 终端能用时仍需单查计划任务和云功能 |
| [Amazon Bedrock](https://code.claude.com/docs/en/amazon-bedrock) | 提及 | 受限 | [第 11 课](../../docs/claude-code/11-企业实战完整指南.md) | 区分模型部署映射与真实服务认证 |
| [Claude Platform on AWS](https://code.claude.com/docs/en/claude-platform-on-aws) | 缺失 | 受限 | [第 26 课](../../docs/claude-code/26-权限部署与团队试用.md) | 先和 Bedrock 分开登记，再查相应配置 |
| [Google Cloud 上的 Anthropic 托管服务](https://code.claude.com/docs/en/claude-models-on-google-cloud-anthropic-managed) | 缺失 | 受限 | [第 26 课](../../docs/claude-code/26-权限部署与团队试用.md) | 核实由谁提供模型服务 |
| [Google Cloud Agent Platform](https://code.claude.com/docs/en/google-vertex-ai) | 提及 | 受限 | [第 26 课](../../docs/claude-code/26-权限部署与团队试用.md) | 按平台核对上游与认证入口 |
| [Microsoft Foundry](https://code.claude.com/docs/en/microsoft-foundry) | 提及 | 受限 | [第 26 课](../../docs/claude-code/26-权限部署与团队试用.md) | 查询此渠道的功能和组织权限 |
| [企业网络](https://code.claude.com/docs/en/network-config) | 提及 | 受限 | [第 26 课](../../docs/claude-code/26-权限部署与团队试用.md) | 识别公司证书、代理与环境故障的责任范围 |
| [受管启动器](https://code.claude.com/docs/en/corporate-launcher) | 缺失 | 受限 | [第 26 课](../../docs/claude-code/26-权限部署与团队试用.md) | 按组织入口复测并记录启动阶段 |
| [开发容器](https://code.claude.com/docs/en/devcontainer) | 缺失 | 说明 | [第 26 课](../../docs/claude-code/26-权限部署与团队试用.md) | 确定何时需要与本机分开运行 |
| [模型网关](https://code.claude.com/docs/en/gateways) | 缺失 | 说明 | [第 26 课](../../docs/claude-code/26-权限部署与团队试用.md) | 识别身份、路由、上游模型与用量归属 |
| [Claude apps gateway](https://code.claude.com/docs/en/claude-apps-gateway) | 缺失 | 受限 | [第 26 课](../../docs/claude-code/26-权限部署与团队试用.md) | 先确认是自管服务还是已有网关 |
| [网关配置](https://code.claude.com/docs/en/claude-apps-gateway-config) | 缺失 | 受限 | [第 26 课](../../docs/claude-code/26-权限部署与团队试用.md) | 对照上游、认证和获准的目标模型 |
| [网关用量上限](https://code.claude.com/docs/en/claude-apps-gateway-spend-limits) | 缺失 | 受限 | [第 26 课](../../docs/claude-code/26-权限部署与团队试用.md) | 分辨个人超额和服务故障 |
| [网关运维](https://code.claude.com/docs/en/claude-apps-gateway-deploy) | 缺失 | 受限 | [第 26 课](../../docs/claude-code/26-权限部署与团队试用.md) | 定位身份、上游和响应中断 |
| [AWS 网关部署](https://code.claude.com/docs/en/claude-apps-gateway-on-aws) | 缺失 | 受限 | [第 26 课](../../docs/claude-code/26-权限部署与团队试用.md) | 官方样例以上游 Bedrock 为例，需云环境 |
| [Google Cloud 网关部署](https://code.claude.com/docs/en/claude-apps-gateway-on-gcp) | 缺失 | 受限 | [第 26 课](../../docs/claude-code/26-权限部署与团队试用.md) | 官方样例连接 Agent Platform，需云环境 |
| [已有的其他网关](https://code.claude.com/docs/en/llm-gateway) | 缺失 | 受限 | [第 26 课](../../docs/claude-code/26-权限部署与团队试用.md) | 区分是否需要沿用现有服务 |
| [连接模型网关](https://code.claude.com/docs/en/llm-gateway-connect) | 缺失 | 受限 | [第 26 课](../../docs/claude-code/26-权限部署与团队试用.md) | 用一条获准请求核对目标和回复 |
| [网关试点](https://code.claude.com/docs/en/llm-gateway-rollout) | 缺失 | 受限 | [第 26 课](../../docs/claude-code/26-权限部署与团队试用.md) | 先留停用路径与测试记录 |
| [网关兼容](https://code.claude.com/docs/en/llm-gateway-protocol) | 缺失 | 受限 | [第 26 课](../../docs/claude-code/26-权限部署与团队试用.md) | 收到第一段就断开时核对流式传输 |
| [监控与可观测性](https://code.claude.com/docs/en/monitoring-usage) | 提及 | 受限 | [第 11 课](../../docs/claude-code/11-企业实战完整指南.md) | 用脱敏记录检查升级对错误统计的影响 |
| [成本控制](https://code.claude.com/docs/en/costs) | 提及 | 实操 | [第 28 课](../../docs/claude-code/28-SDK运行与成本追踪.md) | 把两次请求的估算值和重复回复分开 |
| [团队使用分析](https://code.claude.com/docs/en/analytics) | 缺失 | 受限 | [第 26 课](../../docs/claude-code/26-权限部署与团队试用.md) | 不能把工具调用次数当成工作效率 |
| [安全边界](https://code.claude.com/docs/en/security) | 提及 | 说明 | [第 26 课](../../docs/claude-code/26-权限部署与团队试用.md) | 用独立的虚构项目和有限的账号试点 |
| [数据用途](https://code.claude.com/docs/en/data-usage) | 提及 | 说明 | [第 26 课](../../docs/claude-code/26-权限部署与团队试用.md) | 区分账号约定和要交给管理员的运行数据 |
| [零数据保留](https://code.claude.com/docs/en/zero-data-retention) | 缺失 | 受限 | [第 26 课](../../docs/claude-code/26-权限部署与团队试用.md) | 核对资格和开通范围 |
| [特殊行业组织配置](https://code.claude.com/docs/en/hipaa-setup) | 缺失 | 受限 | [第 26 课](../../docs/claude-code/26-权限部署与团队试用.md) | 需要企业设置与专门的适用性核查 |
| [管理员沟通资料](https://code.claude.com/docs/en/communications-kit) | 缺失 | 说明 | [第 26 课](../../docs/claude-code/26-权限部署与团队试用.md) | 说明试点目标、保留记录与退出条件 |
| [同事带教资料](https://code.claude.com/docs/en/champion-kit) | 缺失 | 说明 | [第 26 课](../../docs/claude-code/26-权限部署与团队试用.md) | 用两人的试用结果准备演示 |
| [设置优先级](https://code.claude.com/docs/en/settings) | 实操 | 实操 | [第 26 课](../../docs/claude-code/26-权限部署与团队试用.md) | 同一单值配置逐层比较，列表另查 |
| [全部设置](https://code.claude.com/docs/en/settings-reference) | 实操 | 实操 | [第 11 课](../../docs/claude-code/11-企业实战完整指南.md) | 分别核对供应商、模型菜单和映射 |
| [设置样本](https://code.claude.com/docs/en/settings-example) | 实操 | 实操 | [第 11 课](../../docs/claude-code/11-企业实战完整指南.md) | 用两份独立配置模拟允许和询问 |
| [权限规则](https://code.claude.com/docs/en/permissions) | 实操 | 实操 | [第 11 课](../../docs/claude-code/11-企业实战完整指南.md) | 复算共享询问与本机允许的交集 |
| [权限模式](https://code.claude.com/docs/en/permission-modes) | 实操 | 实操 | [第 27 课](../../docs/claude-code/27-命令配置与排障索引.md) | 在不匹配的测试请求前暂停核实 |
| [自动分类请求费用](https://code.claude.com/docs/en/auto-mode-classifier-billing) | 缺失 | 受限 | [第 26 课](../../docs/claude-code/26-权限部署与团队试用.md) | 遇到资格提示，先查实际可用范围 |
| [隔离方式比较](https://code.claude.com/docs/en/sandbox-environments) | 提及 | 说明 | [第 26 课](../../docs/claude-code/26-权限部署与团队试用.md) | 区分终端沙盒、容器与独立环境 |
| [Bash 沙盒](https://code.claude.com/docs/en/sandboxing) | 提及 | 说明 | [第 26 课](../../docs/claude-code/26-权限部署与团队试用.md) | 区分系统支持与是否装有工具 |
| [配置沙盒](https://code.claude.com/docs/en/sandbox-setup) | 提及 | 受限 | [第 26 课](../../docs/claude-code/26-权限部署与团队试用.md) | 在支持的系统核对模式和依赖状态 |
| [沙盒设置参考](https://code.claude.com/docs/en/sandbox-reference) | 提及 | 受限 | [第 26 课](../../docs/claude-code/26-权限部署与团队试用.md) | 核对终端命令的写入位置和访问范围 |
| [沙盒故障](https://code.claude.com/docs/en/sandbox-troubleshooting) | 提及 | 实操 | [第 26 课](../../docs/claude-code/26-权限部署与团队试用.md) | 比较原生终端与 WSL 中的 Node.js |
| [云环境配置](https://code.claude.com/docs/en/cloud-environments) | 提及 | 受限 | [第 25 课](../../docs/claude-code/25-桌面移动与云端接力.md) | 查仓库版本与运行时哪个缺失 |
| [自托管环境](https://code.claude.com/docs/en/self-hosted-environments) | 缺失 | 受限 | [第 26 课](../../docs/claude-code/26-权限部署与团队试用.md) | 调度和执行分开，先核对测试版与组织条件 |
| [自托管试用](https://code.claude.com/docs/en/self-hosted-environments-quickstart) | 缺失 | 受限 | [第 26 课](../../docs/claude-code/26-权限部署与团队试用.md) | 以练习镜像完成只读派发 |
| [生产部署](https://code.claude.com/docs/en/self-hosted-environments-deploy) | 缺失 | 受限 | [第 26 课](../../docs/claude-code/26-权限部署与团队试用.md) | 检查运行镜像、网络和仓库可用性 |
| [自定义运行会话](https://code.claude.com/docs/en/self-hosted-environments-configuration) | 缺失 | 受限 | [第 26 课](../../docs/claude-code/26-权限部署与团队试用.md) | 让同一镜像按任务回报版本与运行环境 |
| [自托管端到端测试](https://code.claude.com/docs/en/self-hosted-environments-testing) | 缺失 | 受限 | [第 26 课](../../docs/claude-code/26-权限部署与团队试用.md) | 分别试正常材料和缺失练习目录 |
| [自管程序参数](https://code.claude.com/docs/en/self-hosted-environments-reference) | 缺失 | 受限 | [第 26 课](../../docs/claude-code/26-权限部署与团队试用.md) | 分别查看调度程序和运行器 |
| [核验会话身份](https://code.claude.com/docs/en/self-hosted-environments-identity) | 缺失 | 受限 | [第 26 课](../../docs/claude-code/26-权限部署与团队试用.md) | 在服务端核验来源，报告中不写凭据 |
| [模型与推理投入](https://code.claude.com/docs/en/model-config) | 实操 | 实操 | [第 1 课](../../docs/claude-code/01-Claude-Code完整安装指南.md) | 确认实际可选的模型名称和账号范围 |
| [快速模式](https://code.claude.com/docs/en/fast-mode) | 缺失 | 受限 | [第 27 课](../../docs/claude-code/27-命令配置与排障索引.md) | 区分生成速度、推理投入和回答长度 |
| [顾问模型](https://code.claude.com/docs/en/advisor) | 缺失 | 受限 | [第 27 课](../../docs/claude-code/27-命令配置与排障索引.md) | 关键分歧可请另一模型复查，仍需原始决定 |
| [Code Mode](https://code.claude.com/docs/en/code-mode) | 缺失 | 受限 | [第 27 课](../../docs/claude-code/27-命令配置与排障索引.md) | 识别实验性的批量工具调用 |
| [输出风格](https://code.claude.com/docs/en/output-styles) | 缺失 | 说明 | [第 27 课](../../docs/claude-code/27-命令配置与排障索引.md) | 比较一句交班话和带依据的解释 |
| [配置终端](https://code.claude.com/docs/en/terminal-config) | 提及 | 实操 | [第 27 课](../../docs/claude-code/27-命令配置与排障索引.md) | 区分终端发送的按键和程序里的绑定 |
| [全屏界面](https://code.claude.com/docs/en/fullscreen) | 缺失 | 说明 | [第 27 课](../../docs/claude-code/27-命令配置与排障索引.md) | 核对切换的作用范围与显示习惯 |
| [屏幕阅读器](https://code.claude.com/docs/en/accessibility) | 缺失 | 受限 | [第 17 课](../../docs/claude-code/17-从截图复现窄屏问题.md) | 区分终端线性输出和网页朗读顺序 |
| [语音听写](https://code.claude.com/docs/en/voice-dictation) | 缺失 | 受限 | [第 27 课](../../docs/claude-code/27-命令配置与排障索引.md) | 发送前单独核对有前导零的口述编号 |
| [自定义状态栏](https://code.claude.com/docs/en/statusline) | 提及 | 说明 | [第 28 课](../../docs/claude-code/28-SDK运行与成本追踪.md) | 分清终端显示、单次估算与正式对账 |
| [快捷键](https://code.claude.com/docs/en/keybindings) | 缺失 | 说明 | [第 27 课](../../docs/claude-code/27-命令配置与排障索引.md) | 判断是终端拦截还是应用内绑定 |
| [命令行参数](https://code.claude.com/docs/en/cli-reference) | 实操 | 实操 | [第 14 课](../../docs/claude-code/14-命令行批量核对.md) | 从批量输入追到返回数据和错误状态 |
| [对话命令](https://code.claude.com/docs/en/commands) | 实操 | 实操 | [第 3 课](../../docs/claude-code/03-Commands系统完整指南.md) | 区分自定义命令、内置命令和目录作用域 |
| [环境变量](https://code.claude.com/docs/en/env-vars) | 提及 | 说明 | [第 26 课](../../docs/claude-code/26-权限部署与团队试用.md) | 环境变量和设置项要按具体字段核实 |
| [工具参考](https://code.claude.com/docs/en/tools-reference) | 提及 | 实操 | [第 9 课](../../docs/claude-code/09-Agent-SDK完整指南.md) | 逐个对应读取请求、返回与失败重试 |
| [交互模式](https://code.claude.com/docs/en/interactive-mode) | 实操 | 实操 | [第 27 课](../../docs/claude-code/27-命令配置与排障索引.md) | 在终端和会话中分别用对命令 |
| [检查点](https://code.claude.com/docs/en/checkpointing) | 实操 | 实操 | [第 15 课](../../docs/claude-code/15-撤回修改与浏览器复测.md) | 撤回错误改动后仍要复测页面 |
| [Hooks 事件](https://code.claude.com/docs/en/hooks) | 实操 | 实操 | [第 5 课](../../docs/claude-code/05-Hooks系统完整指南.md) | 测试输入匹配、拦截与退出状态 |
| [渠道参考](https://code.claude.com/docs/en/channels-reference) | 实操 | 实操 | [第 13 课](../../docs/claude-code/13-Channels与计划任务完整指南.md) | 确认哪一条事件确实进入会话 |
| [名词解释](https://code.claude.com/docs/en/glossary) | 提及 | 说明 | [第 29 课](../../docs/claude-code/29-官方目录与选课路线.md) | 对照本地清单、单个插件与分发来源 |
| [Agent SDK](https://code.claude.com/docs/en/agent-sdk/overview) | 实操 | 实操 | [第 9 课](../../docs/claude-code/09-Agent-SDK完整指南.md) | 分别判断读取发生、收到结果与结果可信 |
| [SDK 快速开始](https://code.claude.com/docs/en/agent-sdk/quickstart) | 实操 | 实操 | [第 9 课](../../docs/claude-code/09-Agent-SDK完整指南.md) | 用独立目录和最小样本试读取 |
| [旧版 SDK 迁移](https://code.claude.com/docs/en/agent-sdk/migration-guide) | 缺失 | 说明 | [第 28 课](../../docs/claude-code/28-SDK运行与成本追踪.md) | 先分清包名迁移与 V2 API 移除 |
| [SDK 故障](https://code.claude.com/docs/en/agent-sdk/troubleshooting) | 提及 | 实操 | [第 28 课](../../docs/claude-code/28-SDK运行与成本追踪.md) | 判断中断、异常和缺少终态 |
| [会话参数](https://code.claude.com/docs/en/agent-sdk/configuration) | 实操 | 实操 | [第 9 课](../../docs/claude-code/09-Agent-SDK完整指南.md) | 分辨工具范围、审批与回合限制 |
| [SDK 示例总表](https://code.claude.com/docs/en/agent-sdk/examples) | 缺失 | 实操 | [第 21 课](../../docs/claude-code/21-SDK交班答卷与示例.md) | 八个项目、八份笔记本及商店两种角色 |
| [消息生命周期](https://code.claude.com/docs/en/agent-sdk/agent-loop) | 实操 | 实操 | [第 28 课](../../docs/claude-code/28-SDK运行与成本追踪.md) | 从四条记录分辨预览、重发和最终结果 |
| [在 SDK 中加载项目能力](https://code.claude.com/docs/en/agent-sdk/claude-code-features) | 提及 | 说明 | [第 28 课](../../docs/claude-code/28-SDK运行与成本追踪.md) | 核对进程实际读取了哪些设置 |
| [会话恢复](https://code.claude.com/docs/en/agent-sdk/sessions) | 提及 | 说明 | [第 28 课](../../docs/claude-code/28-SDK运行与成本追踪.md) | 同名会话要按标识核实，保留原始分支 |
| [外部存储](https://code.claude.com/docs/en/agent-sdk/session-storage) | 缺失 | 受限 | [第 28 课](../../docs/claude-code/28-SDK运行与成本追踪.md) | 换机器后恢复对话与缺少原始材料的差别 |
| [连续输入](https://code.claude.com/docs/en/agent-sdk/streaming-vs-single-mode) | 提及 | 说明 | [第 28 课](../../docs/claude-code/28-SDK运行与成本追踪.md) | 补材料、发追问和中断分别处理 |
| [用户输入和批准](https://code.claude.com/docs/en/agent-sdk/user-input) | 提及 | 实操 | [第 21 课](../../docs/claude-code/21-SDK交班答卷与示例.md) | 区分询问补位规则与批准向外发送 |
| [流式结果](https://code.claude.com/docs/en/agent-sdk/streaming-output) | 提及 | 说明 | [第 28 课](../../docs/claude-code/28-SDK运行与成本追踪.md) | 预览文字不代表已经拿到结束记录 |
| [结构化输出](https://code.claude.com/docs/en/agent-sdk/structured-outputs) | 实操 | 实操 | [第 21 课](../../docs/claude-code/21-SDK交班答卷与示例.md) | 即使格式正确，也要查 N20 是否插队 |
| [自定义工具](https://code.claude.com/docs/en/agent-sdk/custom-tools) | 缺失 | 说明 | [第 28 课](../../docs/claude-code/28-SDK运行与成本追踪.md) | 构思只读查单，区分不存在与返回零 |
| [SDK 接入 MCP](https://code.claude.com/docs/en/agent-sdk/mcp) | 提及 | 说明 | [第 9 课](../../docs/claude-code/09-Agent-SDK完整指南.md) | 核对本机配置、工具和审批来源 |
| [工具检索](https://code.claude.com/docs/en/agent-sdk/tool-search) | 缺失 | 说明 | [第 28 课](../../docs/claude-code/28-SDK运行与成本追踪.md) | 按需要发现工具，避免一次装入所有描述 |
| [SDK 子代理](https://code.claude.com/docs/en/agent-sdk/subagents) | 实操 | 实操 | [第 9 课](../../docs/claude-code/09-Agent-SDK完整指南.md) | 核实 Agent 请求和子代理的关联调用标识 |
| [系统提示](https://code.claude.com/docs/en/agent-sdk/modifying-system-prompts) | 缺失 | 说明 | [第 28 课](../../docs/claude-code/28-SDK运行与成本追踪.md) | 固定角色、项目规则和按需技能各放何处 |
| [SDK 技能](https://code.claude.com/docs/en/agent-sdk/skills) | 提及 | 说明 | [第 28 课](../../docs/claude-code/28-SDK运行与成本追踪.md) | 确认自动发现会从哪些目录加载 |
| [SDK 插件](https://code.claude.com/docs/en/agent-sdk/plugins) | 缺失 | 说明 | [第 28 课](../../docs/claude-code/28-SDK运行与成本追踪.md) | 何时需要把多个能力一起分发 |
| [SDK 权限](https://code.claude.com/docs/en/agent-sdk/permissions) | 实操 | 实操 | [第 9 课](../../docs/claude-code/09-Agent-SDK完整指南.md) | 允许免审批的工具不等于只能访问某个文件 |
| [SDK 事件回调](https://code.claude.com/docs/en/agent-sdk/hooks) | 提及 | 说明 | [第 28 课](../../docs/claude-code/28-SDK运行与成本追踪.md) | 将工具权限与事件检查分开验证 |
| [SDK 文件回退](https://code.claude.com/docs/en/agent-sdk/file-checkpointing) | 提及 | 说明 | [第 28 课](../../docs/claude-code/28-SDK运行与成本追踪.md) | 区分受跟踪编辑、普通命令和已发出的动作 |
| [SDK 用量](https://code.claude.com/docs/en/agent-sdk/cost-tracking) | 提及 | 实操 | [第 28 课](../../docs/claude-code/28-SDK运行与成本追踪.md) | 累计两个请求的费用估算，缺值与零分开 |
| [SDK 运行观察](https://code.claude.com/docs/en/agent-sdk/observability) | 提及 | 受限 | [第 28 课](../../docs/claude-code/28-SDK运行与成本追踪.md) | 先约定可保留的阶段、编号和结果 |
| [SDK 待办跟踪](https://code.claude.com/docs/en/agent-sdk/todo-tracking) | 缺失 | 说明 | [第 28 课](../../docs/claude-code/28-SDK运行与成本追踪.md) | 区分没有任务列表和程序真正停下 |
| [部署服务](https://code.claude.com/docs/en/agent-sdk/hosting) | 缺失 | 受限 | [第 28 课](../../docs/claude-code/28-SDK运行与成本追踪.md) | 不同工作进程恢复同一任务的条件 |
| [托管隔离](https://code.claude.com/docs/en/agent-sdk/secure-deployment) | 缺失 | 受限 | [第 28 课](../../docs/claude-code/28-SDK运行与成本追踪.md) | 两个虚构柜员同名会话不能共用答案 |
| [TypeScript SDK 参考](https://code.claude.com/docs/en/agent-sdk/typescript) | 实操 | 实操 | [第 9 课](../../docs/claude-code/09-Agent-SDK完整指南.md) | 从 query 读取消息，对照真实项目版本 |
| [已移除的 V2 会话接口](https://code.claude.com/docs/en/agent-sdk/typescript-v2-preview) | 缺失 | 说明 | [第 21 课](../../docs/claude-code/21-SDK交班答卷与示例.md) | 识别旧示例与 0.3.142 以后的替代写法 |
| [Python SDK 参考](https://code.claude.com/docs/en/agent-sdk/python) | 实操 | 实操 | [第 9 课](../../docs/claude-code/09-Agent-SDK完整指南.md) | 核对 query 和多轮客户端的区别 |
| [法律与使用条件](https://code.claude.com/docs/en/legal-and-compliance) | 提及 | 说明 | [第 26 课](../../docs/claude-code/26-权限部署与团队试用.md) | 组织条款和行业限制需单独核实 |

## 案例

| 官方条目 | v5.11 | 本版 | 课号 | 读到这里可以核对什么 |
|---|---|---|---|---|
| [工作流 · 理解新项目](https://code.claude.com/docs/en/common-workflows) | 提及 | 实操 | [第 23 课](../../docs/claude-code/23-从问题到原型的提示练习.md) | 根据六行概览找到练习入口和计算位置 |
| [工作流 · 修复程序错误](https://code.claude.com/docs/en/common-workflows) | 实操 | 实操 | [第 2 课](../../docs/claude-code/02-基础使用完整指南.md) | 重现空任务列表下的异常，再检查正常列表 |
| [工作流 · 重构代码](https://code.claude.com/docs/en/common-workflows) | 提及 | 实操 | [第 23 课](../../docs/claude-code/23-从问题到原型的提示练习.md) | 把样式独立出去前先留可对比的两张画面 |
| [工作流 · 编写与验证测试](https://code.claude.com/docs/en/common-workflows) | 实操 | 实操 | [第 19 课](../../docs/claude-code/19-审查一份看似正确的改动.md) | 同一组测试辨别越位与误拒刚好放满 |
| [工作流 · 准备合并请求](https://code.claude.com/docs/en/common-workflows) | 提及 | 实操 | [第 24 课](../../docs/claude-code/24-从测试到发布的提示练习.md) | 用 D-17 起草合并请求并补撤回方法 |
| [工作流 · 维护说明与注释](https://code.claude.com/docs/en/common-workflows) | 提及 | 实操 | [第 23 课](../../docs/claude-code/23-从问题到原型的提示练习.md) | 给排队函数补上会暂停的例外条件 |
| [工作流 · 非代码资料夹](https://code.claude.com/docs/en/common-workflows) | 提及 | 实操 | [第 16 课](../../docs/claude-code/16-把会议记录变成排单规则.md) | 只根据登记本与回电形成交班说明 |
| [工作流 · 处理图片](https://code.claude.com/docs/en/common-workflows) | 提及 | 实操 | [第 17 课](../../docs/claude-code/17-从截图复现窄屏问题.md) | 从窄屏截图定位最后一格为何看不见 |
| [工作流 · 引用文件和目录](https://code.claude.com/docs/en/common-workflows) | 实操 | 实操 | [第 16 课](../../docs/claude-code/16-把会议记录变成排单规则.md) | 分别引入登记本和补来的消息 |
| [工作流 · 按计划运行](https://code.claude.com/docs/en/common-workflows) | 实操 | 实操 | [第 13 课](../../docs/claude-code/13-Channels与计划任务完整指南.md) | 用同一个构建号限定循环检查 |
| [工作流 · 询问产品能力](https://code.claude.com/docs/en/common-workflows) | 提及 | 说明 | [第 27 课](../../docs/claude-code/27-命令配置与排障索引.md) | 查版本、设置来源与命令入口，防止凭记忆猜选项 |
| [工作流 · 继续以前的对话](https://code.claude.com/docs/en/common-workflows) | 提及 | 实操 | [第 16 课](../../docs/claude-code/16-把会议记录变成排单规则.md) | 分支比较以后回到原对话核实正式决定 |
| [工作流 · 工作树并行会话](https://code.claude.com/docs/en/common-workflows) | 实操 | 实操 | [第 18 课](../../docs/claude-code/18-并行会话与工作树.md) | 各改一个文件，合并前确认起点相同 |
| [工作流 · 先做计划](https://code.claude.com/docs/en/common-workflows) | 提及 | 实操 | [第 16 课](../../docs/claude-code/16-把会议记录变成排单规则.md) | 用计划模式只问一个会改变名单的问题 |
| [工作流 · 委派调查](https://code.claude.com/docs/en/common-workflows) | 实操 | 实操 | [第 18 课](../../docs/claude-code/18-并行会话与工作树.md) | 用两份材料交叉核算并提出新反例 |
| [工作流 · 接入脚本](https://code.claude.com/docs/en/common-workflows) | 实操 | 实操 | [第 14 课](../../docs/claude-code/14-命令行批量核对.md) | 核对多条输入的结果与程序退出状态 |
| [题 01 · 读懂项目](https://code.claude.com/docs/en/prompt-library) | 提及 | 实操 | [第 23 课](../../docs/claude-code/23-从问题到原型的提示练习.md) | 入口是 board.html，计算在 darkroom.js，测试可以单独运行 |
| [题 02 · 解释数据流](https://code.claude.com/docs/en/prompt-library) | 提及 | 实操 | [第 23 课](../../docs/claude-code/23-从问题到原型的提示练习.md) | 第二版替换数量，首次登记的位置保留 |
| [题 03 · 找行为](https://code.claude.com/docs/en/prompt-library) | 实操 | 实操 | [第 23 课](../../docs/claude-code/23-从问题到原型的提示练习.md) | 指出 waiting.length 的作用，不能只说容量不够 |
| [题 04 · 看删除影响](https://code.claude.com/docs/en/prompt-library) | 提及 | 实操 | [第 23 课](../../docs/claude-code/23-从问题到原型的提示练习.md) | 同时查文字名单、答卷核对和测试 |
| [题 05 · 追查来历](https://code.claude.com/docs/en/prompt-library) | 缺失 | 实操 | [第 23 课](../../docs/claude-code/23-从问题到原型的提示练习.md) | r2 处理了前导零，不能编造真实提交号 |
| [题 06 · 圈定改动](https://code.claude.com/docs/en/prompt-library) | 提及 | 实操 | [第 23 课](../../docs/claude-code/23-从问题到原型的提示练习.md) | 旧版列宽在页面，排单函数和原始张数都要保留 |
| [题 07 · 换岗位解释](https://code.claude.com/docs/en/prompt-library) | 缺失 | 实操 | [第 23 课](../../docs/claude-code/23-从问题到原型的提示练习.md) | 能说清模拟撤单只影响当前显示 |
| [题 08 · 计划重构](https://code.claude.com/docs/en/prompt-library) | 提及 | 实操 | [第 23 课](../../docs/claude-code/23-从问题到原型的提示练习.md) | 先留两档宽度的画面，再移动样式、核对引用和键盘操作 |
| [题 09 · 访谈写需求](https://code.claude.com/docs/en/prompt-library) | 缺失 | 实操 | [第 23 课](../../docs/claude-code/23-从问题到原型的提示练习.md) | 最先区分顾客和柜台，不能给两方看同一张名单 |
| [题 10 · 会议变任务](https://code.claude.com/docs/en/prompt-library) | 提及 | 实操 | [第 23 课](../../docs/claude-code/23-从问题到原型的提示练习.md) | 已确认的排单与尚未批准的延时营业分开 |
| [题 11 · 补齐边界](https://code.claude.com/docs/en/prompt-library) | 实操 | 实操 | [第 23 课](../../docs/claude-code/23-从问题到原型的提示练习.md) | 至少试空队列、同版冲突、待授权和八张刚好放满 |
| [题 12 · 草图变原型](https://code.claude.com/docs/en/prompt-library) | 缺失 | 实操 | [第 23 课](../../docs/claude-code/23-从问题到原型的提示练习.md) | 日期、数字、三列、预览都在，空名单写“无” |
| [题 13 · 拿图比较](https://code.claude.com/docs/en/prompt-library) | 提及 | 实操 | [第 23 课](../../docs/claude-code/23-从问题到原型的提示练习.md) | 两行各四格，最后一格和焦点轮廓都完整 |
| [题 14 · 沿用现有写法](https://code.claude.com/docs/en/prompt-library) | 提及 | 实操 | [第 23 课](../../docs/claude-code/23-从问题到原型的提示练习.md) | 7 和 A08 各两张，余下四张给 B12，N20 排到下一批 |
| [题 15 · 补函数说明](https://code.claude.com/docs/en/prompt-library) | 缺失 | 实操 | [第 23 课](../../docs/claude-code/23-从问题到原型的提示练习.md) | 解释按首次登记排队，以及何时暂停，别逐行复述代码 |
| [题 16 · 约定查询接口](https://code.claude.com/docs/en/prompt-library) | 缺失 | 实操 | [第 23 课](../../docs/claude-code/23-从问题到原型的提示练习.md) | 只给用量和余量 7、1。顾客侧不带完整队列 |
| [题 17 · 做内部小工具](https://code.claude.com/docs/en/prompt-library) | 提及 | 实操 | [第 23 课](../../docs/claude-code/23-从问题到原型的提示练习.md) | 故意输错字段再复原，上一轮的提示会清掉 |
| [题 18 · 按工单修复](https://code.claude.com/docs/en/prompt-library) | 实操 | 实操 | [第 23 课](../../docs/claude-code/23-从问题到原型的提示练习.md) | 复现与恢复应使用同一张订单。正常显示要覆盖 400 和 401 |
| [题 19 · 统一文案](https://code.claude.com/docs/en/prompt-library) | 缺失 | 实操 | [第 23 课](../../docs/claude-code/23-从问题到原型的提示练习.md) | 排队未必违约。“已延期”会多承诺一件事实 |
| [题 20 · 仿照旧稿](https://code.claude.com/docs/en/prompt-library) | 缺失 | 实操 | [第 23 课](../../docs/claude-code/23-从问题到原型的提示练习.md) | 只留本班的动作和已确认事实，不能写入延长营业 |
| [题 21 · 补测试并修复](https://code.claude.com/docs/en/prompt-library) | 实操 | 实操 | [第 24 课](../../docs/claude-code/24-从测试到发布的提示练习.md) | 原批次 N20 插队，修复后六项通过 |
| [题 22 · 从测试开始](https://code.claude.com/docs/en/prompt-library) | 提及 | 实操 | [第 24 课](../../docs/claude-code/24-从测试到发布的提示练习.md) | H 八张等待，K 两张能印，剩六张 |
| [题 23 · 根据缺口补题](https://code.claude.com/docs/en/prompt-library) | 提及 | 实操 | [第 24 课](../../docs/claude-code/24-从测试到发布的提示练习.md) | 补撤单、同版冲突或等授权，不能只加另一组张数 |
| [题 24 · 迁移字段](https://code.claude.com/docs/en/prompt-library) | 缺失 | 实操 | [第 24 课](../../docs/claude-code/24-从测试到发布的提示练习.md) | 检查输出、比较、显示和历史答卷，两字段冲突要停下 |
| [题 25 · 跨语言移植](https://code.claude.com/docs/en/prompt-library) | 缺失 | 实操 | [第 24 课](../../docs/claude-code/24-从测试到发布的提示练习.md) | 用 007、7 和更正的 A08 验证字符串与顺序 |
| [题 26 · 按指标优化](https://code.claude.com/docs/en/prompt-library) | 缺失 | 实操 | [第 24 课](../../docs/claude-code/24-从测试到发布的提示练习.md) | 同一设备、同样宽度、同样操作次数，先记录基线再谈改善 |
| [题 27 · 修一个视觉偏差](https://code.claude.com/docs/en/prompt-library) | 实操 | 实操 | [第 24 课](../../docs/claude-code/24-从测试到发布的提示练习.md) | 看格子右边界，隐藏滚动条不算通过 |
| [题 28 · 提交前复核](https://code.claude.com/docs/en/prompt-library) | 实操 | 实操 | [第 24 课](../../docs/claude-code/24-从测试到发布的提示练习.md) | 把布局变动和附带的数量改动分开 |
| [题 29 · 评估合并请求](https://code.claude.com/docs/en/prompt-library) | 提及 | 实操 | [第 24 课](../../docs/claude-code/24-从测试到发布的提示练习.md) | 摘要后紧跟复现、风险和一个还没证明的条件 |
| [题 30 · 检查变更计划](https://code.claude.com/docs/en/prompt-library) | 缺失 | 实操 | [第 24 课](../../docs/claude-code/24-从测试到发布的提示练习.md) | 替换统计库和删除快照需要先核对恢复证据 |
| [题 31 · 独立做保护检查](https://code.claude.com/docs/en/prompt-library) | 提及 | 实操 | [第 24 课](../../docs/claude-code/24-从测试到发布的提示练习.md) | 指明显示位置和应删去的字段，不能用真实顾客数据试 |
| [题 32 · 对外文稿复核](https://code.claude.com/docs/en/prompt-library) | 提及 | 实操 | [第 24 课](../../docs/claude-code/24-从测试到发布的提示练习.md) | B12 和 N20 在等待，H03 也没获授权，这句话要撤回 |
| [题 33 · 纠正方向](https://code.claude.com/docs/en/prompt-library) | 提及 | 实操 | [第 24 课](../../docs/claude-code/24-从测试到发布的提示练习.md) | 说清改动依据，用纸七张，余一张 |
| [题 34 · 收回越界修改](https://code.claude.com/docs/en/prompt-library) | 实操 | 实操 | [第 24 课](../../docs/claude-code/24-从测试到发布的提示练习.md) | 先逐处看差异，不能用整份覆盖的方式丢掉他人的标题 |
| [题 35 · 避免重复返工](https://code.claude.com/docs/en/prompt-library) | 实操 | 实操 | [第 24 课](../../docs/claude-code/24-从测试到发布的提示练习.md) | 写出编号是字符串，再保留能暴露这一错误的测试 |
| [题 36 · 解开合并冲突](https://code.claude.com/docs/en/prompt-library) | 缺失 | 实操 | [第 24 课](../../docs/claude-code/24-从测试到发布的提示练习.md) | 模拟单号应保留为 "007"，版号仍采用 2，不能丢掉任何一方的改动 |
| [题 37 · 写提交说明](https://code.claude.com/docs/en/prompt-library) | 提及 | 实操 | [第 24 课](../../docs/claude-code/24-从测试到发布的提示练习.md) | 说清窄屏显示修复，别把排单改进写进去 |
| [题 38 · 从工单起草请求](https://code.claude.com/docs/en/prompt-library) | 提及 | 实操 | [第 24 课](../../docs/claude-code/24-从测试到发布的提示练习.md) | 能追到原反馈，有改前改后的证据，仍是草稿 |
| [题 39 · 整理版本变化](https://code.claude.com/docs/en/prompt-library) | 缺失 | 实操 | [第 24 课](../../docs/claude-code/24-从测试到发布的提示练习.md) | r3 已有推演，r4 尚未发布，不能混为一谈 |
| [题 40 · 准备自动检查](https://code.claude.com/docs/en/prompt-library) | 实操 | 实操 | [第 24 课](../../docs/claude-code/24-从测试到发布的提示练习.md) | JS 与测试改动触发。页面布局还要另做浏览器验收 |
| [题 41 · 追失败测试](https://code.claude.com/docs/en/prompt-library) | 实操 | 实操 | [第 24 课](../../docs/claude-code/24-从测试到发布的提示练习.md) | 找到大于等于的临界错误，补跑七张和八张两种情况 |
| [题 42 · 处理用户反馈](https://code.claude.com/docs/en/prompt-library) | 实操 | 实操 | [第 24 课](../../docs/claude-code/24-从测试到发布的提示练习.md) | 先数页面元素，再量宽度，区分少生成和看不全 |
| [题 43 · 排查构建](https://code.claude.com/docs/en/prompt-library) | 提及 | 实操 | [第 24 课](../../docs/claude-code/24-从测试到发布的提示练习.md) | 核对大小写和路径，修好后在区分大小写的环境重跑 |
| [题 44 · 调查运行故障](https://code.claude.com/docs/en/prompt-library) | 缺失 | 实操 | [第 24 课](../../docs/claude-code/24-从测试到发布的提示练习.md) | 时间线不等于根因，缺发布时刻、布局版本与复现 |
| [题 45 · 从控制台定位](https://code.claude.com/docs/en/prompt-library) | 提及 | 实操 | [第 24 课](../../docs/claude-code/24-从测试到发布的提示练习.md) | 对照发布清单与实际请求，确认正确资源可返回并被使用 |
| [题 46 · 用日常语言查日志](https://code.claude.com/docs/en/prompt-library) | 缺失 | 实操 | [第 24 课](../../docs/claude-code/24-从测试到发布的提示练习.md) | 左闭右开只剩 11，10:00 的 14 不能算进去 |
| [题 47 · 读一份数据文件](https://code.claude.com/docs/en/prompt-library) | 实操 | 实操 | [第 24 课](../../docs/claude-code/24-从测试到发布的提示练习.md) | 查看 3、越界 2，尺寸未知的查看有 1 条 |
| [题 48 · 根据表现改文案](https://code.claude.com/docs/en/prompt-library) | 缺失 | 实操 | [第 24 课](../../docs/claude-code/24-从测试到发布的提示练习.md) | 乙点击率 2%，甲 5%。不能推算报名率或承诺免费 |
| [题 49 · 把重复工作写成技能](https://code.claude.com/docs/en/prompt-library) | 实操 | 实操 | [第 24 课](../../docs/claude-code/24-从测试到发布的提示练习.md) | 先读更正，再排队，同版冲突时不能继续 |
| [题 50 · 在事件后检查](https://code.claude.com/docs/en/prompt-library) | 实操 | 实操 | [第 24 课](../../docs/claude-code/24-从测试到发布的提示练习.md) | 写明匹配的编辑事件、过滤路径和失败反馈，文案改动不要误跑 |
| [题 51 · 接入外部工具](https://code.claude.com/docs/en/prompt-library) | 实操 | 实操 | [第 24 课](../../docs/claude-code/24-从测试到发布的提示练习.md) | 检查授权范围与空查询结果，写单和发送动作都不开 |
| [题 52 · 会话交班](https://code.claude.com/docs/en/prompt-library) | 提及 | 实操 | [第 24 课](../../docs/claude-code/24-从测试到发布的提示练习.md) | 前导零是长期约定，B12 是否取消只属于这一班 |
| [数据基础设施 · 截图排查作业](https://www-cdn.anthropic.com/58284b19e702b49db9302d5b6f135ad8871e7658.pdf#page=3) | 缺失 | 实操 | [第 22 课](../../docs/claude-code/22-十个团队的实战练习.md) | 用 02:00 角标和等待状态判断零值是否可信 |
| [数据基础设施 · 纯文本自助流程](https://www-cdn.anthropic.com/58284b19e702b49db9302d5b6f135ad8871e7658.pdf#page=3) | 缺失 | 实操 | [第 22 课](../../docs/claude-code/22-十个团队的实战练习.md) | 让前台同事仅凭文字复查数据是否刷新 |
| [数据基础设施 · 新人熟悉模块](https://www-cdn.anthropic.com/58284b19e702b49db9302d5b6f135ad8871e7658.pdf#page=3) | 提及 | 实操 | [第 22 课](../../docs/claude-code/22-十个团队的实战练习.md) | 定位票务记录、统计作业和卡片三处证据 |
| [数据基础设施 · 结束时更新说明](https://www-cdn.anthropic.com/58284b19e702b49db9302d5b6f135ad8871e7658.pdf#page=3) | 提及 | 实操 | [第 22 课](../../docs/claude-code/22-十个团队的实战练习.md) | 把核对顺序写回给下一班的手册 |
| [数据基础设施 · 多实例协作](https://www-cdn.anthropic.com/58284b19e702b49db9302d5b6f135ad8871e7658.pdf#page=3) | 实操 | 实操 | [第 22 课](../../docs/claude-code/22-十个团队的实战练习.md) | 先分给前台与技术人员，具体并行方式见第 18 课 |
| [产品开发 · 快速验证原型](https://www-cdn.anthropic.com/58284b19e702b49db9302d5b6f135ad8871e7658.pdf#page=5) | 缺失 | 实操 | [第 22 课](../../docs/claude-code/22-十个团队的实战练习.md) | 在练习页面先只切换标记，保留原始照片 |
| [产品开发 · 共同开发关键功能](https://www-cdn.anthropic.com/58284b19e702b49db9302d5b6f135ad8871e7658.pdf#page=5) | 缺失 | 说明 | [第 22 课](../../docs/claude-code/22-十个团队的实战练习.md) | 先讨论删除动作为何必须留给人决定 |
| [产品开发 · 键盘操作模式](https://www-cdn.anthropic.com/58284b19e702b49db9302d5b6f135ad8871e7658.pdf#page=5) | 缺失 | 实操 | [第 22 课](../../docs/claude-code/22-十个团队的实战练习.md) | 标题输入框按 d 不应淘汰照片 |
| [产品开发 · 先写测试再修正](https://www-cdn.anthropic.com/58284b19e702b49db9302d5b6f135ad8871e7658.pdf#page=5) | 实操 | 实操 | [第 22 课](../../docs/claude-code/22-十个团队的实战练习.md) | 用两个不同焦点验证同一按键 |
| [产品开发 · 探索已有代码](https://www-cdn.anthropic.com/58284b19e702b49db9302d5b6f135ad8871e7658.pdf#page=5) | 提及 | 说明 | [第 22 课](../../docs/claude-code/22-十个团队的实战练习.md) | 查找处理输入事件的起点，另见第 23 课 |
| [安全工程 · 基础设施故障判断](https://www-cdn.anthropic.com/58284b19e702b49db9302d5b6f135ad8871e7658.pdf#page=7) | 缺失 | 实操 | [第 22 课](../../docs/claude-code/22-十个团队的实战练习.md) | 从预演摘要找出无法证明可以恢复的环节 |
| [安全工程 · 审阅基础设施计划](https://www-cdn.anthropic.com/58284b19e702b49db9302d5b6f135ad8871e7658.pdf#page=7) | 缺失 | 实操 | [第 22 课](../../docs/claude-code/22-十个团队的实战练习.md) | 区分新增看板、替换统计库和移除快照 |
| [安全工程 · 编写操作手册](https://www-cdn.anthropic.com/58284b19e702b49db9302d5b6f135ad8871e7658.pdf#page=7) | 提及 | 实操 | [第 22 课](../../docs/claude-code/22-十个团队的实战练习.md) | 补一条需要负责人提供恢复证据的停手条件 |
| [安全工程 · 用测试说明保护要求](https://www-cdn.anthropic.com/58284b19e702b49db9302d5b6f135ad8871e7658.pdf#page=7) | 提及 | 说明 | [第 22 课](../../docs/claude-code/22-十个团队的实战练习.md) | 记录什么证据能让下一位接手 |
| [安全工程 · 切换项目时交接](https://www-cdn.anthropic.com/58284b19e702b49db9302d5b6f135ad8871e7658.pdf#page=7) | 缺失 | 说明 | [第 22 课](../../docs/claude-code/22-十个团队的实战练习.md) | 向接班人交代未决事项，不传真实环境资料 |
| [推理工程 · 熟悉陌生代码](https://www-cdn.anthropic.com/58284b19e702b49db9302d5b6f135ad8871e7658.pdf#page=9) | 提及 | 实操 | [第 22 课](../../docs/claude-code/22-十个团队的实战练习.md) | 从单行缓存语句找出两个相同输出 |
| [推理工程 · 边界测试](https://www-cdn.anthropic.com/58284b19e702b49db9302d5b6f135ad8871e7658.pdf#page=9) | 实操 | 实操 | [第 22 课](../../docs/claude-code/22-十个团队的实战练习.md) | 区分曝光为零和没有曝光记录 |
| [推理工程 · 解释陌生概念](https://www-cdn.anthropic.com/58284b19e702b49db9302d5b6f135ad8871e7658.pdf#page=9) | 缺失 | 实操 | [第 22 课](../../docs/claude-code/22-十个团队的实战练习.md) | 用相同输出解释缺键默认值和逻辑或 |
| [推理工程 · 跨语言翻译](https://www-cdn.anthropic.com/58284b19e702b49db9302d5b6f135ad8871e7658.pdf#page=9) | 缺失 | 实操 | [第 22 课](../../docs/claude-code/22-十个团队的实战练习.md) | 迁移时补查显式空值与零 |
| [推理工程 · 核对运维命令](https://www-cdn.anthropic.com/58284b19e702b49db9302d5b6f135ad8871e7658.pdf#page=9) | 缺失 | 说明 | [第 22 课](../../docs/claude-code/22-十个团队的实战练习.md) | 保留查询范围和环境，命令核对见第 27 课 |
| [数据科学 · 制作交互看板](https://www-cdn.anthropic.com/58284b19e702b49db9302d5b6f135ad8871e7658.pdf#page=11) | 缺失 | 实操 | [第 22 课](../../docs/claude-code/22-十个团队的实战练习.md) | 全天客流和每小时客流排序不同 |
| [数据科学 · 重复代码改造](https://www-cdn.anthropic.com/58284b19e702b49db9302d5b6f135ad8871e7658.pdf#page=11) | 提及 | 实操 | [第 22 课](../../docs/claude-code/22-十个团队的实战练习.md) | 提取两处共用计算后按原数复算 |
| [数据科学 · 独立交办小任务](https://www-cdn.anthropic.com/58284b19e702b49db9302d5b6f135ad8871e7658.pdf#page=11) | 提及 | 实操 | [第 22 课](../../docs/claude-code/22-十个团队的实战练习.md) | 只给两天数据制作一页图，另测零时长 |
| [API 团队 · 决定先看哪里](https://www-cdn.anthropic.com/58284b19e702b49db9302d5b6f135ad8871e7658.pdf#page=13) | 提及 | 实操 | [第 22 课](../../docs/claude-code/22-十个团队的实战练习.md) | 从显示、组件输入和服务返回中定位第一处歧义 |
| [API 团队 · 跨模块排障](https://www-cdn.anthropic.com/58284b19e702b49db9302d5b6f135ad8871e7658.pdf#page=13) | 提及 | 实操 | [第 22 课](../../docs/claude-code/22-十个团队的实战练习.md) | 从编号排序前后判断问题是否来自接口 |
| [API 团队 · 反复试用比较版本](https://www-cdn.anthropic.com/58284b19e702b49db9302d5b6f135ad8871e7658.pdf#page=13) | 缺失 | 实操 | [第 22 课](../../docs/claude-code/22-十个团队的实战练习.md) | 更换程序，使用相同单号比较结果 |
| [API 团队 · 保持上下文](https://www-cdn.anthropic.com/58284b19e702b49db9302d5b6f135ad8871e7658.pdf#page=13) | 缺失 | 说明 | [第 22 课](../../docs/claude-code/22-十个团队的实战练习.md) | 把三处现场记录留在同一轮调查中 |
| [增长团队 · 根据数据改文案](https://www-cdn.anthropic.com/58284b19e702b49db9302d5b6f135ad8871e7658.pdf#page=15) | 缺失 | 实操 | [第 22 课](../../docs/claude-code/22-十个团队的实战练习.md) | 保留原图，仅改具体活动时段 |
| [增长团队 · 批量设计模板](https://www-cdn.anthropic.com/58284b19e702b49db9302d5b6f135ad8871e7658.pdf#page=15) | 缺失 | 说明 | [第 22 课](../../docs/claude-code/22-十个团队的实战练习.md) | 先固定版式和受众，避免变量同时改变 |
| [增长团队 · 渠道效果分析](https://www-cdn.anthropic.com/58284b19e702b49db9302d5b6f135ad8871e7658.pdf#page=15) | 缺失 | 实操 | [第 22 课](../../docs/claude-code/22-十个团队的实战练习.md) | 分别算点击率和实际报名，不能替换目标 |
| [增长团队 · 保留提示背景](https://www-cdn.anthropic.com/58284b19e702b49db9302d5b6f135ad8871e7658.pdf#page=15) | 缺失 | 实操 | [第 22 课](../../docs/claude-code/22-十个团队的实战练习.md) | 将受众、版式和投放时段记入下次试验 |
| [产品设计 · 打磨状态与文案](https://www-cdn.anthropic.com/58284b19e702b49db9302d5b6f135ad8871e7658.pdf#page=17) | 提及 | 实操 | [第 22 课](../../docs/claude-code/22-十个团队的实战练习.md) | 未点、提交中、有回执、超时分开表达 |
| [产品设计 · 自动建单前的材料](https://www-cdn.anthropic.com/58284b19e702b49db9302d5b6f135ad8871e7658.pdf#page=17) | 缺失 | 说明 | [第 22 课](../../docs/claude-code/22-十个团队的实战练习.md) | 把超时整理为工单草稿，不连接真实平台 |
| [产品设计 · 交互原型](https://www-cdn.anthropic.com/58284b19e702b49db9302d5b6f135ad8871e7658.pdf#page=17) | 缺失 | 实操 | [第 22 课](../../docs/claude-code/22-十个团队的实战练习.md) | 做四种状态卡，逐个查用户能采取什么动作 |
| [产品设计 · 边界与系统行为](https://www-cdn.anthropic.com/58284b19e702b49db9302d5b6f135ad8871e7658.pdf#page=17) | 提及 | 实操 | [第 22 课](../../docs/claude-code/22-十个团队的实战练习.md) | 超时可能已有回执，先看报名记录 |
| [产品设计 · 多处文案联动](https://www-cdn.anthropic.com/58284b19e702b49db9302d5b6f135ad8871e7658.pdf#page=17) | 缺失 | 实操 | [第 22 课](../../docs/claude-code/22-十个团队的实战练习.md) | 批量替换可能让未点击的人也显示已报名 |
| [强化学习工程 · 有限授权的独立处理](https://www-cdn.anthropic.com/58284b19e702b49db9302d5b6f135ad8871e7658.pdf#page=19) | 提及 | 实操 | [第 22 课](../../docs/claude-code/22-十个团队的实战练习.md) | 只分析三批记录，不发起重跑 |
| [强化学习工程 · 测试与复核](https://www-cdn.anthropic.com/58284b19e702b49db9302d5b6f135ad8871e7658.pdf#page=19) | 实操 | 实操 | [第 22 课](../../docs/claude-code/22-十个团队的实战练习.md) | 为收到四份却没评分设计反例 |
| [强化学习工程 · 故障调查](https://www-cdn.anthropic.com/58284b19e702b49db9302d5b6f135ad8871e7658.pdf#page=19) | 提及 | 实操 | [第 22 课](../../docs/claude-code/22-十个团队的实战练习.md) | 同是零分辨无返回与无评分 |
| [强化学习工程 · 沿调用路径排查](https://www-cdn.anthropic.com/58284b19e702b49db9302d5b6f135ad8871e7658.pdf#page=19) | 提及 | 实操 | [第 22 课](../../docs/claude-code/22-十个团队的实战练习.md) | 从请求到返回，再到评分 |
| [强化学习工程 · 集群作业判断](https://www-cdn.anthropic.com/58284b19e702b49db9302d5b6f135ad8871e7658.pdf#page=19) | 缺失 | 说明 | [第 22 课](../../docs/claude-code/22-十个团队的实战练习.md) | 先查任务是否还在运行，课堂不操作集群 |
| [法务团队 · 无障碍小工具](https://www-cdn.anthropic.com/58284b19e702b49db9302d5b6f135ad8871e7658.pdf#page=21) | 缺失 | 实操 | [第 22 课](../../docs/claude-code/22-十个团队的实战练习.md) | 两个按钮都能用键盘到达 |
| [法务团队 · 咨询分流](https://www-cdn.anthropic.com/58284b19e702b49db9302d5b6f135ad8871e7658.pdf#page=21) | 缺失 | 实操 | [第 22 课](../../docs/claude-code/22-十个团队的实战练习.md) | 海报与场地分别找对应人员 |
| [法务团队 · 协作进度](https://www-cdn.anthropic.com/58284b19e702b49db9302d5b6f135ad8871e7658.pdf#page=21) | 缺失 | 实操 | [第 22 课](../../docs/claude-code/22-十个团队的实战练习.md) | 更新一个答复时不改变另一个请求 |
| [法务团队 · 快速试验](https://www-cdn.anthropic.com/58284b19e702b49db9302d5b6f135ad8871e7658.pdf#page=21) | 缺失 | 实操 | [第 22 课](../../docs/claude-code/22-十个团队的实战练习.md) | 增加无匹配规则的运费问题，保留人工分派 |
| [SDK 演示 · 电子邮件](https://github.com/anthropics/claude-agent-sdk-demos/tree/main/email-agent) | 缺失 | 实操 | [第 21 课](../../docs/claude-code/21-SDK交班答卷与示例.md) | 区分询问取消与正式确认 |
| [SDK 演示 · Excel 表格](https://github.com/anthropics/claude-agent-sdk-demos/tree/main/excel-demo) | 缺失 | 实操 | [第 21 课](../../docs/claude-code/21-SDK交班答卷与示例.md) | 重新打开表格后仍能分别筛出 007 和 7 |
| [SDK 演示 · Hello World](https://github.com/anthropics/claude-agent-sdk-demos/tree/main/hello-world) | 提及 | 实操 | [第 21 课](../../docs/claude-code/21-SDK交班答卷与示例.md) | 只交登记本时应追问能否跳单 |
| [SDK 演示 · Hello World V2](https://github.com/anthropics/claude-agent-sdk-demos/tree/main/hello-world-v2) | 缺失 | 说明 | [第 21 课](../../docs/claude-code/21-SDK交班答卷与示例.md) | 旧接口阅读练习，新应用请看移除说明 |
| [SDK 演示 · 研究员协作](https://github.com/anthropics/claude-agent-sdk-demos/tree/main/research-agent) | 提及 | 实操 | [第 21 课](../../docs/claude-code/21-SDK交班答卷与示例.md) | 原始规则和反例分别核实 |
| [SDK 演示 · 问题预览卡](https://github.com/anthropics/claude-agent-sdk-demos/tree/main/ask-user-question-previews) | 缺失 | 实操 | [第 21 课](../../docs/claude-code/21-SDK交班答卷与示例.md) | 预览只替换版式，取消后不擅自选择 |
| [SDK 演示 · 聊天应用](https://github.com/anthropics/claude-agent-sdk-demos/tree/main/simple-chatapp) | 缺失 | 实操 | [第 21 课](../../docs/claude-code/21-SDK交班答卷与示例.md) | 模拟迟到回复与切换，回放见第 28 课 |
| [SDK 演示 · 简历生成](https://github.com/anthropics/claude-agent-sdk-demos/tree/main/resume-generator) | 缺失 | 实操 | [第 21 课](../../docs/claude-code/21-SDK交班答卷与示例.md) | 为虚构同名者各做一张互不串联的卡片 |
| [SDK 笔记本 · 最小调研](https://github.com/anthropics/claude-cookbooks/blob/main/claude_agent_sdk/00_The_one_liner_research_agent.ipynb) | 缺失 | 实操 | [第 21 课](../../docs/claude-code/21-SDK交班答卷与示例.md) | 撤走回电再审一次答案 |
| [SDK 笔记本 · 日程助理](https://github.com/anthropics/claude-cookbooks/blob/main/claude_agent_sdk/01_The_chief_of_staff_agent.ipynb) | 缺失 | 实操 | [第 21 课](../../docs/claude-code/21-SDK交班答卷与示例.md) | 区分三项材料和未确认营业时间 |
| [SDK 笔记本 · 运行观察](https://github.com/anthropics/claude-cookbooks/blob/main/claude_agent_sdk/02_The_observability_agent.ipynb) | 提及 | 实操 | [第 21 课](../../docs/claude-code/21-SDK交班答卷与示例.md) | 用三行记录定位失败步骤 |
| [SDK 笔记本 · 可靠性](https://github.com/anthropics/claude-cookbooks/blob/main/claude_agent_sdk/03_The_site_reliability_agent.ipynb) | 提及 | 实操 | [第 21 课](../../docs/claude-code/21-SDK交班答卷与示例.md) | 重试两次后只采用一次 A08 |
| [SDK 笔记本 · 迁移已有助手](https://github.com/anthropics/claude-cookbooks/blob/main/claude_agent_sdk/04_migrating_from_openai_agents_sdk.ipynb) | 缺失 | 实操 | [第 21 课](../../docs/claude-code/21-SDK交班答卷与示例.md) | 逐项对照输出、追问和拒绝 |
| [SDK 笔记本 · 会话浏览器](https://github.com/anthropics/claude-cookbooks/blob/main/claude_agent_sdk/05_Building_a_session_browser.ipynb) | 缺失 | 实操 | [第 21 课](../../docs/claude-code/21-SDK交班答卷与示例.md) | 给同名会话不同的推演，按标识恢复 |
| [SDK 笔记本 · 模拟防护报告](https://github.com/anthropics/claude-cookbooks/blob/main/claude_agent_sdk/06_The_vulnerability_detection_agent.ipynb) | 缺失 | 说明 | [第 21 课](../../docs/claude-code/21-SDK交班答卷与示例.md) | 只复核已修复与待确认的证据 |
| [SDK 笔记本 · 托管](https://github.com/anthropics/claude-cookbooks/blob/main/claude_agent_sdk/07_Hosting_the_agent.ipynb) | 缺失 | 实操 | [第 21 课](../../docs/claude-code/21-SDK交班答卷与示例.md) | 推演中途退出，重启后不能交出半张记录 |
| [商店示例 · 顾客端](https://platform.claude.com/docs/en/about-claude/use-case-guides/commerce-agents) | 缺失 | 实操 | [第 21 课](../../docs/claude-code/21-SDK交班答卷与示例.md) | 顾客只能查自己尚在排队的订单 |
| [商店示例 · 商家端](https://platform.claude.com/docs/en/about-claude/use-case-guides/commerce-agents) | 缺失 | 实操 | [第 21 课](../../docs/claude-code/21-SDK交班答卷与示例.md) | 区分班次用量与顾客可见明细 |

[返回教程首页](../../README.md)
