# 12 Claude Code Remote Control，在手机上继续本地任务

> 老金 · 公众号「老金带你玩AI」 · 2026-12-12 修订 · [官方文档](https://code.claude.com/docs/en/remote-control) · [版本记录](https://github.com/anthropics/claude-code/releases/tag/v2.1.346)

你正在电脑上跑测试，临时要离开工位，想在手机上看到哪条检查失败了。这时可以打开 Remote Control。手机负责查看和发指令，命令仍在原来的电脑上运行，读写的也是原来的文件。电脑必须开机、联网，相关进程也要保持运行。

如果准备关机，或者希望任务从远端仓库单独开始，先看[云端会话](https://code.claude.com/docs/en/claude-code-on-the-web)能否满足需求。本机修改、浏览器登录状态和本地服务不会自动跟过去。

![手机把请求发到原电脑的 Claude Code 会话，测试在原目录运行，手机接收输出](../../images/claude-code/12-remote.png)

图中往返的是请求和输出。手机能看到旧对话，却看不到新的执行结果时，先查电脑是否休眠、原会话是否还在运行。

## 先把正在做的任务接到手机上

1. 在本机用 `claude --version` 核对版本。在 Claude Code 中用 `/status` 核对登录账号和组织。需要使用有远控权限的 claude.ai 账号，单独用 API 密钥登录无法启动远控。Team 和 Enterprise 工作区还需要所有者先在管理设置里开启 Remote Control。
2. 核对当前目录，确认项目及其中的脚本可信。在已打开的会话里输入 `/remote-control 进度练习`，按提示确认启用。
3. 在本人设备打开终端给出的链接，或扫描二维码。也可以用同一账号登录 [claude.ai/code](https://claude.ai/code) 或手机应用，在会话列表里找「进度练习」。如果网页提示 `App unavailable in region`，先核实当前地区的服务可用性。此时仍可在本机继续练习。请勿把二维码或会话链接发到群里。
4. 发一条只读请求。确认手机和本机看到的是同一个任务，再让它继续操作。

```text
先不要改文件。告诉我当前工作目录的最后一级名称，
以及上次运行的测试命令和结果。找不到执行记录就说没有记录，不要猜。
```

从 [2.1.339](https://github.com/anthropics/claude-code/releases/tag/v2.1.339) 起，运行中的命令可以通过 **View live output** 查看实时输出。看到命令还在跑时先查进度，避免在手机上重复启动同一份工作。

## 手机忽然断开，电脑上的导出要不要重跑

最容易出问题的时刻，是你在手机上刚按过“开始”，地铁就进了隧道。回来后对话里只有一句“正在导出”。再发一次“继续”，到底是在查看原来的进度，还是把同一份工作启动了第二遍？

先用一个不会写文件的模拟导出练一次。在电脑的独立练习目录里，新建 `export-demo.cjs`。脚本一共报四次进度，约 45 秒结束。每一行都写出同一个进程编号，记为 PID。它只打印文字，并不会生成任何文件。

```js
let step = 0;
function report() {
  step += 1;
  console.log('节目 17', 'PID', process.pid, step + '/4');
  if (step === 4) {
    clearInterval(timer);
    console.log('节目 17 模拟导出结束');
  }
}
const timer = setInterval(report, 15000);
report();
```

先自己在终端运行一次 `node export-demo.cjs`，看明白四行进度和结束标记。**这一次不属于 Claude 的会话。** 如果只想做离线练习，可以直接读下面的记录题。要试手机接手，等上一次完全退出，先按前面的步骤把手机接入本机的新对话，然后从对话里发出请求。

```text
只运行一次 node export-demo.cjs，留在前台。
请保留这次的输出和退出状态。即使我暂时没有回复，也不要重复启动。
不修改文件，不执行其他命令。需要批准时等我确认。
```

在电脑上看到第一行，记下 PID。去手机端打开同一条会话，能看到 **View live output** 就点开。不要为了制造断线而关掉电脑或终端。只需把手机切到另一个应用，过一会儿再回来。若刚好看到命令还在运行，看进度继续增加就够了。切回来时已经结束，直接核对末尾的输出。

假设你收到了下面三种交班记录，哪一份足够让你告诉同事“第一轮已经结束”？

| 你回来时能看到什么 | 你接下来该做什么 |
|---|---|
| 电脑同一次命令从 PID 812 的 1/4 走到 4/4，有结束行且退出 0 | 这次模拟导出已经完成，不再启动 |
| 手机只留着 PID 812 的 2/4，页面显示连不上 | 查原电脑上的会话，不能从手机断线推出命令已停止 |
| 一段记录是 PID 812 的 2/4，后面又出现 PID 931 的 1/4 | 有另一次进程启动的迹象。先按时间和命令记录分开核对，别把两段拼成一次完成 |

这里的数字只是示例，你看到的 PID 会不同，系统也可能再次使用旧编号。凭一次 PID 不能追踪很久以前的任务。真实导出还要核对产物在哪个目录、能否打开、内容属于哪一批。一个模拟程序能正常退出，说明你学会了查进度，不能替真实文件签字。

如果手机仍能发消息，却不确定原任务的状态，这一句比“再跑一下”更有用。

> 只查看当前会话已有的执行记录。请列出同一条命令出现过几次，每次最后一行是什么，有没有退出状态。看不到的部分写未知，不要运行任何命令。

## 如果还没启动，选哪条命令

| 你的目标 | 从哪里输入 | 操作 |
|---|---|---|
| 继续当前对话 | Claude Code 会话 | `/remote-control` |
| 新开任务，终端和手机都能对话 | 系统终端 | `claude --remote-control` 或 `claude --rc` |
| 让电脑专门等待远程连接 | 系统终端 | `claude remote-control --name "progress-lab"`，也可用 `claude rc` |

最后一种方式会在终端进入服务模式。第一次启动时仔细看目录信任和远控确认提示，接受后按空格显示二维码。没有可交互的终端时，未受信任的目录可能报 `Workspace not trusted`。先在本机检查并处理信任提示。

## 多个任务会写到同一份文件吗

服务模式下可以通过 `--spawn` 指定创建会话的方式。

- `same-dir` 共用目录。没有保存其他模式时，这是默认选择。只是在手机和电脑之间切换，通常够用。
- `worktree` 给按需创建的会话分配独立的 Git 工作树。需要 Git 仓库或相应的 `WorktreeCreate` 钩子。并行更改不同方案时使用。
- `session` 只服务一个会话，拒绝额外连接。启动时选择，不能和 `--capacity` 同用。

例如，在练习仓库里启动最多两个并行任务的服务。

```bash
claude remote-control --spawn worktree --capacity 2
```

服务运行时，可用 `w` 切换共享目录和独立工作树模式。这个选择会保存给当前项目。下次启动时，留意 `Spawn mode` 一行是否显示 `saved for this folder`。切换前后都要确认当前任务实际使用的路径，已有工作不会因为你切换选项就自动合并。

## 希望所有新会话使用同一份设置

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

## 连不上或找不到任务时

| 现象 | 先排查什么 |
|---|---|
| 组织策略禁止远控 | 请管理员核对组织开关。企业使用自定义角色时，要同时有云端会话和远控权限。 |
| 切换账号后连接消失 | [2.1.340](https://github.com/anthropics/claude-code/releases/tag/v2.1.340) 起，本机换账号登录时远控会停止。切回正确账号并重新确认连接。 |
| 手机上选错了项目 | 从 2.1.321 起，远端不能把已有会话移到别的目录。回到本机，从正确目录重新开始。 |
| 审批卡住，或终端消息没有显示 | 先确认本机登录仍有效，核对实际执行状态。[2.1.345](https://github.com/anthropics/claude-code/releases/tag/v2.1.345) 和 [2.1.346](https://github.com/anthropics/claude-code/releases/tag/v2.1.346) 修复了部分审批等待和重新打开对话时丢消息的问题。 |
| 手机端缺少某条命令 | 用远端菜单检查支持范围。涉及本地插件和恢复旧会话的操作回到终端，详见[远端限制](https://code.claude.com/docs/en/remote-control#limitations)。 |

### 恢复一条对话，还是恢复整台远控服务

先回忆开始时输入的命令。如果在已有对话里用了 `/remote-control`，或用 `claude --remote-control` 新建了交互式对话，先回到原来的客户端恢复那条对话。终端可用 `claude --resume` 选中相应历史。连接没有跟着回来时，检查远控状态，必要时再用 `/remote-control` 接上。

如果当时运行的是独立服务 `claude remote-control`，根据[官方恢复说明](https://code.claude.com/docs/en/remote-control#resume-sessions-after-stopping-the-server)，服务停止后约四小时内，可以从原目录选择下面一种方式。

| 需要恢复什么 | 命令 |
|---|---|
| 服务原先接入的会话 | `claude remote-control` |
| 只要服务器启动时的那条会话 | `claude remote-control --continue` |
| 只要其中一个指定的会话 | `claude remote-control --session-id 实际会话编号` |

后两条命令不能互相组合，也不能和 `--spawn`、`--capacity`、`--create-session-in-dir` 同用。会话编号来自你本人会话链接的 `/code/` 后、问号前。不要为了找编号，把完整链接转给其他人。

尤其注意 `--continue`。如果原目录没有相应记录，它可能从同一仓库的其他工作树里选最近的一条。这时标题看着眼熟，文件却可能在另一份目录。重新确认工作路径、任务编号和最后一次执行记录。超过服务恢复时间后，先回到本机确认原任务的进度，再考虑启动新会话。

练习结束后，关闭远控或停止专门启动的服务，核对手机端的连接状态。如果你需要自动接收外部事件或定时检查，继续看[Channels 与计划任务](13-Channels与计划任务完整指南.md)。

---

[返回 Claude Code 导航](快速导航卡.md) · [全部教程](../../README.md)
