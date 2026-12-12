# Claude Code Channels与计划任务完整指南：把外部事件推入会话

> **课程信息**
>
> - **作者**：老金
> - **GitHub**：https://github.com/KimYx0207
> - **公众号**：老金带你玩AI
> - **X（Twitter）**：老金带你玩AI
> - **个人博客**：https://aiking.dev
> - **预计学时**：2-3小时
> - **难度等级**：⭐⭐⭐ 进阶
> - **更新日期**：2026年12月12日
> - **参考版本**：[Claude Code 2.1.346](https://github.com/anthropics/claude-code/releases/tag/v2.1.346)
> - **信息来源**：
>   - [Claude Code 官方文档 - Channels](https://code.claude.com/docs/en/channels)
>   - [Claude Code 官方文档 - Scheduled tasks](https://code.claude.com/docs/en/scheduled-tasks)
>   - [GitHub Releases v2.1.128+](https://github.com/anthropics/claude-code/releases)

---

## 本课学习目标

我在讲计划任务时，喜欢先问两句。等的是什么消息？消息一到，谁负责处理？这两句没说清楚，电脑每隔五分钟替你查一遍，最后照样不知道事情办完没有。

完成本课后，你将能：

1. 理解 Channels、Remote Control、MCP、Cloud Tasks 之间的区别
2. 正确安装并启用官方 channel plugin
3. 用 `--channels` 把 Telegram / Discord / iMessage / fakechat 推入当前会话
4. 正确使用 `/schedule`、`/loop`、`CronCreate / CronList / CronDelete`
5. 判断该等外部系统主动发消息，还是让 Claude 定时去查

---

## 1. 先说结论

Channels 和计划任务，解决的是两类不同问题：

- **Channels**：外部事件主动推给 Claude
- **计划任务**：Claude 按时间轮询或提醒

如果你只记一句话：

> 有事件就用 Channels，没有事件源才考虑 `/loop` 或 `/schedule`。

---

## 2. Channels 是什么


官方当前定义里，Channels 是：

> 通过 MCP server 把消息、提醒、Webhook 直接推入你已经打开的 Claude Code 会话。

它不是新开云端会话，也不是轮询。

它的核心价值是：

- CI 失败了，直接把结果推进当前会话
- Telegram / Discord / iMessage 上给 Claude 发消息
- 你不在终端前时，也能让外部事件进到当前 session

### 2.1 当前官方状态

- **research preview**
- 需要 **Claude Code v2.1.80+**
- 支持 **claude.ai 登录或 Claude Console API key 认证**；不支持 Bedrock、Google Cloud Agent Platform 和 Foundry
- Team / Enterprise 以及托管 Console 组织需要管理员显式启用

**v2.1.128 变更**：`--channels` 现在也支持 **Console auth（API key）登录**，不再仅限 claude.ai 登录。如果你之前因为 API key 模式无法使用 Channels，可以重新尝试。

---

## 3. Channels、Remote Control、普通 MCP 的区别

| 功能 | 解决什么问题 | 最适合场景 |
|------|--------------|------------|
| Channels | 外部事件主动推进来 | CI、聊天桥、Webhook |
| Remote Control | 你自己从别的设备继续控制会话 | 手机继续本地会话 |
| 普通 MCP | Claude 在任务中主动调用外部工具 | 按需查数据 / 操作系统 |
| `/loop` / `Cron*` | 按时间轮询或提醒 | 没有事件推送源时 |

一个特别重要的判断标准：

- **外部系统会主动发事件**：优先 Channels
- **只能自己定时检查**：才用 `/loop`

---

## 4. 开始前准备

先把登录方式分开看。Channels 可以用 claude.ai 登录，也可以用 Claude Console 的 API Key。能接收频道消息，不代表同时获得了 Remote Control 或云端 `/schedule` 的使用权限。

### 4.1 基础条件

- 安装 Claude Code 并完成认证。Channels 仍是研究预览，Amazon Bedrock、Google Cloud Agent Platform 和 Microsoft Foundry 不支持。Team、Enterprise 的管理员还要先启用这项功能，参见[官方使用条件](https://code.claude.com/docs/en/channels)。
- 能看到 `/plugin`
- 若要跑官方 channel plugin，**必须安装 Bun**（所有官方 channel plugin 都依赖 Bun 运行时）

### 4.2 当前官方支持的典型 channel plugin

- Telegram
- Discord
- iMessage
- fakechat（官方 demo）

---

## 5. 最推荐的入门方式：fakechat


如果你第一次接触 Channels，别一上来就配 Telegram。

先用官方 demo `fakechat` 最稳。

### 5.1 安装插件

在 Claude Code 里：

```text
/plugin install fakechat@claude-plugins-official
```

如果提示 marketplace 不存在或未更新，先执行：

```text
/plugin marketplace update claude-plugins-official
```

或：

```text
/plugin marketplace add anthropics/claude-plugins-official
```

### 5.2 启动 channels

退出当前会话后重新启动：

```bash
claude --channels plugin:fakechat@claude-plugins-official
```

如果要同时启动多个 channel，用空格分隔：

```bash
claude --channels plugin:telegram@claude-plugins-official plugin:discord@claude-plugins-official
```

### 5.3 打开本地界面

浏览器打开：

```text
http://localhost:8787
```

给它发一条容易辨认的消息，例如“构建 42 完成”。终端应出现来自 `fakechat` 的事件。再发一句“刚才完成的是哪个编号？”，看它是否能说出 42。只有页面显示发送成功而终端没有收到，就要回头核对启动参数和插件加载状态。

---

## 6. Telegram / Discord / iMessage 的核心模式


它们虽然接法不同，但逻辑一致：

1. 装 plugin
2. 配 token 或权限
3. 用 `--channels` 启动
4. 做 pairing / allowlist
5. 之后该平台的消息会直接推入当前 session

### 6.1 Telegram

官方主路径大致是：

```text
/plugin install telegram@claude-plugins-official
/reload-plugins
/telegram:configure <token>
```

然后重启：

```bash
claude --channels plugin:telegram@claude-plugins-official
```

再做配对：

```text
/telegram:access pair <code>
/telegram:access policy allowlist
```

### 6.2 Discord

同理：

```text
/plugin install discord@claude-plugins-official
/reload-plugins
/discord:configure <token>
```

然后：

```bash
claude --channels plugin:discord@claude-plugins-official
```

最后：

```text
/discord:access pair <code>
/discord:access policy allowlist
```

**Discord Bot 必须开启的权限：**

- **Message Content Intent**（在 Developer Portal 的 Bot 设置中开启）
- View Channels
- Send Messages
- Send Messages in Threads
- Read Message History
- Attach Files
- Add Reactions

### 6.3 iMessage

iMessage 逻辑不同：

- 只支持 macOS
- 直接读本机 Messages 数据库
- 需要 Full Disk Access
- 回复靠 AppleScript

启动方式：

```text
/plugin install imessage@claude-plugins-official
```

```bash
claude --channels plugin:imessage@claude-plugins-official
```

默认给自己发消息即可打通；允许其他联系人则用：

```text
/imessage:access allow +15551234567
```

### 6.4 Token 存储位置

各 channel 的 token 默认存储在：

- Telegram：`~/.claude/channels/telegram/.env`（包含 `TELEGRAM_BOT_TOKEN`）
- Discord：`~/.claude/channels/discord/.env`（包含 `DISCORD_BOT_TOKEN`）

如果你需要迁移配置或排查连接问题，直接检查这些文件。

---

## 7. Channels 的安全边界

官方当前强调的几个点很关键：

### 7.1 allowlist 是核心

所有 approved channel plugin 都有 sender allowlist。

也就是说：

- 不是“谁知道 bot 就能发”
- 而是“只有被允许的 sender 才能推消息进来”

### 7.2 `--channels` 只是本会话启用

即便 `.mcp.json` 里有 server，也不代表它能推送消息。

必须当前会话显式用：

```bash
claude --channels plugin:xxx@marketplace
```

### 7.3 Team / Enterprise 还能再控一层

管理员可以通过：

- `channelsEnabled`
- `allowedChannelPlugins`

控制：

- 组织是否允许 Channels
- 哪些 plugin 可以注册成 channel

另外，如果你在开发自定义 channel plugin，需要加：

```bash
claude --dangerously-load-development-channels plugin:my-channel@my-marketplace
```

该参数绕过 marketplace 验证，仅用于本地开发调试。

### 7.4 Permission Relay：远端审批权限请求

Channels 支持**权限中继**（Permission Relay），但需要所用 channel server 实现并声明 `claude/channel/permission` capability，而且该服务器已通过 `--channels`（开发时可用开发参数）加入本次会话，并通过组织的 Channels 策略。

当工具调用需要审批时，本地终端仍会打开审批框，支持中继的 Channel 可以同时把请求发到手机。按插件提供的请求 ID 和回复格式批准或拒绝；先到达的有效答复会生效，另一侧的审批框随后关闭。只说“同意”或使用错误的请求 ID 不会完成审批。

中继覆盖 Bash、Write、Edit 等工具审批，不覆盖工作区信任或 MCP 服务器同意对话框；后两类仍需在本地终端处理。如果插件没有权限中继能力，会话就会停在终端审批处，不能保证手机消息能解锁它。具体能力与格式见[官方权限中继参考](https://code.claude.com/docs/en/channels-reference#relay-permission-prompts)。

没有权限中继时，还有一个本地配置能避免会话整夜卡在审批框上。v2.1.319 新增 `permissions.denyInsteadOfPrompting`：打开后，本该弹权限确认的调用直接被拒绝，Claude 拿这个结果继续本轮，终端会话和子代理都按这个规则走。无人值守和计划任务场景适合打开它，代价也要清楚：被拒绝的调用不会执行，任务可能因此缺一步，事后要看运行记录确认结果。

```json
{
  "permissions": {
    "denyInsteadOfPrompting": true
  }
}
```

它和 `blockWritesOutsideWorkingDirectories` 管的范围不同：后者只管写文件类工具的落点，工作目录之外一律不写；`denyInsteadOfPrompting` 改的是审批流程本身，凡是本该询问的调用都改为直接拒绝。前者适合长期开着防误写，后者适合没人守着的运行场景。

### 7.5 事件只在会话打开时到达

Channel 只在 Claude Code 会话运行时把事件送进会话。关闭会话后能否补收消息取决于渠道服务器及外部平台的缓冲策略，不能保证补收，也不能一概说消息必然丢失。

如果你需要 always-on 的 Channel 接收：

- 在后台进程中运行 Claude Code
- 或使用持久终端（如 tmux / screen）

---

## 8. 什么时候该用 `/loop`

如果构建系统能主动告诉你结果，就用 Channels 接收消息。如果它只能把结果写进一个文件，又没人负责发通知，才需要定时去读。`/loop` 正适合用来临时盯着这件事。每次检查仍可能消耗模型用量。

### 8.1 最基础用法

没有构建程序也能练习。在空的练习目录新建 `build-status.txt`，先写一行 `42 running`。等第一次检查结束后，手动把它改成 `42 success` 并保存，观察下一次检查会不会报告成功并停止。

请 Claude 先读一次文件，核对编号和当前状态。确认它能读到 `42 running` 后，在会话里输入下面的要求。

```text
/loop 10m 只读 build-status.txt，检查构建 42 的状态。
仍在运行时不通知。成功或失败时报告结果，并取消这项循环。
文件不存在、编号不符或连续两小时没有结果时，也停止并说明原因。
```

让它列出已创建的任务、下次运行时间和停止条件。如果停止时间很重要，另外明确写出具体日期、时间及时区。任务说明里的结束条件需要 Claude 实际执行，不能当成独立计时器。

![构建 42 在两次定时检查之间结束，事件可主动送达，而轮询要等下次读取](../../images/claude-code/13-loop.png)

假设第一次检查时构建还没结束，过了四分钟才成功。用定时查询时，接下来几分钟的安静很正常。等下一次检查读到成功状态，再核实循环已经取消。图里的时间只用来说明两种方式的差别，实际运行可能延后。

### 8.2 `/loop` 不带 prompt 时的默认行为

如果你只打 `/loop` 不带任何参数，Claude 会使用内置的维护提示词，按以下优先级自动工作：

1. **继续未完成的工作**
2. **维护当前 PR**（查看 review comments、CI 失败、merge conflicts）
3. **运行清理**（bug 排查、代码简化）

你也可以自定义默认提示词：在项目目录创建 `.claude/loop.md`，或在用户目录创建 `~/.claude/loop.md`。项目级优先于用户级。修改后下一次迭代自动生效。

### 8.3 它支持几种写法

```text
/loop 30m check the build
/loop check the build every 2 hours
/loop check the build
```

如果你不写间隔且带了自定义 prompt，Claude 会**动态选择间隔**（1 分钟到 1 小时之间），根据观察到的情况自行调整。不带 prompt 的纯 `/loop` 也是动态间隔。

### 8.4 支持单位

- `s`
- `m`
- `h`
- `d`

但底层 cron 只有分钟粒度，所以秒会向上取整到分钟。

### 8.5 还能循环执行另一个命令

```text
/loop 20m /sync-inbox
```

上面的 `/sync-inbox` 只是命令名示例，要先有这个技能。带有 `disable-model-invocation: true` 的技能需要你亲自调用，不能直接交给循环。另从 [2.1.325](https://github.com/anthropics/claude-code/releases/tag/v2.1.325) 起，带有 `allowed-tools` 或 Hook 的技能可能还需审批。第一次先在能看见提示的终端里试一遍。

### 8.6 取消正在等待的 `/loop`

动态间隔的 `/loop` 等待下一次迭代时，按 **Esc** 可以清除待执行的唤醒。固定间隔或直接创建的 cron 任务不受 Esc 影响；让 Claude 列出任务并删除对应 ID，例如“取消部署检查任务”。

### 8.7 `/proactive` 别名

从 v2.1.105 起，`/proactive` 是 `/loop` 的别名，功能完全相同。如果你觉得 "loop" 不够语义化，可以用 `/proactive`。

---

## 9. `/schedule`、`CronCreate`、`CronList`、`CronDelete`

除了 `/loop`，Claude Code 现在还有更底层的 cron 调度能力。

### 9.1 当前官方工具

| 工具 | 作用 |
|------|------|
| `CronCreate` | 创建任务 |
| `CronList` | 列出任务 |
| `CronDelete` | 删除任务 |

计划任务功能（`/loop`、`CronCreate` 等）从 **v2.1.72+** 开始可用，比 Channels（v2.1.80+）更早。

### 9.2 Cron 表达式参考

如果 Claude 直接使用 `CronCreate`，底层走的是标准 cron 表达式：

| 表达式 | 含义 |
|--------|------|
| `*/5 * * * *` | 每 5 分钟 |
| `0 * * * *` | 每小时整点 |
| `0 9 * * *` | 每天早上 9 点 |
| `0 9 * * 1-5` | 周一到周五上午 9 点，不会自动排除法定节假日 |
| `30 14 15 3 *` | 3 月 15 日下午 2:30 |

这里讲的是当前会话的 Cron 工具，时间按运行 Claude Code 的那台机器的本地时区解释。通过远程服务器运行时，先检查那台机器的时区。

### 9.3 `/schedule` 是什么

`/schedule` 是当前用户入口，用来创建、更新、列出和运行 **Cloud scheduled tasks**。

云 routine 的运行时间不等于精确计时器。新建计划默认会放在整点后几分钟；例如希望接近早上9点执行，可以选9:07，整点9:00的任务可能晚几分钟启动。保存后在详情中核对时区、下次运行时间和实际运行记录。这是云 routine 的排队行为，不改变前面本地 `CronCreate` 表达式的含义。

Team / Enterprise 中，如果组织关闭 routines，成员不能新建，已有任务也停止运行。管理员开关在 **Admin settings → Capabilities → Remote sessions**；成员看到被组织禁用时，请管理员核对这个入口。详见[官方 routines 指南](https://code.claude.com/docs/en/routines)及[管理员入口变更](https://github.com/anthropics/claude-code/releases/tag/v2.1.280)。

**云任务暂停后怎么恢复**：先在网页中打开对应 routine 的详情，查看提示和运行记录，再按原因处理。从 v2.1.274 起，GitHub 连接缺失或过期时会跳过运行，并保留最多 72 小时的恢复窗口；在窗口内重新连接 GitHub，任务会自行恢复。超过 72 小时仍未恢复连接，任务会关闭，需要重新连接后再打开详情页顶部的开关。

订阅暂停是另一种情况：routine 会处于 on hold，订阅恢复后仍需要你到详情页把任务重新打开。不能把 GitHub 的恢复窗口套到订阅暂停上，也不要把云 routine 的恢复行为套到本地 `/loop`。恢复后打开运行记录读实际执行结果；绿色状态只说明会话没有基础设施错误，不保证提示词中的任务已经完成。详见[官方仓库连接说明](https://code.claude.com/docs/en/routines#repositories-and-branch-permissions)和[用量与订阅限制](https://code.claude.com/docs/en/routines#usage-and-limits)。

但在**本地 session 里**，Claude 也会借助 `CronCreate / CronList / CronDelete` 做 session-scoped 的计划任务和提醒。

### 9.4 一次性提醒

你甚至不一定非得手打 `/schedule`。

自然语言也可以：

```text
remind me at 3pm to push the release branch
```

```text
in 45 minutes, check whether the integration tests passed
```

---

## 10. 当前本地计划任务的关键限制

官方当前明确写了几个限制，必须知道：

### 10.1 任务是 session-scoped

任务绑定当前会话，只在它运行且空闲时触发。结束进程会停止调度；恢复原会话时，符合条件的 `CronCreate` 任务可以恢复，因此“停了”不等于“所有任务都删除了”。

### 10.2 关掉终端以后会怎样？

如果退出了正在运行的会话，任务就不会继续触发。已经转入后台、进程仍在运行的会话，可以在终端关闭后继续检查。想在重开终端后接着做，先恢复原会话，再按 10.7 节核对任务清单。

### 10.3 Claude 忙的时候不会插队

Claude 正忙时，定时任务会等到空闲再运行。比如它忙了 35 分钟，期间错过三次十分钟检查，空闲后只执行一次。中间发生过又恢复的故障，要查日志才能发现。

### 10.4 循环任务能保留多久？

从 [2.1.330](https://github.com/anthropics/claude-code/releases/tag/v2.1.330) 起，新建的会话内重复计划和 `/loop` 最长运行 **30 天**，前提是会话保持运行。旧版创建的任务仍按 7 天到期。升级后如果找不到旧计划，先恢复原会话并检查 `/tasks`，确认没有重复任务再重建。相关变化见 [2.1.329](https://github.com/anthropics/claude-code/releases/tag/v2.1.329)。

有个细节容易忽略。到期的循环任务会最后触发一次，然后删除。确实要继续时，核对旧任务已经停止，再创建新任务，避免同一份报告收到两次。

### 10.5 退出确认会提示剩余任务（v2.1.113+）

从 **v2.1.113** 起，当你退出会话时，如果还有未完成的计划任务，Claude Code 会显示确认提示并展示倒计时：

- 一次性任务：显示距离触发还有多久
- 循环任务：显示下一次触发时间

想保留计划时请看清退出选项。选择 `Exit and stop tasks` 会停止这些会话任务。

### 10.6 每个会话最多 50 个计划任务

官方当前限制：单个会话最多 50 个计划任务。超过后需要先删除旧的才能创建新的。

### 10.7 `--resume` 不会恢复所有任务

在终端里用 `claude --resume` 选择先前的会话，或用 `claude --continue` 继续最近的一次。恢复以后先让 Claude 列出任务，核对编号再决定要不要重建。

- 通过 `CronCreate` 建立的循环任务，未过期的可以恢复。关机期间漏掉的检查不会逐次补跑。
- 一次性任务只有约定时间还没过去，才有机会恢复。
- 动态间隔的 `/loop`、后台终端命令和监控不会自动重新启动。需要继续时再明确提出请求。

### 10.8 为什么不是准点执行？

为了避免所有人同时访问服务，计划时间和实际执行时间可能有一点偏移。拿前面构建 42 的例子来说，哪怕会话一直空闲，十分钟检查也可能再晚几分钟。

| 创建的任务 | 空闲时可能看见的情况 |
|---|---|
| `/loop 10m` | 比计划时间晚 0 至 5 分钟 |
| 每小时或每天一次 | 最多晚 30 分钟 |
| `/loop 5m` 生成的 `*/5 * * * *` | 这是特例，两次运行相隔约 4 分 45 秒 |
| 整点或半点的一次性任务 | 最多提前 90 秒。动态循环的下一次唤醒也可能碰到这个情况 |

具体规则见[官方时间偏移说明](https://code.claude.com/docs/en/scheduled-tasks#jitter)。这些数字描述调度器的安排，机器休眠、网络中断或会话忙碌还会另外影响结果。

### 10.9 Bedrock / Vertex / Foundry 的版本差异

从 v2.1.248 起，Bedrock、Vertex、Foundry 上的 `/loop` 也支持动态间隔和无 prompt 的默认维护模式，不能再按「固定 10 分钟、不支持动态调整」配置。教程基线已包含此变化；旧客户端请先查本机版本。来源：[官方 changelog](https://code.claude.com/docs/en/changelog)（核查日：2026-09-14）。

### 10.10 禁用调度器

如果你完全不需要计划任务功能：

```bash
CLAUDE_CODE_DISABLE_CRON=1 claude
```

---

## 11. 什么时候该用 Cloud / Desktop scheduled tasks

如果你需要：

- 关掉终端后也继续
- 重启后依然在
- 不依赖当前 session 持续存活

那就别靠 `/loop`。

官方建议：

- 要可靠、无需你机器在线：用 **Cloud scheduled tasks**
- 要跑在本机且跨重启保留任务：用 **Desktop scheduled tasks**；执行时仍需电脑醒着、Desktop 打开且对应环境可用，错过的运行按官方补跑规则处理
- 只是在当前 session 临时盯一件事：用 **`/loop`**

---

## 12. 常见误区

### 误区 1：Channels = Remote Control

不是。

- Remote Control 是你自己远程接管
- Channels 是外部系统把消息推过来

### 误区 2：有 `/loop` 就不用 Channels

不对。

假设构建先失败，自动重试后又成功了。两次检查之间，文件里只留下最后的成功状态。要看见中间那次失败，就让构建系统逐次发事件，或者保留能回查的历史日志。

### 误区 3：计划任务会一直留着

会话停止后，普通会话任务就不会继续执行。新的循环任务最长保留 30 天，早期版本创建的重复计划仍可能按 7 天到期。具体条件见 10.4 和 10.7 节。

---

## 13. 实用速查

```text
/plugin install fakechat@claude-plugins-official
/reload-plugins
```

```bash
claude --channels plugin:fakechat@claude-plugins-official
```

```bash
# 同时启动多个 channel
claude --channels plugin:telegram@claude-plugins-official plugin:discord@claude-plugins-official
```

```text
/loop 5m check if the deployment finished
```

```text
# 动态间隔 /loop 等待时按 Esc；固定间隔任务请让 Claude 删除对应任务
```

```text
what scheduled tasks do I have?
cancel the deploy check job
```

```text
# 自定义 /loop 默认提示词
# 创建 .claude/loop.md 或 ~/.claude/loop.md
```

```bash
# 选择原会话，恢复后用 /tasks 核对哪些计划仍在
claude --resume
```

---

## 14. 下一步建议

- 想跨设备继续本地会话：继续看 [Remote Control完整指南](./12-Remote-Control完整指南.md)
- 想控制模型、1M 上下文和 `opusplan`：继续看 [安装指南中的模型配置章节](./01-Claude-Code完整安装指南.md#第十部分模型配置安装后的进阶配置)
