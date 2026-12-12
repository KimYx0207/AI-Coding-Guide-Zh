# CX-12 Codex CLI 辅助指南：App 用户什么时候需要终端

已经在用桌面应用，什么时候还用得上终端？比如你要把一次检查交给脚本，规定结果要写到哪个文件，还得区分“检查发现问题”和“命令根本没跑完”。这一课会先带你看懂命令帮助，再把这条流程跑通。

> **课程信息**
>
> - **作者**：老金
> - **GitHub**：https://github.com/KimYx0207
> - **公众号**：老金带你玩AI
> - **X（Twitter）**：老金带你玩AI
> - **个人博客**：https://aiking.dev
> - **预计学时**：2-3小时
> - **难度等级**：⭐⭐ 入门级
> - **更新日期**：2026年12月12日
> - **信息来源**：[命令行](https://learn.chatgpt.com/docs/codex/cli) · [非交互执行](https://learn.chatgpt.com/docs/non-interactive-mode)
> - **前置要求**：已完成 [CX-01 安装](./CX-01-Codex-App安装与认证完整指南.md)

---

## 📚 本课学习目标

完成本课学习后，你将能够：

1. **理解CLI的定位**：CLI是App的辅助工具，不是普通用户的第一入口
2. **掌握CLI常用命令**：`codex --help`、`codex exec`、`codex review`、`codex mcp list`
3. **理解审批与沙盒参数**：`--ask-for-approval`和`--sandbox`的组合使用
4. **使用`codex exec`无头执行**：在CI和脚本中运行一次性只读任务
5. **使用`codex review`终端审查**：快速检查当前diff，与App Review交叉验证
6. **掌握CLI slash commands**：`/status`、`/permissions`、`/plan`、`/compact`等常用命令
7. **用CLI排查MCP和Plugin marketplace**：排查工具配置、浏览插件目录、管理 marketplace 来源
8. **理解CI安全原则**：最小权限、外部沙箱、不输出密钥、明确范围、人工合并

---

## 🗺️ 学习路径导航（先看这里！）

> 💡 **根据你的情况选择学习路径**：不用全看！

### 路径A：快速上手（⏱️ 10分钟）

**适合人群**：想知道CLI能干什么

**只看这些章节**：

```
✅ 第1-2部分：CLI定位 + 常用命令（5分钟）
✅ 第4部分：codex exec（5分钟）
```

---

### 路径B：完整学习（⏱️ 2-3小时）

**适合人群**：需要用CLI做CI或排查

**学习顺序**：从头到尾所有章节

---

## 术语表（小白必读）

CLI 是 App 的辅助，不是“更高级才算会用”。先分清它的几个入口：

| 术语 | 一句话解释 | 新手注意 |
|---|---|---|
| `codex` | 进入终端交互 TUI | slash commands 和 App 不完全一样 |
| `codex exec` | 无头执行一次任务 | 适合 CI、脚本和只读报告 |
| `codex review` | 终端审查当前 diff | 辅助 App Review，不替代面板 |
| `codex mcp` | 管理 MCP server | 配完仍要回 App 核对 |
| `/plugins` | CLI TUI 里的插件目录入口 | 不是 shell 子命令 |
| `plugin marketplace` | 管理 marketplace 来源 | 管来源，不是普通插件列表 |
| `--sandbox` | 指定命令执行边界 | 不知道就保守 |
| `--ask-for-approval` | 指定审批策略 | 不要默认 `never` |
| `--profile` | 叠加 `$CODEX_HOME/<name>.config.toml` 配置 profile | 权限 profile 另外由 `default_permissions` 选择；两者不要混用 |
| `codex doctor` | 诊断环境、Git、终端、app-server 等 | 排障优先跑 |

## 0. CLI 的三种使用模式

我讲 CLI 时会不断提醒：它是 App 主线的补充，不是让新手一开始就掉进终端细节。

```text
交互模式：codex
  -> 适合终端里长期协作、排查、使用 slash commands

无头模式：codex exec
  -> 适合 CI、脚本、一次性报告、结构化输出

专项命令：codex review / codex mcp / codex plugin marketplace
  -> 适合审查、工具配置和插件来源管理
```

App 用户不用一开始学完整 CLI。正确路径是：App 主线遇到“配置、CI、远程、排障”问题，再回到 CLI。

### 0.1 什么时候必须看 CLI

| 场景 | 为什么看 CLI |
|---|---|
| App 看不到 MCP | `codex mcp list` 可辅助确认配置 |
| CI 想跑一次性审查 | App 不适合无头运行 |
| 远程服务器或不适合桌面 App 的 Linux 环境 | CLI 便于终端操作；支持的 Linux 桌面发行版也可使用官方 App 预览版 |
| 权限 / profile 排障 | `codex doctor`、`--profile` 更直接 |
| 插件 marketplace 来源 | 需要 `codex plugin marketplace ...` |
| 自动化需要 JSON | `codex exec --output-schema` 适合脚本 |

### 0.2 CLI 安全心智模型

CLI 离 Git、shell、CI 更近，所以更要保守：

1. 默认只读或 workspace-write。
2. `danger-full-access` 只在外部隔离环境用。
3. CI token 只给必要仓库权限。
4. `codex exec` prompt 里写清“不要修改文件”。
5. 命令输出和日志不要打印 secret。

## 1. CLI 的定位

```bash
codex --version
codex --help
codex login status
codex exec --help
```

如果第一条找不到程序，请按[官方安装页](https://learn.chatgpt.com/docs/codex/cli)选择适合本机的方式。已有 Node.js 和 npm 的环境可选 `npm install -g @openai/codex`，Mac 也可用 `brew install --cask codex`。选择一个渠道，以后沿用同一渠道更新。安装后重新打开终端，确认能看到版本号。

**第一次登录。** 若 `codex login status` 提示未登录，在终端运行 `codex login`。按提示在浏览器里选择账号，确认完成后回到终端，再运行 `codex login status`。如果已经登录，无需重复授权。组织使用统一认证或模型网关时，按管理员提供的方式接入。参见[官方身份验证说明](https://learn.chatgpt.com/docs/auth)。

装过却没有找到预期选项时，Windows PowerShell 用 `Get-Command codex -All` 看路径，macOS 或 Linux 用 `type -a codex`。还可以运行 `codex doctor` 排查本地安装、配置和运行环境。分享诊断记录前，遮住账号、内部路径和服务地址。

CLI 是 App 的辅助工具，适合：

- 排查配置。
- 管理 MCP。
- 在 CI 中无头执行。
- 终端中快速 review。
- 用脚本批处理。
- Linux 或远程服务器环境。

不适合：

- 作为普通 App 用户的第一入口。
- 替代 App Review 面板。
- 让新手先背所有参数。

### 1.1 需要 CLI 时怎么安装

按 [官方 CLI 安装页](https://learn.chatgpt.com/docs/codex/cli) 选择一种来源，并沿用同一种来源更新。Windows 的独立安装入口在新 PowerShell 窗口中执行：

```powershell
powershell -ExecutionPolicy ByPass -c "irm https://chatgpt.com/codex/install.ps1 | iex"
```

macOS / Linux 的独立安装入口：

```bash
curl -fsSL https://chatgpt.com/codex/install.sh | sh
```

已有 Node.js / npm 的环境也可用：

```bash
npm install -g @openai/codex
```

macOS Homebrew 用户可选 `brew install --cask codex`，后续用 `brew upgrade --cask codex` 更新。安装后先运行 `codex --version` 和 `codex --help`，再进入项目目录启动 `codex`，按界面完成可用的登录方式。本次核对安装文档与本机 npm 包入口，没有执行安装、更新或登录。

## 2. 常用命令

```bash
codex --help
codex
codex app
codex exec "summarize this repo"
codex review
codex mcp list
codex features list
codex plugin marketplace list
```

插件目录在 CLI 交互界面中打开：运行 `codex` 后输入 `/plugins`。

App 用户学习 CLI 的顺序：

1. 先会用 `codex --help` 看本机支持项。
2. 再会用 `codex app` 从终端打开或配合 App。
3. 需要无头任务时再学 `codex exec`。
4. 需要审查时再学 `codex review`。
5. 需要排查外部工具时再学 `codex mcp`、CLI `/plugins` 和 `codex plugin marketplace ...`。

不要先背参数表。CLI 版本变化快，本机 `--help` 比教程里的静态列表可靠。

### 2.1 从旧版升级，哪些地方影响操作

先执行 `codex --version`，再用你正在学习的子命令看 `--help`。下面列出的是 [官方发布记录](https://learn.chatgpt.com/docs/changelog) 中和本课操作相关的变化。不同安装渠道、工作区和模型服务，实际可见选项可能不同。

| 版本 | 实际影响 |
|---|---|
| [0.170.0](https://github.com/openai/codex/releases/tag/rust-v0.170.0) | 实验支持跨环境使用同名 MCP 服务。切换主机后核对目标服务器和授权账号。 |
| [0.175.0](https://github.com/openai/codex/releases/tag/rust-v0.175.0) | `codex exec --cloud` 可以从脚本启动云端任务。`/diff` 能从子目录查看整份工作树的变化，`/status` 能显示自定义模型服务返回的限额。 |
| [0.177.0](https://github.com/openai/codex/releases/tag/rust-v0.177.0) | 云端可用 `/plugins` 搜索已安装的 ChatGPT 插件。切换命令中心、临时对话和主对话时，终端能保留实时输出和编辑状态。 |
| [0.177.3](https://github.com/openai/codex/releases/tag/rust-v0.177.3) | 内置模型目录默认使用 GPT-6.3 Astra，Amazon Bedrock 和 Google Vertex AI 也加入支持。部分平台不支持的持续推理选项会隐藏，Vertex AI 上也隐藏 Fast 模式。 |

### 2.2 当前模型选择与旧配置迁移

在桌面端看输入框下方的模型菜单，在命令行交互会话里输入 `/model`。先确认当前账号能选哪些模型。如果以前在配置里写死了某个型号，升级后出现“找不到模型”，先确认启动命令、项目配置和用户配置分别选了什么，再按当前目录里可用的标识修改。

[0.177.3](https://github.com/openai/codex/releases/tag/rust-v0.177.3) 的内置模型目录把 GPT-6.3 Astra 设为默认。组织网关、自定义模型服务和手动设置都可能让你的界面显示其他型号。换模型不会增加项目权限，也不能解决缺少依赖的问题。

### 2.3 从更早版本升级时要检查的旧设置

前面的历史表保留原日期。使用本机 0.157.1 或更新版本时，还要知道下面几处实际入口，而不只是更新版本号：

| 场景 | 当前入口与版本边界 |
|---|---|
| 终端界面与复制 | v0.156.0 加入 `/tui` 选择下次启动的界面，v0.157.0 默认启用 fullscreen transcript；v0.158.0 才增加可配置的选中即复制和右键粘贴。先按当前终端和 `/` 列表核对。 |
| 查看用量和工具活动 | v0.156.0 的 `/usage` 已是分析 dashboard，可看账号用量、token 及 plugin/skill 活动；它不同于只看当前会话状态的 `/status`。 |
| 语音和后台服务 | v0.156.0 默认启用语音，可用 F8 切换、`/voice settings` 选声音；同版加入 `/daemon` 管理本地后台服务，`--no-daemon` 可绕开该服务。v0.157.0 会为符合条件的交互会话自动启动后台服务。 |
| CLI 工作树 | v0.154.0 的实验性说明是历史记录；v0.156.0 已默认启用，可从 agent command center 建立 worktree 会话。它仍需要 Git 仓库，检查实际目录后再写文件。 |
| 任务中补充指令 | v0.159.0 的 `instant_interrupt` 是选择开启的功能，可在模型回答或长 code-mode 调用时用新输入调整任务；不能说所有旧版本默认即时中断。 |
| 不在项目中启动与恢复 | v0.160.0 在策略允许时可使用 workspace defaults 启动无项目会话，并在恢复时保留已保存的权限。恢复后仍要核对实际目录、provider 和权限。 |
| 提示词预设与行内切换 | v0.164.0 加入 `/presets`，用 10 个槽位保存常用提示词预设，存法和调法见第 6 节；同一版可在行内用 `/model` 设置模型与权限，终端内也能直接预览图片。 |
| 诊断、恢复排队与会话搜索 | 排障先跑 `codex doctor`；v0.166.0 加入 `codex queue --resume`，会话记录改为键盘驱动的选择与搜索，找旧会话先搜关键词再打开。 |

v0.159.0 已删除自动后续 prompt suggestions 及 `tui.prompt_suggestions`，也移除了随 CLI 捆绑的 `plugin-creator` skill；不要把旧设置或该 bundled skill 写成当前必需步骤。创建和分发 Plugin 继续按 CX-07 的当前官方流程处理。

依据：[v0.156.0](https://github.com/openai/codex/releases/tag/rust-v0.156.0)、[v0.157.0](https://github.com/openai/codex/releases/tag/rust-v0.157.0)、[v0.158.0](https://github.com/openai/codex/releases/tag/rust-v0.158.0)、[v0.159.0](https://github.com/openai/codex/releases/tag/rust-v0.159.0)、[v0.160.0](https://github.com/openai/codex/releases/tag/rust-v0.160.0)、[v0.164.0](https://github.com/openai/codex/releases/tag/rust-v0.164.0)、[v0.166.0](https://github.com/openai/codex/releases/tag/rust-v0.166.0)。上述界面行为核到官方发布记录，没有启动登录后的 TUI 或语音会话。

## 3. 审批与沙盒

CLI 常见参数：

```bash
codex --ask-for-approval on-request --sandbox workspace-write
codex --ask-for-approval never --sandbox read-only
```

危险模式只用于外部已经隔离的一次性环境：

```bash
codex --dangerously-bypass-approvals-and-sandbox
```

不要把危险模式写成团队默认推荐。当前 `--approve-for-me` 会采用 workspace-write 沙盒并让自动审查处理审批；它与显式 `--sandbox` 冲突，不能把两者同时拼进命令。`codex exec --full-auto` 已在 v0.147.0 移除，本机 0.157.1 与 v0.160.0 的参数源码都未保留；Learn CLI Reference 仍有“deprecated compatibility flag”的旧描述。旧脚本按 [迁移记录](https://github.com/openai/codex/releases/tag/rust-v0.147.0) 改用 `--sandbox workspace-write`，不因文档残留再加回旧参数。

如果你不知道该选什么，App 用户默认做法是：

| 场景 | 建议 |
|---|---|
| 只读分析 | read-only / 需要审批 |
| 小范围改 docs | workspace-write / 明确目录 |
| 跑测试 | 允许普通命令，危险命令仍审批 |
| CI runner | 只给 PR diff 或目标目录 |
| 一次性隔离环境 | 才考虑无审批无沙盒 |

### 3.1 命令启动后仍可能需要审批

CLI v0.158.0 默认审查向提权进程发送的终端输入：批准启动一个命令，不代表批准之后输入的所有内容。出现输入审批时，核对目标进程、要输入的内容和它现在的权限，再决定是否继续。仅由内部运行时授予的权限不再制造额外输入审查，但额外的代理文件或网络权限、沙盒绕过及策略变化仍须按当前策略审查。依据：[终端输入审批](https://github.com/openai/codex/pull/47799)、[内部权限与额外授权的区别](https://github.com/openai/codex/pull/48073)。

同版还修正了 Guardian 在审查期间收到新输入的行为：它会在重试次数和期限限制内，按最新授权重新审查同一个待执行动作。“现在进度怎样？”不会自动撤销这个动作；需要停止时明确写出“暂停这项操作，撤销此前对这项操作的授权”，并检查任务与审批状态。取消或重置历史仍会终止原审查，反复更新导致重试预算耗尽时也不会批准。该机制重新判断尚未执行的动作，不能撤回已经发生的写入或外部操作。依据：[新输入与授权撤销](https://github.com/openai/codex/pull/47819)。

自动审查的“无法完成审查”与“审查后拒绝该动作”也要分清。CLI v0.155.0 起会重试部分临时失败；仍无法完成时，动作保持未批准，但不会把未完成的评估直接写成已经认定高风险。遇到前一种结果，先按报错核对服务、网络和请求是否过大，再重新请求审查；需要强制审查的流程不会因服务失败自动放行。依据：[审查失败与风险判断](https://github.com/openai/codex/pull/44482)、[完整动作与审查预算](https://github.com/openai/codex/pull/44569)。

## 4. `codex exec`

无头执行一次任务：

```bash
codex exec "read the repo and summarize test commands"
```

适合：

- CI。
- 脚本化只读分析。
- 生成报告。

不适合：

- 需要频繁交互的大改。

一个更清楚的无头任务示例：

```bash
codex exec "Read package.json and AGENTS.md. Report the install, test, lint, and build commands. Do not modify files."
```

### 4.1 结构化输出和恢复会话

需要让无头任务返回可校验 JSON 时，优先使用当前 `codex exec --help` 中显示的 `--output-schema` 能力：

```bash
mkdir -p schemas
cat > schemas/audit-result.schema.json <<'JSON'
{
  "type": "object",
  "properties": {
    "scripts": {"type": "array", "items": {"type": "string"}},
    "packageManager": {"type": ["string", "null"]},
    "riskyLifecycleHooks": {"type": "array", "items": {"type": "string"}}
  },
  "required": ["scripts", "packageManager", "riskyLifecycleHooks"],
  "additionalProperties": false
}
JSON

codex exec --sandbox read-only \
  --output-schema ./schemas/audit-result.schema.json \
  -o ./audit-result.json \
  "Read package.json. Return each script as name: command in scripts, packageManager or null when absent, and risky lifecycle hook names in riskyLifecycleHooks. Do not modify project files."
```

`codex exec resume` 适合恢复旧的非交互任务上下文。是否能和 `--output-schema` 组合，以你本机 `codex exec resume --help` 为准；教程不要把组合参数写成所有版本都可用。

CLI v0.148.0 起也支持 `codex exec fork`，适合从已有会话另开一个会话分支继续试验。先读 `codex exec fork --help`，区分“继续原会话”与“创建新会话”；恢复或 fork 后，再确认实际 cwd 和继承的权限 profile。

### 报告文件还在，怎样判断是不是这一轮的结果

周二的脚本跑得好好的。周三再跑时，终端里出现一次错误，但目录里照样有一份格式正确的 `test-report.json`。如果文件名一直没变，你能排除它是周二留下来的吗？

实际接入时，给每次运行一个新的输出目录，把**过程记录**和**最后答案**分开保存。操作前看 `codex exec --help`。本机帮助列出了 `--json` 和 `-o`，才用对应写法。所有记录都留在获准保存这批资料的位置，工具参数和回复里可能包含项目内容。

- `--json` 提供逐行事件。每行各自是一段 JSON，通常叫 JSONL。可以从中找出某次命令开始、任务结束或失败的时刻。
- `-o` 指向最后一条消息的文件。让后面的程序读取最终报告时用它。需要约定字段格式，再配合上面的 `--output-schema`。

#### 先用三行材料判断能不能交班

下面按[官方事件示例](https://learn.chatgpt.com/docs/non-interactive-mode)保留少数关键字段，省去用量等信息。这是练习数据，文件名叫 `trace.jsonl`。整段保存为三行，不要加方括号或逗号。

```jsonl
{"type":"turn.started"}
{"type":"item.completed","item":{"id":"m1","type":"agent_message","text":"四项用例已列出。"}}
{"type":"turn.failed","error":{"message":"练习用的连接中断"}}
```

![逐行事件的结尾可以是失败、缺失或完成，只有最后一种情况适合继续核对报告](../../images/codex/12-events.png)

有人看到第二行是 `completed`，就把“已列出”写进周报。注意这一行的主语是 `item`，它说的是一个条目。第三行的 `turn` 指这一轮处理，结果却是失败。给这道单轮练习写一个最小检查，把下面的代码保存为 `inspect-turn.cjs`。

```js
const fs = require('node:fs');
const lines = fs.readFileSync(process.argv[2], 'utf8').trim().split(/\r?\n/);
const events = lines.map(line => JSON.parse(line));
const starts = events.filter(e => e.type === 'turn.started');
const ends = events.filter(e => ['turn.completed', 'turn.failed'].includes(e.type));
if (starts.length !== 1 || ends.length !== 1 || events.at(-1) !== ends[0]) {
  console.error('缺少完整的单轮记录，先核对原文件');
  process.exitCode = 2;
} else if (ends[0].type === 'turn.failed') {
  console.error('这次执行失败，不能交付旧报告');
  process.exitCode = 1;
} else {
  console.log('这轮记录已结束，可以继续核对本轮报告');
}
```

先运行 `node inspect-turn.cjs trace.jsonl`，再依次做两个副本。每次只换命令末尾的文件名。

| 材料 | 最后一行 | 应看到什么 |
|---|---|---|
| `trace.jsonl` | 原来的 `turn.failed` | 退出 1。本轮失败，暂停交付。 |
| `cut.jsonl` | 删除第三行，停在 `item.completed` | 退出 2。记录截断或尚未结束。 |
| `done.jsonl` | 把原第三行整体改成 `{"type":"turn.completed"}` | 退出 0。可以继续查报告内容。 |

这个小程序只识别本题的一轮材料，要求最后一行就是结束事件。遇到多轮对话、末尾另有事件或损坏的 JSON，不要把它当通用解析器。实际自动流程要按所用版本的事件格式处理，并同时记录命令的真实退出码。

最后问自己一个问题。`done.jsonl` 退出 0，目录里却只有周二的报告，现在能发周三的周报了吗？仍然不能。先找到这次命令指定的新输出文件，确认本轮确实生成了它，再核对格式和用例。如果新文件不存在，保留本轮错误，把旧文件标成上一次结果。读者最怕看到的是一份写着“今天检查通过”的旧报告。

## 5. `codex review`

终端审查当前改动：

```bash
codex review
```

适合：

- CI PR 审查。
- 本地提交前快速检查。
- 与 App Review 交叉验证。

## 6. CLI slash commands

在 CLI TUI 输入框输入 `/`，打开当前 slash commands 列表并查看说明。Shell 中运行 `codex --help` 查看子命令和参数；两种帮助入口要分清。

CLI TUI 用户重点掌握以下入口；桌面 App 的命令列表按 CX-03 和当前 `/` 列表核对：

- `/status`
- `/permissions`
- `/plan`
- `/goal`
- `/review`
- `/mcp`
- `/plugins`
- `/compact`
- `/resume`
- `/presets`

如果这些命令没有出现在本机 TUI 的 `/` 列表，以实际列表和当前功能状态为准，不要按教程硬敲。

`/presets`（v0.164.0）管常用提示词。它有 10 个槽位：打开 `/presets`，把一段常用提示词存进槽位；之后再打开它，选对应槽位，提示词就填回输入框，改几个变量就能发。它适合审查开场白、固定排障问法这类每次手打很烦的短提示。长流程仍按 CX-06 做成 Skill，预设只存提示词本身。

### 6.0 `/vim` 和键盘排查

v0.129.0 起，CLI TUI composer 支持 `/vim`。如果你习惯 Vim，可以在当前会话里开启 modal editing；团队教程不要默认要求所有人开 Vim mode，因为新手会被 Normal / Insert 模式卡住。

键盘快捷键异常时先用：

```text
/keymap debug
```

它适合排查终端是否正确上报组合键，不适合写进普通工作流步骤。

### 6.1 `/goal`、`@` mentions 和 session picker

v0.133.0 起 Goals 默认启用，并有专用存储追踪 active turns 之间的进度。写 `/goal` 时要给明确停止条件：

```text
/goal Finish the docs link audit. Stop when every broken local link has either been fixed or listed with a reason.
```

v0.131.0 起，`@` mentions 搜索范围更宽，能覆盖文件、目录、plugins 和 skills。路径不确定时，优先在 TUI 里输入 `@` 搜索，而不是复制一长串容易出错的路径。

session picker 在 v0.132.0 后更适合恢复旧线程：重命名线程会显示 `name (thread-id)`，粘贴文本也能用于搜索。找不到旧任务时，先用 picker 搜标题关键词，再决定是否用 `codex exec resume`。

后续几版增加了这些 **CLI TUI** 入口，使用前仍以本机 TUI 的 `/` 列表为准，不照搬到 App 输入框：

| 需求 | 入口与引入版本 | 操作前核对 |
|---|---|---|
| 留下完整对话记录 | v0.148.0 `/export`，导出到剪贴板或新 Markdown 文件 | 导出目标和内容范围 |
| 查看或切换工作目录 | v0.149.0 `/pwd`、`/cwd`、`/cd` | 切换后的真实目录、仓库与权限 |
| 复制回复的一部分 | v0.150.0 为已有 `/copy` 增加目标选择器 | 选完整回复、代码块还是引文 |
| 给现有任务补上下文 | v0.150.0 `@` 增加任务引用 | 选对任务，分清读取上下文与发送新指令 |
| 翻找旧会话记录 | v0.166.0 键盘驱动的会话记录选择与搜索 | 先用关键词搜标题，再打开对应记录 |

需要批量找任务或向已有任务排队发送消息时，先查看 `codex agents --help` 和 `codex queue --help`（v0.149.0 起）。这些命令会涉及具体任务；真正发送前要确认任务 ID、所在 host 和消息内容。v0.166.0 起，排队流程中断后可用 `codex queue --resume` 恢复；恢复前同样先核对任务 ID 和所在 host。

### 6.2 找回、整理终端任务与工作树

需要管理多个终端任务时，可以先在 Shell 运行 `codex agents --help` 查看本机入口，再用 `codex agents` 打开 agent command center；CLI v0.160.0 的交互列表也有 `/agents`。先选中正确的任务，核对标题和状态，再按底部显示的快捷键操作。v0.160.0 列表末尾的 **Show more** 可用键盘选中，加载更早任务；找不到旧任务时先用它或列表搜索。

| 想做什么 | v0.155.0 起的默认操作 | 结果与核对 |
|---|---|---|
| 暂时隐藏任务 | `Ctrl+W` | 只隐藏选中项，不停止任务；显式恢复或重启TUI后可再次出现 |
| 归档任务 | `Ctrl+E`，检查确认框 | 涉及选中任务及其子代理，先确认范围 |
| 永久删除历史 | `Delete`，检查确认框 | 涉及选中任务及其子代理历史；不要把它当成隐藏 |

自定义 keymap 可以改变默认键，按当前底部提示核对。在本地 Git 仓库里输入 `/worktree`，选择 **Browse worktrees**，可查看托管工作树的路径、所属线程和归档状态，再恢复线程或复制目录。需要清理时选择目标的 **Delete worktree**，先确认没有其他会话正在使用它，再检查确认框；它只移除当前仓库的托管工作树、保留线程历史，会拒绝当前checkout和含本地改动、未跟踪或忽略文件的目录。先处理这些内容，不用文件删除命令绕过检查。

CLI v0.157.0 起，打开的会话若被另一个 App 占用、输入框不可编辑，可按锁定视图提示的 `f` 创建可编辑 fork；本地草稿和排队提示会保留，原会话仍由原App拥有。fork 后再确认工作目录，不能把新聊天分支当作已经创建了独立Git工作树。依据：[任务管理](https://github.com/openai/codex/pull/44433)、[隐藏](https://github.com/openai/codex/pull/44424)、[托管工作树](https://github.com/openai/codex/pull/43942)、[历史加载](https://github.com/openai/codex/pull/49106)、[被占用会话的fork](https://github.com/openai/codex/pull/47185)。

### 6.3 为项目生成或编辑透明背景素材

当前账号、模型和线程提供图像生成工具时，CLI v0.158.0 起可以明确要求透明背景。例如：“为这个测试页面生成一张透明背景的占位图标；不要改页面代码。生成后说明文件位置，让我先检查。”拿到结果后，打开图像检查背景是否透明、尺寸是否合适，再决定是否放入项目和提交。

编辑图片时，先把目标图像带入当前对话并明确选哪一张，例如：“只移除这张图的背景，保留主体，输出透明背景版本。” CLI 启动时可以用 `codex --image ./input.png "只移除这张图的背景，保留主体，输出透明背景版本。"` 附图并说明需求；将路径换成你允许模型处理的本地图片。附图参数依据：[CLI 图像输入](https://github.com/openai/codex/blob/rust-v0.160.0/codex-rs/utils/cli/src/shared_options.rs)。该版也修复了对话中 file-backed 图像的编辑引用；不要把“找不到某个文件引用”当成所有图片都不支持编辑。已有透明图像的编辑应说明是否保留透明，未要求透明时也不能假设默认结果透明。这里给的是使用入口和检查方式，没有生成图片或调用收费服务。依据：[透明背景控制](https://github.com/openai/codex/pull/47484)、[图像文件引用](https://github.com/openai/codex/pull/47956)。

## 7. CLI 管理 MCP / Plugins

当 App 中看不到工具或需要团队统一配置时：

```bash
codex mcp --help
codex
# 在交互界面输入 /plugins
```

排查插件时不要只问“装没装”，还要看它来自哪个 marketplace、当前 marketplace 是否可见、插件是否已在 App / CLI 插件目录里启用。marketplace 管理命令的完整清单见 CX-07，本篇只负责说明 CLI 在 App 主线里的辅助排障角色。

CLI 是管理和排查路径，不是普通用户调用外部工具的唯一方式。

CLI 改完 MCP 或插件 marketplace 后，仍要回 App 核对：

1. App 里能否看到工具或插件。
2. 线程中能否调用。
3. 权限提示是否符合预期。
4. 是否能撤销或禁用。

## 8. `codex remote-control` 最小排查流程

v0.130.0 新增顶层 `codex remote-control` 入口，v0.133.0 又把它前台化并增加 readiness 反馈。排查时不要只看“命令有没有返回”，按这个顺序：

```bash
codex remote-control --help
codex remote-control
```

启动后确认三件事：

1. 终端显示 ready 或 machine status。
2. App / 远端客户端能看到同一台机器。
3. 退出前明确停止前台进程，避免误以为它是后台 daemon。

如果你需要长期后台服务，优先查当前 App server / Remote Connections 官方文档，不要把 `remote-control` 当成无监督系统服务。

## 9. 课堂工坊：三个 CLI 辅助场景

### 案例一：只读诊断仓库命令

目标：用 CLI 快速读项目，不修改文件。

```bash
codex exec "Read package.json, README, and AGENTS.md. Report install, test, lint, and build commands. Do not modify files."
```

你应该看到：输出能说明命令来源；工作区没有新增 diff。适合 CI 或远程服务器上做一次性诊断。

### 案例二：结构化输出给脚本使用

目标：让 `codex exec` 输出机器可读 JSON。

```bash
mkdir -p schemas
cat > ./schemas/repo-commands.schema.json <<'JSON'
{
  "type": "object",
  "properties": {
    "install": {"type": ["string", "null"]},
    "test": {"type": ["string", "null"]},
    "lint": {"type": ["string", "null"]},
    "build": {"type": ["string", "null"]}
  },
  "required": ["install", "test", "lint", "build"],
  "additionalProperties": false
}
JSON

codex exec --sandbox read-only \
  --output-schema ./schemas/repo-commands.schema.json \
  -o ./repo-commands.json \
  "Read package.json, README, and AGENTS.md. Return the documented install, test, lint, and build commands. Use null when a command cannot be confirmed; do not invent one. Do not modify project files."
```

如果当前 CLI 不支持 `--output-schema`，先用 `codex exec --help` 确认本机版本，不要硬套教程参数。

### 案例三：插件排查从 `/plugins` 到 marketplace

目标：确认插件目录和 marketplace 来源。

1. 运行 `codex` 进入 CLI 交互界面。
2. 输入 `/plugins` 浏览插件目录。
3. 如需管理 marketplace 来源，再退出或另开终端运行：

```bash
codex plugin marketplace list
codex plugin marketplace upgrade
```

你应该看到：插件目录用于安装、启用、查看插件；`codex plugin marketplace ...` 用于管理 marketplace 来源，不等于普通插件列表。

## 10. CI 安全原则

| 原则 | 说明 |
|---|---|
| 最小权限 | CI token 只给需要的仓库权限 |
| 外部沙箱 | 无沙盒模式只在 runner 自身可信时使用 |
| 不输出密钥 | 日志中不得打印 secret |
| 明确范围 | 只审查 PR diff 或指定路径 |
| 人工合并 | 自动评论可以，自动合并要慎重 |

### 10.1 CI 中的最小安全模板

```bash
codex exec \
  --sandbox read-only \
  -c 'approval_policy="never"' \
  "Review the current PR diff for correctness, security risks, and missing tests. Do not modify files. Return findings and verification gaps."
```

这只是形状示例。真实 CI 要结合 runner 权限、checkout 范围、token scope、日志脱敏和组织策略。

### 10.2 CLI 排障表

| 症状 | 先跑什么 | 常见原因 |
|---|---|---|
| CLI 命令不存在 | `codex --version`、`codex --help` | 版本过旧或未安装 |
| App 能用但 CLI 不行 | `codex doctor` | PATH、认证、终端、profile 差异 |
| MCP 配置不生效 | `codex mcp list`、`codex mcp --help` | 配置层、server 启动、token |
| `/plugins` 找不到 | 先进入 `codex` TUI | 它是交互命令，不是 shell 子命令 |
| 结构化输出失败 | `codex exec --help` | 当前版本或 schema 不支持 |
| 权限行为不对 | 分别查看配置 profile、`default_permissions`、sandbox 和 approval | 配置叠加、权限 profile 继承或 managed requirements |
| CI 日志泄露信息 | 查 prompt、命令、环境变量 | 禁止 echo secret，轮换凭据 |

## 11. CLI Runbook：四个常用排障场景

### 11.1 App 看不到 MCP

```bash
codex mcp list
codex mcp --help
codex doctor
```

然后回到 App：

1. 重启或刷新 App。
2. 打开目标项目线程。
3. 输入 `/mcp`。
4. 做一个只读工具调用。

CLI 看到配置只是中间证据，App 线程能调用才算主线可用。

### 11.2 CI 里做只读 Review

```bash
codex exec \
  --sandbox read-only \
  -c 'approval_policy="never"' \
  "Review the current diff for bugs, security risks, and missing tests. Do not modify files."
```

CI 中不要默认让 Codex 写代码、提交或 push。先把它当成高信号 reviewer。

### 11.3 权限 profile 排查

```bash
codex doctor
codex --help
codex --sandbox read-only
```

如果团队使用 managed requirements，个人 CLI 参数可能会被组织策略限制。看到行为和本机参数不一致时，先查 managed 配置，而不是反复改命令。

### 11.4 插件 marketplace 排查

```bash
codex
# 在 TUI 输入 /plugins

codex plugin marketplace list
codex plugin marketplace upgrade
```

区分两件事：

- `/plugins` 用于浏览和管理插件体验。
- `codex plugin marketplace ...` 用于管理 marketplace 来源。

不要把 marketplace 来源管理当成普通插件调用。

## 常见问题

### Q1：App 用户不装 CLI 可以吗？

可以，但排查和 CI 会不方便。建议安装，但不先学。

### Q2：CLI 和 App 的配置完全共享吗？

不要做绝对假设。看当前版本和官方文档。能通过 App 设置解决的，优先用 App。

### Q3：CLI 能替代 Automations 吗？

不能完全替代。CLI 适合脚本和 CI；App Automations 是 App 内的后台/周期任务体验。

### Q4：为什么教程不把 CLI 作为第一课？

因为本系列目标是 Codex App 主线。CLI 很强，但新手更容易在终端权限、路径、shell、Git 状态里迷路。先学 App Review 和权限，再学 CLI 更稳。

### Q5：为什么不写一个普通的插件列表 shell 命令？

当前插件目录主入口是在 CLI 交互界面输入 `/plugins`，marketplace 来源管理使用 `codex plugin marketplace ...`。不要臆造不存在或过时的 shell 命令。

### Q6：`codex exec` 适合直接改代码吗？

可以，但新手不建议。无头任务缺少交互反馈，更适合只读分析、结构化报告、CI review。要改代码，优先 App 或交互模式。

### Q7：CLI 输出和 App Review 冲突时信哪个？

先回到 Git diff 和真实命令输出。CLI review 是一个审查视角，App Review 是本地 diff 工作台；最终以文件、测试、PR 和人工判断收口。

---

## 12. `codex doctor`：先诊断，不先重装

遇到 App 或 CLI 异常时，`doctor` 比猜测更好。

```bash
codex doctor
```

它适合检查：

```text
- 本地安装。
- 配置。
- 认证。
- 运行时。
- Git。
- terminal。
- app-server。
- thread inventory。
```

### 12.1 doctor 后怎么问 Codex

```text
下面是 `codex doctor` 的输出。
请帮我判断：
1. 哪些是必须处理的问题
2. 哪些只是提示
3. 先修哪一个
4. 是否影响 App、CLI、MCP 或认证
不要让我粘贴任何密钥。
```

## 13. `codex exec`：脚本里的 Codex

`codex exec` 是非交互模式，适合 CI、脚本和一次性自动化。它默认更适合明确任务，不适合开放式聊天。

### 13.1 基本用法

```bash
codex exec "summarize the repository structure and list the top 5 risky areas"
```

### 13.2 管道输入

```bash
npm test 2>&1 |
  codex exec "summarize the failing tests and propose the smallest likely fix"
```

### 13.3 JSONL 输出

```bash
codex exec --json "summarize the repo structure" | jq
```

JSONL 适合脚本消费，因为你能看到 thread、turn、command execution、file changes、MCP tool calls 等事件。

### 13.4 结构化输出

先把你需要的 JSON Schema 保存为 `schema.json`；完整写法可参照第 4.1 节。`--output-schema` 读取的是本机已有文件，不能只把想要的字段写进 prompt。下面假设 `schema.json` 已准备好：

```bash
codex exec "Extract project metadata" \
  --output-schema ./schema.json \
  -o ./project-metadata.json
```

这适合自动化报表、风险摘要、release metadata。不要把结构化输出当成“事实自动正确”，仍然要看输入质量和任务边界。

### 13.5 恢复非交互会话

```bash
codex exec "review the change for race conditions"
codex exec resume --last "fix the race conditions you found"
```

如果要指定 session：

```bash
codex exec resume SESSION_ID
```

## 14. `codex exec` 权限安全

官方文档强调，自动化里要显式设置最小权限。

```bash
codex exec --sandbox read-only "summarize this repo"
codex exec --sandbox workspace-write "update README install instructions"
codex exec --sandbox danger-full-access "run this in an isolated container only"
```

### 14.1 CI 里不要泄露 API Key

不要把 API key 作为 job-level 环境变量暴露给所有步骤。更安全的做法是：

```text
- 用 Codex GitHub Action。
- 或只在单次 `codex exec` 调用环境里提供。
- 不让 untrusted code 和 key 处在同一进程环境。
```

### 14.2 CI prompt 示例

```text
The CI workflow failed for this commit.
Run the targeted test command if available.
Identify the smallest likely fix.
Do not refactor unrelated files.
If the failure cannot be reproduced, summarize the missing evidence.
```

## 15. `codex mcp`：CLI 管理 MCP 的辅助入口

App 和 CLI 共享 MCP 配置。CLI 适合快速添加和排查。

```bash
codex mcp add context7 -- npx -y @upstash/context7-mcp
codex mcp --help
```

在 TUI 中：

```text
/mcp
```

### 15.1 MCP 排查命令思路

```text
1. 看 config.toml 是否有 server。
2. 看 server command 是否能本机启动。
3. 看 token 环境变量是否存在。
4. 看 App/CLI 是否同一 CODEX_HOME。
5. 新开线程确认能力是否刷新。
```

## 16. `codex plugin marketplace`：管理插件来源，不是列插件按钮

CLI 中 marketplace 管理命令的完整清单放在 [CX-07 Plugins / Connectors](./CX-07-Codex-Plugins连接器完整指南.md)。本篇只记住一句：这里管理的是 marketplace 来源，不是普通插件开关；排查时优先跑 `codex plugin marketplace list` 看当前来源。

浏览和启用插件的常规入口仍然是 App Plugins 页面或 CLI TUI 的：

```text
/plugins
```

### 16.1 本地 marketplace 排查

```text
请帮我排查本地 Codex plugin marketplace。
我会提供 marketplace.json 和目录结构。
请检查：
1. source.path 是否相对 marketplace root
2. 插件是否有 `.codex-plugin/plugin.json`
3. 是否需要重启 Codex
4. 是否应该从 App Plugins 页面或 `/plugins` 查看
```

## 17. `codex review`：终端里的审查入口

CLI review 适合在没有 App Review 面板时做快速审查，或者在 CI 里生成 review 摘要。

```bash
codex review
```

更好的任务描述：

```bash
codex review "Focus on correctness, security, behavior regressions, and missing tests."
```

App 用户要记住：CLI review 可以补充 App Review，但不能替代你在 App 里看 diff、stage、revert 和 inline comments。

## 18. `codex remote-control` 与 app-server

Remote control 和 app-server 属于高级辅助能力。课程里只需要建立概念：

```text
- app-server 是本地 App 相关的服务入口。
- remote-control 帮助确保本地 app-server daemon 以远程控制支持运行。
- 这不是新手第一天要用的功能。
- 涉及网络监听和 token 时，要格外注意安全边界。
```

排查 prompt：

```text
我在排查 Codex remote-control / app-server。
请先解释当前命令会打开什么本地服务、监听范围是什么、是否需要认证 token。
不要建议我暴露到公网。
```

## 19. Windows CLI 特别注意

Windows 上 CLI 和 App 可能面对两个世界：Windows 原生和 WSL。

### 19.1 CODEX_HOME 差异

Windows App 使用：

```text
%USERPROFILE%\.codex
```

WSL CLI 默认使用 Linux home 下的：

```bash
~/.codex
```

如果你想共享配置，可以设置：

```bash
export CODEX_HOME=/mnt/c/Users/<you>/.codex
```

不要盲目共享。先确认你确实需要 App 和 WSL CLI 共享 auth、config、sessions。

### 19.2 PowerShell 与 Bash 命令差异

```powershell
Get-ChildItem
where.exe git
$env:CODEX_HOME
```

```bash
ls
which git
echo "$CODEX_HOME"
```

课程里给命令时要标清 Windows PowerShell 还是 Bash，避免学生直接复制失败。

## 20. CLI 与 App 的配合案例

### 20.1 用 CLI 生成诊断，App 解释

```bash
codex doctor > codex-doctor.txt
```

App prompt：

```text
请读取 codex-doctor.txt。
帮我判断哪些问题会影响 Codex App 使用。
不要修改配置，先给排查顺序。
```

### 20.2 用 CLI 做结构化摘要

```bash
git log --oneline -20 |
  codex exec "group these commits into release note categories" \
  -o release-summary.md
```

App prompt：

```text
请审查 release-summary.md 是否夸大了用户影响。
只改措辞，不改变 commit 事实。
```

### 20.3 用 CLI 管 MCP，用 App 做任务

```bash
codex mcp add context7 -- npx -y @upstash/context7-mcp
```

App prompt：

```text
请确认当前线程能否使用文档 MCP。
如果不能，帮我排查配置刷新、项目作用域和工具可见性。
```

## 21. CLI 反模式

| 反模式 | 风险 |
|--------|------|
| 为省事长期 `danger-full-access` | 破坏本地安全边界 |
| 在 CI job-level 暴露 API key | 被构建脚本或依赖读取 |
| 用 CLI 绕过 App Review | diff 没被认真看 |
| 把所有任务都塞进 `exec` | 缺少交互澄清 |
| Windows/Bash 命令混用 | 学生复制失败 |
| 不看 `codex --help` 和当前版本 | 课程命令过期 |

## 22. 综合工坊：用 CLI 做一次只读 CI 日志分析

### 22.1 准备日志

```bash
gh run view 123456 --log > ci.log
```

### 22.2 用 `codex exec` 分析

```bash
cat ci.log |
  codex exec "Summarize the CI failure. Identify the first failing job, likely root cause, and next three debugging steps. Do not propose broad refactors." \
  -o ci-summary.md
```

### 22.3 回到 App

```text
请读取 ci-summary.md。
帮我判断这个失败适合：
1. 本地 App 修
2. Cloud 修
3. 只在 CI 配置里修
4. 需要人工调查
不要修改文件。
```

这个工坊展示 CLI 的定位：处理管道输入，再回 App 做决策和 Review。

## 23. 综合工坊：CLI + App + Cloud 三段式

```text
CLI:
  抓取 CI 日志并生成摘要

App:
  判断任务范围，整理 handoff

Cloud:
  修复可复现失败

App:
  Review diff，准备 PR 描述
```

### 23.1 命令

```bash
gh run view 123456 --log |
  codex exec "Turn this CI log into a concise handoff for a repair task." \
  -o cloud-handoff.md
```

### 23.2 App prompt

```text
请读取 cloud-handoff.md。
把它改写成适合 Codex Cloud 的任务 prompt。
要求范围小、禁止无关重构、包含建议验证命令。
```

## 24. CLI 作业：把命令改成安全版本

原命令：

```bash
codex exec --sandbox danger-full-access "fix project"
```

要求改成三种安全版本：

```bash
codex exec --sandbox read-only "summarize the project and suggest narrow fixes"
```

```bash
codex exec --sandbox workspace-write "update README install commands only"
```

```bash
npm test 2>&1 |
  codex exec --sandbox read-only "summarize the failing tests and likely root cause"
```

学生要解释每个版本适合的场景。

## 25. CLI 长案例：从 CI 失败日志到 App 里的最小修复

CLI 最适合做“把大量文本变成可执行判断”的工作。下面这个案例不要求 Codex 直接改代码，而是先把 CI 失败日志整理成 App 可以接手的任务。

第一步，把日志交给只读 `exec`。

```bash
npm test 2>&1 |
  codex exec --sandbox read-only "
  Summarize this test failure.
  Output:
  1. failing test names
  2. likely root cause
  3. files to inspect first
  4. smallest next local action
  Do not suggest broad refactors.
  "
```

这个命令的重点是 `--sandbox read-only`。你让它读日志、压缩信息、给下一步。这样即使日志很长，也不会把错误分析和文件写入混在一起。

第二步，把结果带回 App。

```text
我刚用 CLI 分析了 CI 日志，得到：

- failing test: auth redirect preserves callback URL
- likely root cause: redirect helper drops query params
- inspect first: src/auth/redirect.ts, tests/auth-redirect.test.ts

请在 App 里只读确认这些文件是否相关。
不要修改文件，先给我最小修复计划。
```

第三步，App 里再决定是否写代码。

```text
根据刚才的只读计划，执行最小修复。

边界：
1. 只修改 redirect helper 和对应测试。
2. 不改 auth UI。
3. 如果需要改其他文件，先暂停说明原因。
4. 修完后运行相关测试。
```

第四步，回到 CLI 做日志复盘。

```bash
npm test -- auth-redirect 2>&1 |
  codex exec --sandbox read-only "
  Compare this output with the earlier failure.
  Tell me whether the targeted test now passes.
  If it fails, summarize only the remaining failure.
  "
```

这个流程让 CLI 和 App 各做擅长的事：CLI 读长日志、压缩信息；App 承接本地 diff、Review 和人工决策。不要把 CLI 当成 App 的替代品，也不要把 App 当成日志处理器。

## 26. JSON 输出案例：让 `codex exec` 进入脚本，但别让脚本乱改项目

当你想把 Codex 接进脚本时，自然会想到结构化输出。结构化输出适合“判断、分类、摘要”，不适合“自动相信并执行”。

一个只读风险分类示例：

```bash
git diff --stat |
  codex exec --sandbox read-only -o ./diff-classification.json "
  Classify this diff summary into one of:
  docs-only, tests-only, code-low-risk, code-needs-review.
  Return JSON with keys: category, reason, suggested_next_step.
  "
```

脚本从 `diff-classification.json` 读取最终消息，先解析 JSON 并核对字段；解析失败或字段缺失时停止消费，不能直接根据 `category` 自动 push 或 merge。`--json` 输出的是运行事件的 JSONL 流，适合记录事件；它不会把 stdout 变成一个分类对象。需要严格约束最终 JSON 时，按照第 4.1 节先准备 JSON Schema，再加入 `--output-schema`。更稳的做法是把分类结果作为提示：

```text
如果 category 是 docs-only：
- 提示用户仍然打开 Review 面板看 diff。
- 可以建议运行 docs lint。

如果 category 是 code-needs-review：
- 不自动继续。
- 提醒用户回到 App 或 PR review 流程。
```

一个更接近团队使用的 prompt：

```text
Return JSON only.

Schema:
{
  "category": "docs-only | tests-only | code-low-risk | code-needs-review",
  "reason": "short explanation",
  "suggested_next_step": "one concrete next action",
  "needs_human_review": true
}

Rules:
1. If source code files changed, needs_human_review must be true.
2. If auth, payment, permissions, migrations, dependencies, or CI config changed, category must be code-needs-review.
3. Do not claim tests passed unless test output is provided.
```

这段不是为了让 Codex 做最后裁判，而是让脚本输出稳定、可读、可记录。CI 和脚本里的 Codex 越自动，权限越要窄；越想省人工，越要把“人工必须决定的点”写清楚。

## 27. CLI 排障案例：同一个错误，先判断是哪一层

很多 CLI 问题不是 Codex 本身坏了，而是路径、shell、登录、项目状态或配置层级出了问题。不要第一步就重装。

### 27.1 命令在 App 里能跑，CLI 里不能跑

先问：

```text
1. CLI 当前目录是不是同一个项目？
2. Windows 原生和 WSL 是否用了不同 home？
3. `CODEX_HOME` 是否不同？
4. CLI 是否能看到同一份 AGENTS.md？
5. App 的权限设置和 CLI sandbox 是否一致？
```

可用 prompt：

```text
我在 App 里能完成任务，但 CLI 里失败。
请帮我按层排查：
1. 当前目录和项目根目录。
2. 登录状态。
3. CODEX_HOME。
4. AGENTS.md 发现路径。
5. sandbox / approval 设置。

不要修改配置，先列出我应该检查的命令和原因。
```

### 27.2 CLI 能跑，但结果和 App 不一致

这通常是上下文不一致，不一定是模型不一致。先确认：

```text
- App 线程里有没有额外上下文？
- CLI prompt 是否漏了目标、范围、验证命令？
- CLI 是否运行在另一个分支或 worktree？
- 是否有不同的 config profile？
- 是否有项目-local 配置未被信任或未加载？
```

修正 prompt：

```text
请比较我在 App 和 CLI 中给 Codex 的上下文差异。
目标是找出为什么 CLI 输出和 App 不一致。
只分析可能原因，不修改文件。
```

### 27.3 CLI 卡在权限或沙盒

不要直接切到 full access。先把任务拆小：

```text
请把这个 CLI 任务拆成两步：
1. read-only 能完成的信息收集。
2. 需要写权限或外部访问的动作。

每一步说明需要的最低权限。
```

然后分别执行：

```bash
codex exec --sandbox read-only "inspect the project and suggest a narrow fix"
```

等范围清楚后再进入 App 或 workspace-write。课程里要让读者形成一个习惯：CLI 权限越大，prompt 越要具体；prompt 越模糊，sandbox 越要保守。

## 28. CLI 与 Cloud 的边界：远端任务不要从终端一键扔出去

CLI 可以帮助你启动或浏览 Cloud 任务，但 Cloud 任务是否适合远端执行，仍然要先判断。

适合：

```text
- CI 失败可复现。
- 仓库已推到 GitHub。
- setup script 能安装依赖。
- 任务范围能写成 5-10 行。
- 结果能通过 diff 和测试检查。
```

不适合：

```text
- 依赖本机未同步文件。
- 需要访问本地浏览器状态。
- 需要秘密信息在 agent 阶段使用。
- 需要人工不断选择方向。
- 任务描述只有“帮我优化一下”。
```

一个合格的 CLI 到 Cloud handoff：

```bash
codex cloud exec --env ENV_ID "
Fix the failing auth redirect test.

Context:
- Branch contains the failing test.
- Failure: redirect target drops query params after login.
- Relevant files likely include auth redirect helper and auth redirect test.

Constraints:
- Do not refactor auth module.
- Do not add dependencies.
- Return changed files and commands run.
"
```

Cloud 返回后，仍然回到 App 或本地 Review：

```text
请只读审查 Cloud 返回的 diff。
确认：
1. 是否只处理 auth redirect。
2. 是否有无关文件。
3. 测试证据是否足够。
4. 我本地应该再跑什么命令。
```

CLI 的高阶能力不是"更快把任务扔出去"，而是把任务边界写清楚、把结果带回来、把人工判断保留下来。

## 29. CLI 安全练习：把危险命令拆成两段

很多危险 CLI 用法不是因为命令本身恶意，而是把“分析”和“执行”绑在了一起。

坏命令：

```bash
codex exec --sandbox danger-full-access "find and fix all security issues"
```

拆成第一段，只读：

```bash
codex exec --sandbox read-only "
Inspect the repository for security-sensitive areas.
Output likely risks, files to inspect, and suggested narrow next tasks.
Do not modify files.
"
```

第二段，限定写入：

```bash
codex exec --sandbox workspace-write "
Fix only the hardcoded debug log in src/auth/session.ts.
Do not modify auth flow, dependencies, config, or tests except the matching regression test.
"
```

第三段，再只读审查：

```bash
codex exec --sandbox read-only "
Review the current diff for security regression and scope creep.
Do not modify files.
"
```

课程练习可以让学生把下面的危险任务全部拆成“只读分析 -> 窄写入 -> 只读审查”：

```text
1. fix all tests
2. clean up the whole repo
3. improve auth security
4. update dependencies
5. prepare release
```

这套练习会训练一个核心习惯：CLI 越强，越要把阶段拆开。不要让一个高权限 prompt 同时决定问题、修改文件、证明自己正确。

## 📝 总结与检查清单

完成本课后，请确认以下所有项：

- [ ] 理解CLI是App的辅助，不是主线
- [ ] 掌握`codex exec`无头执行和`codex review`终端审查
- [ ] 知道审批和沙盒参数的组合使用
- [ ] 不把CLI教程写成Codex主线
- [ ] CI中遵循最小权限、不输出密钥、人工合并原则

**全部勾选后即掌握 Codex CLI 辅助。**

---

## 附录

### A. CLI命令速查

| 命令 | 用途 |
|------|------|
| `codex --help` | 查看帮助 |
| `codex` | 交互模式 |
| `codex app` | 打开或配合App |
| `codex exec "任务"` | 无头执行 |
| `codex review` | 审查当前改动 |
| `codex mcp list` | 列出MCP工具 |
| `/plugins` | CLI交互界面中浏览插件目录 |
| `codex plugin marketplace list` | 列出插件 marketplace 来源 |

### B. 推荐学习资源

- **Codex CLI 官方文档**：https://developers.openai.com/codex/cli
- **本系列上一篇**：[CX-11 Web / Cloud 辅助](./CX-11-Codex-Web-Cloud辅助指南.md)
- **本系列下一篇**：[CX-13 安全与企业](./CX-13-Codex安全企业完整指南.md)

---

**课程制作**：老金
**最后更新**：2026年12月12日
**许可**：本课程采用 MIT License；转载、复制或二次分发时必须保留版权声明与许可声明

---

## 下一步

下一篇：[CX-13 安全与企业基线](./CX-13-Codex安全企业完整指南.md)。
