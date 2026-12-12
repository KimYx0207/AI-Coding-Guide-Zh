# DeepSeek Harness 官方功能与案例索引

对照 DeepSeek Harness 产品演示、中文指南、命令帮助、官方仓库和示例。另将新版交接、办公文件和连接器等能单独验证的变化列入功能表。练习沿用 dsh-v0.2.2-rc.5，涉及 dsh-v0.3.0-rc.1 的变化另列在第 14 课。运行命令前请先核对自己的版本。

表内列出 94 条功能资料和 35 个案例条目。点第一列看原文，点课号读中文教程。同一道练习能对应多个条目。

以 [v5.11](https://github.com/KimYx0207/AI-Coding-Guide-Zh/tree/747ddde22b7f81185b0282f9a98a05cacd795ae4) 为参照。“提及”表示旧版只讲过相关概念或部分步骤。“实操”表示课程有可跟做的任务和核对方法。“说明”适合查入口、版本或原理。“受限”需要特定账号、授权、系统或服务。标记描述的是课程内容，不代表已经在所有环境实测。

| 对照范围 | 旧版有练习 | 旧版仅提及 | 旧版缺失 | 本版可跟做 | 本版有说明 | 本版有使用条件 |
|---|---:|---:|---:|---:|---:|---:|
| 功能 | 14 | 12 | 68 | 52 | 14 | 28 |
| 案例 | 7 | 1 | 27 | 20 | 4 | 11 |
| 合计 | 21 | 13 | 95 | 72 | 18 | 39 |

[查功能](#功能) · [查案例](#案例) · [教程首页](../../README.md)

## 功能

| 官方条目 | v5.11 | 本版 | 课号 | 读到这里可以核对什么 |
|---|---|---|---|---|
| [启动 Web 与选择工作区](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.2.2-rc.5/docs/user/guide/index.zh.md) | 实操 | 实操 | [DS-01](../../docs/dsh/DS-01-启动与配置.md) | 用首个清单确认当前目录 |
| [配置模型与选择提供方](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.2.2-rc.5/docs/user/guide/providers.zh.md) | 实操 | 实操 | [DS-01](../../docs/dsh/DS-01-启动与配置.md) | 给出当前工作区里能核对的交付清单 |
| [web 命令与端口](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.2.2-rc.5/docs/cli-help.zh.md) | 实操 | 实操 | [DS-01](../../docs/dsh/DS-01-启动与配置.md) | 用 --port 0 和 --no-open 排除旧网页 |
| [执行轨迹与命令结果](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.2.2-rc.5/packages/client/ui-trajectory/README.zh.md) | 实操 | 实操 | [DS-03](../../docs/dsh/DS-03-轨迹与插件.md) | 比较 C-042 和 D-042 两次执行 |
| [插件页与发现索引](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.2.2-rc.5/docs/user/guide/plugin-market.zh.md) | 实操 | 实操 | [DS-03](../../docs/dsh/DS-03-轨迹与插件.md) | 查索引开关、已安装版本及默认标签 |
| [四种运行模式](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.2.2-rc.5/packages/client/ui-agent-preset/README.zh.md) | 实操 | 实操 | [DS-04](../../docs/dsh/DS-04-计划和目标.md) | 同一排片题选合适的执行方式，DS-11 另有 PTC 对照 |
| [/plan 与计划审阅](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.2.2-rc.5/packages/plan/plan-mode/README.zh.md) | 实操 | 实操 | [DS-04](../../docs/dsh/DS-04-计划和目标.md) | 用 26 分钟反例修订计划 |
| [/goal 与目标控制](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.2.2-rc.5/packages/goal/command-goal/README.zh.md) | 实操 | 实操 | [DS-04](../../docs/dsh/DS-04-计划和目标.md) | 逐分核对 91 组输入并辨认停止状态 |
| [项目技能与显式调用](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.2.2-rc.5/packages/skill/skill-filesystem/README.zh.md) | 实操 | 实操 | [DS-05](../../docs/dsh/DS-05-项目技能和校对.md) | 用原海报、纠错稿和去掉耳机承诺的版本检查误报 |
| [子代理委派](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.2.2-rc.5/packages/subagent/tool-subagent/README.zh.md) | 实操 | 实操 | [DS-06](../../docs/dsh/DS-06-团队与工作流.md) | 两名助手分别查签发记录和排片时长，再核对末场能否在 14:40 前结束 |
| [团队共享任务板](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.2.2-rc.5/packages/team/tool-agent-team/README.zh.md) | 实操 | 实操 | [DS-06](../../docs/dsh/DS-06-团队与工作流.md) | 甲乙同时核查，丙等待前置结果 |
| [多文件工作流](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.2.2-rc.5/packages/workflow/tool-workflow/README.zh.md) | 提及 | 实操 | [DS-11](../../docs/dsh/DS-11-周报与后台任务.md) | 三份回执独立跑，合并时找重复与漏项 |
| [会话内提醒](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.2.2-rc.5/docs/user/guide/schedule.zh.md) | 实操 | 实操 | [DS-07](../../docs/dsh/DS-07-定时提醒和交接.md) | 核对投递、实际读取和 B 批次的更新 |
| [GitHub 评审会话](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.2.2-rc.5/docs/user/guide/github-review.zh.md) | 实操 | 实操 | [DS-08](../../docs/dsh/DS-08-GitHub评审事件.md) | 离线改 J3，验证四行命中、三个不同的投递编号 |
| [文件、文件夹与会话引用](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.2.2-rc.5/packages/client/ui-reference/README.zh.md) | 缺失 | 实操 | [DS-09](../../docs/dsh/DS-09-会话引用与历史导入.md) | 按图标区分文件和会话，Tab 进入目录 |
| [会话快照与截断](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.2.2-rc.5/packages/context/session-reference/README.zh.md) | 缺失 | 实操 | [DS-09](../../docs/dsh/DS-09-会话引用与历史导入.md) | 补充雨燕 27 后，比较新旧引用 |
| [/permission 与新会话默认值](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.2.2-rc.5/packages/client/ui-permission-presets/README.zh.md) | 缺失 | 实操 | [DS-09](../../docs/dsh/DS-09-会话引用与历史导入.md) | 先只读，下一课仅对练习副本开放写入 |
| [/compact 历史摘要](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.2.2-rc.5/packages/compaction/command-compact/README.zh.md) | 缺失 | 实操 | [DS-09](../../docs/dsh/DS-09-会话引用与历史导入.md) | 空闲时压缩再用 R2 查 15:10 的含义 |
| [旧版 ZIP 导入](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.2.2-rc.5/packages/experimental/deepseek-chat-import/README.zh.md) | 缺失 | 受限 | [DS-09](../../docs/dsh/DS-09-会话引用与历史导入.md) | 仅启用实验插件的所有者，取消后也要查已写入记录 |
| [账号导入与聊天模式](https://deepseek-harness.github.io/deepseek-harness/guide/deepseek-chat-import) | 缺失 | 受限 | [DS-09](../../docs/dsh/DS-09-会话引用与历史导入.md) | 核验目标工作区、重复会话、附件和当前分支，不导入私人档案 |
| [办公技能与表格计算](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.2.2-rc.5/packages/skill/skill-office/README.zh.md) | 实操 | 实操 | [DS-10](../../docs/dsh/DS-10-票务季报与办公文件.md) | 调整退款后复核净额、同比和环比 |
| [文档重算、转换和逐页预览](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.2.2-rc.5/packages/document/tool-office/README.zh.md) | 提及 | 实操 | [DS-10](../../docs/dsh/DS-10-票务季报与办公文件.md) | 查看缺少渲染引擎时的降级流程，人工复核页脚和负号 |
| [改动文件与交付卡片](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.2.2-rc.5/packages/client/ui-deliverables/README.zh.md) | 缺失 | 实操 | [DS-10](../../docs/dsh/DS-10-票务季报与办公文件.md) | 核对可编辑文件、PDF 和渲染预览 |
| [程序化工具调用 PTC](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.2.2-rc.5/packages/core/tool-executor-ptc/README.zh.md) | 提及 | 实操 | [DS-11](../../docs/dsh/DS-11-周报与后台任务.md) | 展开 run_code 检查文件名与三组不同结果 |
| [后台任务查看与停止](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.2.2-rc.5/packages/client/ui-jobs/README.zh.md) | 提及 | 实操 | [DS-11](../../docs/dsh/DS-11-周报与后台任务.md) | --demo 分行输出，停止后检查取消记录 |
| [后台工具与增量输出](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.2.2-rc.5/packages/jobs/tool-jobs/README.zh.md) | 缺失 | 实操 | [DS-11](../../docs/dsh/DS-11-周报与后台任务.md) | 用任务编号查状态和前后两次读取 |
| [headless 单次任务与流式输出](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.2.2-rc.5/packages/bundle/headless/README.zh.md) | 缺失 | 实操 | [DS-12](../../docs/dsh/DS-12-命令行与Python接入.md) | 用模拟 JSONL 区分未完成、串单、错答和进程异常 |
| [acp 编辑器接入](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.2.2-rc.5/docs/cli-help.zh.md) | 缺失 | 说明 | [DS-12](../../docs/dsh/DS-12-命令行与Python接入.md) | 通过命令帮助分辨 stdio 客户端 |
| [sdk 与 sdk-minimal 命令](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.2.2-rc.5/docs/cli-help.zh.md) | 缺失 | 说明 | [DS-12](../../docs/dsh/DS-12-命令行与Python接入.md) | 查看两组帮助，检查需要的工具是否随配置提供 |
| [Python SDK](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.2.2-rc.5/docs/user/guide/python-sdk.zh.md) | 缺失 | 受限 | [DS-12](../../docs/dsh/DS-12-命令行与Python接入.md) | 区分工作区和配置目录。两轮算术题更换基数，分别对照 30% 和 21.88% |
| [创建与加载本地插件](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.2.2-rc.5/docs/user/develop/basic/index.zh.md) | 提及 | 实操 | [DS-13](../../docs/dsh/DS-13-插件与工具实战.md) | 仅源码环境，分开检查启动、注册和调用 |
| [自定义工具注册](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.2.2-rc.5/docs/user/develop/basic/tool.zh.md) | 缺失 | 实操 | [DS-13](../../docs/dsh/DS-13-插件与工具实战.md) | 给工具两组标题，核对参数与结果 |
| [插件参数与依赖](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.2.2-rc.5/docs/user/develop/basic/config.zh.md) | 缺失 | 说明 | [DS-13](../../docs/dsh/DS-13-插件与工具实战.md) | 辨认参数约定、实际执行和输出 |
| [打包和安装到指定配置](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.2.2-rc.5/docs/user/develop/basic/publish.zh.md) | 缺失 | 说明 | [DS-13](../../docs/dsh/DS-13-插件与工具实战.md) | 区别启动覆盖文件与持久安装，不做真实发布 |
| [服务约定、提供方与使用方](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.2.2-rc.5/docs/user/develop/practice/index.zh.md) | 缺失 | 说明 | [DS-13](../../docs/dsh/DS-13-插件与工具实战.md) | 更换界面时复用展签测试 |
| [记忆 MCP 的写入和召回](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.2.2-rc.5/docs/user/guide/mcp-memory.zh.md) | 缺失 | 实操 | [DS-13](../../docs/dsh/DS-13-插件与工具实战.md) | 仅限已有隔离测试环境，跨会话验证偏好，另有离线反例 |
| [网络代理排查](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.2.2-rc.5/docs/user/guide/network-proxy.zh.md) | 提及 | 实操 | [DS-14](../../docs/dsh/DS-14-版本升级与环境排查.md) | 区分下载、启动和模型请求的故障位置 |
| [公开部署](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.2.2-rc.5/docs/user/guide/public-deployments.zh.md) | 提及 | 受限 | [DS-14](../../docs/dsh/DS-14-版本升级与环境排查.md) | 区分访问地址和服务可达性，课堂不开放服务 |
| [桌面卸载与数据保留](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.2.2-rc.5/docs/user/guide/desktop-uninstall-cleanup.zh.md) | 缺失 | 说明 | [DS-14](../../docs/dsh/DS-14-版本升级与环境排查.md) | 先查命令来源，区分应用、命令注册和数据 |
| [/feedback 与诊断日志](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.2.2-rc.5/packages/feedback/command-feedback/README.zh.md) | 缺失 | 说明 | [DS-14](../../docs/dsh/DS-14-版本升级与环境排查.md) | 写匿名问题草稿，不在练习中投递 |
| [Web 跨会话消息](https://deepseek-harness.github.io/deepseek-harness/guide/session-control) | 缺失 | 受限 | [DS-14](../../docs/dsh/DS-14-版本升级与环境排查.md) | 默认关闭，模拟收件回执与目标会话结果 |
| [/side 侧栏对话](https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.3.0-rc.1) | 缺失 | 实操 | [DS-14](../../docs/dsh/DS-14-版本升级与环境排查.md) | 实验功能可用时计算新的结束时间，核对原对话 |
| [代码评审页与逐次提交](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.3.0-rc.1/packages/experimental/client-ui-forge/README.zh.md) | 缺失 | 实操 | [DS-08](../../docs/dsh/DS-08-GitHub评审事件.md) | 从概要展开 J2、J3，对照 A 和 B，确认旧评论针对哪次提交 |
| [连接器入口与账号授权](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.3.0-rc.1/packages/experimental/client-ui-connectors/README.zh.md) | 缺失 | 受限 | [DS-14](../../docs/dsh/DS-14-版本升级与环境排查.md) | 通过三份回执区分安装、账号和文档权限 |
| [远程连接和设备配对](https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.3.0-rc.1) | 缺失 | 受限 | [DS-14](../../docs/dsh/DS-14-版本升级与环境排查.md) | 需要可用设备和相应权限，不建立外网连接 |
| [会话面板与环境信息](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.3.0-rc.1/packages/client/ui-session-panel/README.zh.md) | 缺失 | 实操 | [DS-14](../../docs/dsh/DS-14-版本升级与环境排查.md) | 核对会话工作目录和另一个仍在运行的终端目录 |
| [语音输入与语音朗读](https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.3.0-rc.1) | 缺失 | 受限 | [DS-14](../../docs/dsh/DS-14-版本升级与环境排查.md) | 仅限获准的测试材料，复核不同时间和朗读文本 |
| [即时通讯插件](https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.3.0-rc.1) | 缺失 | 受限 | [DS-14](../../docs/dsh/DS-14-版本升级与环境排查.md) | 明确真实收件人和账号授权，本练习不绑定或群发 |
| [Git 仓库插件来源](https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.3.0-rc.1) | 缺失 | 说明 | [DS-14](../../docs/dsh/DS-14-版本升级与环境排查.md) | 核对同名插件的来源和实际加载版本 |
| [/model 及命令菜单](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.2.2-rc.5/packages/client/ui-commands/README.zh.md) | 提及 | 实操 | [DS-15](../../docs/dsh/DS-15-官方案例地图.md) | 打开后核对当前模型，Esc 取消 |
| [SDK 运行配置与恢复模式](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.3.0-rc.1/packages/bundle/sdk-preset/README.zh.md) | 缺失 | 实操 | [DS-12](../../docs/dsh/DS-12-命令行与Python接入.md) | 恢复有、无已记录预设的两条会话，判断是 standard 还是 ptc |
| [搜索与来源交叉验证](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.2.2-rc.5/packages/web/tool-web/README.zh.md) | 缺失 | 实操 | [DS-15](../../docs/dsh/DS-15-官方案例地图.md) | 按版本、标签和日期判断升级条件 |
| [项目说明文件](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.2.2-rc.5/packages/context/agent-instructions/README.zh.md) | 缺失 | 实操 | [DS-15](../../docs/dsh/DS-15-官方案例地图.md) | 用练习 AGENTS.md 做单独对照 |
| [源码启动](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.2.2-rc.5/README.zh.md) | 提及 | 说明 | [DS-15](../../docs/dsh/DS-15-官方案例地图.md) | 检查构建和 pnpm 路线，与 npx 开箱运行分开 |
| [配置检查与 plugin 命令](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.2.2-rc.5/docs/cli-help.zh.md) | 提及 | 说明 | [DS-15](../../docs/dsh/DS-15-官方案例地图.md) | 区分默认配置、组合结果和安装位置 |
| [账号登录与 API 提供方](https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.3.0-rc.1) | 提及 | 说明 | [DS-01](../../docs/dsh/DS-01-启动与配置.md) | 核对实际选择的授权入口，避免给错误的提供方重复填密钥 |
| [新会话默认模型与旧会话选择](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.3.0-rc.1/docs/user/guide/providers.zh.md) | 提及 | 实操 | [DS-01](../../docs/dsh/DS-01-启动与配置.md) | 对照空白会话和发过请求的会话，查名称是否相同 |
| [文件搜索的部分结果和显示上限](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.3.0-rc.1/packages/fs/tool-fs-search/README.zh.md) | 缺失 | 实操 | [DS-02](../../docs/dsh/DS-02-文件审查与验证.md) | 把搜不到、目录不可读和结果被省略分开，不能据此给海报判定最终状态 |
| [重试请求与本轮可用工具](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.3.0-rc.1/packages/client/ui-trajectory/README.zh.md) | 缺失 | 实操 | [DS-03](../../docs/dsh/DS-03-轨迹与插件.md) | 请求重试恢复后仍要查工具是否可用、命令是否已获准并返回结果 |
| [补丁编辑与变更卡片缺失](https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.3.0-rc.1) | 缺失 | 实操 | [DS-04](../../docs/dsh/DS-04-计划和目标.md) | 核对文件内容和七项测试，再判断卡片缺失是否掩盖了真实改动 |
| [子智能体并发占用与成员清单](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.3.0-rc.1/packages/subagent/tool-subagent-control/README.zh.md) | 缺失 | 实操 | [DS-06](../../docs/dsh/DS-06-团队与工作流.md) | 读懂 running、limit 和 agents，区分占用名额和业务依赖 |
| [时间线与阻塞原因](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.3.0-rc.1/packages/experimental/timeline/README.zh.md) | 缺失 | 受限 | [DS-06](../../docs/dsh/DS-06-团队与工作流.md) | 从输入框上方的进度栏检查改稿任务为什么还在等 |
| [待办整表更新与过期提醒](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.3.0-rc.1/packages/todo/tool-todo/README.zh.md) | 缺失 | 实操 | [DS-07](../../docs/dsh/DS-07-定时提醒和交接.md) | 用两张更换回执检查待办，区分固定时刻提醒和进度提醒 |
| [GitLab 合并请求](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.3.0-rc.1/packages/experimental/forge-gitlab/README.zh.md) | 缺失 | 受限 | [DS-08](../../docs/dsh/DS-08-GitHub评审事件.md) | 区分最新提交的流水线与未解决的讨论，依赖宿主 glab 登录 |
| [已读、未读与会话结果](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.3.0-rc.1/packages/client/ui-session-status/README.zh.md) | 缺失 | 实操 | [DS-09](../../docs/dsh/DS-09-会话引用与历史导入.md) | 三条提醒分别完成、失败和取消，最多一条可以交付 |
| [跨工作区查询会话目录](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.3.0-rc.1/packages/session-query/tool-session-list/README.zh.md) | 缺失 | 受限 | [DS-09](../../docs/dsh/DS-09-会话引用与历史导入.md) | 按工作区编号定位已归档对话，再核对正文 |
| [SQLite 会话存储与导入](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.3.0-rc.1/packages/session/session-persistence-sqlite/README.zh.md) | 缺失 | 说明 | [DS-09](../../docs/dsh/DS-09-会话引用与历史导入.md) | 同一会话在源日志和新数据库里都存在时按编号复核 |
| [Liveshare 会话分享](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.3.0-rc.1/packages/experimental/liveshare/README.zh.md) | 缺失 | 受限 | [DS-09](../../docs/dsh/DS-09-会话引用与历史导入.md) | 判断仅查看能否满足禁止上传附件的交接要求 |
| [统一办公技能与临时文件交付](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.3.0-rc.1/packages/document/tool-document/README.zh.md) | 缺失 | 实操 | [DS-10](../../docs/dsh/DS-10-票务季报与办公文件.md) | 区分渲染图片和重算后的临时工作簿，再打开最终副本查 D2 |
| [右侧文档预览与重新载入](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.3.0-rc.1/packages/client/ui-sidebar-documentpreview/README.zh.md) | 缺失 | 实操 | [DS-10](../../docs/dsh/DS-10-票务季报与办公文件.md) | 改回退款额后对照预览路径、重载结果和磁盘文件 |
| [侧栏终端与进程状态](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.3.0-rc.1/packages/client/ui-sidebar-terminal/README.zh.md) | 缺失 | 实操 | [DS-11](../../docs/dsh/DS-11-周报与后台任务.md) | 用约 15 秒的演示观察折叠侧栏后是否继续输出 |
| [助手的持久终端](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.3.0-rc.1/packages/experimental/tool-terminal/README.zh.md) | 缺失 | 实操 | [DS-11](../../docs/dsh/DS-11-周报与后台任务.md) | 通过 process.cwd() 检查切换会话目录后原终端是否仍在旧目录 |
| [Node 程序调用之间的变量保留](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.3.0-rc.1/packages/ptc-runtime/ptc-runtime-node/README.zh.md) | 缺失 | 实操 | [DS-11](../../docs/dsh/DS-11-周报与后台任务.md) | 切换两份表后检查 K03 时刻，排除复用旧数组 |
| [重启后的会话续跑](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.3.0-rc.1/packages/experimental/session-auto-resume/README.zh.md) | 缺失 | 受限 | [DS-11](../../docs/dsh/DS-11-周报与后台任务.md) | 根据 K03 的原始时刻恢复周报，区分重启、反复崩溃和主动停止 |
| [Python SDK 单次提问时区](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.3.0-rc.1/python/sdk/src/deepseek_harness/client.py) | 缺失 | 实操 | [DS-12](../../docs/dsh/DS-12-命令行与Python接入.md) | 换算北京 17:00 与 UTC 09:00，区分提示时区与 CSV 原始值 |
| [Python SDK 恢复时覆盖权限](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.3.0-rc.1/python/sdk/src/deepseek_harness/client.py) | 缺失 | 说明 | [DS-12](../../docs/dsh/DS-12-命令行与Python接入.md) | 核对恢复会话的 permission_mode 与原有写入策略 |
| [LSP 代码定义和引用](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.3.0-rc.1/packages/lsp/tool-lsp/README.zh.md) | 缺失 | 受限 | [DS-13](../../docs/dsh/DS-13-插件与工具实战.md) | 在 card.mts 从 K02 找到定义和三处调用，避免只改一个样本 |
| [升级插件兼容性检查](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.3.0-rc.1/packages/preset/agent-preset/skills/dsh-upgrade-plugin/SKILL.md) | 缺失 | 实操 | [DS-13](../../docs/dsh/DS-13-插件与工具实战.md) | 用相同未运行状态、两种启动记录区分关闭与版本拒绝 |
| [Cordis 运行中接口查询](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.3.0-rc.1/packages/extensions/tool-cordis/README.zh.md) | 缺失 | 受限 | [DS-13](../../docs/dsh/DS-13-插件与工具实战.md) | 先发现接口目录，再排除浏览器页面未连接的情况 |
| [飞书连接器](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.3.0-rc.1/packages/connector/feishu/README.zh.md) | 缺失 | 受限 | [DS-14](../../docs/dsh/DS-14-版本升级与环境排查.md) | R2 可读，R1 不可读时保留未知时长 |
| [腾讯会议连接器](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.3.0-rc.1/packages/connector/tencent-meeting/README.zh.md) | 缺失 | 受限 | [DS-14](../../docs/dsh/DS-14-版本升级与环境排查.md) | 会议室开放、签到与开场分开记录 |
| [企业微信连接器](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.3.0-rc.1/packages/connector/wecom/README.zh.md) | 缺失 | 受限 | [DS-14](../../docs/dsh/DS-14-版本升级与环境排查.md) | 识别共用终端中机器人身份不符的风险 |
| [钉钉连接器](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.3.0-rc.1/packages/connector/dingtalk/README.zh.md) | 缺失 | 受限 | [DS-14](../../docs/dsh/DS-14-版本升级与环境排查.md) | 区分登录的组织和管理员是否已开放 CLI |
| [Linear连接器](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.3.0-rc.1/packages/connector/linear/README.zh.md) | 缺失 | 受限 | [DS-14](../../docs/dsh/DS-14-版本升级与环境排查.md) | 任务关闭后仍需复核实际成品 |
| [Notion连接器](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.3.0-rc.1/packages/connector/notion/README.zh.md) | 缺失 | 受限 | [DS-14](../../docs/dsh/DS-14-版本升级与环境排查.md) | 同名议程要核对页面身份和签发版本 |
| [腾讯文档连接器](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.3.0-rc.1/packages/connector/tencent-docs/README.zh.md) | 缺失 | 受限 | [DS-14](../../docs/dsh/DS-14-版本升级与环境排查.md) | 用 R2 校正表头含义不清的 15:10 |
| [从其他工具导入自定义 MCP](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.3.0-rc.1/packages/experimental/client-ui-connectors/README.zh.md) | 缺失 | 说明 | [DS-14](../../docs/dsh/DS-14-版本升级与环境排查.md) | 关闭标签页后仍要单独核对服务器配置 |
| [聊天机器人的会话命令](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.3.0-rc.1/packages/experimental/im-session-commands/README.zh.md) | 缺失 | 受限 | [DS-14](../../docs/dsh/DS-14-版本升级与环境排查.md) | 从查询、停止本轮、重置上下文中选择合适的动作 |
| [进入已有 Git 工作树](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.3.0-rc.1/packages/experimental/tool-worktree/README.zh.md) | 缺失 | 受限 | [DS-14](../../docs/dsh/DS-14-版本升级与环境排查.md) | 对比两份练习目录的根路径、改动和 K02 输出 |
| [侧栏浏览器](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.3.0-rc.1/packages/client/ui-sidebar-browser/README.zh.md) | 缺失 | 受限 | [DS-15](../../docs/dsh/DS-15-官方案例地图.md) | 比较本地周报和已发布页面是否用了同一份 K03 记录 |
| [Windows 窗口选择与观察](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.3.0-rc.1/packages/experimental/cua-windows/README.zh.md) | 缺失 | 受限 | [DS-15](../../docs/dsh/DS-15-官方案例地图.md) | 区分同一个应用内两份标题和内容不同的周报 |
| [桌面应用投屏预览](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.3.0-rc.1/packages/experimental/app-cast/README.zh.md) | 缺失 | 受限 | [DS-15](../../docs/dsh/DS-15-官方案例地图.md) | 核对浮窗目标并区分隐藏预览和关闭文档 |
| [本地技能目录的更新](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.3.0-rc.1/packages/skill/skill-filesystem/README.zh.md) | 缺失 | 实操 | [DS-05](../../docs/dsh/DS-05-项目技能和校对.md) | 改动练习技能后再次调用，核对新的指令有没有加载 |
| [历史技能指令卡片](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.3.0-rc.1/packages/client/ui-skill/README.zh.md) | 缺失 | 实操 | [DS-05](../../docs/dsh/DS-05-项目技能和校对.md) | 同一张海报用新旧指令各试一次，区分旧记录与新加载结果 |

## 案例

| 官方条目 | v5.11 | 本版 | 课号 | 读到这里可以核对什么 |
|---|---|---|---|---|
| [Web 入门的首次文件任务](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.2.2-rc.5/docs/user/guide/index.zh.md) | 实操 | 实操 | [DS-01](../../docs/dsh/DS-01-启动与配置.md) | 读工作区清单，不凭空回答 |
| [查资料并核对结果](https://www.deepseek.com/zh/harness/) | 实操 | 实操 | [DS-02](../../docs/dsh/DS-02-文件审查与验证.md) | 从六行乱序日志定位真正待重做的图片，DS-15 补联网查证 |
| [先运行、再读取两份材料的轨迹](https://www.deepseek.com/zh/harness/) | 实操 | 实操 | [DS-03](../../docs/dsh/DS-03-轨迹与插件.md) | 对照前后两轮与工具详情，第 15 课补双文件版本 |
| [修复代码并测试](https://www.deepseek.com/zh/harness/) | 实操 | 实操 | [DS-04](../../docs/dsh/DS-04-计划和目标.md) | 七项排片题和两个隐藏边界 |
| [团队任务依赖](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.2.2-rc.5/apps/cli/config/examples/team-mode.yml) | 实操 | 实操 | [DS-06](../../docs/dsh/DS-06-团队与工作流.md) | 用闭馆变更做资料、排片、复核三个分工 |
| [按时检查并比对结果变化](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.2.2-rc.5/docs/user/guide/schedule.zh.md) | 实操 | 实操 | [DS-07](../../docs/dsh/DS-07-定时提醒和交接.md) | 官方定时示例改成导览牌换新，两批结果可复核 |
| [待评审事件的条件路由](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.2.2-rc.5/packages/experimental/webhook-github/examples/github-review/github-ready-review-rule.mjs) | 实操 | 实操 | [DS-08](../../docs/dsh/DS-08-GitHub评审事件.md) | 仿真八条投递，不连接真实仓库 |
| [评审会议议题](https://www.deepseek.com/zh/harness/) | 缺失 | 实操 | [DS-09](../../docs/dsh/DS-09-会话引用与历史导入.md) | 设备答复、更正稿和加场的三个决定 |
| [季度数据汇报幻灯片](https://www.deepseek.com/zh/harness/) | 缺失 | 实操 | [DS-10](../../docs/dsh/DS-10-票务季报与办公文件.md) | 从九条流水到两页演示，逐页核对图例与负号 |
| [销售同比与环比](https://www.deepseek.com/zh/harness/) | 缺失 | 实操 | [DS-10](../../docs/dsh/DS-10-票务季报与办公文件.md) | 净额 390，增长 30% 和 21.88%，零基数另列 |
| [Word 简报与 PDF](https://www.deepseek.com/zh/harness/) | 缺失 | 实操 | [DS-10](../../docs/dsh/DS-10-票务季报与办公文件.md) | 修订四行表格并查旧设备承诺、页脚和分页 |
| [每周五的项目周报](https://www.deepseek.com/zh/harness/) | 缺失 | 实操 | [DS-11](../../docs/dsh/DS-11-周报与后台任务.md) | 分清 17:00 截点和 17:01 期后补报 |
| [PTC 配置示范](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.2.2-rc.5/apps/cli/config/examples/ptc.yml) | 提及 | 实操 | [DS-11](../../docs/dsh/DS-11-周报与后台任务.md) | 用三份回执重算，检查展开的调用 |
| [监督进程与失败恢复](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.2.2-rc.5/packages/bundle/headless/README.zh.md) | 缺失 | 实操 | [DS-12](../../docs/dsh/DS-12-命令行与Python接入.md) | 验证不完整的事件流和上游退出码，不授予额外目录权限 |
| [Python 极简会话](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.2.2-rc.5/python/sdk/examples/minimal.py) | 缺失 | 受限 | [DS-12](../../docs/dsh/DS-12-命令行与Python接入.md) | 隔离环境回答增长率，极简模式没有完整工具 |
| [Python 压缩历史](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.2.2-rc.5/python/sdk/examples/compact.py) | 缺失 | 受限 | [DS-12](../../docs/dsh/DS-12-命令行与Python接入.md) | 检查压缩后是否仍能说出 17:00 |
| [Python 修改会话权限](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.2.2-rc.5/python/sdk/examples/permission.py) | 缺失 | 受限 | [DS-12](../../docs/dsh/DS-12-命令行与Python接入.md) | 区分启动配置和当前只读预设 |
| [Python 计划评审](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.2.2-rc.5/python/sdk/examples/plan.py) | 缺失 | 受限 | [DS-12](../../docs/dsh/DS-12-命令行与Python接入.md) | 用 k 提反馈、d 关闭，不批准执行 |
| [Python 自动目标](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.2.2-rc.5/python/sdk/examples/goal.py) | 缺失 | 受限 | [DS-12](../../docs/dsh/DS-12-命令行与Python接入.md) | 核对 323 与目标终态 |
| [Python 管理插件](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.2.2-rc.5/python/sdk/examples/manage_plugins.py) | 缺失 | 受限 | [DS-12](../../docs/dsh/DS-12-命令行与Python接入.md) | 仅检查额外下载、审批和重启分支 |
| [番茄时钟](https://www.deepseek.com/zh/harness/) | 缺失 | 实操 | [DS-13](../../docs/dsh/DS-13-插件与工具实战.md) | 用 3.2 秒停顿和末秒边界复核核心，面板另验 |
| [TypeScript 标签修剪](https://www.deepseek.com/zh/harness/) | 缺失 | 实操 | [DS-13](../../docs/dsh/DS-13-插件与工具实战.md) | 保留中间空格，空标题按新编号回退 |
| [把问候工具改成展签工具](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.2.2-rc.5/docs/user/develop/basic/tool.zh.md) | 缺失 | 实操 | [DS-13](../../docs/dsh/DS-13-插件与工具实战.md) | 本地源码注册与 K09 新输入 |
| [通过提示配置 MCP 的 ping 测试](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.2.2-rc.5/docs/user/develop/practice/dynamic-cordis.zh.md) | 缺失 | 实操 | [DS-13](../../docs/dsh/DS-13-插件与工具实战.md) | 判断已保存、已应用和真实可用三种结果 |
| [Memorix](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.2.2-rc.5/apps/cli/config/examples/mcp-memory/memorix.cordis.yml) | 缺失 | 受限 | [DS-13](../../docs/dsh/DS-13-插件与工具实战.md) | 已有隔离服务时检查项目范围 |
| [MCP Reference Memory](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.2.2-rc.5/apps/cli/config/examples/mcp-memory/mcp-reference-memory.cordis.yml) | 缺失 | 受限 | [DS-13](../../docs/dsh/DS-13-插件与工具实战.md) | 观察精确词检索与语义检索的区别 |
| [Engram](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.2.2-rc.5/apps/cli/config/examples/mcp-memory/engram.cordis.yml) | 缺失 | 受限 | [DS-13](../../docs/dsh/DS-13-插件与工具实战.md) | 同一存储范围新会话召回，不安装外部程序 |
| [Blast Radius](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.2.2-rc.5/packages/experimental/claude-code-mods/examples/blast-radius/hooks/blast-radius.mjs) | 缺失 | 说明 | [DS-15](../../docs/dsh/DS-15-官方案例地图.md) | 识别变更影响提示，不执行破坏性操作 |
| [Replay Theater](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.2.2-rc.5/packages/experimental/claude-code-mods/examples/replay-theater/hooks/replay-theater.mjs) | 缺失 | 说明 | [DS-15](../../docs/dsh/DS-15-官方案例地图.md) | 分步查看上轮编辑，另跑测试 |
| [Token Weather](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.2.2-rc.5/packages/experimental/claude-code-mods/examples/token-weather/hooks/token-weather.mjs) | 缺失 | 说明 | [DS-15](../../docs/dsh/DS-15-官方案例地图.md) | 辨别上下文占用提示和任务完成度 |
| [macOS 窗口操作示例](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.2.2-rc.5/packages/experimental/cua-macos/examples/macos.cordis.yml) | 缺失 | 受限 | [DS-15](../../docs/dsh/DS-15-官方案例地图.md) | 需要平台权限，不开启桌面控制 |
| [macOS 持久 PTC 示例](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.2.2-rc.5/packages/experimental/cua-macos/examples/persistent-ptc.cordis.yml) | 缺失 | 受限 | [DS-15](../../docs/dsh/DS-15-官方案例地图.md) | 界面可能变化，核对当前窗口 |
| [模型适配层](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.2.2-rc.5/docs/user/develop/practice/llm-adapter.zh.md) | 缺失 | 说明 | [DS-15](../../docs/dsh/DS-15-官方案例地图.md) | 区分提供方配置、协议适配和模型选择 |
| [HTML 页面预览](https://www.deepseek.com/zh/harness/) | 缺失 | 实操 | [DS-15](../../docs/dsh/DS-15-官方案例地图.md) | 生成一页能本地打开的无脚本交接表，核对窄屏和离线显示 |
| [Markdown 与 Python 文件复核](https://www.deepseek.com/zh/harness/) | 缺失 | 实操 | [DS-15](../../docs/dsh/DS-15-官方案例地图.md) | 用三行 Python 确认原件五项中三项通过，误收期后补报会变成六行四项通过 |

[返回教程首页](../../README.md)
