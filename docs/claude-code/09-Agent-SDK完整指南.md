# 09 Claude Agent SDK 实战，把代码审查接进自己的程序

> 老金 · 公众号「老金带你玩AI」 · 2026-12-12 修订 · [官方文档](https://code.claude.com/docs/en/agent-sdk/overview) · [版本记录](https://github.com/anthropics/claude-code/releases/tag/v2.1.346)

在终端里检查一次代码，用 Claude Code 就够了。如果你要把审查接进自己的程序，让程序决定它能读什么、怎样接收结果、失败时是否继续，就可以使用 Claude Agent SDK。SDK 是给开发者用的工具包。它从 Python 或 TypeScript 启动 Claude Code 运行时，接收模型消息和工具结果。

## 先准备一个独立的练习目录

把[进度计算练习](../../examples/progress-lab/README.md)的两份原始 `.cjs` 文件放进一个新目录，保留空列表错误。用过第 2 章修复版的读者，请保留那份副本。这次要观察程序如何报告一次未通过的检查。练习目录里不要放真实客户资料或密钥。

两种语言选一种即可。脚本会先检查两份文件，再向模型发起请求，按账号和供应商计费。通过已批准的凭据管理方式配置 `ANTHROPIC_API_KEY` 或组织使用的云端身份，别把密钥写进源文件、聊天或日志。具体要求见[官方快速入门](https://code.claude.com/docs/en/agent-sdk/quickstart)。

[用 Python 做](#python-版读取一份源码) · [用 TypeScript 做](#typescript-版接收同样的结果) · [直接核对结果](#怎么判断结果对不对)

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

把以下代码保存为 `review.py`。模型只有读取工具，不能运行测试。脚本用调用标识把每次读取请求和返回结果对应起来，记下哪些文件还缺读取记录。

```python
import asyncio
from pathlib import Path

from claude_agent_sdk import (
    AssistantMessage, ClaudeAgentOptions, ResultMessage, TextBlock,
    ToolResultBlock, ToolUseBlock, UserMessage, query,
)


async def main():
    root = Path(__file__).resolve().parent
    missing = {root / "progress.cjs", root / "progress.test.cjs"}
    for path in missing:
        if not path.is_file():
            raise FileNotFoundError(f"请把 {path.name} 放到 review.py 旁边")
    reads = {}

    options = ClaudeAgentOptions(
        cwd=str(root),
        tools=["Read"],
        allowed_tools=["Read"],
        permission_mode="default",
        max_turns=5,
    )
    prompt = (
        "只读 progress.cjs 和 progress.test.cjs，指出空列表检查预计在哪一行失败。"
        "给出计算过程，说明哪些结论尚未通过测试验证。"
    )
    async for message in query(prompt=prompt, options=options):
        if isinstance(message, AssistantMessage):
            for block in message.content:
                if isinstance(block, TextBlock):
                    print(block.text)
                elif isinstance(block, ToolUseBlock):
                    if block.name == "Read":
                        reads[block.id] = (root / block.input["file_path"]).resolve()
                    target = reads.get(block.id, block.input.get("subagent_type", ""))
                    print("请求", block.name, block.id, target)
            if message.parent_tool_use_id:
                print("来自子代理，关联调用", message.parent_tool_use_id)
        elif isinstance(message, UserMessage) and isinstance(message.content, list):
            for block in message.content:
                if isinstance(block, ToolResultBlock):
                    print("返回", block.tool_use_id, "报错" if block.is_error else "已返回")
                    path = reads.pop(block.tool_use_id, None)
                    if path is not None and not block.is_error:
                        missing.discard(path)
        elif isinstance(message, ResultMessage):
            if message.is_error or message.subtype != "success":
                raise RuntimeError(f"审查未完成，结束状态为 {message.subtype}")
            if missing:
                raise RuntimeError("缺少成功读取记录：" + ", ".join(p.name for p in missing))
            print("两份文件均有成功读取记录")
            return
    raise RuntimeError("没有收到结束消息")


if __name__ == "__main__":
    asyncio.run(main())
```

Windows 运行 `.\.venv\Scripts\python.exe review.py`，其他系统运行 `.venv/bin/python review.py`。接下来直接[核对结果](#怎么判断结果对不对)。在 Notebook 里试验时，请从练习目录启动，把 `root` 改为 `Path.cwd()`，只复制导入和函数定义，再用 `await main()`。

## TypeScript 版，接收同样的结果

在新的练习目录里使用 npm。已有工程沿用原来的依赖管理方式。

```bash
npm init -y
npm install @anthropic-ai/claude-agent-sdk
npm install --save-dev typescript @types/node tsx
```

创建 `review.ts`。这次工作目录就是你启动命令的目录。

```typescript
import { statSync } from "node:fs";
import { resolve } from "node:path";
import { query } from "@anthropic-ai/claude-agent-sdk";

async function main() {
  const missing = new Set([resolve("progress.cjs"), resolve("progress.test.cjs")]);
  for (const file of missing) {
    if (!statSync(file, { throwIfNoEntry: false })?.isFile()) {
      throw new Error("找不到练习文件：" + file);
    }
  }
  const reads = new Map<string, string>();
  const stream = query({
    prompt: "只读 progress.cjs 和 progress.test.cjs，指出哪条断言预计会失败。不运行测试。",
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
        if (block.type === "tool_use" && block.name === "Read") {
          const input = block.input;
          if (input && typeof input === "object" && "file_path" in input &&
              typeof input.file_path === "string") {
            reads.set(block.id, resolve(input.file_path));
            console.log("请求", block.name, block.id, input.file_path);
          }
        }
      }
    }
    if (message.type === "user" && Array.isArray(message.message.content)) {
      for (const block of message.message.content) {
        if (block.type === "tool_result") {
          console.log("返回", block.tool_use_id, block.is_error ? "报错" : "已返回");
          const file = reads.get(block.tool_use_id);
          reads.delete(block.tool_use_id);
          if (file && !block.is_error) missing.delete(file);
        }
      }
    }
    if (message.type === "result") {
      if (message.subtype !== "success" || message.is_error) {
        throw new Error("审查未完成，结束状态为 " + message.subtype);
      }
      if (missing.size) throw new Error("缺少成功读取记录：" + [...missing].join(", "));
      console.log("两份文件均有成功读取记录");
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

1. **核对读取记录。** 把每条 `Read` 请求和标识相同的返回配在一起。两份文件各有一次成功读取即可。如果某次读取报错，继续看后面有没有用新标识重试同一路径。
2. **核对结束状态。** 即使模型写完了解释，也要等到任务正常结束。只有结束状态正常且两份文件都读到了，才会打印“两份文件均有成功读取记录”。这还不能证明解释正确。
3. **核对判断。** 自己运行 `node progress.test.cjs`。原始程序在 `progressPercent(0, 0)` 处返回 `NaN`，期望值是 `0`。用实际报错中的文件和行号检查模型的推断。

![两个 Read 请求按标识配对，第二个请求报错，重试成功后才有两份文件的读取记录](../../images/claude-code/09-sdk.png)

图中把调用标识简写成 A、B、C。假如日志在 B 报错时结束，哪怕已经有两条 `Read` 请求，程序也只读到了一份文件。C 必须指向刚才失败的那份测试文件，重复读一遍源码补不上这条记录。

再做一次反向检查。只在练习副本里把 `progress.test.cjs` 临时改名，保留 `progress.cjs`，重新运行脚本。它应在发起模型请求前报出缺少的文件名。把文件名改回去，再试一次只缺源码的情况。最后恢复原名。完成这两次检查就可以结束，下面的进阶内容按需选读。

## 没有模型额度，能先把审查程序里的错误跑出来吗

可以。先想象一次真实的返工。程序记录了两次成功的 `Read`，于是把“已核对两个文件”发给了后续步骤。后来发现这两次都读的是 `progress.cjs`，测试文件一次也没读到。再仔细看，还有一条读取测试文件的请求，它的返回是错误。

与其一遍遍让模型碰巧触发这个情况，不如保存一段虚构的调用记录，直接测试自己接收消息的逻辑。下面用简短元组表示已经从 SDK 消息里取出的字段，省去路径解析和模型调用。选 Python 的读者可以保存为 `replay_reads.py`，用本章开头的 Python 解释器运行。它只用标准库。

```python
def verdict(events):
    pending = {}
    missing = {"progress.cjs", "progress.test.cjs"}
    for kind, call_id, value in events:
        if kind == "Read":
            pending[call_id] = value
        elif kind == "return":
            path = pending.pop(call_id, None)
            if path is not None and value == "ok":
                missing.discard(path)
        elif kind == "end":
            if value != "success":
                return "审查未完成"
            if missing:
                return "还缺 " + ", ".join(sorted(missing))
            return "两份文件都有读取记录"
    return "没有结束消息"


first = [
    ("Read", "a", "progress.cjs"),
    ("Read", "b", "progress.test.cjs"),
    ("return", "b", "error"),
    ("return", "a", "ok"),
    ("Read", "c", "progress.cjs"),
    ("return", "c", "ok"),
]
retry = [("Read", "d", "progress.test.cjs"), ("return", "d", "ok")]
done = [("end", "", "success")]
print(verdict(first + done))
print(verdict(first + retry))
print(verdict(first + retry + [("end", "", "error")]))
print(verdict(first + retry + done))
```

四次运行的差别很小。先遮住右栏，沿着同一个调用编号把请求和返回连起来。

| 交给程序的记录 | 应得到什么 |
|---|---|
| 读 a、b、c，然后正常结束 | 还缺 progress.test.cjs |
| 再加上 d 的重试，但记录到此中断 | 没有结束消息 |
| d 读到了文件，随后整体报错 | 审查未完成 |
| d 读到了文件，随后正常结束 | 两份文件都有读取记录 |

再把 `retry` 里的返回编号从 d 改成 b。旧的 b 已经以错误结束，新的 d 还没收到返回。即使最后一行仍是 `success`，也应该重新报告缺少测试文件。这是一个很便宜的反例，能暴露“收到任何一次成功就给最后一项打勾”的错误。回到上面的两个 SDK 程序，留意按标识取记录的地方，两个例子都在**取出后移走**，让一次请求只认自己的第一次返回。

还有一个实际限制。一次 `Read` 可能只返回文件的一部分。你可以确认有读取记录，若要证明模型看过具体断言，还得把它给出的行号、原句与本机文件对上。

如果以后让程序接收结构化结果，按[官方 SDK 说明](https://code.claude.com/docs/en/agent-sdk/structured-outputs)设置输出格式后，消息里还可能出现名为 `StructuredOutput` 的调用。一次提交没有通过格式检查，模型可能再试。看到一次调用请求就保存它的参数，会把被拒绝的候选答案也存进去。等成功结束后再读取结果消息里的 `structured_output`，别把这个内部步骤算成又一次文件读取。

## 进阶，把读取、工具和审批分开

- `tools` 决定提供哪些内置工具。`allowed_tools` 或 `allowedTools` 决定哪些已提供的调用可以免去逐次批准。放行 Read 并没有把访问范围锁死到一个文件。限制真实文件访问还需要隔离目录和系统权限。
- `max_turns` 限制回合数，无法等价替代费用上限。要记录开销，读取结果中实际提供的费用和用量字段。缺失的数据不要记作零。
- 新的单次任务用 `query`。要维护多轮会话、处理输入和中断，可以看 [Python 客户端](https://code.claude.com/docs/en/agent-sdk/python)。恢复旧任务时核对会话标识、运行目录和权限，尤其要先确认上一次写入有没有完成。

### 把审查交给专门的子代理

沿用 Python 版的消息处理逻辑。把下面的导入放到文件开头，再用新的 `options` 替换 `main()` 里原有的设置，保持函数内原来的缩进。把 `prompt` 改为“请你读取 progress.test.cjs，把 progress.cjs 交给 formula-reader 读取。对照两边的证据解释空列表检查为何失败。不要运行测试。”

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

再运行一次脚本。这次先找 `Agent` 请求（旧版也可能叫 `Task`），核对最后一列是不是 `formula-reader`。记下这一行的调用标识，用它查找子代理消息中的关联标识和最终的工具返回。若只有主助手直接调用 `Read`，就不能记为已委派。若返回报错，先看工具权限和剩余轮数，再决定是否重试。参见[官方子代理示例](https://code.claude.com/docs/en/agent-sdk/subagents)。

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

想把一次手动复查变成每次提交都能复用的检查？[第 10 章](10-综合实战完整指南.md)会用到修好空列表的两份 `.cjs` 文件。请另备副本，保留本章用来观察失败的原始样例。

[返回 Claude Code 导航](快速导航卡.md) · [全部教程](../../README.md)
