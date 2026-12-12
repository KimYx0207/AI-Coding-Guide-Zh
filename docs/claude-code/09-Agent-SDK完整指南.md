# 09 Claude Agent SDK 实战，把代码审查接进自己的程序

> 老金 · 公众号「老金带你玩AI」 · 2026-12-12 修订 · [官方文档](https://code.claude.com/docs/en/agent-sdk/overview) · [版本记录](https://github.com/anthropics/claude-code/releases/tag/v2.1.346)

在终端里检查一次代码，用 Claude Code 就够了。如果你要把审查接进自己的程序，让程序决定它能读什么、怎样接收结果、失败时是否继续，就可以使用 Claude Agent SDK。SDK 是给开发者用的工具包。它从 Python 或 TypeScript 启动 Claude Code 运行时，接收模型消息和工具结果。

## 先准备一个独立的练习目录

把[进度计算练习](../../examples/progress-lab/README.md)的两份 `.cjs` 文件放进一个新目录。这里只分析教学样例，不要放入真实客户资料或密钥。

下面两种语言选一种即可。示例会发起模型请求，按账号和供应商计费。通过已批准的凭据管理方式配置 `ANTHROPIC_API_KEY` 或组织使用的云端身份，别把密钥写进源文件、聊天或日志。具体要求见[官方快速入门](https://code.claude.com/docs/en/agent-sdk/quickstart)。

## Python 版，读取一份源码

在练习目录下创建独立环境。Windows PowerShell 可直接调用环境中的解释器，这样不用修改脚本执行策略。

```powershell
python -m venv .venv
.\.venv\Scripts\python.exe -m pip install claude-agent-sdk
```

macOS 或 Linux 使用下面两条。

```bash
python3 -m venv .venv
.venv/bin/python -m pip install claude-agent-sdk
```

把以下代码保存为 `review.py`。我们先确认样例存在，再允许模型调用读取工具。它不能通过这个工具运行测试，所以结果里应当区分源码推断和实际执行。

```python
import asyncio
from pathlib import Path

from claude_agent_sdk import (
    AssistantMessage, ClaudeAgentOptions, ResultMessage, TextBlock, query,
)


async def main():
    root = Path(__file__).resolve().parent
    if not (root / "progress.cjs").is_file():
        raise FileNotFoundError("请把 progress.cjs 放到 review.py 旁边")

    options = ClaudeAgentOptions(
        cwd=str(root),
        tools=["Read"],
        allowed_tools=["Read"],
        permission_mode="default",
        max_turns=5,
    )
    prompt = (
        "请只读 progress.cjs，解释空列表和完成 3 项、共 8 项时的结果。"
        "给出计算过程，说明哪些结论尚未通过测试验证。"
    )
    async for message in query(prompt=prompt, options=options):
        if isinstance(message, AssistantMessage):
            for block in message.content:
                if isinstance(block, TextBlock):
                    print(block.text)
        elif isinstance(message, ResultMessage):
            if message.is_error or message.subtype != "success":
                raise RuntimeError(f"审查未完成，结束状态为 {message.subtype}")
            return
    raise RuntimeError("没有收到结束消息")


if __name__ == "__main__":
    asyncio.run(main())
```

Windows 运行 `.\.venv\Scripts\python.exe review.py`，其他系统运行 `.venv/bin/python review.py`。如果在已经运行事件循环的 Notebook 中试验，只复制导入和函数定义，再用 `await main()`。

## TypeScript 版，接收同样的结果

在新的练习目录里使用 npm。已有工程沿用原来的依赖管理方式。

```bash
npm init -y
npm install @anthropic-ai/claude-agent-sdk
npm install --save-dev typescript @types/node tsx
```

创建 `review.ts`。这次工作目录就是你启动命令的目录。

```typescript
import { query } from "@anthropic-ai/claude-agent-sdk";

async function main() {
  const stream = query({
    prompt: "请只读 progress.cjs，推导空列表和 3/8 的结果，不运行测试。",
    options: {
      tools: ["Read"],
      allowedTools: ["Read"],
      permissionMode: "default",
      maxTurns: 5,
    },
  });

  for await (const message of stream) {
    if (message.type === "assistant") {
      for (const block of message.message.content) {
        if (block.type === "text") console.log(block.text);
      }
    }
    if (message.type === "result") {
      if (message.subtype !== "success" || message.is_error) {
        throw new Error("审查未完成，结束状态为 " + message.subtype);
      }
      return;
    }
  }
  throw new Error("没有收到结束消息");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
```

在目录里运行 `npx tsx review.ts`。这里的 `for await` 会逐条读取 SDK 消息。消息可能包含文字、工具请求或其他内容，显示文字前先判断块的类型。逐条收消息和逐字显示模型输出是两种不同的需求。

## 怎么判断结果对不对

原始公式把完成数除以总数。两个数都是 0 时得到 `NaN`，而 3/8 乘以 100 是 37.5，四舍五入后是 38。自己再运行 `node progress.test.cjs`。原始版本应在空列表处报错，修复后应看到 `progress checks passed`。

试一个失败场景。在不含 `progress.cjs` 的目录里只放 Python 脚本再运行，程序应在调用模型前报出缺少文件。换回完整目录，用完模型轮数或出现错误时，即使已经打印了一段可读文字，调用程序也应该收到失败。

## 进阶，把读取、工具和审批分开

- `tools` 决定提供哪些内置工具。`allowed_tools` 或 `allowedTools` 决定哪些已提供的调用可以免去逐次批准。放行 Read 并没有把访问范围锁死到一个文件。限制真实文件访问还需要隔离目录和系统权限。
- `max_turns` 限制回合数，无法等价替代费用上限。要记录开销，读取结果中实际提供的费用和用量字段。缺失的数据不要记作零。
- 新的单次任务用 `query`。要维护多轮会话、处理输入和中断，可以看 [Python 客户端](https://code.claude.com/docs/en/agent-sdk/python)。恢复旧任务时核对会话标识、运行目录和权限，尤其要先确认上一次写入有没有完成。

### 把审查交给专门的子代理

下面是替换 Python 示例中 `options` 的片段。主程序仍然负责判断结束状态。把请求改成「请使用 formula-reader 检查 progress.cjs 的空列表行为」，再查看实际的工具调用，确认是否确实派出了子代理。

```python
from claude_agent_sdk import AgentDefinition

options = ClaudeAgentOptions(
    cwd=str(root),
    tools=["Agent", "Read"],
    allowed_tools=["Agent", "Read"],
    permission_mode="default",
    agents={
        "formula-reader": AgentDefinition(
            description="核对进度公式和舍入规则",
            prompt="只阅读指定的公式文件，分别说明输入、返回值和依据。",
            tools=["Read"],
        )
    },
    max_turns=5,
)
```

[子代理](https://code.claude.com/docs/en/agent-sdk/subagents)通过 `Agent` 工具调用，旧代码可能还写着 `Task`。并发数和耗时依赖工作量及运行环境，不按子代理数量推算加速倍数。

### 接入自定义工具和事件

若计算规则来自内部服务，可以通过 [MCP](https://code.claude.com/docs/en/agent-sdk/mcp) 提供一个只读查询工具。先独立测试参数校验、空结果、超时和无权限，再把实际服务写进 `mcp_servers`。只给需要的 `mcp__服务名__工具名` 配置批准规则。

若只需要记录调用次数，用 Hook 就够了。下面是一个独立的配置片段。它只记录工具名，避免把文件正文和工具参数写进日志。

```python
from claude_agent_sdk import ClaudeAgentOptions, HookMatcher

async def log_read(input_data, tool_use_id, context):
    print("调用完成", input_data["tool_name"])
    return {}

options = ClaudeAgentOptions(
    tools=["Read"],
    allowed_tools=["Read"],
    hooks={"PostToolUse": [HookMatcher(matcher="Read", hooks=[log_read])]},
)
```

## 升级后重点复查三件事

1. **运行时版本。** Python 包、TypeScript 包和 Claude Code 各自发布。先核对项目锁文件和实际运行时，不能只看系统终端的 `claude --version`。
2. **自动审查失败。** 从 [2.1.337](https://github.com/anthropics/claude-code/releases/tag/v2.1.337) 起，自动模式无法检查某项动作时，SDK 和 `claude -p` 运行会以 `is_error: true` 和退出码 1 结束。记录失败原因再处理，别把已经打印的回答当作任务完成。
3. **超时。** [2.1.336](https://github.com/anthropics/claude-code/releases/tag/v2.1.336) 加入 `BASH_DEFAULT_BACKGROUND_TIMEOUT_MS`，它只调整后台命令的默认时限。[2.1.346](https://github.com/anthropics/claude-code/releases/tag/v2.1.346) 修复了超过十分钟的显式超时可能提早结束的问题。应用自身的请求时限、托管平台和网络代理仍可能提前终止任务。

安装包或导入报错时，先核对实际解释器和项目依赖。遇到授权错误，检查凭据由谁注入、所用模型是否允许。准备接入生产环境前，还要用隔离账号测试取消、中断、重复请求和权限拒绝。

---

[返回 Claude Code 导航](快速导航卡.md) · [全部教程](../../README.md)
