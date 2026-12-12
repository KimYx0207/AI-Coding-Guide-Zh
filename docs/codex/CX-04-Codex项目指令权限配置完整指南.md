# CX-04 用 AGENTS.md 交代项目约定，给命令设权限

同事接手练习项目时，你会告诉他三件事。先用哪条命令跑测试，哪种输出算通过，哪些文件不能随便改。把这些约定写进 `AGENTS.md`，Codex 开新任务时就有了依据。至于它能写哪些目录、能否联网，还要看运行环境的权限。

## 先写一份能验证的项目说明

打开[CX-02 桌面工作流](./CX-02-Codex-App桌面工作流完整指南.md)的独立练习目录，在两份 `.cjs` 文件旁新建 `AGENTS.md`。如果已经有这个文件，先阅读原有内容，再决定补哪几行。

```markdown
# 进度计算练习

本项目使用 Node.js 自带的断言工具，不需要安装依赖。
请在放有 `progress.cjs` 和 `progress.test.cjs` 的目录运行 `node progress.test.cjs`。

修改进度公式时要保留整数四舍五入。没有任务时，进度应为 0。
修复现有错误时不要改测试来消除失败。若任务明确要求补测试，保留原有用例。

结束时列出修改文件、实际运行的命令和输出。测试没跑时，说明原因。
```

新开对话，请它「只读项目说明，告诉我应该怎样检查修复结果。如果空列表检查失败，你会先看哪个文件？」回答里应有 `node progress.test.cjs` 和 `progress.cjs`。再让它运行一次测试，核对工作目录和真实输出。如果还没做第 2 篇的空列表修复，这里应该看到失败。

### 根目录的约定为什么没有生效

Codex 会先看用户目录里的说明，再沿项目根目录到当前工作目录逐层读取。同一目录下优先选 `AGENTS.override.md`，其次才是 `AGENTS.md` 和配置的候选文件。越靠近工作目录的说明越具体。完整查找规则和大小限制见[项目指令指南](https://developers.openai.com/codex/guides/agents-md/)。

举个例子，根目录说「运行全部检查」，而 `docs/AGENTS.md` 说「只改文档时先查链接」。如果你从仓库根目录开始对话，不要假定它已经读过每个子目录的规则。让它列出实际读取的路径，并指明这次要处理的文件。刚改过规则时，新开任务再验证。

### 从两个目录各开一次，找出哪条约定在起作用

假设你刚给仓库里的练习讲义加了一条格式要求，Codex 有时会遵守，有时又像没看到。可以用下面的小实验判断差别出在哪里。请在第 2 篇已经初始化 Git 的副本里操作，保留根目录的 `AGENTS.md`。新建一个空的 `handbook` 子目录和里面的 `AGENTS.md`，只写一句话。

```text
核对讲义时，先列出读者应该在哪个目录运行命令，再列出命令本身。
```

先从练习根目录新开一次对话，再从 `handbook` 新开一次。用 CLI 的读者可以分别在两个目录启动 `codex`。每次先确认实际工作目录，然后提同一个问题。

```text
只根据本次启动时已加载的项目指令作答，不要额外搜索文件。
核对讲义时先列哪一项？项目测试命令是什么？没有说明的地方写“未规定”。
```

如果工作目录确实不同，预期会有下面的区别。

| 启动目录 | 从哪份说明得到答案 |
|---|---|
| 练习根目录 | 根目录提供了测试命令，没有规定讲义先列什么。 |
| `handbook` | 根目录仍提供测试命令，子目录另有先列运行目录的要求。 |

再做一次变化。在 `handbook` 下新增 `AGENTS.override.md`，只写「核对讲义时，先列出测试通过的提示语」。重开子目录任务。默认规则会优先选同层的覆盖文件，根目录里的测试命令仍有依据。两次答案若完全相同，请看实际加载路径、项目是否受信任，以及是否沿用了旧会话。仅凭回答格式不能证明加载了哪份文件。

练完只撤去自己新建的两份子目录说明，保留根目录的约定。要是以后把测试命令改了，维护根目录这一处就够了。

### 文件明明在，末尾那条规定为什么没读到

排除目录和同层覆盖文件之后，还有一种情况。团队把构建、发布和排错手册全塞进根目录的 `AGENTS.md`，再把最常用的验收命令写在子目录。根目录和子目录的文件都存在，助手却只说得出前一份里的内容。

按[官方读取规则](https://developers.openai.com/codex/guides/agents-md/)，项目指令的合计读取上限由 `project_doc_max_bytes` 控制，默认是 32 KiB，也就是 32,768 字节。中文字数和文件字节数是两回事。前面的练习文件还在时，可以在根目录用这条命令量一量。若已撤掉子目录的练习文件，把第二个路径换成你自己项目里实际生效的那份文件。

```bash
node -e "const fs=require('node:fs');for(const p of ['AGENTS.md','handbook/AGENTS.md'])console.log(p,fs.statSync(p).size)"
```

假如第一份用了 30,000 字节，第二份有 5,000 字节，两份合计已经超过默认值，子目录末尾的命令可能没进来。这个算例只提示你检查容量。若项目使用了其他上限，或者同层另有优先文件，要按实际读取的那条路径重新算。

最有用的修改往往很小。把每次都要遵守的约定和最短验收命令保留在指令文件里，操作细节放回专门的手册，留一句“发布时先读哪一节”。重开子目录任务，只问它这项验收该运行哪条命令。再请它指出答案是启动时已有的，还是临时打开了其他文件才查到的。

## 在哪儿限制动作

先看当前对话输入框下面的权限按钮。打开菜单，找右侧有勾的那一行。下图截自 [OpenAI 权限模式说明](https://learn.chatgpt.com/docs/permission-modes)，可以在官方页面试着切换几种模式，看说明怎样变化。操作网页里的示例不会改到自己的项目。

![桌面端权限菜单，四项分别是请求批准、代为审批、完全访问和自定义配置，其中代为审批一行右边有勾](images/permission-modes.png)

例如，你同意修练习目录里的 `progress.cjs`，但希望联网或写入目录外的文件前由自己判断。选 **Ask for approval**，再检查当前任务显示的模式。它允许在工作区内修改文件。如果你只想读代码，在任务中明确要求只读，并使用当前环境提供的只读设置。

图中选的是 **Approve for me**。它保留相同的工作区写入范围，把符合条件的审批交给自动审查。**Full access** 会放开文件和网络限制，修这道题用不到。**Custom** 则按 `config.toml` 中的配置执行。实际能选哪些，还取决于应用版本和组织设置。

| 你的要求 | 可以从哪里做起 | 怎样检查 |
|---|---|---|
| 先解释代码，别动项目 | 在当前任务选择只读权限 | 看任务显示的权限和文件状态。外部工具另查账号授权。 |
| 可以改项目，写其他位置前要确认 | 使用工作区可写的沙盒，并核对审批策略 | 沙盒限定命令的操作范围。审批策略决定遇到限制后能否发起申请。 |
| 某类命令申请在沙盒外执行时需要确认 | 用下文的 Rules 匹配参数前缀 | 先查匹配结果，再查本次任务有没有加载规则。 |
| 每次调用特定工具前都要检查参数 | 评估同步执行的 Hook | 用无副作用的任务分别验证允许、拒绝和脚本失败时的表现。 |

沿用旧配置的读者，如果升级后应用一启动就报审批策略错误，可先找个人配置、项目配置或启动脚本里的 `approval_policy = "untrusted"`。这个值已经[停止支持](https://learn.chatgpt.com/docs/agent-approvals-security)。先核对触发报错的配置来源。自己管理的配置可以按官方示例选择适合当前任务的权限，组织下发的设置则请管理员调整。

自动审批启用时，审查程序会根据当前任务授权评估具体动作。App 26.1204 起，连续拒绝导致本轮停止时，界面会尽可能显示最后被拦下的动作和原因。先核对路径和权限，再决定缩小操作还是请管理员处理。详见[更新记录](https://learn.chatgpt.com/docs/changelog)。

### 打开网页也要确认，该看哪个开关

比如你让 Codex 检查本地说明里的链接，终端能读取 README，浏览器打开网站时却又询问一次。先看提示框里的对象。如果写着某条命令和工作目录，就查本地任务的权限。如果列出的是网站域名，先看这次用的是哪种浏览器。

![OpenAI 云端浏览器设置，左栏选中 Cloud browser，右边展开默认网站访问权限的三个选项](https://learn.chatgpt.com/images/codex/cloud-browser-auth/website-permissions.webp)

这张[官方操作图](https://learn.chatgpt.com/docs/browser)展示的是 **Cloud browser**。有这个入口时，**Always ask** 让你逐次确认网站访问，**Auto approve** 会先判断网站与当前任务是否相关，**Always allow** 会跳过这层检查。图中的勾只代表示例设置。核对一条链接时，先看域名和访问目的，不必因此放开所有网站。

若任务使用桌面应用的内置浏览器，查 **Settings → Browser → Agent permissions**，分别看浏览、下载和上传的默认设置，以及这个站点有没有单独的例外。浏览器获准打开文档页面后，终端里的安装命令仍然受项目沙盒和审批策略约束。

## 命令规则到底能拦住什么

如果只想让桌面应用记住项目约定，读到这里就可以去 [CX-05](./CX-05-Codex-MCP外部工具完整指南.md)。下面的规则练习需要 Codex 命令行工具，简称 CLI。如果终端里找不到 `codex`，先按 [CX-12](./CX-12-Codex-CLI辅助完整指南.md#先认清正在用的版本) 安装。

Codex 的命令规则用于判断能否在沙盒外执行命令。下例用 `prefix_rule` 从头匹配命令参数。`match` 和 `not_match` 分别列出应该匹配和不应该匹配的样本。只检查规则，练习中不需要真的推送代码。

```text
# .codex/rules/default.rules

prefix_rule(
    pattern = ["git", "push"],
    decision = "prompt",
    justification = "推送前确认仓库、分支、参数和影响范围。",
    match = ["git push origin main", "git push origin main --force"],
    not_match = ["git status"],
)

prefix_rule(
    pattern = ["git", "push", ["--force", "--force-with-lease", "-f"]],
    decision = "forbidden",
    justification = "禁止此处列出的强制推送前缀。先查看差异并与分支维护者确认。",
    match = ["git push --force origin main", "git push -f origin main"],
    not_match = ["git push origin main --force"],
)
```

第一条匹配以 `git push` 开头的参数，要求确认。第二条更严格，但它只认紧跟在 `push` 后的强制选项。`git push origin main --force` 因此只会命中第一条。要全面禁止推送，还要在仓库服务器上设置写权限和分支保护。

在独立练习项目中保存为 `.codex/rules/default.rules`。先执行 `codex execpolicy check --help` 确认当前版本支持检查。下面两条命令仅读取指定的规则文件进行匹配，预期结果依次为 `prompt` 和 `forbidden`。

```bash
codex execpolicy check --rules .codex/rules/default.rules -- git push origin main --force
codex execpolicy check --rules .codex/rules/default.rules -- git push --force origin main
```

**怎样确认这次任务真的用了规则？** 两条命令只证明这份文件能匹配样本。Codex 启动时才会扫描规则目录。请先审查项目里的配置，只信任来源和内容都确认过的项目，保存后重启 Codex。未受信任的项目层不会加载本地规则。参见[官方规则说明](https://learn.chatgpt.com/docs/agent-configuration/rules)。

想在练习项目里观察实际效果，可以临时追加下面这一条，重启后请助手尝试在沙盒外运行 `git --version`。若当前环境允许发起这种请求，查看记录里是否出现“练习规则”。如果命令在沙盒内执行，或者组织策略已经挡住了请求，这次就没有验证到这条规则。不要为了验证而放宽权限。练完只撤去刚加的一行，再重启。

```text
prefix_rule(pattern = ["git", "--version"], decision = "forbidden", justification = "练习规则。请在沙盒内查看 Git 版本。")
```

## 配置文件与权限方案

个人配置通常在 `~/.codex/config.toml`，受信任项目也可以有 `.codex/config.toml`。组织的托管要求仍会限制有效选项。命令行的 `--profile name` 用来叠加 `$CODEX_HOME/name.config.toml`。下例中的 `default_permissions` 则是选择**权限方案**。两者名字相似，用途不同。

这是按[配置参考](https://developers.openai.com/codex/config-reference)整理的独立示例，适合需要控制命令访问范围的团队。先确认当前版本支持这些字段，不要把它直接追加到已有同名表的配置里，也不要和旧的 `sandbox_mode`、`sandbox_workspace_write` 叠加使用。

```toml
default_permissions = "project-edit"

[features]
network_proxy = true

[permissions.project-edit]
description = "Project editing with narrow network access."
extends = ":workspace"

[permissions.project-edit.filesystem]
glob_scan_max_depth = 3

[permissions.project-edit.filesystem.":workspace_roots"]
"**/*.env" = "deny"
"src/generated/**" = "read"

[permissions.project-edit.network]
enabled = true

[permissions.project-edit.network.domains]
"api.openai.com" = "allow"
"*.github.com" = "allow"
"tracking.example.com" = "deny"
```

这个方案把生成目录设为只读。域名规则依赖命令使用的网络代理，浏览器、插件和外部服务的权限需要单独核实。改完后重开任务，先查启动告警，再用练习文件验证。

**为什么有的文件后来又能读到了？** 在 Linux、WSL 和采用 MXC 或 `elevated` 的原生 Windows 沙盒中，Codex 会在每个受限进程启动时找出符合拒读规则的路径。运行中的进程不会自动补上后来新建的文件。示例的扫描深度上限为 3，实际需要覆盖哪些目录，应按项目结构确认。只有几份固定文件时，直接列出路径更容易核对。参见[文件访问限制](https://learn.chatgpt.com/docs/permissions)。

可以在练习目录里先创建 `sample.env`，只写入 `DEMO=1`。用新启动的受限命令试读它，再读一份普通文本作对照。若两份文件都读不到，先查路径和当前任务的权限。涉及真实密钥时，请使用团队指定的凭据管理方式。

## 需要运行检查脚本时再用 Hooks

Hook 是指定事件发生时执行的程序。这里演示 `PreToolUse`，让 Codex 在运行终端命令前先调用一个脚本。只在独立练习仓库里操作，已有同名文件时不要覆盖。下面三条测试命令只会输出一行练习文字。

先在项目根目录新建 `.codex/check-demo.cjs`。用 Node.js 读取 Codex 传入的命令，只对练习标记作判断。

```javascript
const { readFileSync } = require('node:fs');
const event = JSON.parse(readFileSync(0, 'utf8'));
const command = event.tool_input.command;
if (command.includes('LESSON_STOP')) {
  console.error('练习已拦下这条命令');
  process.exitCode = 2;
} else if (command.includes('LESSON_ERROR')) {
  throw new Error('模拟检查脚本出错');
}
```

在项目根目录的 PowerShell 或 Bash 里先单独试一次。这一行只把模拟输入交给脚本。看到“练习已拦下这条命令”后，在 PowerShell 用 `$LASTEXITCODE`、Bash 用 `echo $?` 查看退出码，预期是 `2`。

```bash
echo '{"tool_input":{"command":"echo LESSON_STOP"}}' | node .codex/check-demo.cjs
```

确认脚本可用后，在 `.codex/hooks.json` 里写入下面的配置。请从练习仓库根目录启动 Codex。

```json
{
  "hooks": {
    "PreToolUse": [
      {
        "matcher": "^Bash$",
        "hooks": [
          {
            "type": "command",
            "command": "node .codex/check-demo.cjs",
            "timeout": 30,
            "statusMessage": "核对练习命令"
          }
        ]
      }
    ]
  }
}
```

先检查项目里的配置和脚本，确认可信后再信任项目。进入 CLI，输入 `/hooks` 核对来源、执行命令和工作目录，审阅并信任这条定义。桌面端也可在 **Settings → Hooks** 检查。普通项目中新加或改过的定义在重新审阅前可能被跳过。

请 Codex 分三次原样执行下列命令，每次只试一条，遇到拦截不要重试。查看实际工具记录，区分命令输出和助手复述。

| 命令 | 看哪条记录 |
|---|---|
| `echo LESSON_OK` | 脚本正常退出，命令仍须符合会话原有权限。 |
| `echo LESSON_STOP` | 脚本以 2 退出，看到拒绝原因，命令没有执行。 |
| `echo LESSON_ERROR` | 看到脚本异常。检查命令是否仍然执行，不能把脚本出错当成拒绝。 |

这个脚本只识别练习标记。检查报错或超时可能让操作继续，实际项目还要依靠沙盒与服务端权限。练完可在 `/hooks` 中停用这条定义。参见[事件和返回格式](https://learn.chatgpt.com/docs/hooks)。CLI 0.175.0 起插件也可以[声明 Hook](https://github.com/openai/codex/releases/tag/rust-v0.175.0)，安装插件时同样要审阅。

## 项目约定和个人记忆分开管理

CLI 0.165.0 起默认启用新版记忆。桌面应用在 **Settings → Personalization** 管理全局记忆，支持 `/memories` 的对话还可分别决定是否读取已有记忆、是否把本次内容用于后续记忆。分析临时资料前先检查这两项。全组都要执行的测试规则仍放进项目文件。参见[记忆说明](https://learn.chatgpt.com/docs/customization/memories)。

---

[CX-03 斜杠命令](./CX-03-Codex-Commands工作流入口完整指南.md) · [教程目录](../../README.md) · [CX-05 MCP 外部工具](./CX-05-Codex-MCP外部工具完整指南.md)

老金 · 公众号「老金带你玩AI」 · 2026-12-12 修订 · [MIT 许可](../../LICENSE)
