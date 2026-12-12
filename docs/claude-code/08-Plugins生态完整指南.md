# 08 Claude Code 插件实战，从安装到自己做一个工具计数器

> 老金 · 公众号「老金带你玩AI」 · 2026-12-12 修订 · [官方文档](https://code.claude.com/docs/en/plugins) · [版本记录](https://github.com/anthropics/claude-code/releases/tag/v2.1.346)

一个技能能教 Claude 怎样审查文档。如果还要把技能、外部工具和自动执行的脚本一起交给同事，可以把它们装进一个插件。插件市场（Marketplace）负责列出这些插件，安装前还要单独检查每个插件的来源和代码。

## 先看清插件会做什么

在 Claude Code 会话中输入 `/plugin`，浏览市场和已安装列表。打开某个插件的详情，查看来源、版本、会运行的命令、需要的账号，以及要安装到个人还是项目。只想试一个陌生插件时，先读代码，别急着粘贴安装命令。

[2.1.339 发布记录](https://github.com/anthropics/claude-code/releases/tag/v2.1.339)改变了安装步骤。手动输入 `/plugin install 名称@市场名` 会直接按用户范围安装，已打开的会话也会自动加载新插件。想先看详情，就从 `/plugin` 菜单进入。支持 Git 地址的版本还可直接指定 `owner/repo`。无论从哪里安装，都要核对实际来源。

安装后查看新技能能否被调用。需要暂停时，先在 Installed 页禁用插件。如果要卸载，可以从同一页面操作，或先查看 `claude plugin uninstall --help`。从 [2.1.346](https://github.com/anthropics/claude-code/releases/tag/v2.1.346) 起，保存的选项或密钥可能未清除时会有提示。检查提示中的位置，外部服务的授权另行撤销。

## 本地练习一，做一个问候技能

在空的练习目录中创建以下两个文件。`.claude-plugin` 只放清单，`skills` 与它同级。插件名会加到命令前面，这样两个插件里的同名技能也容易区分。

![清单和技能分属两个同级目录，清单里的插件名与技能所在的目录名组成调用命令](../../images/claude-code/08-plugin.png)

读图时，从最下面的命令往回找。冒号左边取自 `plugin.json` 的 `name`，右边的 `hello` 对应 `SKILL.md` 所在的目录。把 `skills` 误放进 `.claude-plugin`，即使清单写对了，也可能找不到技能。

`hello-world-plugin/.claude-plugin/plugin.json`

```json
{
  "name": "hello-world-plugin",
  "description": "A simple hello world plugin for learning",
  "version": "1.0.0",
  "author": {
    "name": "Claude Student"
  }
}
```

`hello-world-plugin/skills/hello/SKILL.md`

```markdown
---
description: 用中文向读者问好，询问今天想完成的任务。
disable-model-invocation: true
---

请简短地向读者问好，并问他今天想做哪一件事。不要运行工具。
```

从 `hello-world-plugin` 的上一级目录启动。

```bash
claude plugin validate ./hello-world-plugin
claude --plugin-dir ./hello-world-plugin
```

进入会话后输入 `/hello-world-plugin:hello`。如果能收到问候，说明技能已经加载。这种启动方式方便开发，不需要先把练习发布到市场。加载多个目录时，每个目录前都要有自己的 `--plugin-dir`。

<a id="45-做一个-mods让工具调用次数显示出来"></a>

## 本地练习二，用 Mod 统计工具调用次数

刚才的技能靠文字告诉模型怎样回答。Mod 可以在 Claude Code 进程里运行 JavaScript 或 TypeScript，直接接收工具调用、命令和界面事件。下面做一个自己能检查的计数器。

这项练习需要 Claude Code 2.1.287 或更高版本，建议先用普通终端。`claude -p` 和 Agent SDK 可以运行相关函数，却不会画出这里的终端界面。Remote Control 的计数显示在本机。其他入口见[官方支持范围](https://code.claude.com/docs/en/plugins/mods/overview#where-mods-run)。

**只加载你信任的代码。** Mod 可以使用当前用户的本机权限，Bash 沙盒不会隔离它。从 [2.1.321](https://github.com/anthropics/claude-code/releases/tag/v2.1.321) 起，Mod 自己发出的 `$.tool.call` 和 `$.mcp.call` 不再弹出审批提示，拒绝规则和组织策略仍适用。团队部署还应检查[组织控制](11-企业实战完整指南.md#mods-的信任与组织控制)。

### 准备三个文件

在一个空的练习目录里，新建下面的结构。`guide-tool-counter` 是我们的插件名字，别放到你的真实业务项目里边改边试。

```text
guide-tool-counter/
├── .claude-plugin/
│   └── plugin.json
└── hooks/
    ├── hooks.json
    └── register.js
```

macOS / Linux 的 Bash 或 Zsh：

```bash
mkdir -p guide-tool-counter/.claude-plugin guide-tool-counter/hooks
```

Windows PowerShell：

```powershell
New-Item -ItemType Directory -Force guide-tool-counter\.claude-plugin, guide-tool-counter\hooks
```

将下面内容分别保存为对应文件。文件名和目录要对上，尤其不要把 `hooks.json` 放进 `.claude-plugin`。

**`guide-tool-counter/.claude-plugin/plugin.json`**：

```json
{
  "name": "guide-tool-counter",
  "version": "0.1.0",
  "description": "本地练习：统计工具调用，并提供计数命令",
  "author": { "name": "AI Coding Guide 教学示例" }
}
```

**`guide-tool-counter/hooks/hooks.json`**：

```json
{
  "description": "工具计数练习的函数入口",
  "modules": ["./register.js"]
}
```

`modules` 告诉 Claude Code 去哪里找函数文件，路径相对于这个 `hooks.json`。它是插件含有 Mod 的入口；不需要另装一个 npm SDK，也不需要构建项目，Claude Code 可以直接加载 `.js` 和 `.ts`。

**`guide-tool-counter/hooks/register.js`**：

```javascript
let toolCount = 0

export function register(on) {
  on('session.start', async ($, event, next) => {
    await $.command.register({
      name: 'count-tools',
      description: '查看本次加载以来的工具调用次数',
    })
    return next(event)
  })

  on('tool.call', async ($, event, next) => {
    toolCount += 1
    $.ui.invalidate('ui.render')
    return next(event)
  })

  on('command.run', { command: 'count-tools' }, async () => {
    return { text: '本次加载以来，工具调用次数：' + toolCount }
  })

  on('ui.render', { component: 'Spinner' }, async ($, event, next) => {
    return next({
      ...event,
      props: { ...event.props, suffix: ' · 工具调用：' + toolCount },
    })
  })
}
```

`register` 注册四个处理函数。会话开始时创建 `/count-tools` 命令，每次工具调用都给计数加一并要求刷新界面。输入命令时，它返回当前数字。绘制等待动画时，它把计数加到旁边。`next(event)` 会让原来的工具调用继续执行。

### 先做离线测试

在插件根目录的上一级运行 `claude plugin validate ./guide-tool-counter`。核对输出里是否有 `session.start`、`tool.call`、`command.run` 和 `ui.render` 四个事件。静态检查只能发现配置或代码中的一部分问题，接着要验证计数结果。

如果你想先验证函数，再进入真实会话，可以给它写一个离线测试。新建 `guide-tool-counter/tests/counter.test.ts`，内容如下：

```typescript
import { expect, test } from 'claude-code/testing'

test('两次工具事件后，命令返回次数2', async ($, on) => {
  on('tool.call', () => ({ result: '练习返回值' }))

  await $.tool.call({ tool: 'Bash', command: 'echo demo' })
  await $.tool.call({ tool: 'Read', file_path: 'README.md' })

  const reply = await $.command.run({ command: 'count-tools', args: '' })
  expect(reply.text).toBe('本次加载以来，工具调用次数：2')
})
```

在插件目录里运行：

```bash
cd guide-tool-counter
claude plugin test
```

这里用测试函数接住了工具调用，返回固定练习值，**不会执行 `echo demo`，也不会读取 README**。预期是 `1 pass`、`0 fail`。官方测试工具无需会话、登录或网络；它验证这两个事件经过计数函数后的结果，不等于真实模型或界面已经实测。更多测试方式见[官方测试教程](https://code.claude.com/docs/en/plugins/mods/test)。

本次把上面的四份文件放进独立练习目录，用 Claude Code 2.1.311 运行了离线检查。`claude plugin validate` 通过，另有一条面向目录上架的 `ICON_MISSING` 缺少图标警告。`claude plugin test` 的结果为 1 项通过、0 项失败。没有连接模型或上架插件，下面的真实界面和热重载效果仍需在交互会话里观察。

### 如果每看一次数字，它就偷偷加一次呢

上一条测试调用了两次工具，最后只看一次计数。要是查看次数的命令在回答后又给数字加了 1，那次回答仍然完全正确。等你第二次查看，数字才会变。

按照[官方离线测试方法](https://code.claude.com/docs/en/plugins/mods/test)，在插件里的 `tests` 目录另建 `read-count.test.ts`。保留原来的 `counter.test.ts`，这样可以对比同一个错误能被哪条测试找出来。

```typescript
import { expect, test } from 'claude-code/testing'

test('查看数字不应改变数字，读一次文件只增加一次', async ($, on) => {
  on('tool.call', () => ({ result: '练习返回值' }))
  const count = async () => {
    const reply = await $.command.run({ command: 'count-tools', args: '' })
    return reply.text
  }
  expect(await count()).toBe('本次加载以来，工具调用次数：0')
  expect(await count()).toBe('本次加载以来，工具调用次数：0')
  await $.tool.call({ tool: 'Read', file_path: 'README.md' })
  expect(await count()).toBe('本次加载以来，工具调用次数：1')
  expect(await count()).toBe('本次加载以来，工具调用次数：1')
})
```

仍在 `guide-tool-counter` 目录运行 `claude plugin test`。第二份测试从零开始。它先查两次，再模拟一次 Read，最后又查两次。四个读数依次应为 `0、0、1、1`。

在练习副本里做一次对照。只在 `register.js` 中找到处理 `command.run` 的返回语句，把行末的 `+ toolCount` 暂时改成 `+ toolCount++`。这个写法先用当前的数拼出回答，再把变量加一。别改处理 `tool.call` 的那一行。

再运行一次。原来那条测试仍会通过，新测试第二次查询却会看到 1，预期是 0。恢复原来的返回语句，确保两项都通过，再继续下一节。若输出显示 `timed out`，那次没有得到能比较的数字。等电脑空闲后再重试这组离线测试，别把超时算成发现了计数错误。

### 打开终端观察结果

上一步已经进入插件目录。返回它的上一级，再启动会话。

```bash
cd ..
claude --plugin-dir ./guide-tool-counter
```

先输入 `/count-tools`，它会直接打印当前次数。接着让 Claude “列出这个练习目录里的文件，并读取 plugin.json”，按普通会话的权限提示处理。它使用工具时，等待动画旁会出现“工具调用：1”等计数；结束后再输入 `/count-tools`，看到的数字取决于实际调用次数，不保证每次都一样。

保持会话打开，把 `register.js` 中的「工具调用」改成「已调用工具」，保存后观察重载提示。重载会重新执行文件，内存中的计数也会恢复为 0。结束练习时，退出后不带 `--plugin-dir` 参数新开会话即可。

## 插件不生效时，从哪里查起

| 现象 | 下一步 |
|---|---|
| 找不到命令 | 核对插件名、技能目录和当前工作目录。检查 `/status` 是否报告文件头超出限制。 |
| 有命令但没有计数 | 检查界面是否支持 Mod 渲染，再核对 `hooks.json` 的 `modules` 路径及组织限制。 |
| 更新后还是旧版 | 核对插件清单中的 `engines["claude-code"]` 版本要求。某些第三方市场信息需要发布新版本或重新安装才会更新。 |
| 严格检查没通过 | 先看 TypeScript 类型告警。2.1.346 已把 `bin/` 目录内有文件的提示降为备注，分发平台仍可有自己的要求。 |

要分享插件，先在另一个干净目录中复查加载、测试和停用过程。把支持版本、权限、配置方法和实际测试范围写进说明，检查示例中有没有私有路径和凭据，再按[官方市场指南](https://code.claude.com/docs/en/plugin-marketplaces)建立索引。

---

想在自己的程序里核对工具有没有返回结果？[第 9 章用 Agent SDK 做一次只读审查](09-Agent-SDK完整指南.md)。只需另备两份原始练习文件，计数器插件可以先停用。

[返回 Claude Code 导航](快速导航卡.md) · [全部教程](../../README.md)
