# 06 请一位只读子代理检查你的改动

> 老金 · 公众号「老金带你玩AI」 · 2026-12-12 修订 · [官方文档](https://code.claude.com/docs/en/sub-agents) · [版本记录](https://github.com/anthropics/claude-code/releases/tag/v2.1.346)

同事提议把进度的小数部分直接去掉。你刚修过这个函数，容易只想到自己试过的情形。可以请一位只读子代理换个角度看代码。它会在单独的对话里检查文件，再把判断和依据带回来。

## 创建审查员

接着[第 2 章](02-基础使用完整指南.md)练习，请打开修好空列表的副本。直接从这一章开始，请先完成第 2 章的空列表修复。在这个目录运行 `node progress.test.cjs`，看到 `progress checks passed` 再继续。如果仍报 `NaN !== 0`，程序会停在第二条检查，走不到你稍后新增的那一条。

用编辑器新建 `.claude/agents/course-reviewer.md`，写入下列内容，再从练习目录启动 `claude`。

```markdown
---
name: course-reviewer
description: 检查指定文件的回归风险并建议测试；用户要求审查时使用。
tools: Read, Grep, Glob
model: inherit
---

你负责只读审查。先按主代理给出的文件和问题范围阅读材料，
报告具体文件位置、问题原因和建议的验证方式。不要改文件，
没有运行测试就明确说明；没有证据的问题写成待确认项。
```

在会话里输入：

```text
请使用 course-reviewer 子代理，只读检查我指定的这两个文件：
progress.cjs 和 progress.test.cjs。
请核对现有断言，判断把四舍五入改成直接舍掉小数时，哪条测试会失败。若没有，给一个反例。
不修改文件、不执行命令。最后告诉我实际委派的是哪个代理。
```

## 判断它有没有找对问题

展开会话里的 Agent 调用，核对名称和文件。这个审查员只有读取和搜索工具。它能指出哪条断言会失败，却无法替你运行测试。

如果文件里只有最早的四条检查，直接舍掉小数也能通过。比如完成 1 项、共 3 项，两种算法都得到 33。若你在第 2 章已经补过刚好有半个百分点的例子，审查员应该能指出那条断言，不能再说“现有测试完全查不出这个问题”。

再试一个小数部分超过一半的例子。完成 2 项、共 3 项时，进度约为 66.67%。在打印通过提示之前补上这一行。

```javascript
assert.equal(progressPercent(2, 3), 67, '约 66.67% 应显示为 67%');
```

自己运行 `node progress.test.cjs`。如果得到 66，就查看程序在哪一步舍掉了小数。记录时把审查员根据源码作出的判断和你实际运行的结果分开写。

## 找不到代理，先看名称和位置

| 你的目的 | 该用哪个入口 |
| --- | --- |
| 只给当前项目使用 | `.claude/agents/` 下的 Markdown 文件 |
| 在自己的多个项目里复用 | 用户目录里的 `~/.claude/agents/` |
| 查看创建和管理提示 | 会话里的 `/agents` |
| 查看这次委派是否还在运行 | 会话里的 `/tasks` |
| 管理独立后台会话 | 系统终端的 `claude agents`，需要机器读取时加 `--json` |

同名定义按优先级选择，依次是组织托管、启动参数 `--agents`、项目、个人、插件。一个仓库有多层项目定义时，离当前工作目录更近的同名定义优先。先查文件头的 `name`，用 `/status` 或 `/doctor` 找格式错误和命名冲突。会话启动后才第一次创建目录时，退出再重新打开项目试试。

社区的 [VoltAgent 子代理示例](https://github.com/VoltAgent/awesome-claude-code-subagents) 可以用来参考角色描述。挑一份与任务相关的定义，先看它能执行什么命令、能写哪些文件，再按练习需要修改。单纯审查两个文件，用不到整套代理。

## 并行做事，谁可以改哪个文件

如果让两位助手同时审查，一位负责找计算错误，另一位负责找测试遗漏，最后由主会话汇总证据。有了文件修改需求，就给每份文件指定一个修改者。独立的对话仍可能读写同一个目录。

在 Git 仓库里，可以给需要修改代码的子代理设置 `isolation: worktree`，让它在单独的 Git 工作目录里操作。先确认它从哪个提交开始、能否看到所需文件。结束时核对它留下的分支和改动，合回目标分支后再跑一次测试。这个设置不会把外部服务或数据库也复制一份。

恢复任务时还要检查三件事。

- 从 [2.1.327](https://github.com/anthropics/claude-code/releases/tag/v2.1.327) 起，没有明确指定模型的子代理恢复后会沿用启动时的模型。主会话刚执行过 `/model`，也要单独确认子代理的实际选择。
- 对于用工作流运行的一组任务，[2.1.345](https://github.com/anthropics/claude-code/releases/tag/v2.1.345) 起可以在 `/workflows` 中按 `p` 恢复失败或中止的工作流。已完成的代理不会重新运行。若输入已变化，先确认旧结果还能不能用。
- [2.1.346](https://github.com/anthropics/claude-code/releases/tag/v2.1.346) 修复了删除后台会话时可能连带删除其他会话正在使用的工作树的问题。旧版本先升级，并在清理前核对各目录的未提交内容。

## 试一次并行排查，为什么第一位报名者反而进不去

培训班签到时，名单第一位被拒，没报名的人却能通过。把下面两行保存到练习目录的 `checkin.cjs`。

```javascript
const roster = ['小岚', '阿禾'];
const admitted = name => Boolean(roster.indexOf(name));
```

另建 `desk.txt`，把前台记录写进去。数字是刷卡顺序。

```text
名单上的人可以进场，其他人要去前台登记。
1 小岚 被拒
2 阿禾 通过
3 小柏 通过
```

在刚才的 Claude Code 会话里发出这条请求。

```text
请并行启动两位 course-reviewer。甲只读 desk.txt，指出还缺哪些资料才能确认放行是否正确。
乙只读 checkin.cjs，列出首位、第二位和名单外姓名的查找结果及放行判断。
两位都不运行命令、不改文件。等两份报告回来，再按人名核对，给出最小修复建议。
```

展开两次调用，看各自读了什么。甲手里没有名单，不能凭刷卡顺序认定谁有资格进场。乙应找出三个位置值 `0`、`1`、`-1`。转成布尔值后，只有 0 为假。两份证据合在一起，刚好解释了两处误判。若只看到一份报告，就先补齐缺失的检查。

自己把第二行改成 `const admitted = name => roster.includes(name);`，在文件末尾加上 `console.log(['小岚', '阿禾', '小柏'].map(admitted));`。运行 `node checkin.cjs`，预期依次得到 `true、true、false`。把名单里两个人的顺序对调再跑，三人的资格应保持不变。

这道题借鉴了 [Anthropic 工程师的调试经验](https://www.anthropic.com/research/how-ai-is-transforming-work-at-anthropic)和 [Grok Build 对并行只读探索的讲解](https://docs.grok.com/build/agents-window/subagents)。我把排查任务改成了虚构签到现场，让两位助手各拿到一半证据，专门练习判断哪些结论还不能下。

## 什么时候值得开 Agent Teams

看这张[官方对照图](https://code.claude.com/docs/en/agent-teams)里的箭头。左边的子代理分别把结果交回主会话，刚才那道报名题就能这样查。右边的团队成员还有共享任务列表，可以直接把刚找到的证据交给另一位成员。

![子代理向主会话汇报，Agent Teams 的成员还会互发消息并共享任务列表](<https://code.claude.com/docs/images/subagents-vs-agent-teams-light.png>)

如果三个人要分别研究前端、接口和测试，发现冲突后还得彼此讨论，可以试试 [Agent Teams](https://code.claude.com/docs/en/agent-teams)。它是默认关闭的实验功能，会产生额外的模型用量。先在练习项目的 `.claude/settings.local.json` 合并下面的配置。

```json
{
  "env": {
    "CLAUDE_CODE_EXPERIMENTAL_AGENT_TEAMS": "1"
  }
}
```

在交互会话里试着这样分工。

```text
请创建一个 Agent Team。第一位成员检查进度公式，第二位成员检查测试覆盖。
两位都只读。请交换各自的反例，找出一条能区分两种算法的测试。
最后由负责人列出双方同意的结论和还需确认的规则。
```

查看实际成员、相互发送的消息和负责人汇总。仅看见代理面板无法证明已经组队。结束后请负责人关闭成员，确认没有遗漏的任务，再还原本次设置。启用 Teams 也可能改变普通委派的行为。使用 `claude -p` 或 Agent SDK 时，即使设置了这个开关，也不能用这条路径创建团队成员。

如果团队总在重复同一种检查，可以[把步骤和脚本存成一个技能](07-Skills定制完整指南.md)。

---

[返回 Claude Code 导航](快速导航卡.md) · [全部教程](../../README.md)
