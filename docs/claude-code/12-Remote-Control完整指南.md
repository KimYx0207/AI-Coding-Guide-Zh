# Claude Code Remote Control完整指南：手机、浏览器继续本地会话

> **课程信息**
>
> - **作者**：老金
> - **GitHub**：https://github.com/KimYx0207
> - **公众号**：老金带你玩AI
> - **X（Twitter）**：老金带你玩AI
> - **个人博客**：https://aiking.dev
> - **预计学时**：1-2小时
> - **难度等级**：⭐⭐ 进阶
> - **更新日期**：2026年12月12日
> - **参考版本**：[Claude Code 2.1.346](https://github.com/anthropics/claude-code/releases/tag/v2.1.346)
> - **信息来源**：[Claude Code 官方文档 - Remote Control](https://code.claude.com/docs/en/remote-control)

---

## 本课学习目标

我把 Remote Control 写成辅助协作，而不是远程放飞，是因为移动端接力也必须有边界。

出门前我最怕遇到这种情况，电脑上的测试跑了一半，到了手机上却只看见一段对话。到底该等，还是该再跑一次？学完这一章，我们就能从目录、命令和输出判断任务在哪里运行。

完成本课后，你将能：

1. 理解 Remote Control 和 Claude Code on the Web 的区别
2. 正确启动 Remote Control 的三种模式
3. 从手机、平板或浏览器继续本地 Claude Code 会话
4. 理解并发模式、worktree、sandbox 与权限边界
5. 解决 Team / Enterprise 下最常见的启用问题

---

## 1. 先说结论


在电脑里打开 Claude Code，手机上用同一个账号接着聊，它就能继续处理电脑里的文件。你可以把 `claude.ai/code` 或 Claude 手机应用当成本地会话的另一个窗口。

核心特点：

- **会话继续在你的机器上跑**
- **本地文件系统、MCP、配置仍然可用**
- **手机 / 浏览器 / 终端可以同时连同一会话**
- **适合中途离开工位但不想中断当前任务**

![手机把请求发到原电脑的 Claude Code 会话，测试在原目录运行，手机接收输出](../../images/claude-code/12-remote.png)

比如你在手机上说“再运行一遍测试”，真正启动 Node.js 的仍然是电脑。电脑休眠以后，手机上即使能看见旧消息，也不能据此判断命令已经跑完。

---

## 2. 它和 Claude Code on the Web 有什么区别

这是最容易混淆的一点。

| 功能 | Remote Control | Claude Code on the Web |
|------|----------------|------------------------|
| 运行位置 | 你的本地机器 | Anthropic 云端 |
| 文件系统 | 本地真实项目 | 云端克隆 / 沙箱 |
| MCP / 本地工具 | 可直接复用本地环境 | 取决于云端环境 |
| 是否能离开终端继续 | 可以 | 可以，但其实是另一种会话形态 |
| 典型场景 | 我已在本地做了一半，想在手机上继续 | 我想远程开一个新的云端任务 |

如果你已经在终端里干了一半活，想躺沙发继续看、继续发指令，用 **Remote Control**。

如果你想新开一个云端任务，不依赖本地运行环境，用 **Claude Code on the Web**。

---

## 3. 使用前提

先看[官方使用条件](https://code.claude.com/docs/en/remote-control)。这一步经常能省下不少排错时间。

- Pro、Max、Ultra、Team 和 Enterprise 订阅可以使用。请通过 claude.ai 登录。只有 API Key 时不能启用 Remote Control。
- Team 和 Enterprise 需要组织所有者打开远控开关。使用自定义角色时，请同时核对云会话和 Claude Code 远控权限。
- 使用 Amazon Bedrock、Google Cloud Agent Platform、Microsoft Foundry 或企业 Claude apps gateway 时不支持。配置了指向其他主机的 `ANTHROPIC_BASE_URL` 也会影响连接。使用公司设备时先问管理员，不要为了连上手机就改掉网关。

### 3.1 推荐先检查这三件事

1. 在本机终端运行 `claude --version` 和 `claude auth status`，核对版本和登录方式。
2. 在自己的项目目录里启动 `claude`。需要换账号时，在会话里用 `/login`。确认工作目录可信，再接受信任提示。
3. 用同一账号登录手机应用或浏览器。打开会话后先查看工作目录，确认没有连到另一个同名项目。

---

## 4. 三种启动方式


## 4.1 方式一：独立服务器模式

这是最纯粹的 Remote Control 方式。

```bash
claude remote-control
```

它会：

- 在当前终端进入 server mode
- 显示一个会话 URL
- 可以按空格显示二维码
- 等待你从别的设备连接

适合：

- 本地不需要继续敲终端
- 就想把这个会话“挂出来”

### 常用参数

```bash
claude remote-control --name "My Project"
```

```bash
claude remote-control --verbose
```

从 [2.1.321](https://github.com/anthropics/claude-code/releases/tag/v2.1.321) 起，服务模式支持在 `remote-control` 子命令后指定 JSON 设置文件。例如，把下面的内容保存为练习目录的 `remote-settings.json`。

```json
{
  "sandbox": {
    "enabled": true
  }
}
```

```bash
claude remote-control --settings ./remote-settings.json
```

参数接收的是文件路径。文件内容改变后，需要重启服务才能继续创建新会话。此例请求启用 Bash 沙盒，具体能否生效还要核对[平台与依赖要求](https://code.claude.com/docs/en/sandboxing)。手机端的操作也受主机权限限制，别为了减少确认就放宽整个项目的权限。

```bash
claude remote-control --spawn worktree
```

这些参数里最值得理解的是：

- `--name`：远端会话标题
- `--spawn same-dir|worktree|session` 决定并发会话如何创建。没有保存其他偏好时，默认使用 `same-dir`。
- `sandbox.enabled` 设置：控制服务器创建的会话是否启用 Bash 沙箱；按上方说明写入设置文件
- `--capacity <N>`：最多允许多少个并发会话


---

## 4.2 方式二：本地交互会话 + Remote Control

如果你既想保留终端交互，也想让手机或浏览器接入，用这个：

```bash
claude --remote-control
```

或者：

```bash
claude --rc
```

它和 `claude remote-control` 的区别是：

- 你还能继续在本地终端里正常聊天
- 同时又能从远端设备控制同一个会话

---

## 4.3 方式三：在已运行会话里临时开启

如果你已经在 Claude Code 里工作了，不想重启：

```text
/remote-control
```

也可以直接命名：

```text
/remote-control Auth Fix Session
```

这会把当前会话历史一起带过去，并展示：

- 会话 URL
- QR 码

适合：

- 正在做一半才决定“我要换设备继续”

---

## 5. 怎么从别的设备连接


Remote Control 启动后，官方支持三种常见连接方式：

1. **直接打开终端里显示的 URL**
2. **扫 QR 码**
3. **在 `claude.ai/code` 或手机 App 的会话列表中找到它**

手机连上后，先试试给刚才的会话发这条消息。

```text
先不要改文件。告诉我当前工作目录的最后一级名称，
以及上次运行的测试命令和结果。找不到执行记录就说没有记录，不要猜。
```

从 [2.1.339](https://github.com/anthropics/claude-code/releases/tag/v2.1.339) 起，运行中的命令可以通过 **View live output** 查看实时输出。看到命令还在跑时先查进度，避免在手机上重复启动同一份工作。

### 会话标题来自哪里

官方当前的优先级是：

1. `--name` / `--remote-control` / `/remote-control` 传入的名字
2. `/rename` 设置的名字
3. 最近一条有意义的消息
4. 自动生成的名字

没有手动命名时，自动生成的名字通常带电脑的主机名前缀。想换成自己一眼就能认出来的前缀，可以使用 `--remote-control-session-name-prefix`。

所以如果你想让手机上更容易认出来，最实用的是：

```text
/rename monorepo-auth-fix
```

---

## 6. 并发模式：`same-dir` 还是 `worktree`

如果 Remote Control 会衍生出多个并发会话，你要先选好隔离方式。

### `same-dir`

- 所有会话都在同一目录工作
- 配置简单
- 但容易互相改同一批文件

### `worktree`

- 需要 Git 仓库，或者配置能创建独立工作目录的 `WorktreeCreate` 钩子。
- 按需新增的会话各有一份工作树。要注意，服务启动时默认预建的第一个会话仍在原目录。若希望等远程请求来了再建会话，可以加 `--no-create-session-in-dir`。

只是换到手机上继续之前的工作，通常不用再开一份工作树。两个会话要并行修改同一份代码时，再考虑隔开目录。

### `session`

- 这是单会话模式：服务器只服务一个会话，并拒绝额外连接
- 必须在启动时选择，不能与 `--capacity` 一起使用
- 它不提供多个会话的文件隔离；需要并行隔离时选择 `worktree`

### 运行时切换

例如，在练习仓库里启动最多两个并行任务的服务。

```bash
claude remote-control --spawn worktree --capacity 2
```

服务运行时，可用 `w` 切换共享目录和独立工作树模式。这个选择会保存给当前项目。下次启动时，留意 `Spawn mode` 一行是否显示 `saved for this folder`。切换前后都要确认当前任务实际使用的路径，已有工作不会因为你切换选项就自动合并。

---

## 7. 远端可用命令 vs 仅本地命令

不是所有 Claude Code 命令都能在远端界面执行。官方当前清单：

**远端可用**（手机 / 浏览器可用，部分要带参数）：

- 文本与上下文：`/compact`、`/clear`、`/context`、`/usage`、`/exit`、`/usage-credits`、`/recap`、`/autocompact`。
- 模型与显示：`/model sonnet`、`/effort high`、`/fast off`、`/color <值>`、`/rename <名字>`。
- `/advisor <模型|off>` 只改本次会话；`/output-style [name]` 可列出并选择内置风格，自定义风格先在本地选择。
- `/focus [on|off]` 从 v2.1.281 起远程可用，只改当前会话。
- `/reload-plugins` 需要会话由交互终端托管；没有交互终端的会话会拒绝。
- `/config` 在手机端可列出可设置的键，或用 `key=value` 设置；网页端打开 Claude Code 设置页，并忽略命令后的文本。

`/usage-credits` 在远端会返回账单入口；Team / Enterprise 向管理员请求额度的确认仍需本地交互终端。功能清单以[官方 Remote Control 限制](https://code.claude.com/docs/en/remote-control#limitations)为准。

**仅本地**（必须在终端操作）：

`/plugin`、`/resume` 等只在本地终端运行的命令。`/mcp` 需要单独区分：手机端可返回服务器状态摘要，网页端不带参数会打开 claude.ai connectors 目录；`/mcp reconnect`、`enable`、`disable` 子命令在两端均可用

这意味着你不能在手机上装插件或恢复旧会话，但日常的上下文管理和监控都能远程完成。

---

## 8. Sandbox、权限和安全边界

Remote Control 的一个关键误区是：

> 远端只是入口，真正执行操作的还是你本地机器。

所以安全问题本质上仍是**本地 Claude Code 权限问题**。

### 8.1 官方口径下要注意的点

- Remote Control 仍继承本地会话的文件、工具和 MCP 能力
- 允许谁连入，比“界面在哪”更重要
- 如果本地会话权限很宽，远端也会继承

### 8.2 传输安全

官方当前的安全架构：

- 所有流量走 **HTTPS/TLS**，经由 Anthropic API 中转
- 你的机器**不会打开任何入站端口**
- 使用**多个短期、单一用途、独立过期**的凭据

### 8.3 建议做法

- 涉及高风险仓库时，优先配合 sandbox
- 高风险任务不要顺手开 `bypassPermissions`
- 给 Remote Control 会话显式命名，避免误连错会话

---

## 9. Team / Enterprise 常见阻塞

Team 和 Enterprise 下，Remote Control 默认可能是关闭的。

你可能看到这类报错：

- Remote Control requires a claude.ai subscription
- Remote Control is disabled by your organization’s policy
- Unable to determine your organization for Remote Control eligibility
- Remote Control requires a full-scope login token
- Remote Control is not yet enabled for your account

### 9.1 排查顺序

1. 先确认你不是 API key 登录
2. 再确认管理员已经打开 Claude Code 后台里的 Remote Control 开关
3. 确认当前项目已接受 workspace trust
4. 查看是否设置了 `CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC` 或 `CLAUDE_CODE_DISABLE_FEATURE_FLAGS`。这些选项会影响远控。单独关闭遥测时，支持该行为的版本仍可远控，但要求 Trusted Devices 的组织有额外限制，按[官方说明](https://code.claude.com/docs/en/remote-control)核对。
5. 用 `/status` 确认当前登录方式和订阅状态

### 9.2 托管策略：`forceRemoteSettingsRefresh`（v2.1.92）

管理员启用了 `forceRemoteSettingsRefresh` 时，客户端必须先取得远程托管设置才能启动。拉取失败时先查网络、登录和组织下发的配置。参见[这项策略的发布说明](https://github.com/anthropics/claude-code/releases/tag/v2.1.92)。

### 9.3 手机上连不上，先查哪一步？

| 现象 | 先排查什么 |
|---|---|
| 组织策略禁止远控 | 请管理员核对组织开关。企业使用自定义角色时，要同时有云端会话和远控权限。 |
| 切换账号后连接消失 | [2.1.340](https://github.com/anthropics/claude-code/releases/tag/v2.1.340) 起，本机换账号登录时远控会停止。切回正确账号并重新确认连接。 |
| 手机上选错了项目 | 从 2.1.321 起，远端不能把已有会话移到别的目录。回到本机，从正确目录重新开始。 |
| 审批卡住，或终端消息没有显示 | 先确认本机登录仍有效，核对实际执行状态。[2.1.345](https://github.com/anthropics/claude-code/releases/tag/v2.1.345) 和 [2.1.346](https://github.com/anthropics/claude-code/releases/tag/v2.1.346) 修复了部分审批等待和重新打开对话时丢消息的问题。 |
| 手机端缺少某条命令 | 用远端菜单检查支持范围。涉及本地插件和恢复旧会话的操作回到终端，详见[远端限制](https://code.claude.com/docs/en/remote-control#limitations)。 |

如果只是想让手机在任务有进展时提醒你，可以检查下面几项。

1. 手机安装 Claude App（iOS / Android）
2. 在 Claude Code 中执行 `/config`
3. 启用 "Push when Claude decides"
4. 确保手机和 CLI 使用同一账号

推送不一定每轮都有。想确定任务是否结束，回到对应的会话看最后一条命令和实际输出。

---

## 10. 典型使用场景

## 场景 1：离开工位继续盯一个长任务

你在终端里：

```bash
claude --remote-control "deploy-watch"
```

然后去手机上继续：

- 看 Claude 跑到哪一步
- 补一句新的指令
- 在沙发上继续盯结果

## 场景 2：本地项目必须在线，但你要换设备

比如：

- 本地已有浏览器登录态
- 本地挂着 MCP
- 本地项目环境复杂

这时用 Web 新开会话就会丢环境，用 Remote Control 就不会。

---

## 11. 常见问题

### Q1：Remote Control 会把我的代码上传到云端吗？

执行和文件访问仍在本地，不会把项目迁移到云端沙箱。但远控连接期间，对话记录会存储在 Anthropic 服务器上，其中包含你的消息、Claude 回复和工具活动，用来同步设备与恢复连接。不要把“本地执行”理解为“相关内容不会发往云端”。

### Q2：API key 登录能用吗？

不能。当前官方要求是 `claude.ai` 登录。

### Q3：Remote Control 和 `/mobile` 是什么关系？

`/mobile` 只是帮助你下载 Claude 手机 App；真正开启远程接管的是 `/remote-control` 或对应 CLI 入口。

### Q4：我已经在会话里了，还能临时开吗？

可以，直接：

```text
/remote-control
```

### Q5：它能替代 Cloud / Desktop scheduled tasks 吗？

不能。Remote Control 适合"继续一个正在运行的本地会话"，不是长期持久调度系统。

### Q6：Ultraplan 模式下能用 Remote Control 吗？

`/ultraplan` 已在 v2.1.222 移除。现在可先用 `/plan` 制定计划，再继续远程接力；如果额外调用第三方工作流 Skill，要单独检查它是否会启动云任务、改变会话或访问其他工具，不能笼统保证所有 Skill 都与 Remote Control 兼容。

### Q7：网络不稳定会怎样？

电脑没有休眠、只是断了网时，独立服务模式通常会重试约 10 分钟，随后退出。交互会话则可以先在本机继续工作，终端没有提示远控失败时通常会自行重连。如果已经出现失败提示，等网络恢复后再用 `/remote-control` 连接。

还有一种容易误判的情况。切换网络后若收到 HTTP 403，已连接的交互会话只会就这类拒绝重试约 3 分钟。此时要按提示查网络和账号，别一直等满 10 分钟。[官方列出的连接限制](https://code.claude.com/docs/en/remote-control#limitations)

### Q8：能同时开多个 Remote Control 会话吗？

在 server mode（`claude remote-control`）下可以，受 `--capacity` 限制（默认 32）。但在交互模式（`claude --remote-control`）下，**每个交互进程只能有一个 remote session**。

---

## 12. 实用速查

```bash
# 独立 server mode
claude remote-control

# 交互模式直接开 Remote Control
claude --remote-control

# 交互中临时开启
/remote-control

# 给会话命名
/remote-control release-monitor

# v2.1.92+：默认会话名带 hostname 前缀；可用 --remote-control-session-name-prefix 覆盖（参数挂载在哪个子命令上以 claude --help 为准）

# 所有会话自动开启 Remote Control（在 /config 中设置）
/config

# 查看登录状态和订阅信息
/status

# 手机 App 下载二维码
/mobile
```

---

## 13. 下一步建议

- 想把外部消息直接推到会话中：继续看 [Channels与计划任务完整指南](./13-Channels与计划任务完整指南.md)
- 想理解模型切换、1M context 和 `opusplan`：继续看 [安装指南中的模型配置章节](./01-Claude-Code完整安装指南.md#第十部分模型配置安装后的进阶配置)
