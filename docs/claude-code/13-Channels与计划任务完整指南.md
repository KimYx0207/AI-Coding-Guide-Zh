# 13 Claude Code Channels 与计划任务，什么时候收消息，什么时候定时查

> 老金 · 公众号「老金带你玩AI」 · 2026-12-12 修订 · [官方文档](https://code.claude.com/docs/en/channels) · [版本记录](https://github.com/anthropics/claude-code/releases/tag/v2.1.330)

构建结束时，你想收到一条结果通知。构建系统能主动发事件，就让 Channels 把它送进当前会话。只能自己打开页面查进度，就用 `/loop` 定期检查。如果你只是想拿手机继续控制电脑上的任务，去看[Remote Control](12-Remote-Control完整指南.md)。

## 先用本机的 fakechat 试一次

Channel 能把外部事件主动送进正在运行的 Claude Code 会话，部分插件还能把回复发回原平台。官方演示插件 fakechat 在本机打开一个聊天页面，无需绑定真实群聊。处理消息时仍会调用模型并消耗额度。

**先查账号，再装插件。** 在 Claude Code 里用 `/status` 核对登录方式。按 [Channels 官方说明](https://code.claude.com/docs/en/channels)，这项预览功能支持 claude.ai 账号和 Claude Console API 密钥。Team、Enterprise 和使用托管设置的 Console 组织需要管理员启用。使用 Amazon Bedrock、Google Cloud Agent Platform 或 Microsoft Foundry 时暂不支持，可以直接看后面的定时检查。

回到系统终端，运行 `claude --version` 和 `bun --version`。官方插件用 Bun 执行脚本。找不到 Bun 时，请先按 [安装说明](https://bun.sh/docs/installation)准备环境。

1. 在会话中打开 `/plugin`，核对官方市场里的 fakechat。确认来源和安装范围后输入下面这条命令。新版会直接按用户范围安装。

```text
/plugin install fakechat@claude-plugins-official
```

2. 如果提示找不到市场，用 `/plugin marketplace add anthropics/claude-plugins-official` 添加。市场已经存在但条目缺失时，用 `/plugin marketplace update claude-plugins-official` 刷新，再试安装。
3. 退出原会话，回到练习目录，从终端启动一个明确允许该来源的会话。

```bash
claude --channels plugin:fakechat@claude-plugins-official
```

4. 打开 [fakechat 本地页面](http://localhost:8787)。如果插件提示使用其他端口，按实际地址打开。发送虚构消息「构建 42 已结束，结果为失败。请在这里回复编号和状态，不执行终端命令」。
5. 先在终端找来源为 `fakechat` 的事件，再回浏览器看回复。收到事件说明消息进来了。浏览器也收到包含“42”和“失败”的回答，才说明两个方向都通了。

终端没有事件，先看启动提示、插件启用状态、端口和组织允许的来源。只有终端收到消息，就看会话是否在等待批准使用 fakechat 的 `reply` 工具。核对来源和回复内容后再决定是否允许。如果打算继续做后面的乱序消息练习，可以保留这条专用会话。否则现在就退出。

## 换成真实消息平台

先看插件说明，使用单独的测试会话，只允许已确认的发送者。平台收到的内容可能来自外部用户，消息里的转账、删除、发送等要求都需要另行核实授权。

| 平台 | 从终端启动 | 接通后检查 |
|---|---|---|
| Telegram | `claude --channels plugin:telegram@claude-plugins-official` | 按插件的配置入口绑定专用机器人，在会话内用 `/telegram:access pair 配对码` 配对，再用 `/telegram:access policy allowlist` 限定允许的发送者。 |
| Discord | `claude --channels plugin:discord@claude-plugins-official` | 核对机器人可访问的频道和消息内容权限，用 `/discord:access pair 配对码` 配对，随后设为 `/discord:access policy allowlist`。 |
| iMessage | `claude --channels plugin:imessage@claude-plugins-official` | 仅适用于 macOS。它会读取本机消息数据库并通过 AppleScript 回复。授权范围较大，先评估是否确实需要。 |

上表的启动命令假设已从官方市场安装并配置对应插件。令牌只放进插件指定的凭据配置，不粘贴到普通对话或提交到仓库。测试时，验证已允许账号能收到消息，也要验证未允许账号的输入不会触发任务。

### 手机能否代替终端审批

Channels 支持**权限中继**（Permission Relay），但需要所用 channel server 实现并声明 `claude/channel/permission` capability，而且该服务器已通过 `--channels`（开发时可用开发参数）加入本次会话，并通过组织的 Channels 策略。

当工具调用需要审批时，本地终端仍会打开审批框，支持中继的 Channel 可以同时把请求发到手机。按插件提供的请求 ID 和回复格式批准或拒绝；先到达的有效答复会生效，另一侧的审批框随后关闭。只说“同意”或使用错误的请求 ID 不会完成审批。

中继覆盖 Bash、Write、Edit 等工具审批，不覆盖工作区信任或 MCP 服务器同意对话框；后两类仍需在本地终端处理。如果插件没有权限中继能力，会话就会停在终端审批处，不能保证手机消息能解锁它。具体能力与格式见[官方权限中继参考](https://code.claude.com/docs/en/channels-reference#relay-permission-prompts)。

如果希望无人值守时遇到需要审批的调用就拒绝，可在专用环境里评估 `permissions.denyInsteadOfPrompting`。它会让本应弹出确认的操作直接失败，后续步骤可能因此缺少输入。`blockWritesOutsideWorkingDirectories` 则针对写文件工具的目标路径，两个设置解决的问题不同。

```json
{
  "permissions": {
    "denyInsteadOfPrompting": true
  }
}
```

## 没有事件来源时，用 /loop 跟进一个任务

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

| 你要做什么 | 怎样操作 |
|---|---|
| 看本次会话有哪些任务 | 使用 `/tasks`，或让 Claude 用 `CronList` 列出任务，核对任务编号。 |
| 每个工作日上午 9 点检查 | 可让 Claude 用 `CronCreate` 创建 `0 9 * * 1-5`。先确认运行环境的时区，普通周一至周五规则不会识别法定假日。 |
| 取消固定间隔任务 | 指定任务编号让 Claude 用 `CronDelete` 取消，再查一次列表。只按 Esc 不会取消固定循环。 |
| 停止动态循环 | 它等待下一次唤醒时，在空输入框按 Esc，查看是否出现取消提示。 |

### 升级后，旧任务和新任务的期限不同

从 [2.1.330](https://github.com/anthropics/claude-code/releases/tag/v2.1.330) 起，新建的会话内重复计划和 `/loop` 最长运行 **30 天**，前提是会话保持运行。旧版创建的任务仍按 7 天到期。升级后如果找不到旧计划，先恢复原会话并检查 `/tasks`，确认没有重复任务再重建。相关变化见 [2.1.329](https://github.com/anthropics/claude-code/releases/tag/v2.1.329)。

定时任务会有时间偏移，当前会话忙碌也可能延后执行。具体时间看创建任务后的下一次运行提示。[2.1.325](https://github.com/anthropics/claude-code/releases/tag/v2.1.325) 起，计划任务调用带有 `allowed-tools` 或 Hook 的技能时可能需要审批。先验证它在预期权限下能够执行，再让它无人值守。

## 什么时候会漏掉一次失败

编辑部每天有几次短片导出。有人说“我每十分钟查一次，目前都是成功，所以中间没出过错”。如果状态文件每次都直接覆盖，十分钟里能发生多少事？

先把下面的四行复制到 `export-history.txt`。这是同一次任务的两次尝试，最后一列是状态。每行的第一列代表本地时间。无需启动插件，也不需要真的等十分钟。

```text
09:00 42 attempt-1 running
09:04 42 attempt-1 failed
09:06 42 attempt-2 running
09:08 42 attempt-2 success
```

再把第一行单独保存为 `latest.txt`，先读一次。接着用第四行覆盖 `latest.txt` 的内容，模拟十分钟后再查一次。只把两次看见的内容给助手，请它先回答“现在完成了吗”，再回答“是否一次通过”。

只有第一行和第四行时，能确认第二次尝试最后成功了。`attempt-2` 也说明还有别的尝试，第一次可能失败、取消或因为其他原因被替换，具体原因未知。把完整的 `export-history.txt` 交给它，才有证据写出“09:04 第一次失败，09:06 重试，09:08 完成”。

### 换一种任务要求，选择也会变

只想知道最终有没有可交付的结果，从 `latest.txt` 读当前状态就够做第一步。还要统计失败次数，应当让产生记录的系统保存每次尝试，或者把每次状态变化作为事件交给正在监听的会话。即使接入了 Channels，事后对账仍要有可回看的原始记录。终端没在运行时，别假定它收到了这段时间的每条消息。

做过前面 fakechat 练习的读者，可以在自己的本地测试页面继续试两条消息。不要去真实群聊操作。先在 Claude Code 里说清楚下面的判定方法。

```text
只整理本次演练里的两条消息。按任务编号和尝试编号分组，
同一次尝试以事件发生时间判断，迟到的旧消息不能覆盖新一次尝试的结果。
收到两条后，在当前终端写一行最终状态和一行失败记录，不调用回复工具。
若编号或时间缺失，先标出无法排序的那条。不执行命令，不重试导出。
```

再到 fakechat 页面发送“42，第二次尝试，09:08，成功”，随后补发“42，第一次尝试，09:04，失败”。能同时写出“最后成功”和“有过一次失败”，这次对账才完整。若第二条消息完全没到，先查本机页面是否仍连接这条会话。只看见第一条，不能把另一次失败写成实测。练完退出专用的 fakechat 会话。

### 会话忙、进程关闭和忘了写间隔，结果各不相同

按[会话内计划任务说明](https://code.claude.com/docs/en/scheduled-tasks)，带间隔的 `/loop 10m 检查导出` 和只写 `/loop 检查导出` 有不同的安排。前者请求固定间隔，后者让 Claude 每轮再决定等多久。只输入 `/loop` 还可能运行默认维护提示，不能拿它当成“列出所有定时任务”的快捷键。

- **会话一直在忙。** 假设任务到期时还没做完上一件事，错过了好几个间隔。等当前轮结束后，计划可能只触发一次。不能指望它替每一个漏掉的时刻补一份报告。
- **会话进程停过。** 恢复对话时，尚未到期且可以恢复的 `CronCreate` 重复任务会从下一次计划继续。停机期间的每个间隔不会逐个补跑。已经过时的一次性提醒也不能当作一定还在。
- **后台命令也中断了。** 用 `claude --resume` 找回对话，并不会自动重启原来的后台命令。先查负责生成状态的进程有没有运行，再看 `/tasks`。只有定时检查还在、状态文件却没人更新，任务会一遍遍读到旧结果。

回到刚才的四行记录。要补查停机期间有没有失败，最有用的动作是按时间范围读取 `export-history.txt`。把循环从十分钟改成一分钟，找不回已经被覆盖的历史。

## 电脑关机后还要运行怎么办

需要长期运行时，使用 `/schedule` 查看云端计划任务，先确认仓库、凭据和依赖在云端可用。若任务必须访问本机文件，桌面计划任务仍需这台电脑可用。不要把上面的本地文件路径直接复制给云端。

第一次计划运行后，核对运行记录、读取的任务编号、结果送达位置和停止状态。没有通知可能是状态未变，也可能是任务没启动。排查细节见[计划任务官方文档](https://code.claude.com/docs/en/scheduled-tasks)。

---

[下一篇　用命令行批量核对](14-命令行批量核对.md) · [返回 Claude Code 导航](快速导航卡.md) · [全部教程](../../README.md)
