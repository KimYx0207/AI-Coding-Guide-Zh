# Google Antigravity 官方功能与案例索引

对照 Google Antigravity 的功能和命令目录、学习区、场景库与 Python SDK 示例。相同入口只保留一次。应用、终端、编辑器和云端的界面会有差别。

表内列出 143 条功能资料和 62 个案例条目。点第一列看原文，点课号读中文教程。同一道练习能对应多个条目。

以 [v5.11](https://github.com/KimYx0207/AI-Coding-Guide-Zh/tree/747ddde22b7f81185b0282f9a98a05cacd795ae4) 为参照。“提及”表示旧版只讲过相关概念或部分步骤。“实操”表示课程有可跟做的任务和核对方法。“说明”适合查入口、版本或原理。“受限”需要特定账号、授权、系统或服务。标记描述的是课程内容，不代表已经在所有环境实测。

| 对照范围 | 旧版有练习 | 旧版仅提及 | 旧版缺失 | 本版可跟做 | 本版有说明 | 本版有使用条件 |
|---|---:|---:|---:|---:|---:|---:|
| 功能 | 38 | 40 | 65 | 73 | 58 | 12 |
| 案例 | 21 | 0 | 41 | 42 | 11 | 9 |
| 合计 | 59 | 40 | 106 | 115 | 69 | 21 |

[查功能](#功能) · [查案例](#案例) · [教程首页](../../README.md)

## 功能

| 官方条目 | v5.11 | 本版 | 课号 | 读到这里可以核对什么 |
|---|---|---|---|---|
| [桌面版本更新](https://antigravity.google/docs/changelog/) | 提及 | 说明 | [AG-18](../../docs/antigravity/AG-18-迁移规则与插件审查.md) | 对照 2.40.0 的七个合作方插件与升级后新增权限，区分桌面和命令行版本 |
| [产品总览](https://antigravity.google/docs/overview/) | 提及 | 说明 | [AG-16](../../docs/antigravity/AG-16-项目与浏览器现场复核.md) | 按任务区分桌面应用、命令行和编辑器，确认浏览器实际在哪台机器运行 |
| [首次运行](https://antigravity.google/docs/getting-started/) | 实操 | 实操 | [AG-01](../../docs/antigravity/AG-01-选对入口和项目.md) | 用本机项目读取剧场三份文件，对照 A17 与同名场次的库存 |
| [登录与身份验证](https://antigravity.google/docs/install/) | 提及 | 说明 | [AG-15](../../docs/antigravity/AG-15-命令行与编辑器接力.md) | 先检查 agy 可执行文件及当前入口的身份，不把命令行登录当作 SDK 密钥 |
| [选择模型](https://antigravity.google/docs/models/) | 缺失 | 说明 | [AG-17](../../docs/antigravity/AG-17-按任务选择斜杠命令.md) | 区分模型、推理强度和缺少原始文件，换模型无法补回未收到的申请 |
| [Google 开发工具](https://antigravity.google/docs/build-with-google/) | 缺失 | 受限 | [AG-18](../../docs/antigravity/AG-18-迁移规则与插件审查.md) | Firebase 等工具可能涉及云资源，本地借用表无需配置项目或开通计费 |
| [命令与快捷键速查](https://antigravity.google/docs/cheatsheet/) | 提及 | 实操 | [AG-15](../../docs/antigravity/AG-15-命令行与编辑器接力.md) | 在系统终端执行 agy，在会话中用斜杠命令，区分两个输入位置 |
| [编辑器扩展总览](https://antigravity.google/docs/ide/extensions/) | 提及 | 说明 | [AG-15](../../docs/antigravity/AG-15-命令行与编辑器接力.md) | 按已有编辑器选官方扩展或 ACP，使用同一文件路径和 T13 交接单 |
| [VS Code](https://antigravity.google/docs/ide/extensions/vscode/) | 缺失 | 说明 | [AG-15](../../docs/antigravity/AG-15-命令行与编辑器接力.md) | 对照最低版本和扩展发布者，登录后核对当前副本中的 T13 |
| [Visual Studio](https://antigravity.google/docs/ide/extensions/visual-studio/) | 缺失 | 说明 | [AG-15](../../docs/antigravity/AG-15-命令行与编辑器接力.md) | 从扩展管理器查对应版本，分辨 Windows 版 Visual Studio 与 VS Code |
| [Eclipse](https://antigravity.google/docs/ide/extensions/eclipse/) | 缺失 | 说明 | [AG-15](../../docs/antigravity/AG-15-命令行与编辑器接力.md) | 从 Eclipse Marketplace 找扩展，核对文档列出的最低版本 |
| [JetBrains 系列](https://antigravity.google/docs/ide/extensions/jetbrains/) | 缺失 | 说明 | [AG-15](../../docs/antigravity/AG-15-命令行与编辑器接力.md) | 从 JetBrains AI 的 Agents 设置安装，再在 AI Chat 检查助手 |
| [Android Studio](https://antigravity.google/docs/ide/extensions/android-studio/) | 缺失 | 说明 | [AG-15](../../docs/antigravity/AG-15-命令行与编辑器接力.md) | 先确认是否支持 Bring Your Own Agent，再看 Agent 选择器 |
| [Zed](https://antigravity.google/docs/ide/extensions/zed/) | 缺失 | 说明 | [AG-15](../../docs/antigravity/AG-15-命令行与编辑器接力.md) | 用命令面板的 agent: open settings 检查本地助手配置 |
| [Xcode](https://antigravity.google/docs/ide/extensions/xcode/) | 缺失 | 说明 | [AG-15](../../docs/antigravity/AG-15-命令行与编辑器接力.md) | 对照官方列出的 Xcode 测试版起点与 Intelligence 入口 |
| [编辑器通信协议 ACP](https://antigravity.google/docs/ide/extensions/acp/) | 缺失 | 说明 | [AG-15](../../docs/antigravity/AG-15-命令行与编辑器接力.md) | 分辨外部编辑器启动的进程与普通交互终端，分开填写 agy 和 acp |
| [命令行设置](https://antigravity.google/docs/cli/using/) | 缺失 | 实操 | [AG-15](../../docs/antigravity/AG-15-命令行与编辑器接力.md) | 对比绝对路径、输入模式和标题，排除误用其他窗口或未保存副本 |
| [命令行排错](https://antigravity.google/docs/cli/troubleshooting/) | 缺失 | 实操 | [AG-15](../../docs/antigravity/AG-15-命令行与编辑器接力.md) | 用 Get-Command agy 或 command -v agy 定位程序，再比对编辑器环境 |
| [从 Claude Code 迁移](https://antigravity.google/docs/migration/claude-code/) | 缺失 | 说明 | [AG-18](../../docs/antigravity/AG-18-迁移规则与插件审查.md) | 先列指令、工具与插件，分开应用迁移及命令行导入，避免同名技能重复加载 |
| [从 Codex 迁移](https://antigravity.google/docs/migration/codex/) | 缺失 | 说明 | [AG-18](../../docs/antigravity/AG-18-迁移规则与插件审查.md) | 核对 config.toml 中外部服务、技能和全局 AGENTS.md 的范围 |
| [从 Cursor 迁移](https://antigravity.google/docs/migration/cursor/) | 缺失 | 说明 | [AG-18](../../docs/antigravity/AG-18-迁移规则与插件审查.md) | 先打开包含 .cursor/rules 的工作区，比较同号冲突导入前后的判断 |
| [从 Gemini CLI 迁移](https://antigravity.google/docs/cli/gcli-migration/) | 缺失 | 说明 | [AG-18](../../docs/antigravity/AG-18-迁移规则与插件审查.md) | 检查旧技能路径到 .agents/skills 的迁移及独立插件导入方式 |
| [从 Firebase Studio 迁移](https://antigravity.google/docs/firebase-studio-migration/) | 缺失 | 受限 | [AG-18](../../docs/antigravity/AG-18-迁移规则与插件审查.md) | 先核对本地依赖、原型启动方法与模拟数据，云资源需要另行授权 |
| [旧工作流改为技能](https://antigravity.google/docs/migration/workflows-to-skills/) | 实操 | 实操 | [AG-05](../../docs/antigravity/AG-05-项目规则与技能.md) | 把单文件步骤整理成目录，换一份输入确认没有沿用旧答案 |
| [使用计划](https://antigravity.google/docs/plans/) | 提及 | 说明 | [AG-18](../../docs/antigravity/AG-18-迁移规则与插件审查.md) | 按个人、单位和项目计费三种场景查归属，不把某个方案视作统一额度 |
| [企业身份与管理](https://antigravity.google/docs/enterprise/) | 提及 | 受限 | [AG-18](../../docs/antigravity/AG-18-迁移规则与插件审查.md) | 由组织管理员确认 Gemini Enterprise 许可、连接策略与版本限制 |
| [Workspace 账号](https://antigravity.google/docs/workspace/) | 提及 | 说明 | [AG-18](../../docs/antigravity/AG-18-迁移规则与插件审查.md) | 核对单位邮箱可用额度及 Workspace 订阅和 Antigravity 配额的区别 |
| [按用量计费](https://antigravity.google/docs/pay-as-you-go/) | 提及 | 受限 | [AG-18](../../docs/antigravity/AG-18-迁移规则与插件审查.md) | 先查 Google Cloud 项目及成本负责人，练习不启用云端付费 |
| [命令行积分](https://antigravity.google/docs/cli/credits/) | 缺失 | 说明 | [AG-18](../../docs/antigravity/AG-18-迁移规则与插件审查.md) | 与第 17 课的 /credits、/usage 交叉核对，分开额外积分与模型配额 |
| [账号常见问题](https://antigravity.google/docs/faq/) | 缺失 | 说明 | [AG-18](../../docs/antigravity/AG-18-迁移规则与插件审查.md) | 通过账号与许可入口排查单位和个人身份用错的问题 |
| [功能总览](https://antigravity.google/docs/features/) | 提及 | 说明 | [AG-18](../../docs/antigravity/AG-18-迁移规则与插件审查.md) | 依照运行入口核对命令、项目和插件，避免把某端能力默认带到另一端 |
| [项目和目录](https://antigravity.google/docs/projects/) | 实操 | 实操 | [AG-16](../../docs/antigravity/AG-16-项目与浏览器现场复核.md) | 项目中只放一份练习目录，对照 counter.html 与 queue.csv 的 T13 |
| [对话分支](https://antigravity.google/docs/fork/) | 实操 | 实操 | [AG-16](../../docs/antigravity/AG-16-项目与浏览器现场复核.md) | 主对话查第三条，分支讨论改数量，确认二者并未自动隔离磁盘文件 |
| [引用文件与对话](https://antigravity.google/docs/at-mentions/) | 实操 | 实操 | [AG-16](../../docs/antigravity/AG-16-项目与浏览器现场复核.md) | 引用“第三条已跳过”的原句，要求用该步截图核对两个教室余量 |
| [语音模式](https://antigravity.google/docs/voice-mode/) | 缺失 | 实操 | [AG-17](../../docs/antigravity/AG-17-按任务选择斜杠命令.md) | 先口述 T11，再检查转写是否丢失数字或否定词，区分听写与双向对话 |
| [搜索和命令面板](https://antigravity.google/docs/search/) | 缺失 | 实操 | [AG-16](../../docs/antigravity/AG-16-项目与浏览器现场复核.md) | 分别检索文件、项目及历史对话，避免打开同名副本 |
| [侧面板与总览面板](https://antigravity.google/docs/side-panel/) | 实操 | 实操 | [AG-16](../../docs/antigravity/AG-16-项目与浏览器现场复核.md) | 在侧面板比较 CSV、网页，在总览检查两次截图是否包含完整上下文 |
| [Jupyter 笔记本](https://antigravity.google/docs/jupyter-notebooks/) | 实操 | 实操 | [AG-10](../../docs/antigravity/AG-10-办公数据与调研.md) | 核对报名截止时点和 18:01 变动，分别查看预览和原始单元 |
| [浏览器操作](https://antigravity.google/docs/browser/) | 实操 | 实操 | [AG-16](../../docs/antigravity/AG-16-项目与浏览器现场复核.md) | 本机连点四次，第二、三步保持 2 和 0，第四步才变成 1 和 0 |
| [站点允许与拒绝](https://antigravity.google/docs/ide/allowlist-denylist/) | 提及 | 实操 | [AG-16](../../docs/antigravity/AG-16-项目与浏览器现场复核.md) | 只访问 127.0.0.1 的练习地址，区分任务、会话和长期许可范围 |
| [IDE 浏览器](https://antigravity.google/docs/ide/browser/) | 提及 | 说明 | [AG-16](../../docs/antigravity/AG-16-项目与浏览器现场复核.md) | 对照 IDE 或 VS Code 扩展版本、Node.js 与 Chrome 连接条件 |
| [浏览器录像](https://antigravity.google/docs/ide/browser-recordings/) | 提及 | 说明 | [AG-16](../../docs/antigravity/AG-16-项目与浏览器现场复核.md) | 区分打开、截图与实际交互，缺少 recording.webm 时改查两张图和逐步记录 |
| [Chrome 个人资料](https://antigravity.google/docs/ide/separate-chrome-profile/) | 提及 | 说明 | [AG-16](../../docs/antigravity/AG-16-项目与浏览器现场复核.md) | 识别独立浏览器与已有 Chrome 登录状态，避免把登录信息当作自动同步 |
| [远程操控](https://antigravity.google/docs/remote-control/) | 实操 | 实操 | [AG-09](../../docs/antigravity/AG-09-远程任务与交接.md) | 从另一设备复核本机项目，核实本机是否仍在线及本地地址属于哪台设备 |
| [SSH 远程开发](https://antigravity.google/docs/ssh/) | 提及 | 受限 | [AG-09](../../docs/antigravity/AG-09-远程任务与交接.md) | 要求已有 Linux 主机权限，核对目录、进程及远程服务更新责任 |
| [云端助手](https://antigravity.google/docs/remote-agents/) | 实操 | 受限 | [AG-09](../../docs/antigravity/AG-09-远程任务与交接.md) | 按已知仓库版本和任务回执复查，须具备可用云端环境与授权 |
| [自定义子助手](https://antigravity.google/docs/subagents/) | 缺失 | 说明 | [AG-18](../../docs/antigravity/AG-18-迁移规则与插件审查.md) | 给复核员限定只读材料、可用工具和交付格式 |
| [自定义配置的加载位置](https://antigravity.google/docs/customization-discovery/) | 实操 | 实操 | [AG-18](../../docs/antigravity/AG-18-迁移规则与插件审查.md) | 从当前项目层级追到 .agents 和个人设置目录，检查同名技能是否重复 |
| [生命周期钩子](https://antigravity.google/docs/hooks/) | 提及 | 说明 | [AG-18](../../docs/antigravity/AG-18-迁移规则与插件审查.md) | 检查插件事件脚本何时执行，升级时核对是否新增权限 |
| [扩展市场](https://antigravity.google/docs/marketplace/) | 实操 | 实操 | [AG-06](../../docs/antigravity/AG-06-插件与数据来源.md) | 查看 Google Docs 插件的发布者和实际来源，对照没有联网资料时的答卷 |
| [MCP 外部工具](https://antigravity.google/docs/mcp/) | 提及 | 说明 | [AG-18](../../docs/antigravity/AG-18-迁移规则与插件审查.md) | 检查插件接收的配置变量及所需权限，区分业务规则和外部服务 |
| [可交互的 MCP 应用](https://antigravity.google/docs/mcp-apps/) | 缺失 | 说明 | [AG-17](../../docs/antigravity/AG-17-按任务选择斜杠命令.md) | 对照一次性库存演示与长期工具界面，分清数据来源、写入权限和恢复方式 |
| [插件组成](https://antigravity.google/docs/plugins/) | 实操 | 实操 | [AG-18](../../docs/antigravity/AG-18-迁移规则与插件审查.md) | 逐个读 receipt-check 清单与技能，再用三个 T11 变式检验 |
| [项目规则](https://antigravity.google/docs/rules/) | 实操 | 实操 | [AG-05](../../docs/antigravity/AG-05-项目规则与技能.md) | 用售票原件与更正通知复查项目内规则，避免重复加载 |
| [插件伴随进程](https://antigravity.google/docs/sidecars/) | 缺失 | 说明 | [AG-18](../../docs/antigravity/AG-18-迁移规则与插件审查.md) | 审查插件有没有随应用启动的后台进程及新增权限 |
| [技能](https://antigravity.google/docs/skills/) | 实操 | 实操 | [AG-18](../../docs/antigravity/AG-18-迁移规则与插件审查.md) | 把 receipt-review 放到副本目录，检查同号同量、改量和换教室三种结果 |
| [制作插件](https://antigravity.google/docs/build-plugins/) | 缺失 | 实操 | [AG-18](../../docs/antigravity/AG-18-迁移规则与插件审查.md) | 打开两文件插件并对照严格校验命令，结构合规后仍要核对业务答卷 |
| [操作权限](https://antigravity.google/docs/permissions/) | 实操 | 实操 | [AG-01](../../docs/antigravity/AG-01-选对入口和项目.md) | 核查 2.39.0 后的 Request Review 与实际终端沙箱状态 |
| [终端沙箱](https://antigravity.google/docs/sandbox/) | 实操 | 说明 | [AG-18](../../docs/antigravity/AG-18-迁移规则与插件审查.md) | 查工作目录与文件归属，区分沙箱内命令和需要额外批准的动作 |
| [设置总览](https://antigravity.google/docs/settings/) | 提及 | 说明 | [AG-18](../../docs/antigravity/AG-18-迁移规则与插件审查.md) | 分别核执行选项、权限与终端隔离，排查同一项目换电脑后无法读取的原因 |
| [助手设置](https://antigravity.google/docs/agent-settings/) | 提及 | 说明 | [AG-18](../../docs/antigravity/AG-18-迁移规则与插件审查.md) | 分开查看执行方式和操作权限，避免因只读练习扩大目录访问范围 |
| [审阅产物](https://antigravity.google/docs/artifact-review/) | 实操 | 实操 | [AG-02](../../docs/antigravity/AG-02-实施计划与差异审查.md) | 退回没有等量购票边界的方案，确认审查对象与改动范围 |
| [审阅文件改动](https://antigravity.google/docs/review-changes/) | 实操 | 实操 | [AG-02](../../docs/antigravity/AG-02-实施计划与差异审查.md) | 对照实际文件差异和测试结果，避免只看完成说明 |
| [工作产物总览](https://antigravity.google/docs/artifacts/) | 提及 | 实操 | [AG-16](../../docs/antigravity/AG-16-项目与浏览器现场复核.md) | 从 Overview 核查截图、实施计划与完成说明，不能只交一段回复 |
| [实施计划](https://antigravity.google/docs/implementation-plan/) | 实操 | 实操 | [AG-02](../../docs/antigravity/AG-02-实施计划与差异审查.md) | 先复现余两张却无法买两张，再核对计划是否覆盖边界 |
| [完成说明](https://antigravity.google/docs/walkthrough/) | 提及 | 实操 | [AG-16](../../docs/antigravity/AG-16-项目与浏览器现场复核.md) | 要求原始样例和改量冲突样例各有操作、结果和截图 |
| [截图](https://antigravity.google/docs/screenshots/) | 实操 | 实操 | [AG-16](../../docs/antigravity/AG-16-项目与浏览器现场复核.md) | 把第二、第三步同框的表格、库存和回复进行对照 |
| [命令行实践](https://antigravity.google/docs/cli/best-practices/) | 提及 | 实操 | [AG-15](../../docs/antigravity/AG-15-命令行与编辑器接力.md) | 先留下原始余量和路径证据，只改 T13，恢复后执行十二项检查 |
| [提示和交互](https://antigravity.google/docs/cli/prompting/) | 实操 | 实操 | [AG-15](../../docs/antigravity/AG-15-命令行与编辑器接力.md) | 引用两份文件，只问判断分支与回执号，不允许运行或编辑 |
| [会话管理](https://antigravity.google/docs/cli/conversations/) | 提及 | 实操 | [AG-15](../../docs/antigravity/AG-15-命令行与编辑器接力.md) | 在原工作目录恢复对话，再读磁盘确认 T13 现在的值 |
| [执行方式](https://antigravity.google/docs/cli/modes/) | 实操 | 说明 | [AG-15](../../docs/antigravity/AG-15-命令行与编辑器接力.md) | 先检查工作区修改是否自动接受，单次无人值守运行另看第 8 课 |
| [命令行审阅产物](https://antigravity.google/docs/cli/artifacts/) | 提及 | 实操 | [AG-15](../../docs/antigravity/AG-15-命令行与编辑器接力.md) | 在输入框按 Ctrl + R 选择产物，再核对实际变更 |
| [非交互模式](https://antigravity.google/docs/cli/headless/) | 实操 | 实操 | [AG-08](../../docs/antigravity/AG-08-命令行与自动检查.md) | 从模拟答卷到单次 agy 请求，核验状态、结构及三个统计值 |
| [ACP 服务端](https://antigravity.google/docs/cli/acp/) | 缺失 | 说明 | [AG-15](../../docs/antigravity/AG-15-命令行与编辑器接力.md) | 程序名 agy 与参数 acp 分填，由编辑器启动服务端 |
| [状态栏定制](https://antigravity.google/docs/cli/statusline/) | 缺失 | 说明 | [AG-15](../../docs/antigravity/AG-15-命令行与编辑器接力.md) | 先看状态栏入口，避免给练习窗口配置不熟悉的本地脚本 |
| [终端标题](https://antigravity.google/docs/cli/title/) | 缺失 | 说明 | [AG-15](../../docs/antigravity/AG-15-命令行与编辑器接力.md) | 检查窗口标题与真实路径是否对应，标题不能证明操作目录 |
| [Vim 输入模式](https://antigravity.google/docs/cli/vim-editor-mode/) | 缺失 | 说明 | [AG-15](../../docs/antigravity/AG-15-命令行与编辑器接力.md) | 按键行为异常时从设置查输入模式 |
| [编辑器助手侧栏](https://antigravity.google/docs/ide/agent-side-panel/) | 实操 | 实操 | [AG-15](../../docs/antigravity/AG-15-命令行与编辑器接力.md) | 在侧栏引用当前文件，先复述 T13 原值再动手 |
| [编辑器助手能力](https://antigravity.google/docs/agent/) | 提及 | 说明 | [AG-15](../../docs/antigravity/AG-15-命令行与编辑器接力.md) | 将读表、改表、测试三件事逐项交接，核对具体产物 |
| [编辑器行内审阅](https://antigravity.google/docs/ide/review-changes-editor/) | 实操 | 实操 | [AG-15](../../docs/antigravity/AG-15-命令行与编辑器接力.md) | 只收下 T13 从 1 到 2 的变化，拒绝删除 T11 的额外改动 |
| [Tab 补全](https://antigravity.google/docs/ide/tab/) | 实操 | 实操 | [AG-04](../../docs/antigravity/AG-04-编辑器与上下文.md) | 先判断候选是补全还是跳转，再决定是否接受 |
| [任务分组](https://antigravity.google/docs/tools/) | 缺失 | 说明 | [AG-15](../../docs/antigravity/AG-15-命令行与编辑器接力.md) | 展开复核组确认是否读到了改动后的 T13，标题不能替代实测 |
| [IDE 工作流](https://antigravity.google/docs/ide/workflows/) | 实操 | 说明 | [AG-18](../../docs/antigravity/AG-18-迁移规则与插件审查.md) | 对照旧版单文件工作流与新技能目录，区分动态工作流命令 |
| [斜杠命令总览](https://antigravity.google/docs/slash-commands/) | 提及 | 实操 | [AG-17](../../docs/antigravity/AG-17-按任务选择斜杠命令.md) | 先输入斜杠确认当前入口支持哪些命令，再按实际问题选用 |
| [命令行参数](https://antigravity.google/docs/cli/reference/) | 实操 | 实操 | [AG-15](../../docs/antigravity/AG-15-命令行与编辑器接力.md) | 先查 agy --version、--help，再在交互界面执行查找与差异检查 |
| [/plan 先审方案](https://antigravity.google/docs/plan/) | 实操 | 实操 | [AG-17](../../docs/antigravity/AG-17-按任务选择斜杠命令.md) | 同号同量只算一次，同号改量先停下。方案必须保留冲突行 |
| [/grill-me 逐项追问](https://antigravity.google/docs/commands/grill-me/) | 实操 | 实操 | [AG-17](../../docs/antigravity/AG-17-按任务选择斜杠命令.md) | 要求一次问一个原表答不出且会改变结果的问题，核对冲突裁定人 |
| [/goal 持续目标](https://antigravity.google/docs/commands/goal/) | 缺失 | 实操 | [AG-17](../../docs/antigravity/AG-17-按任务选择斜杠命令.md) | 限制为 clean、conflict、missing 三项检查，收齐输出和退出码后停止 |
| [/boost 深度推理](https://antigravity.google/docs/boost/) | 缺失 | 受限 | [AG-17](../../docs/antigravity/AG-17-按任务选择斜杠命令.md) | 用争最后一套器材说明适用情形，桌面和命令行使用受付费条件限制 |
| [/swarm 分头复核](https://antigravity.google/docs/swarm/) | 实操 | 实操 | [AG-17](../../docs/antigravity/AG-17-按任务选择斜杠命令.md) | 申请复核人给出 3 和 1，程序复核人解释冲突与缺件，预览功能受额度限制 |
| [/teamwork 持续协作](https://antigravity.google/docs/teamwork/) | 提及 | 受限 | [AG-17](../../docs/antigravity/AG-17-按任务选择斜杠命令.md) | 适用于需要多名成员持续配合的任务，付费能力不用于本地练习 |
| [/run-workflow 动态工作流](https://antigravity.google/docs/dynamic-workflows/) | 提及 | 说明 | [AG-17](../../docs/antigravity/AG-17-按任务选择斜杠命令.md) | 将单馆复核推广到多馆，故意少交一份，汇总必须单列缺失 |
| [/agy-customizations 自定义配置](https://antigravity.google/docs/commands/agy-customizations/) | 缺失 | 实操 | [AG-18](../../docs/antigravity/AG-18-迁移规则与插件审查.md) | 只列技能加载路径和重复项，不改全局设置 |
| [/antigravity-guide 官方用法](https://antigravity.google/docs/commands/antigravity-guide/) | 缺失 | 实操 | [AG-17](../../docs/antigravity/AG-17-按任务选择斜杠命令.md) | 查询当前入口能否调用目标功能，再与斜杠命令表对照 |
| [/browser 浏览器任务](https://antigravity.google/docs/commands/browser/) | 实操 | 实操 | [AG-16](../../docs/antigravity/AG-16-项目与浏览器现场复核.md) | 给出本机地址及四步要求，分别核对第二、三步截图和最终重置 |
| [/btw 临时追问](https://antigravity.google/docs/commands/btw/) | 缺失 | 实操 | [AG-17](../../docs/antigravity/AG-17-按任务选择斜杠命令.md) | 询问行数和回执数的区别，影响主任务的结论另行写回 |
| [/compact 压缩上下文](https://antigravity.google/docs/commands/compact/) | 缺失 | 实操 | [AG-17](../../docs/antigravity/AG-17-按任务选择斜杠命令.md) | 接续后追问同号冲突能否汇总，遗失规则时重新引用原表 |
| [/learn 保留规则](https://antigravity.google/docs/commands/learn/) | 缺失 | 实操 | [AG-17](../../docs/antigravity/AG-17-按任务选择斜杠命令.md) | 检查保存范围，只留同号比较规则，去掉本批库存和具体编号 |
| [/schedule 会话内任务](https://antigravity.google/docs/commands/schedule/) | 实操 | 实操 | [AG-09](../../docs/antigravity/AG-09-远程任务与交接.md) | 对照延迟十分钟复查与跨对话任务，核实需要保留的运行环境 |
| [/automation 后台任务](https://antigravity.google/docs/commands/automation/) | 实操 | 受限 | [AG-09](../../docs/antigravity/AG-09-远程任务与交接.md) | 确认账号和后台运行条件，课程不替读者建立外部自动任务 |
| [/generative_ui 交互展示](https://antigravity.google/docs/commands/generative-ui/) | 缺失 | 实操 | [AG-17](../../docs/antigravity/AG-17-按任务选择斜杠命令.md) | 要求逐步前进、后退和复位，第三步行数增加而库存不变 |
| [/mcp-app-development 应用开发指南](https://antigravity.google/docs/commands/mcp-app-development/) | 缺失 | 说明 | [AG-17](../../docs/antigravity/AG-17-按任务选择斜杠命令.md) | 分清一次展示和持久工具界面，先明确数据和写入边界 |
| [/agents 后台成员](https://antigravity.google/docs/cli/commands/agents/) | 缺失 | 实操 | [AG-17](../../docs/antigravity/AG-17-按任务选择斜杠命令.md) | 在命令行对照分工查看实际成员，再核对每人提交的材料 |
| [/changelog 命令行版本变化](https://antigravity.google/docs/cli/commands/changelog/) | 缺失 | 说明 | [AG-17](../../docs/antigravity/AG-17-按任务选择斜杠命令.md) | 与桌面应用的版本记录分开核对 |
| [/codesearch 搜索代码](https://antigravity.google/docs/cli/commands/codesearch/) | 缺失 | 实操 | [AG-15](../../docs/antigravity/AG-15-命令行与编辑器接力.md) | 用 queue.csv 搜到 handoff.py 中真正打开文件的 load 函数 |
| [/context 上下文占用](https://antigravity.google/docs/cli/commands/context/) | 缺失 | 实操 | [AG-17](../../docs/antigravity/AG-17-按任务选择斜杠命令.md) | 先看当前会话占用，别将它误解成积分或模型配额 |
| [/credits 额外积分](https://antigravity.google/docs/cli/commands/credits/) | 缺失 | 说明 | [AG-17](../../docs/antigravity/AG-17-按任务选择斜杠命令.md) | 与模型配额、会话空间分开读，开通额外付费服务并非练习步骤 |
| [/diff 比对改动](https://antigravity.google/docs/cli/commands/diff/) | 缺失 | 实操 | [AG-15](../../docs/antigravity/AG-15-命令行与编辑器接力.md) | 先查只读轮次有没有变化，再核对修改副本是否只动 T13 |
| [/effort 推理强度](https://antigravity.google/docs/cli/commands/effort/) | 缺失 | 说明 | [AG-17](../../docs/antigravity/AG-17-按任务选择斜杠命令.md) | 把缺失表格与需要更多推理区分开，优先补齐原件 |
| [/permissions 操作权限](https://antigravity.google/docs/cli/commands/permissions/) | 缺失 | 实操 | [AG-15](../../docs/antigravity/AG-15-命令行与编辑器接力.md) | 在真正编辑前查看哪些项目内动作会自动接受 |
| [/resume 恢复会话](https://antigravity.google/docs/cli/commands/resume/) | 提及 | 实操 | [AG-15](../../docs/antigravity/AG-15-命令行与编辑器接力.md) | 在同一工作目录找回先前讨论，另读当前 CSV 核实原值 |
| [/statusline 状态栏](https://antigravity.google/docs/cli/commands/statusline/) | 缺失 | 说明 | [AG-15](../../docs/antigravity/AG-15-命令行与编辑器接力.md) | 在两个终端中区分状态栏设置和实际工作目录 |
| [/title 窗口标题](https://antigravity.google/docs/cli/commands/title/) | 缺失 | 说明 | [AG-15](../../docs/antigravity/AG-15-命令行与编辑器接力.md) | 查看标题设置，不把标题文字当作本次编辑的文件路径 |
| [/usage 模型配额](https://antigravity.google/docs/cli/commands/usage/) | 缺失 | 说明 | [AG-17](../../docs/antigravity/AG-17-按任务选择斜杠命令.md) | 区分模型额度、额外积分和上下文占用，避免无关升级 |
| [/voice 听写与实时语音](https://antigravity.google/docs/cli/commands/voice/) | 缺失 | 实操 | [AG-17](../../docs/antigravity/AG-17-按任务选择斜杠命令.md) | 对照 dictate 和 live，检查 T11 和否定词有没有转写错误 |
| [官方学习路径](https://antigravity.google/docs/learn/) | 提及 | 说明 | [AG-16](../../docs/antigravity/AG-16-项目与浏览器现场复核.md) | 把项目和浏览器放在同一练习中，区分读取文件和执行动作 |
| [提问与指令](https://antigravity.google/docs/learn/prompting/) | 实操 | 实操 | [AG-17](../../docs/antigravity/AG-17-按任务选择斜杠命令.md) | 给出输入、限制、冲突反例和停止条件，让助手只追问真正未定的规则 |
| [上下文与词元](https://antigravity.google/docs/learn/context-and-tokens/) | 缺失 | 实操 | [AG-17](../../docs/antigravity/AG-17-按任务选择斜杠命令.md) | 让助手压缩后复述冲突口径，检查是否遗失关键条件 |
| [助手如何执行任务](https://antigravity.google/docs/learn/how-agents-work/) | 提及 | 实操 | [AG-16](../../docs/antigravity/AG-16-项目与浏览器现场复核.md) | 分别留读文件、实际点击和页面状态三类证据 |
| [验证与约束](https://antigravity.google/docs/learn/verification-and-guardrails/) | 实操 | 实操 | [AG-11](../../docs/antigravity/AG-11-官方案例实战地图.md) | 依据产品、工程与运营原件逐题判分，保留缺失与无法判断的项目 |
| [选择使用入口](https://antigravity.google/docs/learn/choosing-a-surface/) | 提及 | 实操 | [AG-15](../../docs/antigravity/AG-15-命令行与编辑器接力.md) | 命令行定位读取位置，编辑器核改动，再回终端复算 |
| [扩展方式选择](https://antigravity.google/docs/learn/extending-antigravity/) | 提及 | 实操 | [AG-18](../../docs/antigravity/AG-18-迁移规则与插件审查.md) | 根据规则频率和工具需求选常驻规则、技能或可分发插件 |
| [选择协作方式](https://antigravity.google/docs/learn/choosing-an-agent-pattern/) | 提及 | 实操 | [AG-17](../../docs/antigravity/AG-17-按任务选择斜杠命令.md) | 比较独立并行复核、固定流程和长期配合，检查是否存在前后依赖 |
| [远程工作方式](https://antigravity.google/docs/learn/working-remotely/) | 实操 | 说明 | [AG-18](../../docs/antigravity/AG-18-迁移规则与插件审查.md) | 用工作目录和进程位置区分本地遥控、SSH 和云端重新执行 |
| [权限和无人值守](https://antigravity.google/docs/learn/permissions-and-unattended-runs/) | 提及 | 说明 | [AG-17](../../docs/antigravity/AG-17-按任务选择斜杠命令.md) | 检查持续目标的授权、用量及失败停止条件，不绕开拒绝 |
| [SDK 总览](https://antigravity.google/docs/sdk/overview/) | 提及 | 实操 | [AG-19](../../docs/antigravity/AG-19-SDK第一份答卷.md) | 从本地答卷到可选的模型调用，明确脚本验证和服务端运行的区别 |
| [SDK 快速开始](https://antigravity.google/docs/sdk/quickstart/) | 提及 | 实操 | [AG-19](../../docs/antigravity/AG-19-SDK第一份答卷.md) | 先在本地测试通过，再按条件核对 Python 环境、安装包版本和运行组件 |
| [SDK 服务身份](https://antigravity.google/docs/sdk/authentication/) | 提及 | 受限 | [AG-19](../../docs/antigravity/AG-19-SDK第一份答卷.md) | 实际模型请求需要获准的账号和计费环境，练习可用 demo 和 check |
| [SDK 模型与配置](https://antigravity.google/docs/sdk/models/) | 缺失 | 说明 | [AG-19](../../docs/antigravity/AG-19-SDK第一份答卷.md) | 核对模型返回的服务档位和用量字段，不把请求值当作实际使用档位 |
| [SDK 本地模型](https://antigravity.google/docs/sdk/local-models/) | 缺失 | 受限 | [AG-19](../../docs/antigravity/AG-19-SDK第一份答卷.md) | 区别 LiteRT 文件与本地服务，本机缺模型时只读配置与 dry run |
| [SDK 角色与指令](https://antigravity.google/docs/sdk/personas/) | 缺失 | 说明 | [AG-19](../../docs/antigravity/AG-19-SDK第一份答卷.md) | 用另一份数量不同的表测试统计口径，区分追加指令和完整覆盖 |
| [SDK 流与多模态](https://antigravity.google/docs/sdk/streaming/) | 缺失 | 实操 | [AG-20](../../docs/antigravity/AG-20-流式回复与会话恢复.md) | 分开预览、正式答卷和停止原因，再从第三步截图辨认 T13 的状态 |
| [SDK 结构化输出](https://antigravity.google/docs/sdk/structured-output/) | 提及 | 实操 | [AG-19](../../docs/antigravity/AG-19-SDK第一份答卷.md) | 以整数 5、字符串 5、浮点数和错误 11 分别测试结构和业务核验 |
| [SDK 会话与上下文](https://antigravity.google/docs/sdk/sessions/) | 缺失 | 实操 | [AG-20](../../docs/antigravity/AG-20-流式回复与会话恢复.md) | 用交错记录辨别中止和未完成，分清会话编号、持久目录和产物目录 |
| [SDK 工具与技能](https://antigravity.google/docs/sdk/tools/) | 缺失 | 实操 | [AG-21](../../docs/antigravity/AG-21-工具与并行工作流.md) | 构造只读查询，验证 R01 申请 3 套、R02 申请 1 套，未知房间报错 |
| [SDK 外部服务 MCP](https://antigravity.google/docs/sdk/mcp/) | 缺失 | 受限 | [AG-21](../../docs/antigravity/AG-21-工具与并行工作流.md) | 区分本机进程和 HTTP 服务，只在获准的测试服务启用查询 |
| [SDK 子助手](https://antigravity.google/docs/sdk/subagents/) | 缺失 | 说明 | [AG-21](../../docs/antigravity/AG-21-工具与并行工作流.md) | 按申请与库存分开上下文，限制可继续委派的对象和深度 |
| [SDK 工作流](https://antigravity.google/docs/sdk/workflows/) | 缺失 | 实操 | [AG-21](../../docs/antigravity/AG-21-工具与并行工作流.md) | 用本地两路汇合验证倒序、缺件、旧批次和冲突，另核对预览接口限制 |
| [SDK 生命周期钩子与触发器](https://antigravity.google/docs/sdk/lifecycle/) | 缺失 | 说明 | [AG-22](../../docs/antigravity/AG-22-权限与异常恢复.md) | 以 D2 缺件为例，核对首次定时触发时点及工具调用前后的编号 |
| [SDK 策略与沙箱](https://antigravity.google/docs/sdk/policies/) | 缺失 | 实操 | [AG-22](../../docs/antigravity/AG-22-权限与异常恢复.md) | 先用四组本地输入查预期授权，再分清策略匹配和主机隔离证据 |
| [SDK 观测、评估和异常](https://antigravity.google/docs/sdk/observability/) | 缺失 | 说明 | [AG-22](../../docs/antigravity/AG-22-权限与异常恢复.md) | 区分用量、配置错误、连接中断与取消，指出评估预设会改变权限 |
| [SDK 接口参考](https://antigravity.google/docs/sdk/reference/) | 缺失 | 说明 | [AG-22](../../docs/antigravity/AG-22-权限与异常恢复.md) | 按本机包版本核对参数和异常类，避免把预览接口当作长期稳定约定 |
| [SDK 示例总览](https://antigravity.google/docs/sdk/examples/) | 提及 | 实操 | [AG-23](../../docs/antigravity/AG-23-十个综合示例怎么选.md) | 第 19 至 23 课按 6、8、6、8、10 分组，直达 38 个官方源文件 |

## 案例

| 官方条目 | v5.11 | 本版 | 课号 | 读到这里可以核对什么 |
|---|---|---|---|---|
| [可玩立体世界 · 海岛寻路](https://antigravity.google/docs/learn/build-3d-browser-world/) | 缺失 | 实操 | [AG-12](../../docs/antigravity/AG-12-海岛灯塔寻路.md) | 验证边界碰撞、三个信标、到达灯塔与重置后的初态 |
| [实时弹珠与重连](https://antigravity.google/docs/learn/build-live-bouncing-ball-odds-game/) | 缺失 | 实操 | [AG-13](../../docs/antigravity/AG-13-实时弹珠与重连.md) | 在两个窗口核对同一颗球，重连、重复事件和重放不能重复计分 |
| [立体海报工作室](https://antigravity.google/docs/learn/build-3d-pop-out-poster-studio/) | 缺失 | 实操 | [AG-14](../../docs/antigravity/AG-14-分层海报工作室.md) | 只替换四层中的目标层，检查撤回再导出的离线卡片能否复开 |
| [产品管理](https://antigravity.google/use-cases/product-management/) | 实操 | 实操 | [AG-11](../../docs/antigravity/AG-11-官方案例实战地图.md) | 原场次只剩 2 张，另场剩 5 张，申请 3 张时能否自动换场？必须得到用户同意 |
| [设计与用户体验](https://antigravity.google/use-cases/design-ux/) | 实操 | 实操 | [AG-11](../../docs/antigravity/AG-11-官方案例实战地图.md) | 勾选“只看有票”后当前表单消失，下一次操作仍能找到焦点 |
| [市场推广](https://antigravity.google/use-cases/marketer/) | 实操 | 实操 | [AG-11](../../docs/antigravity/AG-11-官方案例实战地图.md) | 短信要纠正原来的西厅，海报只需给现行地点。两版都不能承诺借机 |
| [销售与客户沟通](https://antigravity.google/use-cases/sales-gtm/) | 实操 | 实操 | [AG-11](../../docs/antigravity/AG-11-官方案例实战地图.md) | 从 5 人改到 6 人，交接记录保留变化，当前需求不能写成 11 人 |
| [项目推进](https://antigravity.google/use-cases/technical-program-management/) | 实操 | 实操 | [AG-11](../../docs/antigravity/AG-11-官方案例实战地图.md) | 只有已确认的东厅可以更新对外物料。电源和通道未核实，不能催设计发布中庭版 |
| [运营与业务分析](https://antigravity.google/use-cases/business-operations/) | 实操 | 实操 | [AG-11](../../docs/antigravity/AG-11-官方案例实战地图.md) | 时间从 18:00 推到 18:01，变动来自 T05，候补数不变 |
| [财务核对](https://antigravity.google/use-cases/finance/) | 实操 | 实操 | [AG-11](../../docs/antigravity/AG-11-官方案例实战地图.md) | 两次净收入都是 380 元。A102 的净额从 180 元降到 50 元，D401 从 0 元升到 130 元。只看合计会漏掉这两笔错账 |
| [科学研究](https://antigravity.google/use-cases/science/) | 实操 | 实操 | [AG-11](../../docs/antigravity/AG-11-官方案例实战地图.md) | 区分同一分钟的重复记录和不同时间的独立观测，缺测值不能当零 |
| [熟悉陌生项目](https://antigravity.google/use-cases/onboarding-architecture/) | 实操 | 实操 | [AG-11](../../docs/antigravity/AG-11-官方案例实战地图.md) | 图中应能沿 index.html → app.mjs → seats.mjs 往返，点明谁更新页面 |
| [全栈原型](https://antigravity.google/use-cases/fullstack-prototyping/) | 实操 | 实操 | [AG-11](../../docs/antigravity/AG-11-官方案例实战地图.md) | 用换场原型验证选择、拒绝与确认，刷新后恢复起始数据 |
| [前端开发](https://antigravity.google/use-cases/frontend/) | 实操 | 实操 | [AG-11](../../docs/antigravity/AG-11-官方案例实战地图.md) | 在 320 和 390 像素宽度下，场次和张数都不被截断 |
| [全栈开发](https://antigravity.google/use-cases/fullstack/) | 实操 | 实操 | [AG-11](../../docs/antigravity/AG-11-官方案例实战地图.md) | 申请 2 张时按服务器结果明确拒绝，页面同步显示 1 张，不能先报成功 |
| [自动化测试](https://antigravity.google/use-cases/automated-testing/) | 实操 | 实操 | [AG-11](../../docs/antigravity/AG-11-官方案例实战地图.md) | A17 先余 1，后余 0。还要试第三次请求不扣票 |
| [事故排查](https://antigravity.google/use-cases/incident-triage/) | 实操 | 实操 | [AG-11](../../docs/antigravity/AG-11-官方案例实战地图.md) | 重放六笔申请后能解释 13:03 的结果为什么反转 |
| [数据处理](https://antigravity.google/use-cases/data-pipelines/) | 实操 | 实操 | [AG-11](../../docs/antigravity/AG-11-官方案例实战地图.md) | 仍应列出六笔申请，其中一笔标明找不到结果。缺记录不能直接算作拒绝 |
| [旧项目迁移](https://antigravity.google/use-cases/legacy-migrations/) | 实操 | 实操 | [AG-11](../../docs/antigravity/AG-11-官方案例实战地图.md) | 搜查初值、扣票和页面显示，再重跑测试。历史日志中的 after 不跟着改 |
| [清理历史问题](https://antigravity.google/use-cases/tech-debt/) | 实操 | 实操 | [AG-11](../../docs/antigravity/AG-11-官方案例实战地图.md) | 共用错误条件可以合并修复，但两个输入仍各有一条复现记录 |
| [日常研发协作](https://antigravity.google/use-cases/daily-operations/) | 实操 | 实操 | [AG-11](../../docs/antigravity/AG-11-官方案例实战地图.md) | 说明哪一组已经通过，单列手机端还没验证。不能据此声称所有设备均已通过 |
| [系统方案比较](https://antigravity.google/use-cases/enterprise-architecture/) | 实操 | 实操 | [AG-11](../../docs/antigravity/AG-11-官方案例实战地图.md) | 两个窗口同时选最后一张时，分别说明谁决定库存、失败后怎样恢复 |
| [专业工程](https://antigravity.google/use-cases/specialized-engineering/) | 实操 | 实操 | [AG-11](../../docs/antigravity/AG-11-官方案例实战地图.md) | 对照 1500 ms 与 1.5 s，统一单位后两者相等 |
| [企业总览](https://antigravity.google/use-cases/enterprise/) | 实操 | 受限 | [AG-11](../../docs/antigravity/AG-11-官方案例实战地图.md) | 需要管理员和成员各有获准环境，分别检查接入、记录与撤权后的读取 |
| [第一次请求 · hello_world.py](https://github.com/google-antigravity/antigravity-sdk-python/blob/main/examples/getting_started/hello_world.py) | 缺失 | 受限 | [AG-19](../../docs/antigravity/AG-19-SDK第一份答卷.md) | 已配置身份后用固定短句核对可用性，实际模型请求可能计费 |
| [Vertex 接入 · vertex.py](https://github.com/google-antigravity/antigravity-sdk-python/blob/main/examples/getting_started/vertex.py) | 缺失 | 受限 | [AG-19](../../docs/antigravity/AG-19-SDK第一份答卷.md) | 区分密钥方式与按项目、区域、默认凭据的方式，先确认费用归属 |
| [优先服务档位 · prioritized_inference.py](https://github.com/google-antigravity/antigravity-sdk-python/blob/main/examples/getting_started/prioritized_inference.py) | 缺失 | 受限 | [AG-19](../../docs/antigravity/AG-19-SDK第一份答卷.md) | 查看返回的 service_tier，申请优先档可能额外计费 |
| [本地模型 · local_models.py](https://github.com/google-antigravity/antigravity-sdk-python/blob/main/examples/getting_started/local_models.py) | 缺失 | 受限 | [AG-19](../../docs/antigravity/AG-19-SDK第一份答卷.md) | 先用帮助和 dry run 核对模型路径或兼容服务，不代为下载模型 |
| [角色配置 · persona_config.py](https://github.com/google-antigravity/antigravity-sdk-python/blob/main/examples/getting_started/persona_config.py) | 缺失 | 说明 | [AG-19](../../docs/antigravity/AG-19-SDK第一份答卷.md) | 换一份申请总数不同的日志，检查是否仍误报原答案 5 |
| [有类型的斜杠命令 · slash_commands.py](https://github.com/google-antigravity/antigravity-sdk-python/blob/main/examples/getting_started/slash_commands.py) | 缺失 | 说明 | [AG-19](../../docs/antigravity/AG-19-SDK第一份答卷.md) | 区分提交计划与真正开始执行，按脚本要求核对交互模式 |
| [流式回复 · streaming.py](https://github.com/google-antigravity/antigravity-sdk-python/blob/main/examples/getting_started/streaming.py) | 缺失 | 实操 | [AG-20](../../docs/antigravity/AG-20-流式回复与会话恢复.md) | 回放 S1 到 S4，并在可选示例中分开显示预览和正式结果 |
| [多模态输入 · multimodal.py](https://github.com/google-antigravity/antigravity-sdk-python/blob/main/examples/getting_started/multimodal.py) | 缺失 | 实操 | [AG-20](../../docs/antigravity/AG-20-流式回复与会话恢复.md) | 给第三步截图，只核图中 R01 余 2、R02 余 0、T13 未处理 |
| [结构化答卷 · structured_output.py](https://github.com/google-antigravity/antigravity-sdk-python/blob/main/examples/getting_started/structured_output.py) | 缺失 | 实操 | [AG-20](../../docs/antigravity/AG-20-流式回复与会话恢复.md) | 用错误总数、字符串和多余字段检查，只接收符合要求的整数与真值 |
| [会话持久化 · persistence.py](https://github.com/google-antigravity/antigravity-sdk-python/blob/main/examples/getting_started/persistence.py) | 缺失 | 实操 | [AG-20](../../docs/antigravity/AG-20-流式回复与会话恢复.md) | 按 save_dir 与 conversation_id 恢复后重新读流水，不把历史回复当新数据 |
| [产物目录 · app_data_dir_override.py](https://github.com/google-antigravity/antigravity-sdk-python/blob/main/examples/getting_started/app_data_dir_override.py) | 缺失 | 说明 | [AG-20](../../docs/antigravity/AG-20-流式回复与会话恢复.md) | 核对 app_data_dir 的绝对路径要求，与保存会话的目录分开 |
| [压缩对话 · compaction.py](https://github.com/google-antigravity/antigravity-sdk-python/blob/main/examples/getting_started/compaction.py) | 缺失 | 实操 | [AG-20](../../docs/antigravity/AG-20-流式回复与会话恢复.md) | 分别给旧口径和新规则，压缩后按统计日期复述依据 |
| [限制预算 · budget_limits.py](https://github.com/google-antigravity/antigravity-sdk-python/blob/main/examples/getting_started/budget_limits.py) | 缺失 | 受限 | [AG-20](../../docs/antigravity/AG-20-流式回复与会话恢复.md) | 核对模型调用、工具和词元上限，真实停止原因须从当前服务取得 |
| [取消一轮请求 · cancellation.py](https://github.com/google-antigravity/antigravity-sdk-python/blob/main/examples/getting_started/cancellation.py) | 缺失 | 实操 | [AG-20](../../docs/antigravity/AG-20-流式回复与会话恢复.md) | S2 有预览但已经取消，迟到的结束记录不能将它改成通过 |
| [自定义工具 · custom_tools.py](https://github.com/google-antigravity/antigravity-sdk-python/blob/main/examples/getting_started/custom_tools.py) | 缺失 | 实操 | [AG-21](../../docs/antigravity/AG-21-工具与并行工作流.md) | 写只读 requested 函数，原表答 3 和 1，R03 报错 |
| [网页工具 · web_tools.py](https://github.com/google-antigravity/antigravity-sdk-python/blob/main/examples/getting_started/web_tools.py) | 缺失 | 实操 | [AG-21](../../docs/antigravity/AG-21-工具与并行工作流.md) | 用公开权限页确认 2.39.0 合并选项，分清搜索与读指定网址 |
| [加载技能 · agent_skills.py](https://github.com/google-antigravity/antigravity-sdk-python/blob/main/examples/getting_started/agent_skills.py) | 缺失 | 实操 | [AG-21](../../docs/antigravity/AG-21-工具与并行工作流.md) | 用同一回执先给 2 套再改为 3 套，检查技能能否识别冲突 |
| [连接外部工具 · mcp_tools.py](https://github.com/google-antigravity/antigravity-sdk-python/blob/main/examples/getting_started/mcp_tools.py) | 缺失 | 受限 | [AG-21](../../docs/antigravity/AG-21-工具与并行工作流.md) | 比较 stdio 与 HTTP 服务，仅在授权环境连接，旧批次 D1 拒收 |
| [子助手委派 · subagents.py](https://github.com/google-antigravity/antigravity-sdk-python/blob/main/examples/getting_started/subagents.py) | 缺失 | 说明 | [AG-21](../../docs/antigravity/AG-21-工具与并行工作流.md) | 申请人与库存复核人各看对应证据，检查工具集合与委派深度 |
| [并行工作流 · workflows.py](https://github.com/google-antigravity/antigravity-sdk-python/blob/main/examples/getting_started/workflows.py) | 缺失 | 实操 | [AG-21](../../docs/antigravity/AG-21-工具与并行工作流.md) | 依次模拟回执倒序、缺件、批次变化、同号冲突和库存不足 |
| [操作策略 · policies.py](https://github.com/google-antigravity/antigravity-sdk-python/blob/main/examples/getting_started/policies.py) | 缺失 | 实操 | [AG-22](../../docs/antigravity/AG-22-权限与异常恢复.md) | 用四个动作试出允许、请人确认、拒绝、拒绝，再把建议目标改成 R03 |
| [无人值守命令 · autonomous_shell.py](https://github.com/google-antigravity/antigravity-sdk-python/blob/main/examples/getting_started/autonomous_shell.py) | 缺失 | 受限 | [AG-22](../../docs/antigravity/AG-22-权限与异常恢复.md) | 只审读放宽权限的配置，不用全局允许解决命令被拒问题 |
| [命令沙箱 · sandboxing.py](https://github.com/google-antigravity/antigravity-sdk-python/blob/main/examples/getting_started/sandboxing.py) | 缺失 | 受限 | [AG-22](../../docs/antigravity/AG-22-权限与异常恢复.md) | 需隔离环境，核对实际状态与主机支持，不能只看开启选项 |
| [人工问答 · human_in_the_loop.py](https://github.com/google-antigravity/antigravity-sdk-python/blob/main/examples/getting_started/human_in_the_loop.py) | 缺失 | 说明 | [AG-22](../../docs/antigravity/AG-22-权限与异常恢复.md) | 区分补充归还日期、同意调拨建议和授权发出通知三件事 |
| [生命周期事件 · hooks.py](https://github.com/google-antigravity/antigravity-sdk-python/blob/main/examples/getting_started/hooks.py) | 缺失 | 说明 | [AG-22](../../docs/antigravity/AG-22-权限与异常恢复.md) | 用调用编号匹配工具发起和返回，缺结果时先排查取消及异常 |
| [后台触发 · triggers.py](https://github.com/google-antigravity/antigravity-sdk-python/blob/main/examples/getting_started/triggers.py) | 缺失 | 说明 | [AG-22](../../docs/antigravity/AG-22-权限与异常恢复.md) | 按 60 秒间隔推算首次提醒时点，区分未收到库存与提醒已经发出 |
| [调用与用量记录 · observability.py](https://github.com/google-antigravity/antigravity-sdk-python/blob/main/examples/getting_started/observability.py) | 缺失 | 说明 | [AG-22](../../docs/antigravity/AG-22-权限与异常恢复.md) | 等响应结束再读每轮用量，避免把累计值与单轮重复相加 |
| [错误处理 · error_handler.py](https://github.com/google-antigravity/antigravity-sdk-python/blob/main/examples/getting_started/error_handler.py) | 缺失 | 实操 | [AG-22](../../docs/antigravity/AG-22-权限与异常恢复.md) | 区分 T11 材料冲突、缺件和取消状态，另查配置与连接异常的恢复方法 |
| [交互式命令行 · interactive_cli.py](https://github.com/google-antigravity/antigravity-sdk-python/blob/main/examples/deep_dives/interactive_cli.py) | 缺失 | 说明 | [AG-23](../../docs/antigravity/AG-23-十个综合示例怎么选.md) | 值班员答复统计口径后仍需确认目标文件，分开提问和批准 |
| [自动评估策略 · auto_policy_cli.py](https://github.com/google-antigravity/antigravity-sdk-python/blob/main/examples/deep_dives/auto_policy_cli.py) | 缺失 | 说明 | [AG-23](../../docs/antigravity/AG-23-十个综合示例怎么选.md) | 比较读取网址和自定义保存函数，辨别哪些操作没有逐次自动评估 |
| [调用前后处理 · agent_middleware.py](https://github.com/google-antigravity/antigravity-sdk-python/blob/main/examples/deep_dives/agent_middleware.py) | 缺失 | 实操 | [AG-23](../../docs/antigravity/AG-23-十个综合示例怎么选.md) | 用 C7、C8、C9 演练重复请求，C9 被拦不能证明 C8 已保存 |
| [主程序事件追踪 · host_tool_hooks.py](https://github.com/google-antigravity/antigravity-sdk-python/blob/main/examples/deep_dives/host_tool_hooks.py) | 缺失 | 实操 | [AG-23](../../docs/antigravity/AG-23-十个综合示例怎么选.md) | 按 C8 请求编号追查结果，避免用另一笔拒绝代替该次完成状态 |
| [OpenTelemetry 追踪 · observability_otel.py](https://github.com/google-antigravity/antigravity-sdk-python/blob/main/examples/deep_dives/observability_otel.py) | 缺失 | 说明 | [AG-23](../../docs/antigravity/AG-23-十个综合示例怎么选.md) | 并行 4 秒与 6 秒后汇总 1 秒，忽略调度开销时应约 7 秒 |
| [分轮讨论 · round_based_chat.py](https://github.com/google-antigravity/antigravity-sdk-python/blob/main/examples/deep_dives/round_based_chat.py) | 缺失 | 实操 | [AG-23](../../docs/antigravity/AG-23-十个综合示例怎么选.md) | 首轮独立查图与表，第二轮只补新证据，无新发现可跳过 |
| [异步讨论 · async_chat.py](https://github.com/google-antigravity/antigravity-sdk-python/blob/main/examples/deep_dives/async_chat.py) | 缺失 | 实操 | [AG-23](../../docs/antigravity/AG-23-十个综合示例怎么选.md) | 先收整批结论、迟到第三步照片，再逆序投递，两次结论应相同 |
| [多模态流水线 · multimodal_pipeline.py](https://github.com/google-antigravity/antigravity-sdk-python/blob/main/examples/deep_dives/multimodal_pipeline.py) | 缺失 | 实操 | [AG-23](../../docs/antigravity/AG-23-十个综合示例怎么选.md) | 用原有截图练习独立读图，T13 未处理时 R01 剩 2。图片生成另需授权 |
| [文档维护 · doc_maintenance_agent.py](https://github.com/google-antigravity/antigravity-sdk-python/blob/main/examples/deep_dives/doc_maintenance_agent.py) | 缺失 | 实操 | [AG-23](../../docs/antigravity/AG-23-十个综合示例怎么选.md) | 只改 shift.md 的两处，原稿和申请表不动，复算后应是三笔、余一套 |
| [函数说明维护 · docstring_maintenance_agent.py](https://github.com/google-antigravity/antigravity-sdk-python/blob/main/examples/deep_dives/docstring_maintenance_agent.py) | 缺失 | 实操 | [AG-23](../../docs/antigravity/AG-23-十个综合示例怎么选.md) | 只给 totals 添加函数说明，检查差异和十二项测试，原判断逻辑不变 |

[返回教程首页](../../README.md)
