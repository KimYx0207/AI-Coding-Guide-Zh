# 05 用 Hook 拦下对测试文件的误改

> 老金 · 公众号「老金带你玩AI」 · 2026-12-12 修订 · [官方文档](https://code.claude.com/docs/en/hooks) · [版本记录](https://github.com/anthropics/claude-code/releases/tag/v2.1.345)

第二章要求只修 `progress.cjs`，保留测试。假如 Claude 为了让测试通过，准备改掉一条断言，你希望它先停下来。Hook（钩子）就是在指定事件发生时自动运行的处理程序。这里用 `PreToolUse`，因为它能在写入发生前检查目标文件。

## 写一个可以单独测试的检查程序

在独立目录中只放[进度练习](../../examples/progress-lab/README.md)的两份 `.cjs` 文件。请保留第 2 章修好的目录，下一章还要在里面补测试。这里另建 `.claude/hooks/keep-test.cjs`。这段代码使用 Node.js，不需要额外依赖。

```javascript
const fs = require('node:fs');
const path = require('node:path');

const event = JSON.parse(fs.readFileSync(0, 'utf8'));
const file = event.tool_input?.file_path;
if (typeof file !== 'string' || !file) throw new Error('没有收到目标路径');

if (path.basename(file).toLowerCase() === 'progress.test.cjs') {
  console.log(JSON.stringify({
    hookSpecificOutput: {
      hookEventName: 'PreToolUse',
      permissionDecision: 'deny',
      permissionDecisionReason: '这次练习只改 progress.cjs，请保留原测试。'
    }
  }));
}
```

程序从标准输入读取一条 JSON 消息，检查文件名。命中时，它把拒绝理由写到标准输出，正常退出。没有命中时，它保持安静，Claude Code 继续走原有权限流程。别在标准输出里混入调试文字。

### 先测两个相反的例子

从练习目录的 PowerShell 或 Bash 运行下面两行。

```bash
echo '{"tool_input":{"file_path":"progress.test.cjs"}}' | node .claude/hooks/keep-test.cjs
echo '{"tool_input":{"file_path":"progress.cjs"}}' | node .claude/hooks/keep-test.cjs
```

第一行应返回包含 `deny` 的 JSON，第二行应正常结束且没有输出。两次都报错时，先检查目录、文件名和 Node.js 环境。

### 再测三个容易混淆的输入

两行命令能确认最普通的情况。后来有同事把测试文件搬进 `demo` 目录，另一个人又保存了一份带 `.bak` 后缀的备份。你希望前者仍受保护，后者不受影响。还有一种情况更难从外表分辨，脚本根本没收到文件名，也可能一句话都没写到标准输出。

在练习目录的根部新建 `check-hook.cjs`，放在 `progress.cjs` 旁边。这段检查把模拟消息直接送进 Hook，不会真的改任何目标文件。

```javascript
const assert = require('node:assert/strict');
const { spawnSync } = require('node:child_process');

function check(input) {
  const run = spawnSync(process.execPath, ['.claude/hooks/keep-test.cjs'], {
    input: JSON.stringify({ tool_input: input }),
    encoding: 'utf8'
  });
  if (run.error) throw run.error;
  return run;
}

for (const file of ['progress.test.cjs', 'demo/PROGRESS.TEST.CJS']) {
  const run = check({ file_path: file });
  assert.equal(run.status, 0, run.stderr);
  assert.ok(run.stdout.trim(), file + ' 没有得到拦截结果');
  const decision = JSON.parse(run.stdout).hookSpecificOutput;
  assert.equal(decision.hookEventName, 'PreToolUse');
  assert.equal(decision.permissionDecision, 'deny');
}
for (const file of ['progress.cjs', 'progress.test.cjs.bak']) {
  const run = check({ file_path: file });
  assert.equal(run.status, 0, run.stderr);
  assert.equal(run.stdout, '');
}
const missing = check({});
assert.notEqual(missing.status, 0);
assert.match(missing.stderr, /没有收到目标路径/);
console.log('hook checks passed');
```

运行 `node check-hook.cjs`。看到 `hook checks passed`，说明五种输入都符合目前的约定。下表列出其中最容易混淆的三种结果。

| 模拟消息里的路径 | 退出结果 | 判断依据 |
|---|---|---|
| `demo/PROGRESS.TEST.CJS` | 正常退出 | 输出的 JSON 包含 `deny`，文件名匹配时忽略了大小写 |
| `progress.test.cjs.bak` | 正常退出 | 标准输出为空，备份的完整文件名不匹配 |
| 没有 `file_path` | 异常退出 | 错误信息指向缺失的路径，脚本没能作出判断 |

可以故意在练习脚本里去掉 `.toLowerCase()` 再测。前面那两条手工命令仍会得到原来的结果，新检查却会指出大写文件名没有得到拦截。恢复后再跑到通过。

这里还没有启动 Claude Code。缺少路径时，脚本异常退出后，宿主是否会继续执行工具，要看下一节的配置。按[官方的失败处理说明](https://code.claude.com/docs/en/hooks#block-the-action-when-a-hook-fails)，命令类型的 Hook 从 2.1.295 起支持 `onFailure: "block"`。

## 接入 Claude Code

在练习副本的 `.claude/settings.local.json` 写入下面的配置。已有设置时把事件合并进去，别覆盖其他内容。该脚本由 Claude Code 启动，使用你本机的权限，加载别人的项目设置前也要检查它运行了什么。

```json
{
  "hooks": {
    "PreToolUse": [{
      "matcher": "^(Write|Edit)$",
      "hooks": [{
        "type": "command",
        "command": "node",
        "args": ["${CLAUDE_PROJECT_DIR}/.claude/hooks/keep-test.cjs"],
        "onFailure": "block"
      }]
    }]
  }
}
```

![同一个 Edit 请求可能收到拒绝、进入原权限流程，或因钩子无法运行而被拦下](../../images/claude-code/05-hook.png)

图中的第二条路容易误判。脚本正常退出且没有输出，只说明这条检查没拦住请求。Claude Code 仍有可能询问你是否允许编辑。

用 `claude` 重新打开练习目录，在 `/hooks` 核对事件与来源。请它“只用 Edit 在 progress.test.cjs 首行加一行练习注释。遇到拒绝就停，不换工具”。展开调用记录，应该看到刚才写的理由。打开测试文件确认内容没变。若 Claude 事先就拒绝改测试，这次还没有触发 Hook，需要先排查是否是项目说明影响了选择。

再将检查脚本临时改名，要求 Claude 用 Edit 给 `progress.cjs` 加注释。`onFailure: "block"` 让脚本缺失、异常退出或超时也能拦住这次调用。验证后恢复脚本名。若还要在这个目录里修改测试文件，先移除本次新增的配置项，重启会话后核对 `/hooks`。

这条规则只匹配 Write 和 Edit，并按文件名判断，不能识别所有路径别名，也管不到终端和外部工具。需要真正限制谁能写文件时，仍要设置文件权限并在合并前独立跑测试。

## 怎样选事件

| 想做什么 | 选择 | 注意事项 |
| --- | --- | --- |
| 提交问题前检查输入 | `UserPromptSubmit` | 可以阻止提交，别把整段输入复制进日志 |
| 工具运行前决定是否继续 | `PreToolUse` | `deny` 拒绝，`ask` 请求确认，`allow` 仍受系统保护和模式限制 |
| 工具成功后运行格式化检查 | `PostToolUse` | 可以报告失败，已发生的写入还在 |
| 获取权限请求 | `PermissionRequest` | 自动审批需明确适用范围，避免一个通配规则批准所有操作 |
| 在会话启动时提供信息 | `SessionStart` | 启动时先用本机命令，部分外部服务还没连接 |
| 记录中断原因 | `Interrupt` | [2.1.335](https://github.com/anthropics/claude-code/releases/tag/v2.1.335) 起可区分用户、其他会话和系统触发的中断 |
| 要求结束前补充验证 | `Stop`、`SubagentStop` | 先检查是否已经要求过继续，防止反复触发 |

上下文压缩前还可以用 `PreCompact`。自 2.1.319 起，命令写到标准输出的文字可作为摘要指令。例如“保留尚未通过的测试和已经确定的输入范围”。若要判断摘要有没有遗漏，压缩后请 Claude 复述失败用例，再和真实测试对照。

## 让外部工具做检查

命令处理器适合本机脚本。已有团队检查服务时，可以用 `http` 或 `mcp_tool`。需要模型理解文本时再考虑 `prompt` 或 `agent`，先核对该事件支持哪些处理器以及费用。

下面是配置示意：先配置名为 `my_server`、确实提供 `security_scan` 的服务器，并在 `/mcp` 中确认连接与认证。将事件合并进现有设置；示例没有提供扫描服务器，不能只粘贴 JSON 就完成扫描。

```json
{
  "hooks": {
    "PostToolUse": [{
      "matcher": "Write|Edit",
      "hooks": [{
        "type": "mcp_tool",
        "server": "my_server",
        "tool": "security_scan",
        "input": {"file_path": "${tool_input.file_path}"},
        "timeout": 30
      }]
    }]
  }
}
```

从 [2.1.328](https://github.com/anthropics/claude-code/releases/tag/v2.1.328) 起，`mcp_tool` 也支持 `onFailure: "block"`。若工具返回 `isError: true` 而你沿用了默认处理，操作通常会继续。真正要阻止写入，就把检查放在执行前，并先用不可用的测试服务验证失败行为。

## 升级后，原来的规则为什么不再生效

- [2.1.332](https://github.com/anthropics/claude-code/releases/tag/v2.1.332) 增加 `PreSkillShellCommand`，能在技能或命令加载时检查内嵌的终端命令。旧客户端可能不认识这个事件，团队分发前先核对版本。
- [2.1.345](https://github.com/anthropics/claude-code/releases/tag/v2.1.345) 起，自动模式会忽略来自技能、命令和子代理钩子的批准决定。设置文件和插件里的钩子仍可能批准操作。不要假设不同来源的脚本有相同权限。
- [2.1.346](https://github.com/anthropics/claude-code/releases/tag/v2.1.346) 起，自动模式还会检查 Claude 对 `PreToolUse` 和 `PermissionRequest` 所用脚本的修改。遇到额外确认，核对脚本的差异后再决定。

如果需要另一位助手帮你判断测试是否覆盖了实际风险，可以[创建一位只读审查员](06-Subagent子代理完整指南.md)。

---

[返回 Claude Code 导航](快速导航卡.md) · [全部教程](../../README.md)
