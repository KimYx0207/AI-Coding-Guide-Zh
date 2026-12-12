# CX-12 Codex 命令行实操，从检查版本到脚本调用

需要在终端里查参数、批量生成检查报告，或者给持续集成（CI）流程增加一项分析时，再来用 Codex CLI。CLI 就是命令行工具。桌面应用和你从终端执行的 `codex` 可能来自不同安装渠道。

## 先认清正在用的版本

```bash
codex --version
codex --help
codex login status
codex exec --help
```

如果第一条找不到程序，请按[官方安装页](https://learn.chatgpt.com/docs/codex/cli)选择适合本机的方式。已有 Node.js 和 npm 的环境可选 `npm install -g @openai/codex`，Mac 也可用 `brew install --cask codex`。选择一个渠道，以后沿用同一渠道更新。安装后重新打开终端，确认能看到版本号。

**第一次登录。** 若 `codex login status` 提示未登录，在终端运行 `codex login`。按提示在浏览器里选择账号，确认完成后回到终端，再运行 `codex login status`。如果已经登录，无需重复授权。组织使用统一认证或模型网关时，按管理员提供的方式接入。参见[官方身份验证说明](https://learn.chatgpt.com/docs/auth)。

装过却没有找到预期选项时，Windows PowerShell 用 `Get-Command codex -All` 看路径，macOS 或 Linux 用 `type -a codex`。还可以运行 `codex doctor` 排查本地安装、配置和运行环境。分享诊断记录前，遮住账号、内部路径和服务地址。

### 从 0.167.0 升级，哪些地方影响操作

本次在 Windows 核对了独立安装的 0.167.0 的帮助。下面的新版变化来自 OpenAI 发布记录。安装版本不同，先看对应子命令的 `--help`。

| 版本 | 实际影响 |
|---|---|
| [0.170.0](https://github.com/openai/codex/releases/tag/rust-v0.170.0) | 实验支持跨环境使用同名 MCP 服务。切换主机后核对目标服务器和授权账号。 |
| [0.175.0](https://github.com/openai/codex/releases/tag/rust-v0.175.0) | `codex exec --cloud` 可以从脚本启动云端任务。`/diff` 能从子目录查看整份工作树的变化，`/status` 能显示自定义模型服务返回的限额。 |
| [0.177.0](https://github.com/openai/codex/releases/tag/rust-v0.177.0) | 云端可用 `/plugins` 搜索已安装的 ChatGPT 插件。切换命令中心、临时对话和主对话时，终端能保留实时输出和编辑状态。 |
| [0.177.3](https://github.com/openai/codex/releases/tag/rust-v0.177.3) | 内置模型目录默认使用 GPT-6.3 Astra，Amazon Bedrock 和 Google Vertex AI 也加入支持。部分平台不支持的持续推理选项会隐藏，Vertex AI 上也隐藏 Fast 模式。 |

## 在练习仓库启动一次只读对话

确认当前目录是[CX-02 桌面工作流](./CX-02-Codex-App桌面工作流完整指南.md)的练习仓库，完成登录后再运行。下面的对话和脚本会调用模型并消耗用量。

```bash
codex --sandbox read-only --ask-for-approval never
```

`read-only` 用来限制命令写入。`never` 表示不弹出审批请求，遇到不允许的动作会失败。外部工具的访问还要单独限制。进入对话后，请它解释 `progress.cjs` 的计算过程，先别运行代码。

- 经常重复同一句要求时，用 `/presets` 保存提示词，调用后先改好路径再发送。要切换模型时看 `/model` 的当前可用项。
- 需要附图时，可以在启动时使用 `codex --image ./input.png "解释截图中的布局问题"`。先确认图片允许提供给模型。
- 需要找回一段工作时，用 `codex resume` 选择原会话。`codex fork` 可以从旧记录另开一段对话。分叉后先核对目录，两个对话可能仍会编辑同一份文件。
- 要独立尝试另一种改法时，在 Git 仓库里查看 `codex --worktree` 的支持情况。用 `/worktree` 浏览已托管的目录时，先检查未提交文件和仍在运行的任务。

## 让脚本拿到一份可解析的报告

前面的 `/presets`、`/model` 要在 Codex 的对话框里输入。下面以 `codex` 或 `node` 开头的命令都在系统终端里执行。如果刚才的对话还开着，可以另开一个终端，进入同一份练习目录。先确认当前目录里有 `progress.test.cjs`，再继续。

`codex exec` 用于运行一次无需交互的任务。最简单的用法如下。

```bash
codex exec --sandbox read-only "只读 progress.test.cjs，列出已有测试的输入和期望值，不执行代码。"
```

要让其他程序读取结果，在练习目录新建 `test-report.schema.json`，写下允许的字段和类型。这份格式约定称为 JSON Schema。

```json
{
  "type": "object",
  "properties": {
    "cases": {"type": "array", "items": {"type": "string"}},
    "coversThreeOfEight": {"type": "boolean"}
  },
  "required": ["cases", "coversThreeOfEight"],
  "additionalProperties": false
}
```

下面这条命令可以整行复制。运行前先认清三个文件。

- `progress.test.cjs` 是要读的测试文件。请助手列出所有断言，另查有没有 3/8 这一组输入。
- `--output-schema` 后的 `test-report.schema.json` 规定报告的格式。
- `-o` 后的 `test-report.json` 是要写出的报告。模型在只读沙盒里工作，命令行本身仍会写文件，请先确认这个文件名没有被占用。

```bash
codex exec --sandbox read-only --output-schema ./test-report.schema.json -o ./test-report.json "只读 progress.test.cjs。按断言顺序在 cases 中逐条写成 完成数/总数=期望值，数字之间不留空格。在 coversThreeOfEight 中说明是否已有 3/8 测例。不要执行代码。"
```

先看命令是否正常退出，再读取 `test-report.json`。原始测试只有四条，`coversThreeOfEight` 应为 `false`。如果你沿用第 2 篇做完第三轮的副本，这一项应该已经是 `true`。打开测试文件，对照报告里的每一项，检查是否有漏掉或凭空多出来的断言。

### 文件能解析，内容就一定对吗

下面这份报告符合刚才规定的字段类型，仔细看却会发现一个矛盾。即使暂时没有登录 CLI，也可以把它另存为 `trial-report.json`，用 Node.js 做完这一段。

```json
{
  "cases": ["2/4=50", "0/0=0", "4/4=100", "1/3=33"],
  "coversThreeOfEight": true
}
```

列表里没有 3/8，最后一行却说已经覆盖。要让后续脚本遇到这种矛盾就停下来，可以在练习目录新建 `verify-report.cjs`，加入下面几项针对这道题的检查。

```javascript
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const report = JSON.parse(readFileSync(process.argv[2], 'utf8'));
assert.ok(Array.isArray(report.cases), 'cases 应是数组');
for (const item of report.cases) {
  assert.match(item, /^\d+\/\d+=\d+$/, '用例应写成 完成数/总数=期望值');
}
const matches = report.cases.filter(item => item.startsWith('3/8='));
assert.equal(report.coversThreeOfEight, matches.length > 0, '3/8 标记与用例列表不一致');
for (const item of matches) assert.equal(item, '3/8=38', '3/8 应取 38');
console.log('报告内部一致');
```

先运行 `node verify-report.cjs trial-report.json`。应该看到「3/8 标记与用例列表不一致」。只在这份试验报告里把 `true` 改成 `false`，再运行一次，应该能看到「报告内部一致」。还可以改回 `true` 并在数组里加入 `"3/8=37"`，观察它能否拦下另一种错误。

现在用 `node verify-report.cjs test-report.json` 检查模型生成的那份报告。脚本只能发现列表和标记互相矛盾、格式不对，或 3/8 算错。若模型同时漏写了那条断言并把标记填成 `false`，它仍然会通过。这就是为什么还要打开源文件核对。真要检查程序行为，继续运行 `node progress.test.cjs`。

### 放进自动流程前，先试一次失败

再把报告文件名换成一个确实不存在的文件名，运行同一条检查。应看到 `ENOENT`。在 PowerShell 紧接着输入 `$LASTEXITCODE`，在 Bash 里输入 `echo $?`，应该能读到非零退出码。自动流程遇到这种情况就要停止，避免把上次留下的报告发出去。每次试跑可以用一个新的输出文件名，先看本次命令是否正常退出，再交给下一步。

`--json` 会向标准输出写入逐行的事件记录（JSONL），不能把整段输出当成最终的一个 JSON 对象。要了解任务经过就读事件，要把最后的答案交给上面的检查脚本就读 `-o` 指定的文件。参见[官方非交互模式说明](https://learn.chatgpt.com/docs/non-interactive-mode)。

## 报告文件还在，怎样判断是不是这一轮的结果

周二的脚本跑得好好的。周三再跑时，终端里出现一次错误，但目录里照样有一份能通过上面检查的 `test-report.json`。如果文件名一直没变，你能排除它是周二留下来的吗？

实际接入时，给每次运行一个新的输出目录，把**过程记录**和**最后答案**分开保存。操作前看 `codex exec --help`。本机帮助列出了 `--json` 和 `-o`，才用对应写法。所有记录都留在获准保存这批资料的位置，工具参数和回复里可能包含项目内容。

- `--json` 提供逐行事件。每行各自是一段 JSON，通常叫 JSONL。可以从中找出某次命令开始、任务结束或失败的时刻。
- `-o` 指向最后一条消息的文件。让后面的程序读取最终报告时用它。需要约定字段格式，再配合上面的 `--output-schema`。

### 先用三行材料判断能不能交班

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

## 查改动、找任务、恢复对话

```bash
codex review --uncommitted
codex review --base main
codex review --commit HEAD
```

三条审查命令选一条即可。依次检查未提交改动、与目标分支的差异、指定提交。把 `main` 换成项目实际使用的基础分支。要审查的内容涉及私有代码时，先确认项目允许使用这一服务。

如果要继续一次脚本任务，看 `codex exec resume --help`。想沿用上下文另试方案，看 `codex exec fork --help`。在命令中心用 `codex agents` 核对目标后，才向已有任务排队发送消息。

```bash
codex queue --thread "实际会话 ID" --message "请只报告已有结果，停止后续修改。" --resume
```

**消息排队成功不代表会话已恢复。** 0.167.0 的 `codex queue --help` 明确说明，`--resume` 会在排队后尝试恢复，恢复失败只发出警告，命令仍可成功退出。要立即停止任务，直接检查并使用任务的停止操作，别把排队消息当成紧急停止按钮。

排查工具连接看[CX-05 MCP 外部工具](./CX-05-Codex-MCP外部工具完整指南.md)和[CX-07 插件与连接器](./CX-07-Codex-Plugins连接器完整指南.md)。远程控制使用前先读 `codex remote-control --help`。如果只想从手机继续本地任务，优先按[CX-02 桌面工作流](./CX-02-Codex-App桌面工作流完整指南.md)的配对步骤操作，不需要自行向公网开放服务端口。

---

[CX-11 云端任务](./CX-11-Codex-Web-Cloud辅助指南.md) · [教程目录](../../README.md) · [CX-13 企业安全](./CX-13-Codex安全企业完整指南.md)

老金 · 公众号「老金带你玩AI」 · 2026-12-12 修订 · [MIT 许可](../../LICENSE)
