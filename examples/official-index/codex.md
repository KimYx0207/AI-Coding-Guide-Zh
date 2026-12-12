# Codex 官方功能与案例索引

对照 Codex 应用、编辑器、命令行、云端和团队配置等说明，以及官方工程案例与开发者示例。重点看每一项可以用什么材料来验证。

表内列出 135 条功能资料和 43 个案例条目。点第一列看原文，点课号读中文教程。同一道练习能对应多个条目。

以 [v5.11](https://github.com/KimYx0207/AI-Coding-Guide-Zh/tree/747ddde22b7f81185b0282f9a98a05cacd795ae4) 为参照。“提及”表示旧版只讲过相关概念或部分步骤。“实操”表示课程有可跟做的任务和核对方法。“说明”适合查入口、版本或原理。“受限”需要特定账号、授权、系统或服务。标记描述的是课程内容，不代表已经在所有环境实测。

| 对照范围 | 旧版有练习 | 旧版仅提及 | 旧版缺失 | 本版可跟做 | 本版有说明 | 本版有使用条件 |
|---|---:|---:|---:|---:|---:|---:|
| 功能 | 36 | 62 | 37 | 50 | 65 | 20 |
| 案例 | 13 | 6 | 24 | 27 | 1 | 15 |
| 合计 | 49 | 68 | 61 | 77 | 66 | 35 |

[查功能](#功能) · [查案例](#案例) · [教程首页](../../README.md)

## 功能

| 官方条目 | v5.11 | 本版 | 课号 | 读到这里可以核对什么 |
|---|---|---|---|---|
| [智能体审批与任务授权](https://learn.chatgpt.com/docs/agent-approvals-security) | 实操 | 实操 | [CX-13](../../docs/codex/CX-13-Codex安全企业完整指南.md) | 在获准的练习目录试一次越界提议，确认没有写入其他目录 |
| [项目指令 AGENTS.md](https://learn.chatgpt.com/docs/agent-configuration/agents-md) | 实操 | 实操 | [CX-04](../../docs/codex/CX-04-Codex项目指令权限配置完整指南.md) | 用一条项目规则复核助手引用的检查命令和目录 |
| [Standard、Fast 与 Ultrafast](https://learn.chatgpt.com/docs/agent-configuration/speed) | 提及 | 实操 | [CX-23](../../docs/codex/CX-23-工作区与用量排查.md) | 对照当前速度和任务状态。关闭加速不能当作停止任务 |
| [命令规则](https://learn.chatgpt.com/docs/agent-configuration/rules) | 实操 | 实操 | [CX-04](../../docs/codex/CX-04-Codex项目指令权限配置完整指南.md) | 核对规则对应的实际命令与执行范围，保留需人工审批的操作 |
| [子任务并行](https://learn.chatgpt.com/docs/agent-configuration/subagents) | 实操 | 实操 | [CX-08](../../docs/codex/CX-08-Codex-Subagents多Agent协作完整指南.md) | 分别核对目录和签发单，再检查两份答案使用的是同一批输入 |
| [自定义网页批注](https://learn.chatgpt.com/docs/annotations-extensibility) | 缺失 | 说明 | [CX-24](../../docs/codex/CX-24-配置与团队参考.md) | 标注林缘的恢复按钮，区分普通评论与网站自定义上下文 |
| [桌面应用](https://learn.chatgpt.com/docs/app) | 实操 | 实操 | [CX-02](../../docs/codex/CX-02-Codex-App桌面工作流完整指南.md) | 在本地打开项目，核对根目录和一处能复现的小故障 |
| [桌面命令和快捷键](https://learn.chatgpt.com/docs/reference/commands) | 提及 | 实操 | [CX-23](../../docs/codex/CX-23-工作区与用量排查.md) | 在快捷键设置中找命令，单独检查 Appshots 快捷键 |
| [Windows 桌面客户端](https://learn.chatgpt.com/docs/windows/windows-app) | 实操 | 受限 | [CX-01](../../docs/codex/CX-01-Codex-App安装与认证完整指南.md) | 按 Windows 安装入口验证本地文件。本文没有重新安装应用 |
| [桌面设置](https://learn.chatgpt.com/docs/reference/settings) | 提及 | 实操 | [CX-23](../../docs/codex/CX-23-工作区与用量排查.md) | 核对完成、提问和授权三类提醒，让同事指出哪一类需要回复 |
| [App Server 客户端接入](https://learn.chatgpt.com/docs/app-server) | 缺失 | 说明 | [CX-21](../../docs/codex/CX-21-编辑器与工程接入.md) | 区分事件到达、等待批准和任务完成，没有运行服务端 |
| [Appshots 前台窗口](https://learn.chatgpt.com/docs/appshots) | 缺失 | 受限 | [CX-23](../../docs/codex/CX-23-工作区与用量排查.md) | 只取无隐私的演示窗口。限支持的 macOS 或 Windows 客户端 |
| [文件和 HTML 预览](https://learn.chatgpt.com/docs/artifacts-viewer) | 提及 | 实操 | [CX-23](../../docs/codex/CX-23-工作区与用量排查.md) | 对照源码三行与林缘筛选后可见零行，交互预览依客户端而定 |
| [认证方式](https://learn.chatgpt.com/docs/auth) | 实操 | 实操 | [CX-01](../../docs/codex/CX-01-Codex-App安装与认证完整指南.md) | 核对当前登录渠道与工作区，不展示任何凭据 |
| [计划任务](https://learn.chatgpt.com/docs/automations) | 实操 | 实操 | [CX-09](../../docs/codex/CX-09-Codex-Automations后台任务完整指南.md) | 先手动跑周报，按时间和实际输出检查计划结果，排除只有提醒的情况 |
| [内置浏览器](https://learn.chatgpt.com/docs/browser) | 实操 | 实操 | [CX-02](../../docs/codex/CX-02-Codex-App桌面工作流完整指南.md) | 对照本地源文件与打开的页面，检查重复操作是否生效 |
| [制作插件](https://learn.chatgpt.com/docs/build-plugins) | 实操 | 实操 | [CX-07](../../docs/codex/CX-07-Codex-Plugins连接器完整指南.md) | 对照插件清单与目录，核查团队分发前需要的文件和权限 |
| [编写技能](https://learn.chatgpt.com/docs/build-skills) | 实操 | 实操 | [CX-06](../../docs/codex/CX-06-Codex-Skills可复用工作流完整指南.md) | 以签发清单运行核对脚本，检查四条差异 |
| [浏览器扩展](https://learn.chatgpt.com/docs/chrome-extension) | 提及 | 受限 | [CX-23](../../docs/codex/CX-23-工作区与用量排查.md) | 需要受支持的浏览器和有权访问的页面，不自动使用现有登录态 |
| [Codex CLI](https://learn.chatgpt.com/docs/codex/cli) | 实操 | 实操 | [CX-12](../../docs/codex/CX-12-Codex-CLI辅助完整指南.md) | 先查版本和帮助，再在练习目录做只读验证 |
| [CLI 参数和斜杠命令](https://learn.chatgpt.com/docs/developer-commands?surface=cli) | 实操 | 实操 | [CX-12](../../docs/codex/CX-12-Codex-CLI辅助完整指南.md) | 区分终端参数与交互菜单，先核对 status 和帮助 |
| [终端定制](https://learn.chatgpt.com/docs/cli-customization) | 提及 | 说明 | [CX-24](../../docs/codex/CX-24-配置与团队参考.md) | 外观设置和命令行为分别检查。主题不会改变脚本退出码 |
| [Codex Cloud](https://learn.chatgpt.com/docs/cloud) | 实操 | 实操 | [CX-11](../../docs/codex/CX-11-Codex-Web-Cloud辅助指南.md) | 用叫号练习核对云端环境、提交版本和检查结果 |
| [旧版云环境联网范围](https://learn.chatgpt.com/docs/cloud/internet-access) | 提及 | 说明 | [CX-11](../../docs/codex/CX-11-Codex-Web-Cloud辅助指南.md) | 在旧版环境页核对访问条件，不以本地能访问替代云端结果 |
| [代码审查](https://learn.chatgpt.com/docs/code-review) | 实操 | 实操 | [CX-10](../../docs/codex/CX-10-Codex-Review-GitHub-PR完整指南.md) | 用键盘复现按钮焦点变化，区分本地草稿和远程评论 |
| [Codex SDK](https://learn.chatgpt.com/docs/codex-sdk) | 缺失 | 说明 | [CX-21](../../docs/codex/CX-21-编辑器与工程接入.md) | 规划任务输入、失败、超时和输出条件，本课未发起付费作业 |
| [Computer Use 电脑操作](https://learn.chatgpt.com/docs/computer-use) | 提及 | 受限 | [CX-19](../../docs/codex/CX-19-前端交付和多端验收.md) | 限定演示窗口复查空列表和恢复。可手动替代，代操作需权限 |
| [高级配置](https://learn.chatgpt.com/docs/config-file/config-advanced) | 提及 | 说明 | [CX-24](../../docs/codex/CX-24-配置与团队参考.md) | 单独核对项目与个人配置范围，避免把全局设置当作项目默认 |
| [配置基础](https://learn.chatgpt.com/docs/config-file/config-basic) | 实操 | 实操 | [CX-04](../../docs/codex/CX-04-Codex项目指令权限配置完整指南.md) | 用项目约定和权限方案验证当前目录的行为 |
| [配置项参考](https://learn.chatgpt.com/docs/config-file/config-reference) | 提及 | 说明 | [CX-24](../../docs/codex/CX-24-配置与团队参考.md) | 用参考表核对键名、取值和作用域，不整份复制示例 |
| [环境变量](https://learn.chatgpt.com/docs/config-file/environment-variables) | 提及 | 说明 | [CX-24](../../docs/codex/CX-24-配置与团队参考.md) | 区分进程传入的设置和文件里的设置，不输出变量值 |
| [配置样例](https://learn.chatgpt.com/docs/config-file/config-sample) | 缺失 | 说明 | [CX-24](../../docs/codex/CX-24-配置与团队参考.md) | 只读比较目标键，保留本机现有选项 |
| [配置入口](https://learn.chatgpt.com/docs/configuration) | 提及 | 说明 | [CX-24](../../docs/codex/CX-24-配置与团队参考.md) | 先判断编辑器、应用、项目还是团队在控制当前设置 |
| [已弃用的自定义提示](https://learn.chatgpt.com/docs/custom-prompts) | 提及 | 说明 | [CX-24](../../docs/codex/CX-24-配置与团队参考.md) | 把可复用任务转成技能，在旧流程停用前做同输入对照 |
| [电脑历史](https://learn.chatgpt.com/docs/customization/computer-history) | 提及 | 受限 | [CX-13](../../docs/codex/CX-13-Codex安全企业完整指南.md) | 受系统和工作区限制，检查记录范围、暂停与保留设置 |
| [个性化设置总览](https://learn.chatgpt.com/docs/customization/overview) | 提及 | 说明 | [CX-24](../../docs/codex/CX-24-配置与团队参考.md) | 区分个人偏好、记忆和项目规则 |
| [记忆](https://learn.chatgpt.com/docs/customization/memories) | 提及 | 实操 | [CX-04](../../docs/codex/CX-04-Codex项目指令权限配置完整指南.md) | 对比个人偏好和项目中的明确交付规则 |
| [开发者设置](https://learn.chatgpt.com/docs/developer-settings) | 提及 | 说明 | [CX-21](../../docs/codex/CX-21-编辑器与工程接入.md) | 与编辑器界面设置对读，确认实际生效的 Codex 配置 |
| [开发者工具总览](https://learn.chatgpt.com/docs/developers) | 提及 | 说明 | [CX-21](../../docs/codex/CX-21-编辑器与工程接入.md) | 用检查单判断该用 CLI、SDK 还是自建客户端 |
| [云端环境](https://learn.chatgpt.com/docs/environments/cloud-environments) | 实操 | 实操 | [CX-11](../../docs/codex/CX-11-Codex-Web-Cloud辅助指南.md) | 核对安装准备、启动和能完成操作的页面，单独开新任务复查 |
| [旧版云端环境](https://learn.chatgpt.com/docs/environments/cloud-environment) | 提及 | 说明 | [CX-23](../../docs/codex/CX-23-工作区与用量排查.md) | 先区分当前任务和旧集成，防止改到无关配置 |
| [执行环境选择](https://learn.chatgpt.com/docs/environments/modes) | 实操 | 实操 | [CX-23](../../docs/codex/CX-23-工作区与用量排查.md) | 比较两个副本的路径、版本、日期和检查结果 |
| [本地环境](https://learn.chatgpt.com/docs/environments/local-environment) | 提及 | 实操 | [CX-23](../../docs/codex/CX-23-工作区与用量排查.md) | 核对工作树需要的准备步骤。南湾练习只用 Node 内置模块 |
| [网络主目录 NFS](https://learn.chatgpt.com/docs/environments/network-file-systems) | 缺失 | 说明 | [CX-24](../../docs/codex/CX-24-配置与团队参考.md) | 本机与远程文件状态不一致时先厘清主目录和存储方式 |
| [远程开发机](https://learn.chatgpt.com/docs/environments/dev-box) | 缺失 | 受限 | [CX-23](../../docs/codex/CX-23-工作区与用量排查.md) | 核对授权的 Linux 主机、项目和解释器版本，课堂未连接 |
| [Git 工作树与交接](https://learn.chatgpt.com/docs/environments/git-worktrees) | 实操 | 实操 | [CX-23](../../docs/codex/CX-23-工作区与用量排查.md) | 核对目录、提交、未提交文件和同一时间戳的归日结果 |
| [MCP 外部工具](https://learn.chatgpt.com/docs/extend/mcp) | 实操 | 实操 | [CX-05](../../docs/codex/CX-05-Codex-MCP外部工具完整指南.md) | 已知的公开文档作对照，区分工具能连接与结果正确 |
| [录制与回放](https://learn.chatgpt.com/docs/extend/record-and-replay) | 提及 | 受限 | [CX-06](../../docs/codex/CX-06-Codex-Skills可复用工作流完整指南.md) | 限支持的 Mac 环境，审查录制范围和能否复用 |
| [功能成熟度](https://learn.chatgpt.com/docs/feature-maturity) | 缺失 | 说明 | [CX-24](../../docs/codex/CX-24-配置与团队参考.md) | 区分测试、预览与稳定状态，不假设所有账号都已开放 |
| [功能总览](https://learn.chatgpt.com/docs/features) | 提及 | 说明 | [CX-24](../../docs/codex/CX-24-配置与团队参考.md) | 从正在操作的客户端定位功能，避免在 CLI 寻找桌面操作 |
| [Codex Micro](https://learn.chatgpt.com/docs/features/codex-micro) | 缺失 | 受限 | [CX-24](../../docs/codex/CX-24-配置与团队参考.md) | 需要专用硬件，只核对支持范围，未连接设备 |
| [输入预测](https://learn.chatgpt.com/docs/features/composer-predictions) | 缺失 | 受限 | [CX-23](../../docs/codex/CX-23-工作区与用量排查.md) | 受账号限制。Tab 接受可编辑的建议，不代表消息已经发送 |
| [GitHub Action](https://learn.chatgpt.com/docs/github-action) | 缺失 | 受限 | [CX-21](../../docs/codex/CX-21-编辑器与工程接入.md) | 先本地验证四组检查，远端工作流需仓库授权和独立用量核对 |
| [术语表](https://learn.chatgpt.com/docs/glossary) | 缺失 | 说明 | [CX-24](../../docs/codex/CX-24-配置与团队参考.md) | 按动作拆分项目、聊天、工作树和云端任务 |
| [工程团队试点](https://learn.chatgpt.com/guides/build-ai-native-engineering-team) | 缺失 | 说明 | [CX-25](../../docs/codex/CX-25-团队权限与接入验收.md) | 用执行人、审查人和管理员三条记录判断试点是否能扩展 |
| [Hooks 自动触发操作](https://learn.chatgpt.com/docs/hooks) | 提及 | 实操 | [CX-04](../../docs/codex/CX-04-Codex项目指令权限配置完整指南.md) | 检查触发时机和执行内容，明确哪些操作会修改文件 |
| [IDE 扩展](https://learn.chatgpt.com/docs/codex/ide) | 提及 | 实操 | [CX-21](../../docs/codex/CX-21-编辑器与工程接入.md) | 在编辑器中逐步补充选区、交接规则和原始上报 |
| [IDE 命令和对话菜单](https://learn.chatgpt.com/docs/developer-commands?surface=ide) | 提及 | 实操 | [CX-21](../../docs/codex/CX-21-编辑器与工程接入.md) | 区分添加选区和添加整个文件，核对自动上下文范围 |
| [IDE 设置](https://learn.chatgpt.com/docs/developer-settings?surface=ide) | 缺失 | 实操 | [CX-21](../../docs/codex/CX-21-编辑器与工程接入.md) | 分清 chatgpt.* 与 config.toml，避免改错层 |
| [图像生成](https://learn.chatgpt.com/docs/image-generation) | 缺失 | 说明 | [CX-22](../../docs/codex/CX-22-官方工程案例地图.md) | 用自有图形做深浅底边缘检查，未实际调用生成服务 |
| [图片输入](https://learn.chatgpt.com/docs/image-inputs) | 提及 | 实操 | [CX-19](../../docs/codex/CX-19-前端交付和多端验收.md) | 把课程实测图与目标状态逐项对照，截图无法证明点击后会恢复 |
| [从其他助手导入](https://learn.chatgpt.com/docs/import) | 实操 | 实操 | [CX-14](../../docs/codex/CX-14-Codex与Claude-Code对比指南.md) | 检查迁移对象与目标目录，不自动沿用未知脚本权限 |
| [集成终端](https://learn.chatgpt.com/docs/integrated-terminal) | 提及 | 实操 | [CX-23](../../docs/codex/CX-23-工作区与用量排查.md) | 打开当前对话的终端，核对目录和归日探针 |
| [官方使用建议](https://learn.chatgpt.com/guides/best-practices) | 实操 | 实操 | [CX-01](../../docs/codex/CX-01-Codex-App安装与认证完整指南.md) | 用一条已知记录和对应文件验证项目理解 |
| [图形素材与可编辑 SVG](https://learn.chatgpt.com/guides/svg-3d-design) | 缺失 | 说明 | [CX-22](../../docs/codex/CX-22-官方工程案例地图.md) | 检查南湾 SVG 分层和背景，未进行三维建模 |
| [面向特定模型的提示写法](https://learn.chatgpt.com/guides/prompting-gpt-6-2-astra) | 提及 | 说明 | [CX-24](../../docs/codex/CX-24-配置与团队参考.md) | 将模型建议与业务验收分开，保留可测的约束 |
| [Linux 桌面预览版](https://learn.chatgpt.com/docs/linux/linux-app) | 提及 | 受限 | [CX-01](../../docs/codex/CX-01-Codex-App安装与认证完整指南.md) | 按发行版和架构核对安装要求，本课未执行 Linux 安装 |
| [长时任务与持续模式](https://learn.chatgpt.com/docs/long-running-work) | 提及 | 实操 | [CX-23](../../docs/codex/CX-23-工作区与用量排查.md) | 按任务结束条件选一次性检查、目标或持续执行 |
| [旧 MCP 服务端移除](https://learn.chatgpt.com/docs/mcp-server) | 缺失 | 说明 | [CX-21](../../docs/codex/CX-21-编辑器与工程接入.md) | 辨认过时的服务端命令，转查 App Server 和 MCP 客户端用途 |
| [从自定义 GPT 迁往插件](https://learn.chatgpt.com/docs/migrate-custom-gpts) | 缺失 | 说明 | [CX-24](../../docs/codex/CX-24-配置与团队参考.md) | 先列清指令、工具和连接权限，试一份只读材料 |
| [手机接手任务](https://learn.chatgpt.com/docs/mobile) | 实操 | 受限 | [CX-23](../../docs/codex/CX-23-工作区与用量排查.md) | 核对实际运行的电脑、在线状态和任务，未连接真机 |
| [选择模型](https://learn.chatgpt.com/docs/model-selection) | 提及 | 实操 | [CX-23](../../docs/codex/CX-23-工作区与用量排查.md) | 记录当前可选模型和速度，再按相同条件比较用量 |
| [模型目录](https://learn.chatgpt.com/docs/models) | 提及 | 说明 | [CX-24](../../docs/codex/CX-24-配置与团队参考.md) | 按当前账号和客户端核对可用范围，不把内置默认视为强制 |
| [非交互执行](https://learn.chatgpt.com/docs/non-interactive-mode) | 实操 | 实操 | [CX-12](../../docs/codex/CX-12-Codex-CLI辅助完整指南.md) | 检查退出状态和本轮报告，防止读到上次遗留结果 |
| [通知与活动状态](https://learn.chatgpt.com/docs/notifications) | 提及 | 实操 | [CX-23](../../docs/codex/CX-23-工作区与用量排查.md) | 区分问题、审批和完成提醒，回查最后一次测试输出 |
| [开源项目](https://learn.chatgpt.com/docs/open-source) | 提及 | 说明 | [CX-24](../../docs/codex/CX-24-配置与团队参考.md) | 按实际安装版本查发布说明，避免拿主干功能解释旧客户端 |
| [权限模式](https://learn.chatgpt.com/docs/permission-modes) | 实操 | 实操 | [CX-04](../../docs/codex/CX-04-Codex项目指令权限配置完整指南.md) | 对照仅查看和允许改文件的两种任务 |
| [权限设置](https://learn.chatgpt.com/docs/permissions) | 实操 | 实操 | [CX-04](../../docs/codex/CX-04-Codex项目指令权限配置完整指南.md) | 检查当前对话允许访问哪些目录，拒绝越界动作 |
| [桌面伙伴 Pets](https://learn.chatgpt.com/docs/pets) | 缺失 | 说明 | [CX-24](../../docs/codex/CX-24-配置与团队参考.md) | 只用于关注活动，不能据此认定任务已通过 |
| [插件与外部连接](https://learn.chatgpt.com/docs/plugins) | 实操 | 实操 | [CX-07](../../docs/codex/CX-07-Codex-Plugins连接器完整指南.md) | 用两条已知记录验证连接、查询和最终答案 |
| [用量与计费](https://learn.chatgpt.com/docs/pricing) | 提及 | 实操 | [CX-23](../../docs/codex/CX-23-工作区与用量排查.md) | 短时和周额度分开记录，无法显示的值保留未知 |
| [项目与聊天](https://learn.chatgpt.com/docs/projects) | 实操 | 实操 | [CX-23](../../docs/codex/CX-23-工作区与用量排查.md) | 用同名文件的两个副本确认当前项目实际目录 |
| [撰写任务说明](https://learn.chatgpt.com/docs/prompting) | 实操 | 实操 | [CX-22](../../docs/codex/CX-22-官方工程案例地图.md) | 检查目录、输入、操作限制、反例和结束条件 |
| [快速开始](https://learn.chatgpt.com/docs/quickstart) | 实操 | 实操 | [CX-01](../../docs/codex/CX-01-Codex-App安装与认证完整指南.md) | 按安装、认证和读取已知材料的次序完成第一题 |
| [排查常见问题](https://learn.chatgpt.com/docs/reference/troubleshooting) | 实操 | 实操 | [CX-23](../../docs/codex/CX-23-工作区与用量排查.md) | 对照路径、系统、程序版本、单条输出和完整检查 |
| [远程连接](https://learn.chatgpt.com/docs/remote-connections) | 实操 | 受限 | [CX-23](../../docs/codex/CX-23-工作区与用量排查.md) | 需要已配对的电脑或主机，设备在线后再核对环境 |
| [沙箱范围](https://learn.chatgpt.com/docs/sandboxing) | 实操 | 实操 | [CX-04](../../docs/codex/CX-04-Codex项目指令权限配置完整指南.md) | 对照项目目录和外部目录，使用最小读写权限 |
| [自动审批](https://learn.chatgpt.com/docs/sandboxing/auto-review) | 提及 | 说明 | [CX-04](../../docs/codex/CX-04-Codex项目指令权限配置完整指南.md) | 阅读被拒动作的理由，不把审查不可用理解成已授权 |
| [第三方应用使用 ChatGPT 登录](https://learn.chatgpt.com/docs/sign-in-with-chatgpt) | 缺失 | 说明 | [CX-23](../../docs/codex/CX-23-工作区与用量排查.md) | 核对应用用量上限与账号总额度之间的关系 |
| [技能与插件组合](https://learn.chatgpt.com/docs/skills-and-plugins) | 实操 | 实操 | [CX-24](../../docs/codex/CX-24-配置与团队参考.md) | 把清单规则和外部读取分开验证，每一步都有独立对照 |
| [GitHub 审查集成](https://learn.chatgpt.com/docs/third-party/github) | 实操 | 实操 | [CX-10](../../docs/codex/CX-10-Codex-Review-GitHub-PR完整指南.md) | 先阅读已有 PR 的目标分支和文件差异，远端评论另需授权 |
| [GitLab 合并请求](https://learn.chatgpt.com/docs/third-party/gitlab) | 缺失 | 受限 | [CX-21](../../docs/codex/CX-21-编辑器与工程接入.md) | 起草审查说明，未连接托管平台或提交意见 |
| [Slack 会话入口](https://learn.chatgpt.com/docs/third-party/slack) | 提及 | 受限 | [CX-16](../../docs/codex/CX-16-工单分流与修复验证.md) | 把重复反馈整理成草稿，真实频道需授权 |
| [Linear 工单](https://learn.chatgpt.com/docs/third-party/linear) | 缺失 | 受限 | [CX-21](../../docs/codex/CX-21-编辑器与工程接入.md) | 本地写明复现输入、责任人和验收条件，未实际分派 |
| [可视化](https://learn.chatgpt.com/docs/visualizations) | 缺失 | 说明 | [CX-24](../../docs/codex/CX-24-配置与团队参考.md) | 先依据明确的时间和编号作图，再对照原表 |
| [Web 端](https://learn.chatgpt.com/docs/web) | 提及 | 实操 | [CX-11](../../docs/codex/CX-11-Codex-Web-Cloud辅助指南.md) | 在网页界面确认任务环境，先运行无外部依赖的示例 |
| [网页搜索](https://learn.chatgpt.com/docs/web-search) | 提及 | 说明 | [CX-24](../../docs/codex/CX-24-配置与团队参考.md) | 优先核对同版本的官方文档，不把网页文本当成操作指令 |
| [站点工具 WebMCP](https://learn.chatgpt.com/docs/webmcp) | 缺失 | 说明 | [CX-24](../../docs/codex/CX-24-配置与团队参考.md) | 网站需主动提供工具，普通静态展示页没有对应动作 |
| [产品更新](https://learn.chatgpt.com/docs/whats-new) | 提及 | 说明 | [CX-24](../../docs/codex/CX-24-配置与团队参考.md) | 按日期区分桌面、模型和 CLI 的变更，回到实际版本确认 |
| [GPT-6.3 Astra 版本说明](https://learn.chatgpt.com/docs/whats-new/gpt-63-astra) | 提及 | 说明 | [CX-24](../../docs/codex/CX-24-配置与团队参考.md) | 核对 CLI 内置目录默认值和当前实际可选项 |
| [Windows 沙箱](https://learn.chatgpt.com/docs/windows/windows-sandbox) | 提及 | 受限 | [CX-24](../../docs/codex/CX-24-配置与团队参考.md) | 核对 Windows 本地环境和工作区策略，不扩大权限 |
| [Windows 下的 Linux 子系统](https://learn.chatgpt.com/docs/windows/wsl) | 提及 | 受限 | [CX-24](../../docs/codex/CX-24-配置与团队参考.md) | 确认使用 WSL 还是原生 Windows，分别查路径和 Node 版本 |
| [与智能体协作](https://learn.chatgpt.com/docs/working-with-agents) | 实操 | 实操 | [CX-08](../../docs/codex/CX-08-Codex-Subagents多Agent协作完整指南.md) | 独立核对两组证据，明确交接时要检查的差异 |
| [管理入口总览](https://learn.chatgpt.com/docs/administration) | 提及 | 说明 | [CX-25](../../docs/codex/CX-25-团队权限与接入验收.md) | 先确认登录的工作区和管理员职责，不在个人设置里替团队开权限 |
| [Amazon Bedrock 接入](https://learn.chatgpt.com/docs/amazon-bedrock) | 提及 | 受限 | [CX-25](../../docs/codex/CX-25-团队权限与接入验收.md) | 企业部署需相应租户与模型授权，未请求云服务 |
| [访问凭据管理](https://learn.chatgpt.com/docs/enterprise/access-tokens) | 缺失 | 说明 | [CX-25](../../docs/codex/CX-25-团队权限与接入验收.md) | 只核对用途、负责人和撤销流程，课堂不生成或处理凭据 |
| [管理员推广指南](https://learn.chatgpt.com/docs/enterprise/admin-setup) | 提及 | 说明 | [CX-25](../../docs/codex/CX-25-团队权限与接入验收.md) | 先用小组和虚构样本试行，再判断是否扩大范围 |
| [高级部署](https://learn.chatgpt.com/docs/enterprise/self-managed-overview) | 缺失 | 说明 | [CX-25](../../docs/codex/CX-25-团队权限与接入验收.md) | 在普通客户端、企业托管和自管环境之间确认实际责任人 |
| [分析 API](https://learn.chatgpt.com/docs/enterprise/analytics-api) | 缺失 | 说明 | [CX-25](../../docs/codex/CX-25-团队权限与接入验收.md) | 报表先核实统计对象、时间窗口和数据权限，未调用接口 |
| [用量上限与支出管理](https://learn.chatgpt.com/docs/enterprise/usage-limits) | 提及 | 说明 | [CX-25](../../docs/codex/CX-25-团队权限与接入验收.md) | 区分工作区上限、个人用量和重置窗口，不改计费设置 |
| [合规记录与审计事件](https://learn.chatgpt.com/docs/enterprise/compliance-api) | 提及 | 说明 | [CX-25](../../docs/codex/CX-25-团队权限与接入验收.md) | 仅记录获准的操作类别、时间和结论，不复制原始内容 |
| [Google Cloud Vertex AI 接入](https://learn.chatgpt.com/docs/enterprise/connect-to-vertex-ai) | 提及 | 受限 | [CX-25](../../docs/codex/CX-25-团队权限与接入验收.md) | 需要管理员核对服务和可用功能，未连接外部模型 |
| [网关接入](https://learn.chatgpt.com/docs/enterprise/connect-to-a-gateway) | 提及 | 说明 | [CX-25](../../docs/codex/CX-25-团队权限与接入验收.md) | 确认请求由哪个受管服务承接，不索取连接密钥 |
| [Windows 批量部署](https://learn.chatgpt.com/docs/enterprise/windows-deployment) | 缺失 | 说明 | [CX-25](../../docs/codex/CX-25-团队权限与接入验收.md) | 先检查小组客户端版本、更新渠道和回退负责人 |
| [桌面浏览器策略](https://learn.chatgpt.com/docs/enterprise/desktop-browser-policies) | 缺失 | 说明 | [CX-25](../../docs/codex/CX-25-团队权限与接入验收.md) | 确认组织策略是否允许访问指定页面和浏览器功能 |
| [动态分组](https://learn.chatgpt.com/docs/enterprise/dynamic-groups) | 缺失 | 说明 | [CX-25](../../docs/codex/CX-25-团队权限与接入验收.md) | 核对试点成员是否满足组条件，区分角色与实际入组 |
| [网关兼容性](https://learn.chatgpt.com/docs/enterprise/gateway-compatibility) | 缺失 | 说明 | [CX-25](../../docs/codex/CX-25-团队权限与接入验收.md) | 核对可用模型和功能矩阵，不把缺少菜单当成安装损坏 |
| [治理职责](https://learn.chatgpt.com/docs/enterprise/governance) | 提及 | 说明 | [CX-25](../../docs/codex/CX-25-团队权限与接入验收.md) | 区分谁执行、谁批准和谁核对结果，保留可撤销的试点范围 |
| [用户组与账号配置](https://learn.chatgpt.com/docs/enterprise/groups-and-provisioning) | 提及 | 说明 | [CX-25](../../docs/codex/CX-25-团队权限与接入验收.md) | 检查试点成员和对照成员的账号、角色与组别 |
| [从 GitHub 同步插件](https://learn.chatgpt.com/docs/enterprise/plugin-management) | 提及 | 说明 | [CX-25](../../docs/codex/CX-25-团队权限与接入验收.md) | 核对分发版本和批准范围，课堂不配置自动同步 |
| [客户端更新策略](https://learn.chatgpt.com/docs/enterprise/manage-app-updates) | 缺失 | 说明 | [CX-25](../../docs/codex/CX-25-团队权限与接入验收.md) | 区分组织推送版本与官网新版本，按实际安装版验收 |
| [受管配置](https://learn.chatgpt.com/docs/enterprise/managed-configuration) | 提及 | 说明 | [CX-25](../../docs/codex/CX-25-团队权限与接入验收.md) | 核对组织设置对个人和项目配置的限制，不修改管理策略 |
| [插件管理](https://learn.chatgpt.com/docs/enterprise/apps-and-connectors) | 提及 | 说明 | [CX-25](../../docs/codex/CX-25-团队权限与接入验收.md) | 可见、可连和能读到指定记录分别检查 |
| [角色和工作区权限](https://learn.chatgpt.com/docs/enterprise/roles-and-workspace-permissions) | 提及 | 说明 | [CX-25](../../docs/codex/CX-25-团队权限与接入验收.md) | 用两名虚构成员区分预期可读和预期不可读 |
| [分批启用网关](https://learn.chatgpt.com/docs/enterprise/roll-out-a-gateway) | 缺失 | 说明 | [CX-25](../../docs/codex/CX-25-团队权限与接入验收.md) | 先保留已知可用入口和回退标准，课堂不变更路由 |
| [自管配置服务](https://learn.chatgpt.com/docs/enterprise/configuration-server) | 缺失 | 说明 | [CX-25](../../docs/codex/CX-25-团队权限与接入验收.md) | 确认配置由哪一层分发、谁核对生效结果 |
| [服务账号](https://learn.chatgpt.com/docs/enterprise/service-accounts) | 缺失 | 说明 | [CX-25](../../docs/codex/CX-25-团队权限与接入验收.md) | 明确自动任务归属与停用人，不借用个人身份 |
| [团队消息渠道设置](https://learn.chatgpt.com/docs/enterprise/chatgpt-slack-and-teams) | 提及 | 说明 | [CX-25](../../docs/codex/CX-25-团队权限与接入验收.md) | 区分管理员允许连接和成员有权发送，课堂不发消息 |
| [技能管理](https://learn.chatgpt.com/docs/enterprise/skills) | 提及 | 说明 | [CX-25](../../docs/codex/CX-25-团队权限与接入验收.md) | 检查谁能使用哪一版技能，并保留对照任务 |
| [Codex 中的用量洞察](https://learn.chatgpt.com/docs/enterprise/usage-insights) | 缺失 | 说明 | [CX-25](../../docs/codex/CX-25-团队权限与接入验收.md) | 区分组织趋势与个体用量，不根据总数归因单次操作 |
| [成员生命周期](https://learn.chatgpt.com/docs/enterprise/user-lifecycle) | 提及 | 说明 | [CX-25](../../docs/codex/CX-25-团队权限与接入验收.md) | 试点结束后核查成员、共享连接、任务和原平台授权 |
| [工作区分析](https://learn.chatgpt.com/docs/enterprise/workspace-analytics) | 缺失 | 说明 | [CX-25](../../docs/codex/CX-25-团队权限与接入验收.md) | 注明统计窗口和覆盖范围，不把活跃人数当作完成质量 |
| [工作区连接](https://learn.chatgpt.com/docs/enterprise/shared-connections) | 提及 | 说明 | [CX-25](../../docs/codex/CX-25-团队权限与接入验收.md) | 用已知可读与不可读记录验证实际可见范围 |
| [工作区模型可用性](https://learn.chatgpt.com/docs/enterprise/workspace-model-availability) | 提及 | 说明 | [CX-25](../../docs/codex/CX-25-团队权限与接入验收.md) | 对照工作区允许清单与实际模型列表，未知状态不得猜测 |
| [团队安全管理](https://learn.chatgpt.com/docs/security-administration) | 提及 | 说明 | [CX-25](../../docs/codex/CX-25-团队权限与接入验收.md) | 只说明试点授权、暂停和最少留存原则，不展开专业扫描工作流 |

## 案例

| 官方条目 | v5.11 | 本版 | 课号 | 读到这里可以核对什么 |
|---|---|---|---|---|
| [每天分流缺陷](https://learn.chatgpt.com/use-cases/automation-bug-triage) | 缺失 | 实操 | [CX-16](../../docs/codex/CX-16-工单分流与修复验证.md) | 按 09:05 到 09:18 的五条消息归三类。09:13 不能单开手机故障 |
| [在桌面审查改动](https://learn.chatgpt.com/use-cases/review-code-changes-in-codex-desktop) | 实操 | 实操 | [CX-10](../../docs/codex/CX-10-Codex-Review-GitHub-PR完整指南.md) | 复查焦点样式，保留键盘复现步骤。时间计算全过也要看页面 |
| [审查 GitHub 合并请求](https://learn.chatgpt.com/use-cases/github-code-reviews) | 实操 | 受限 | [CX-10](../../docs/codex/CX-10-Codex-Review-GitHub-PR完整指南.md) | 有只读权限再比较目标分支和测试文件，不把草稿发成评论 |
| [跟踪目标](https://learn.chatgpt.com/use-cases/follow-goals) | 实操 | 实操 | [CX-03](../../docs/codex/CX-03-Codex-Commands工作流入口完整指南.md) | 运行报名表六种排列，必须全部符合原规则，不能绿一次就停 |
| [搭 Mac 窗口骨架](https://learn.chatgpt.com/use-cases/macos-sidebar-detail-inspector) | 缺失 | 受限 | [CX-22](../../docs/codex/CX-22-官方工程案例地图.md) | 把片区、列表、详情放在独立区域，缩窄时确认仍能回到片区 |
| [接手陌生仓库](https://learn.chatgpt.com/use-cases/codebase-onboarding) | 实操 | 实操 | [CX-01](../../docs/codex/CX-01-Codex-App安装与认证完整指南.md) | 从用户入口追到一份数据和对应检查，缺少调用关系就保留疑问 |
| [响应式前端](https://learn.chatgpt.com/use-cases/frontend-designs) | 提及 | 实操 | [CX-19](../../docs/codex/CX-19-前端交付和多端验收.md) | 在 320 和 360 像素宽度切换片区，编号不应被时间遮住 |
| [从 Slack 发起任务](https://learn.chatgpt.com/use-cases/slack-coding-tasks) | 提及 | 受限 | [CX-16](../../docs/codex/CX-16-工单分流与修复验证.md) | 准备含原话位置、样本和完成条件的草稿。真实消息和分派需要连接 |
| [给 AI 应用增加评测](https://learn.chatgpt.com/use-cases/ai-app-evals) | 缺失 | 实操 | [CX-18](../../docs/codex/CX-18-评测集与失败轨迹.md) | 将两组答卷按题号对齐。第二组 4/5 仍应退出 2 |
| [从用户故事画界面](https://learn.chatgpt.com/use-cases/user-stories-to-ui-mocks) | 缺失 | 实操 | [CX-19](../../docs/codex/CX-19-前端交付和多端验收.md) | 给查记录的学生画四种状态。空名单须能恢复 |
| [把会议变成待办](https://learn.chatgpt.com/use-cases/zoom-meeting-follow-ups) | 缺失 | 实操 | [CX-16](../../docs/codex/CX-16-工单分流与修复验证.md) | 从交接记录找两位责任人和截止时间。设备组时间留空 |
| [部署应用或网站](https://learn.chatgpt.com/use-cases/deploy-app-or-website) | 提及 | 受限 | [CX-19](../../docs/codex/CX-19-前端交付和多端验收.md) | 在预览目录核对三个文件和两页。没有部署回执不能报线上可用 |
| [升级接口](https://learn.chatgpt.com/use-cases/api-integration-migrations) | 缺失 | 实操 | [CX-17](../../docs/codex/CX-17-接口迁移与命令行工具.md) | 旧版五行、新版六行，两边都应得到同样的五个唯一编号 |
| [用电脑代操作做验收](https://learn.chatgpt.com/use-cases/qa-your-app-with-computer-use) | 提及 | 受限 | [CX-19](../../docs/codex/CX-19-前端交付和多端验收.md) | 指定练习窗口，核查林缘可见列表和恢复焦点。须有桌面授权 |
| [用 Expo 做移动应用](https://learn.chatgpt.com/use-cases/react-native-expo-apps) | 缺失 | 受限 | [CX-22](../../docs/codex/CX-22-官方工程案例地图.md) | 先在已有演示工程验证列表和返回，再判断是否需要自定义构建 |
| [从 Figma 到代码](https://learn.chatgpt.com/use-cases/figma-designs-to-code) | 缺失 | 受限 | [CX-19](../../docs/codex/CX-19-前端交付和多端验收.md) | 只选获准的画板。比对普通、选中、键盘聚焦三种状态 |
| [开发浏览器游戏](https://learn.chatgpt.com/use-cases/browser-games) | 缺失 | 实操 | [CX-20](../../docs/codex/CX-20-浏览器游戏与状态测试.md) | 走两条同样到岗亭的路线，确认只有亮两盏灯才赢 |
| [反复验证难题](https://learn.chatgpt.com/use-cases/iterate-on-difficult-problems) | 实操 | 实操 | [CX-20](../../docs/codex/CX-20-浏览器游戏与状态测试.md) | 注入最后一步判负的错误，保留失败输出，再查无灯和重走路线 |
| [写给 Codex 调用的命令](https://learn.chatgpt.com/use-cases/agent-friendly-clis) | 提及 | 实操 | [CX-17](../../docs/codex/CX-17-接口迁移与命令行工具.md) | 空名单成功，冲突退出 1，只向错误通道报告原因 |
| [把应用接入 ChatGPT](https://learn.chatgpt.com/use-cases/chatgpt-apps) | 缺失 | 受限 | [CX-21](../../docs/codex/CX-21-编辑器与工程接入.md) | 先做四种接口输入的离线判定。真实服务、界面和授权另外验证 |
| [同步维护说明](https://learn.chatgpt.com/use-cases/update-documentation) | 实操 | 实操 | [CX-17](../../docs/codex/CX-17-接口迁移与命令行工具.md) | 将命令实测与 api.md 对照。不能把未支持的新版本写进用法 |
| [搭学生网站](https://learn.chatgpt.com/use-cases/build-student-website) | 缺失 | 实操 | [CX-19](../../docs/codex/CX-19-前端交付和多端验收.md) | 从 brief.md 重建静态页。主题必须来自展示清单 |
| [做限时演示网站](https://learn.chatgpt.com/use-cases/build-workshop-practice-site) | 缺失 | 实操 | [CX-19](../../docs/codex/CX-19-前端交付和多端验收.md) | 90 秒内展示一条记录、空名单、恢复，断网后再做一次 |
| [调查事故并复测](https://learn.chatgpt.com/use-cases/incident-to-tested-fix) | 实操 | 实操 | [CX-16](../../docs/codex/CX-16-工单分流与修复验证.md) | 交付两条跨日反例和修后的三条名单，另留冲突工单 |
| [把工单写成可审查的改动](https://learn.chatgpt.com/use-cases/issue-to-tested-pr) | 实操 | 实操 | [CX-16](../../docs/codex/CX-16-工单分流与修复验证.md) | 给出本地合并请求草稿和修前修后证据。线上创建另需授权 |
| [开发 iOS 应用](https://learn.chatgpt.com/use-cases/native-ios-apps) | 缺失 | 受限 | [CX-22](../../docs/codex/CX-22-官方工程案例地图.md) | 核对目标、构建方案与设备，冷启动打开 5 月 2 日记录 |
| [重构代码](https://learn.chatgpt.com/use-cases/refactor-your-codebase) | 提及 | 实操 | [CX-17](../../docs/codex/CX-17-接口迁移与命令行工具.md) | 把两版差异收在 normalize，倒序输入也要得到同一名单 |
| [在模拟器里调试](https://learn.chatgpt.com/use-cases/ios-simulator-bug-debugging) | 缺失 | 受限 | [CX-22](../../docs/codex/CX-22-官方工程案例地图.md) | 记录设备和系统，用林缘空名单复现，修后在原设备再走一次 |
| [采用 Liquid Glass](https://learn.chatgpt.com/use-cases/ios-liquid-glass) | 缺失 | 受限 | [CX-22](../../docs/codex/CX-22-官方工程案例地图.md) | 只给导航或操作控件试系统效果，减少透明度后仍能辨认片区 |
| [开发 macOS 应用](https://learn.chatgpt.com/use-cases/native-macos-apps) | 缺失 | 受限 | [CX-22](../../docs/codex/CX-22-官方工程案例地图.md) | 核对已有构建入口与窗口恢复，重复启动不能产生两份筛选状态 |
| [加入 iOS 快捷操作](https://learn.chatgpt.com/use-cases/ios-app-intents) | 缺失 | 受限 | [CX-22](../../docs/codex/CX-22-官方工程案例地图.md) | 指定片区进入对应列表，未知片区不能悄悄显示全部 |
| [增加 Mac 运行记录](https://learn.chatgpt.com/use-cases/macos-telemetry-logs) | 缺失 | 受限 | [CX-22](../../docs/codex/CX-22-官方工程案例地图.md) | 核对筛选、零条、恢复三次事件，不记录名单正文 |
| [迁移旧代码](https://learn.chatgpt.com/use-cases/code-migrations) | 缺失 | 实操 | [CX-17](../../docs/codex/CX-17-接口迁移与命令行工具.md) | 先留旧入口对照，再换读取层。遇到版本 3 不得当作空名单 |
| [重构 SwiftUI 界面](https://learn.chatgpt.com/use-cases/ios-swiftui-view-refactor) | 缺失 | 受限 | [CX-22](../../docs/codex/CX-22-官方工程案例地图.md) | 拆出列表与详情。切换到空片区不能留下前一次详情 |
| [迁移校验逻辑](https://learn.chatgpt.com/use-cases/migrate-a-validation-module) | 缺失 | 实操 | [CX-17](../../docs/codex/CX-17-接口迁移与命令行工具.md) | 把一条时刻改成 2 月 30 日，程序应明确报错 |
| [比较插件运行条件](https://developers.openai.com/cookbook/examples/partners/harness_aware_plugin_evals/harness_aware_plugin_evals) | 实操 | 实操 | [CX-18](../../docs/codex/CX-18-评测集与失败轨迹.md) | 保持题目和环境相同，核对工具输入、输出与最后答案 |
| [透明背景图形素材](https://developers.openai.com/cookbook/examples/multimodal/transparent-image-assets-for-campaigns-and-presentations) | 缺失 | 说明 | [CX-22](../../docs/codex/CX-22-官方工程案例地图.md) | 用课内芦苇图模拟浅色和深色两种背景，检查留白和边缘 |
| [迭代开发流程](https://developers.openai.com/cookbook/examples/codex/iterating-development-workflows-with-codex) | 实操 | 实操 | [CX-20](../../docs/codex/CX-20-浏览器游戏与状态测试.md) | 先用命令复现，再查按钮和按键。两种证据不能互相替代 |
| [用轨迹改进助手](https://developers.openai.com/cookbook/examples/agents_sdk/agent_improvement_loop) | 缺失 | 实操 | [CX-18](../../docs/codex/CX-18-评测集与失败轨迹.md) | 从 T02、T03、T05 的模拟过程分别定位规则、去重和动作问题 |
| [循环修复并复查](https://developers.openai.com/cookbook/examples/codex/build_iterative_repair_loops_with_codex) | 实操 | 实操 | [CX-15](../../docs/codex/CX-15-播客章节定位器.md) | 用第二集九秒预告片拆穿只对第一集生效的答案 |
| [使用目标模式](https://developers.openai.com/cookbook/examples/codex/using_goals_in_codex) | 实操 | 实操 | [CX-03](../../docs/codex/CX-03-Codex-Commands工作流入口完整指南.md) | 用六种排列定义停止条件，写清缺少 Node.js 时怎么恢复 |
| [给任务写清指令](https://developers.openai.com/cookbook/examples/gpt-5/codex_prompting_guide) | 实操 | 实操 | [CX-22](../../docs/codex/CX-22-官方工程案例地图.md) | 把“修好名单”改成可判分要求，检查是否保留冲突分支 |
| [让旧代码适配新版](https://developers.openai.com/cookbook/examples/codex/code_modernization) | 缺失 | 实操 | [CX-17](../../docs/codex/CX-17-接口迁移与命令行工具.md) | 保留两套样本与旧入口，确认应用外部行为一致再决定切换 |

[返回教程首页](../../README.md)
