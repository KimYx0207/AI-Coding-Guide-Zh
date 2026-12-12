# CX-11 把能复现的任务交给云端

你电脑上刚改好两行代码，云端却说错误依旧。先对比两边的提交。只保存在你电脑上的修改，远端环境未必能看到。

如果任务依赖本机已经登录的浏览器、未提交的文件或只在本地运行的服务，先留在桌面端。需要在隔离环境里复查远端仓库、独立运行检查，才考虑 Cloud。

## 准备一份可以重复使用的环境

每个云端任务都有独立的工作目录。账号提供默认环境时，可以先不选仓库开始。在同一项目上反复工作，则可以按照[官方环境指南](https://learn.chatgpt.com/docs/environments/cloud-environments)保存仓库、依赖、工具和访问配置。

1. 在网页或桌面应用新建任务，选择 **Work in → Cloud → Select environment → Create environment**。选定已获授权的仓库，核对组织和分支。
2. 选择 **Get started**。准备过程会检查项目并尝试安装依赖，先核对仓库里的安装脚本是否可信。缺少授权时，只补本次需要的访问。
3. 检查准备报告、配置和文件。**Install script** 记录安装依赖、准备资源的命令。**Start skill** 负责如何启动服务和检查服务是否就绪。
4. 确认准备结果符合预期后保存，再选择 **Publish**。出现 **Environment published** 后，选择 **Start a new task**。保存配置、发布供新任务使用的环境，以及允许同事使用环境，是三个单独的操作。

如果代码托管在 GitLab.com，按官方说明从网页或桌面端创建可复用环境，再在仓库选择器里选取项目。旧版 Cloud 仍用于部分 Code Review、Linear 和 GitHub 集成，遇到不同的设置页面时，先确认当前任务属于哪一种环境。

## 跑一个不需要安装依赖的例子

这次用[第 8 道编程练习](../../examples/ai-coding-lab/README.md)核对一份日志。代码里把错误和警告分开列出。云端能不能拿到你刚查过的版本？先在本地完整教程仓库的根目录执行下面三行，记下提交号和结果。

```bash
git rev-parse HEAD
node --version
node examples/ai-coding-lab/reference.cjs code-diagnostics
```

如果你已把有权使用的教程仓库副本接到云端，选同一分支，向它发送以下要求。练习只要 Node.js 24 或更高版本，不用提交改动。

```text
请在仓库根目录报告当前提交号、工作目录和 Node.js 版本。
先读 examples/ai-coding-lab/cases.json 中 id 为 code-diagnostics 的 input，
按 level 字段分别列出错误和警告的编号。
再运行 node examples/ai-coding-lab/reference.cjs code-diagnostics，贴出原始输出。
不要改文件或安装依赖。若工具或文件不存在，请停下并说明原因。
```

| 看到的结果 | 你下一步要做什么 |
|---|---|
| `errors` 只有 L1，`warnings` 只有 L3 | 对照两边的提交号和原始输入。L2 是普通信息，不应计入任何一栏。 |
| 输出一致，提交号却不同 | 先核对云端选择的分支、本地是否还有未上传的修改，不能只看答案就断定版本相同。 |
| 找不到 Node.js | 回到准备环境，核对安装记录和命令搜索路径。 |
| 找不到文件 | 核对当前目录。第 2 篇只有两个文件的练习副本里没有这套题。 |

换到真实项目，如果使用 npm 且仓库有匹配的 `package-lock.json`，可以依据项目说明用 `npm ci` 准备依赖。使用其他工具的项目按各自的锁文件和项目命令执行。把启动服务和检查就绪状态留给启动步骤，避免安装阶段一直等待。

## 云端修一次叫号错误，怎样证明改动有效

社区维修点按票号从小到大叫号。师傅发现，10 号竟然排到了 2 号前面。这个问题可以独立复现。若账号提供默认云环境，新开一个不选仓库的任务就能练习。否则请选择自己的空白练习仓库，确认有 Node.js，先别连接业务系统。

把下面这段交给云端任务。这里用的票号都是正整数，重复票号要保留。

```text
在空目录新建 queue.cjs，先按原样写入这两行。
const queue = tickets => [...tickets].sort();
module.exports = { queue };

另建 queue.test.cjs，使用 node:assert/strict，要求 queue([10, 2, 7]) 返回 [2, 7, 10]。
先运行 node queue.test.cjs，报告实际顺序和退出码。若未复现，停下并核对文件。
复现后只改 queue.cjs 中的排序方式，重跑原测试。
再验证重复票号、空队列和输入数组是否保持原样。给出文件差异、每次命令与结果。
不安装依赖，不推送，不部署。已有同名文件时先停止。
```

先看第一次失败记录。原程序按字符顺序比较，得到 `[10, 2, 7]`，测试应以非零状态退出。再看改动，给 `sort` 传入 `(a, b) => a - b` 就能按数值排列，前面的数组复制仍要保留。

最后自己核对一个没写进请求的输入。让同一个任务运行下面的命令，或者把它返回的两份文件保存到新的本地目录后再运行。

```bash
node -e "const {queue}=require('./queue.cjs'); const a=[12,3,3]; console.log(queue(a),a,queue([]))"
```

应该依次看到 `[3, 3, 12]`、`[12, 3, 3]`、`[]`。中间那组如果也变了，说明程序连原始排队记录都改了。云端任务里的文件不会自动出现在你的本地项目里，接手前请核对你拿到的是哪一版。

练习沿用 [OpenAI 云端事故排查案例](https://learn.chatgpt.com/use-cases/incident-to-tested-fix)中先复现再验证的做法，也参考了 [GitHub Copilot 的任务拆分建议](https://docs.github.com/en/copilot/tutorials/cloud-agent/get-the-best-results)。这里把业务现场换成虚构叫号台，限定只改一处，再留一道独立验收题。

## 需要访问私有服务怎么办

网络、认证和资源权限分别检查。能连到服务，不代表任务可以读某个仓库。服务能返回数据，也不代表数据可以写入报告。

- 打开环境中的网络访问设置时，优先选择任务需要的包管理器或指定域名。检查实际访问的目标主机，遇到策略拒绝先找管理员确认。
- **Environment variable** 会把原值传给进程。**Network secret** 由代理在发往获准目标的 HTTPS 请求中替换占位值。根据程序是否需要直接读取原值选择方式，不把凭据写进脚本、聊天或日志。
- 可在 **Settings → Codex Cloud → Personal vault** 配置个人值，尽量限定适用环境。共享环境前，另外核对环境自带凭据、网络连接和云身份能访问什么。
- 团队使用 Tailscale 访问内网，或使用 OIDC 获取短期云凭据时，还要核对两端的访问策略、身份信任关系和资源授权。这些配置交由获授权的管理员维护。

## 改完环境，用新任务验证

在 **Settings → Codex Cloud → Environments** 选择要改的环境并进入 Edit。保存、复核，再用 **Republish** 更新准备结果。旧任务保留自己的状态，用新任务重复上面的检查，才能判断新环境是否可用。

[CLI 0.175.0](https://github.com/openai/codex/releases/tag/rust-v0.175.0) 还支持用 `codex exec --cloud` 发起云端任务。接入脚本前先核对本机帮助、目标环境、账号和用量。它会启动远端执行，调试参数时先用 `codex exec --help`。

任务结束时，拿到起点提交、文件差异和实际检查输出。确认本地没有冲突，再把已经审阅的变化带回相应分支，复跑本地检查。涉及合并请求的操作见[CX-10 代码审查与 PR](./CX-10-Codex-Review-GitHub-PR完整指南.md)。

---

[CX-10 代码审查与 PR](./CX-10-Codex-Review-GitHub-PR完整指南.md) · [教程目录](../../README.md) · [CX-12 命令行](./CX-12-Codex-CLI辅助完整指南.md)

老金 · 公众号「老金带你玩AI」 · 2026-12-12 修订 · [MIT 许可](../../LICENSE)
