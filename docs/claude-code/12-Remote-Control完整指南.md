# 12 Claude Code Remote Control，在手机上继续本地任务

> 老金 · 公众号「老金带你玩AI」 · 2026-12-12 修订 · [官方文档](https://code.claude.com/docs/en/remote-control) · [版本记录](https://github.com/anthropics/claude-code/releases/tag/v2.1.346)

你正在电脑上跑测试，临时要离开工位，想在手机上看到哪条检查失败了。这时可以打开 Remote Control。手机负责查看和发指令，命令仍在原来的电脑上运行，读写的也是原来的文件。电脑必须开机、联网，相关进程也要保持运行。

如果准备关机，或者希望任务从远端仓库单独开始，先看[云端会话](https://code.claude.com/docs/en/claude-code-on-the-web)能否满足需求。本机修改、浏览器登录状态和本地服务不会自动跟过去。

![手机把请求发到原电脑的 Claude Code 会话，测试在原目录运行，手机接收输出](../../images/claude-code/12-remote.png)

图中往返的是请求和输出。手机能看到旧对话，却看不到新的执行结果时，先查电脑是否休眠、原会话是否还在运行。

## 先把正在做的任务接到手机上

1. 在本机用 `claude --version` 核对版本。在 Claude Code 中用 `/status` 核对登录账号和组织。需要使用有远控权限的 claude.ai 账号，单独用 API 密钥登录无法启动远控。
2. 核对当前目录，确认项目及其中的脚本可信。在已打开的会话里输入 `/remote-control 进度练习`，按提示确认启用。
3. 在本人设备打开终端给出的链接，或扫描二维码。也可以用同一账号登录 [claude.ai/code](https://claude.ai/code) 或手机应用，在会话列表里找「进度练习」。如果网页提示 `App unavailable in region`，先核实当前地区的服务可用性。此时仍可在本机继续练习。请勿把二维码或会话链接发到群里。
4. 发一条只读请求。确认手机和本机看到的是同一个任务，再让它继续操作。

```text
先不要改文件。告诉我当前工作目录的最后一级名称，
以及上次运行的测试命令和结果。找不到执行记录就说没有记录，不要猜。
```

从 [2.1.339](https://github.com/anthropics/claude-code/releases/tag/v2.1.339) 起，运行中的命令可以通过 **View live output** 查看实时输出。看到命令还在跑时先查进度，避免在手机上重复启动同一份工作。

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

服务运行时，可用 `w` 切换共享目录和独立工作树模式。切换前后都要确认当前任务实际使用的路径，已有工作不会因为你切换选项就自动合并。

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

服务停止后，可在原目录用 `claude remote-control --continue` 恢复上次服务启动的会话，或用 `--session-id` 指定会话。两者只能选一个，且不能与 `--spawn`、`--capacity` 混用。恢复后先核对已有文件和后台进程，再决定是否补跑任务。

练习结束后，关闭远控或停止专门启动的服务，核对手机端的连接状态。如果你需要自动接收外部事件或定时检查，继续看[Channels 与计划任务](13-Channels与计划任务完整指南.md)。

---

[返回 Claude Code 导航](快速导航卡.md) · [全部教程](../../README.md)
