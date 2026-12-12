# CX-04 用 AGENTS.md 交代项目约定，给命令设权限

同事接手练习项目时，你会告诉他三件事。先用哪条命令跑测试，哪种输出算通过，哪些文件不能随便改。把这些约定写进 `AGENTS.md`，Codex 开新任务时就有了依据。至于它能写哪些目录、能否联网，还要看运行环境的权限。

## 先写一份能验证的项目说明

打开[CX-02 桌面工作流](./CX-02-Codex-App桌面工作流完整指南.md)的独立练习目录，在两份 `.cjs` 文件旁新建 `AGENTS.md`。如果已经有这个文件，先阅读原有内容，再决定补哪几行。

```markdown
# 进度计算练习

本项目使用 Node.js 自带的断言工具，不需要安装依赖。
请在这两个文件所在的目录运行 node progress.test.cjs。

修改进度公式时要保留整数四舍五入。没有任务时，进度应为 0。
修复现有错误时不要改测试来消除失败。若任务明确要求补测试，保留原有用例。

结束时列出修改文件、实际运行的命令和输出。测试没跑时，说明原因。
```

新开对话，请它「只读项目说明，告诉我应该怎样检查修复结果。如果空列表检查失败，你会先看哪个文件？」预期回答里应有 `node progress.test.cjs` 和 `progress.cjs`。再让它运行一次测试，核对工作目录和真实输出。如果还没做上一课的修复，这里应该看到失败。

### 根目录的约定为什么没有生效

Codex 会先看用户目录里的说明，再沿项目根目录到当前工作目录逐层读取。同一目录下优先选 `AGENTS.override.md`，其次才是 `AGENTS.md` 和配置的候选文件。越靠近工作目录的说明越具体。完整查找规则和大小限制见[项目指令指南](https://developers.openai.com/codex/guides/agents-md/)。

举个例子，根目录说「运行全部检查」，而 `docs/AGENTS.md` 说「只改文档时先查链接」。如果你从仓库根目录开始对话，不要假定它已经读过每个子目录的规则。让它列出实际读取的路径，并指明这次要处理的文件。刚改过规则时，新开任务再验证。

## 在哪儿限制动作

| 你的要求 | 可以从哪里做起 | 怎样检查 |
|---|---|---|
| 先解释代码，别动项目 | 在当前任务选择只读权限 | 看任务显示的权限和文件状态。外部工具另查账号授权。 |
| 可以改项目，写其他位置前要确认 | 使用工作区可写的沙盒，并核对审批策略 | 沙盒限定命令的操作范围。审批策略决定遇到限制后能否发起申请。 |
| 遇到某类命令就要求确认 | 用下文的 Rules 匹配参数前缀 | 分别试一个应匹配和一个不应匹配的例子。 |
| 每次调用特定工具前都要检查参数 | 评估同步执行的 Hook | 用无副作用的任务分别验证允许、拒绝和脚本失败时的表现。 |

自动审批启用时，审查程序会根据当前任务授权评估具体动作。App 26.1204 起，连续拒绝导致本轮停止时，界面会尽可能显示最后被拦下的动作和原因。先核对路径和权限，再决定缩小操作还是请管理员处理。详见[更新记录](https://learn.chatgpt.com/docs/changelog)。

## 命令规则到底能拦住什么

以下示例使用 Codex 内置的 `prefix_rule`。先读两条规则中的 `match` 和 `not_match`，它们分别列出了应该匹配和不应该匹配的命令样本。练习时不用真的推送代码。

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

在独立练习项目中保存为 `.codex/rules/default.rules`，用[官方规则说明](https://developers.openai.com/codex/rules/)里的 `codex execpolicy check` 核对匹配结果。先用 `--help` 确认当前版本支持该检查。例如，以下两条命令只检查规则，预期结果依次是 `prompt` 和 `forbidden`。

```bash
codex execpolicy check --rules .codex/rules/default.rules -- git push origin main --force
codex execpolicy check --rules .codex/rules/default.rules -- git push --force origin main
```

如果把规则设成 `allow`，匹配的命令可能在沙盒外运行，务必检查后续参数允许做什么。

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

这个方案从工作区权限开始，限制匹配的 `.env` 文件，把生成目录设为只读。域名规则依赖命令使用的网络代理，不能由此推断浏览器、插件和外部服务也受同一组域名控制。改完后重开任务，先查启动告警，再用不含真实数据的样例验证。

## 需要运行检查脚本时再用 Hooks

Hook 是发生指定事件时运行的处理程序。例如下面的 `.codex/hooks.json` 片段演示在 Bash 工具执行前调用策略脚本。它假设你已经有经过审查的脚本，并从仓库根目录启动。这里只展示配置格式，示例没有附带脚本。

```json
{
  "hooks": {
    "PreToolUse": [
      {
        "matcher": "Bash",
        "hooks": [
          {
            "type": "command",
            "command": "python3 .codex/hooks/pre_tool_use_policy.py",
            "timeout": 30,
            "statusMessage": "Checking command policy"
          }
        ]
      }
    ]
  }
}
```

实际使用时，核对脚本路径、解释器、超时和当前工具名。启用前先看它会接收和记录哪些数据。异步处理程序适合发通知，无法拦截触发它的动作。CLI 0.175.0 开始，插件也可在 `plugin.json` 中声明 Hook，安装插件时也要检查。参见[事件和返回格式](https://developers.openai.com/codex/hooks)和[插件变化](https://github.com/openai/codex/releases/tag/rust-v0.175.0)。

## 项目约定和个人记忆分开管理

CLI 0.165.0 起默认启用新版记忆。桌面应用在 **Settings → Personalization** 管理全局记忆，支持 `/memories` 的对话还可分别决定是否读取已有记忆、是否把本次内容用于后续记忆。分析临时资料前先检查这两项。全组都要执行的测试规则仍放进项目文件。参见[记忆说明](https://learn.chatgpt.com/docs/customization/memories)。

---

[CX-03 斜杠命令](./CX-03-Codex-Commands工作流入口完整指南.md) · [教程目录](../../README.md) · [CX-05 MCP 外部工具](./CX-05-Codex-MCP外部工具完整指南.md)

老金 · 公众号「老金带你玩AI」 · 2026-12-12 修订 · [MIT 许可](../../LICENSE)
