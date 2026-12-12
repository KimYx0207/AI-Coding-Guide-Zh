# 03 把常用的提问写成一条命令

> 老金 · 公众号「老金带你玩AI」 · 2026-12-12 修订 · [官方文档](https://code.claude.com/docs/en/commands) · [版本记录](https://github.com/anthropics/claude-code/releases/tag/v2.1.345)

每次改动后，我都想知道“哪里可能出错，拿什么输入能看出来”。把这句话存进项目，下次输入 `/check-case progress.cjs` 就能重复使用。下面先做这个例子，再看什么时候该用内置命令。

## 先分清两种斜杠命令

在 Claude Code 的输入框里键入 `/` 就能看到可用命令。像 `/status` 这样的内置命令由程序处理，可以直接显示状态。你自己写的命令通常会把一段说明交给模型，结果会随文件和对话变化，也可能产生费用。

新建工作流建议用 Skill（技能）。一个技能有自己的目录，除了说明还可以带脚本和参考材料。如果旧项目已经用了 `.claude/commands/check-case.md`，先读原文件，没必要为了这节课重写。两种方式都能提供 `/check-case`，同名时技能优先。

有两个项目的文件名都叫 `progress.cjs`，怎么避免在错误的目录里审查？如果你常在终端切换项目，可以输入 `/statusline`，请 Claude 在输入框下方显示当前目录名和 Git 分支。先检查它准备保存的脚本和设置。只想练习下面的命令，可以跳过这一步。

![Claude Code 自定义状态栏显示项目 my-app 和分支 feature/auth](<https://mintcdn.com/claude-code/HDAmBwgbrZVk0pOt/images/statusline-git-context.png?fit=max&auto=format&n=HDAmBwgbrZVk0pOt&q=85&s=f13c190724d9ec7188c17cd2f98b7bf4>)

[官方示例](https://code.claude.com/docs/en/statusline)中，`my-app` 是目录，`feature/auth` 是分支。你应该看到自己的项目名。练习目录还没有用 Git 管理时，分支这一项可以留空。

## 建一个只在你点名时运行的命令

沿用第二章的练习目录即可。单独从这里开始，请只复制[两份练习文件](../../examples/progress-lab/README.md)，原版和修好的版本都能做本题。在练习目录里新建 `.claude/skills/check-case/SKILL.md`，把下面的内容完整写进去，保留文件头前后的分隔线。

```markdown
---
name: check-case
description: 为指定文件找一个容易被忽略的边界条件，并给出验证方法。
argument-hint: <文件名>
disable-model-invocation: true
---

请只读检查 $ARGUMENTS 指定的文件。参数为空时先问我要检查哪份文件。
如果同目录下有对应测试，也一起读。
报告一个具体输入、当前行为、预期行为和判断依据。
如果当前实现已经处理这个输入，说明哪条测试能证明它。
不改文件，不运行命令。无法确定业务规则时，把问题留给我确认。
```

开头两道 `---` 之间的设置叫 frontmatter，也就是文件头。`description` 说明用途，`argument-hint` 提醒你要填什么，`disable-model-invocation: true` 让你决定何时启动。正文里的 `$ARGUMENTS` 会被替换为命令后面的内容。参数提示不会自动检查文件名，权限也仍由项目和会话的设置决定。

从练习目录启动 `claude`，输入下面一行。

```text
/check-case progress.cjs
```

查看它实际读取了哪些文件。原版样例中，`progressPercent(0, 0)` 会算出 `NaN`，测试约定返回 `0`。如果你已经做完修复，它应当说明提前返回 `0` 的条件，以及哪条测试检查了这个条件。读代码只能推断结果，想确认实际行为，还要在终端运行 `node progress.test.cjs`。

再试两次。只输入 `/check-case` 时，它应该向你索要文件名。输入 `/check-case missing.cjs` 时，把找不到文件这件事告诉你就够了。若它擅自换成别的文件，给说明加一句“找不到指定文件就停下，不能自行替换”，然后用同一条命令复查。

## 同一条命令，交换两个参数会怎样

产品经理问“新版给用户多了几天时间？”手边有新旧两份说明，顺序反过来，延长就会写成缩短。我们再做一个只比较指定材料的命令。

在练习目录新建 `may.txt`，写“个人版导出范围为最近 7 天，每次最多 100 行”。再建 `june.txt`，写“个人版导出范围为最近 30 天，每次最多 100 行”。然后建立 `.claude/skills/compare-guides/SKILL.md`。

```markdown
---
name: compare-guides
description: 只读比较两份指定说明，按旧版到新版的方向解释变化。
argument-hint: <旧版文件> <新版文件>
disable-model-invocation: true
---

旧版文件是「$0」，新版文件是「$1」。
先列出两个文件名。遇到未替换的占位符、缺文件或同名输入，先停下来请我核对。
只读这两份文本，不运行命令。按我给的顺序比较，不按文件名重新排序。
写明原值、现值、变化方向和差额，另列没有改变的限制。给出两个原值的出处和差额的算法。
```

在会话里输入 `/compare-guides may.txt june.txt`。注意它打开的两份文件和报告中的方向。合理的结果是“从 7 天延长到 30 天，多了 23 天。单次上限仍为 100 行”。交换参数后，`/compare-guides june.txt may.txt` 应当答“缩短 23 天”。两次都答“延长”，说明它可能按月份猜了先后顺序。

再试 `/compare-guides may.txt`。根据[官方参数说明](https://code.claude.com/docs/en/skills#pass-arguments-to-skills)，位置从 0 开始，`$0` 代表第一个参数，`$1` 代表第二个。缺少对应参数时，数字占位符可能原样保留。这也是说明里要写“先停下来”的原因。若它仍去查名叫 `$1` 的文件，先看技能正文有没有把文件名为空当成唯一的缺参情况。

## 什么时候用内置审查

刚才的命令从一个文件入手。合并前要看整批改动，请在 Git 仓库的终端运行 `git status --short --branch`。第一行显示当前分支，后面列出文件变化。如果只有分支信息，当前没有列出的改动。普通练习文件夹还没用 Git 管理时，可以先跳过这一步。

| 想知道什么 | 可以怎么做 |
| --- | --- |
| 我刚改了什么 | 用 `/diff` 对照修改前后，另查未跟踪文件 |
| 分支里有什么会让程序出错的改动 | 用 `/code-review`，并核对报告实际比较了哪些提交 |
| 哪些地方可以少写一段重复代码 | 用 `/simplify`。这可能修改代码，先保存当前成果 |
| 项目的约定有没有互相矛盾 | 用 `/doctor prompt-audit` 检查项目说明和技能，先看建议再决定是否改动 |

自 [2.1.328](https://github.com/anthropics/claude-code/releases/tag/v2.1.328)、[2.1.329](https://github.com/anthropics/claude-code/releases/tag/v2.1.329) 起，大多数模型的 `/code-review` 更侧重程序错误和违反 `CLAUDE.md` 的问题。省略目标时，一般会把当前分支与默认分支比较。只想看一个文件时请明确范围，别把一份分支报告当成对所有未提交文件的检查。

### 让团队反复检查同一条规则

从 [2.1.333](https://github.com/anthropics/claude-code/releases/tag/v2.1.333) 起，本地审查会读取仓库默认分支根目录的 `REVIEW.md`。[2.1.334](https://github.com/anthropics/claude-code/releases/tag/v2.1.334) 又支持查找已提交改动所在目录的上级审查规则。比如负责报表的同事总要提醒你区分空值和零，可以写下这样的检查要求。

```markdown
报表中，缺少金额的订单应列为待确认，金额为 0 的订单应保留。
如果合并了这两类记录，请给出会被误计的输入以及对应的代码位置。
```

先找一条已知会被误计的测试数据来核对报告。若刚在个人分支写了根目录规则，先核对默认分支是否已经有它。要审查托管在 GitHub 的拉取请求（PR），还需有读取目标仓库和差异的权限。读取失败要先解决访问问题，不能当成“没有发现问题”。

## 命令找不到，按这几步查

1. 在同一项目的会话里输入 `/` 查名字。从 [2.1.336](https://github.com/anthropics/claude-code/releases/tag/v2.1.336) 起，`/help` 里的命令列表可以搜索。某个内置功能消失时，再看 `/plugin` 的 Built-in 页有没有将它关闭。
2. 核对文件实际叫 `SKILL.md`，没有被保存成 `.md.txt`。个人通用技能放在 `~/.claude/skills/` 下，项目技能放在 `.claude/skills/` 下。
3. 输入 `/status` 检查解析错误。从 [2.1.340](https://github.com/anthropics/claude-code/releases/tag/v2.1.340) 起，项目或插件里的技能、命令和子代理如果**文件头**超过 64 KB，就不会加载。把长例子移到正文或单独的参考文件中。
4. 对刚建的目录，退出后从同一目录重新打开会话。如果仍找不到，按[技能指南](https://code.claude.com/docs/en/skills)检查同名覆盖和组织策略。

下一步可以沿两条路继续。需要读取外部系统时，先[接入一个范围明确的工具](04-MCP集成完整指南.md)。需要把计算写成能单独测试的脚本时，去[给技能增加脚本和样例](07-Skills定制完整指南.md)。

---

[返回 Claude Code 导航](快速导航卡.md) · [全部教程](../../README.md)
