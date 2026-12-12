# 04 用 MCP 连接外部工具，确认读到的是哪份数据

> 老金 · 公众号「老金带你玩AI」 · 2026-12-12 修订 · [官方文档](https://code.claude.com/docs/en/mcp) · [版本记录](https://github.com/anthropics/claude-code/releases/tag/v2.1.346)

同事说“那个问题已经关了”，你却在本地文档里看到它还开着。这时该查的是 GitHub 上的实时状态。MCP（模型上下文协议）让 Claude Code 能通过一个约定好的接口去查。提供这个接口的程序叫 MCP 服务器，它可以在远端运行，也可以由你的电脑启动。

接下来选一条路线就够了。已经获准连接 GitHub 的读者可以直接查询一个公开问题。想知道工具是怎么写的，或不打算授权 GitHub，可以跳到后半篇，在本机做一个只会打招呼的小工具。

## 路线一，读一条公开的 GitHub 问题

选一个你有权访问的公开仓库，打开一条具体的 Issue（问题记录）。记下仓库名、编号和当前状态，等会儿用它们检查回答。先确认公司允许使用这个服务，授权时核对账号、仓库和读写范围。如果只想查询，却被要求开放过多权限，先取消授权。

### 添加连接

这里使用 [Claude Code 官方 GitHub 示例](https://code.claude.com/docs/en/mcp#example-connect-to-github-for-code-reviews) 中的个人访问令牌认证。令牌相当于授权凭据。只使用有权访问目标仓库、具备所需读取权限的短期令牌。先通过单位认可的凭据管理方式把令牌提供给当前终端的 `COURSE_GITHUB_TOKEN` 环境变量。没有这种条件，可以先做路线二。

在空练习目录里新建 `.mcp.json`。下面的 `${COURSE_GITHUB_TOKEN}` 要原样保留，Claude Code 会在读取配置时替换它。不要把令牌写进文件。

```json
{
  "mcpServers": {
    "course-github": {
      "type": "http",
      "url": "https://api.githubcopilot.com/mcp/",
      "headers": {
        "Authorization": "Bearer ${COURSE_GITHUB_TOKEN}"
      }
    }
  }
}
```

从同一终端进入练习目录，运行 `claude`。核对配置并批准这项连接后，输入 `/mcp`，检查 `course-github` 是否已连接，工具列表里有没有读取 Issue 的工具。具体权限见 [GitHub 官方服务器说明](https://github.com/github/github-mcp-server)。

### 让 Claude 明确说明查了哪里

把下面两处方括号连同文字换成你的仓库和编号，再发给 Claude。

```text
请只用 course-github 的读取工具，查询 [所有者/仓库名] 的 Issue #[编号]。
列出标题、当前状态、最近更新时间和原始链接。不要发表评论或修改任何内容。
如果没有权限，说明在哪一步停下。不要根据本地文档推断状态。
```

展开实际调用，核对服务器、仓库和编号，然后点开返回的链接。如果两边状态不同，先刷新网页，看看查询后是不是又有人操作过。若界面显示调用失败，哪怕它碰巧答对了标题，也得先查连接。

临时练习结束后，回到终端运行 `claude mcp remove --scope project course-github`，再用 `claude mcp list` 核对。删除本地配置后，到 GitHub 设置里撤销本次练习专用的令牌，再关闭提供令牌的终端。

## 选对连接方式和配置范围

| 你希望谁能用 | 放在哪里 | 要注意什么 |
| --- | --- | --- |
| 只有自己在当前项目用 | `--scope local`，配置在用户目录的 `.claude.json`，按项目区分 | 与项目里的 `.claude/settings.local.json` 用途不同 |
| 自己在多个项目用 | `--scope user` | 检查命名，避免和项目服务重名 |
| 同事也要复用连接方式 | `--scope project`，写入仓库根目录的 `.mcp.json` | 提交前审查启动命令和参数。每人单独授权，不提交密钥 |

远端服务通常用 HTTP。若项目已经有旧版 SSE 接口（通过持续连接接收事件），先确认服务方提供了新的 HTTP 地址再迁移。另一种方式是 stdio，即 Claude Code 启动本地进程，通过标准输入和输出收发消息。一个来源不明的启动命令可以直接在本机执行代码，先读清楚再批准。

自 [2.1.335](https://github.com/anthropics/claude-code/releases/tag/v2.1.335) 起，符合条件的付费账号还能运行 `claude mcp add --web <名称> <HTTPS地址>`，把远端服务加为 claude.ai 连接器。此时是 Anthropic 的服务器去访问该地址。仅公司内网或本机可达的服务，通常应继续用本地配置，不能为了让它连通就公开内部地址。

### 连接正常，大查询却一直没回来

支持任务方式的工具从 2.1.319 起可以在后台运行。打开 `/tasks` 查任务状态，确认这次调用已经完成，再让 Claude 汇总结果。从 [2.1.346](https://github.com/anthropics/claude-code/releases/tag/v2.1.346) 起，后台 MCP 工具返回超过 50,000 个字符时默认会把结果存到文件，服务可调整这个阈值。要核对总数，请让它读取结果文件，指出实际读取的范围和遗漏的部分。

| 现象 | 排查办法 |
| --- | --- |
| 终端能列出服务，会话里却看不到 | 核对工作目录和配置范围，在 `/mcp` 检查是否禁用。`/mcp enable` 不带名字时打开管理页面 |
| 浏览器授权后回不到终端 | 核对回调地址。服务只接受一个固定端口时，查 `claude mcp add --help` 中的 `--callback-port`，按服务登记值填写 |
| HTTP 服务拒绝连接 | [2.1.329](https://github.com/anthropics/claude-code/releases/tag/v2.1.329) 起可在 `/mcp` 的服务详情查看 Server message，分清地址错误、登录过期和权限不足 |
| `claude mcp get` 显示 `[REDACTED]` | [2.1.346](https://github.com/anthropics/claude-code/releases/tag/v2.1.346) 会隐藏敏感请求头和环境变量值。用一次获准的只读调用验证授权，别把凭据打印出来 |
| 控制台里有服务却没有某个工具 | 查服务版本、工具开关和组织策略。没有写权限时保留只读结果，请负责人确认下一步 |

## 路线二，在本机写一个问候工具

客户端与服务器先完成初始化，确认双方支持的功能。随后客户端发出 `tools/list` 请求，服务器返回工具名称和参数格式。接着，客户端用 `tools/call` 指定 `hello_world`，传入名字“小林”。服务器检查参数，返回问候语。底层消息遵循 JSON-RPC（一种用 JSON 表达请求和响应的约定）。MCP 还可以提供资源和提示词，这次只声明工具。

![客户端先列出工具，再把名字传给 hello_world，服务器返回问候语](../../images/claude-code/04-mcp.png)

排查时沿箭头看。找不到 `hello_world`，先检查服务是否启动、工具有没有注册。如果能选中它，却只收到“请提供非空的名字”，就去看这次调用传了什么参数。

准备一个装有受支持 Node.js 和 npm 的空练习目录。以下示例采用 [TypeScript SDK 的 v1 接口](https://github.com/modelcontextprotocol/typescript-sdk)，用 JavaScript 直接运行。安装会从 npm 下载依赖，请在允许安装软件的环境里操作。

```bash
npm init -y
npm install @modelcontextprotocol/sdk@1
```

新建 `hello.mjs`，写入以下代码。

```javascript
import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { CallToolRequestSchema, ListToolsRequestSchema } from "@modelcontextprotocol/sdk/types.js";

const server = new Server(
  { name: "course-hello", version: "1.0.0" },
  { capabilities: { tools: {} } }
);

server.setRequestHandler(ListToolsRequestSchema, async () => ({
  tools: [{
    name: "hello_world",
    description: "向指定的人问好",
    inputSchema: {
      type: "object",
      properties: { name: { type: "string", minLength: 1 } },
      required: ["name"]
    }
  }]
}));

server.setRequestHandler(CallToolRequestSchema, async ({ params }) => {
  if (params.name !== "hello_world") throw new Error("未知工具");
  const name = params.arguments?.name;
  if (typeof name !== "string" || !name.trim()) {
    return { isError: true, content: [{ type: "text", text: "请提供非空的名字" }] };
  }
  return { content: [{ type: "text", text: "你好，" + name.trim() + "！" }] };
});

await server.connect(new StdioServerTransport());
```

先在终端运行 `node --check hello.mjs` 检查语法。再用下面的命令注册服务，把最后一项替换成这个文件的真实绝对路径，路径里有空格时保留引号。

```bash
claude mcp add --transport stdio --scope local course-hello -- node "/绝对路径/hello.mjs"
```

在同一个目录启动 Claude Code，用 `/mcp` 确认能看到 `hello_world`，然后要求它用这个工具向“小林”问好。检查返回值是否为“你好，小林！”。再让它传入三个空格，观察工具是否报告“请提供非空的名字”。若模型先替你纠正了输入，就没有测到这个分支，可用 [MCP Inspector](https://modelcontextprotocol.io/docs/tools/inspector) 直接传参数验证。

### 不经过模型，直接检查工具到底收到了什么

刚才那三个空格很容易在对话里被改成“小林”。要验证服务器本身的行为，可以用已经安装的 [MCP TypeScript SDK v1 客户端](https://github.com/modelcontextprotocol/typescript-sdk/blob/v1.x/docs/client.md)，从同一目录直接启动 `hello.mjs`。整个过程不依赖 GitHub、Claude 账号或模型调用。

在 `hello.mjs` 旁新建 `check-hello.mjs`。脚本先问服务器提供哪些工具，再用同一条连接送两种名字。

```javascript
import assert from 'node:assert/strict';
import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { StdioClientTransport } from '@modelcontextprotocol/sdk/client/stdio.js';

const client = new Client({ name: 'course-check', version: '1.0.0' });
const transport = new StdioClientTransport({
  command: process.execPath,
  args: ['hello.mjs']
});

try {
  await client.connect(transport);
  const { tools } = await client.listTools();
  assert.deepEqual(tools.map(tool => tool.name), ['hello_world']);

  const greet = name => client.callTool({ name: 'hello_world', arguments: { name } });
  const ok = await greet(' 小林 ');
  assert.ok(!ok.isError);
  assert.equal(ok.content[0].text, '你好，小林！');

  const bad = await greet('   ');
  assert.equal(bad.isError, true);
  assert.equal(bad.content[0].text, '请提供非空的名字');
  console.log('hello checks passed');
} finally {
  await client.close();
}
```

从这两个文件所在的目录运行 `node check-hello.mjs`。看到 `hello checks passed`，就知道服务器公布了正确的工具名，能去掉名字两边的空格，也能把纯空格标成错误。`finally` 会在检查结束或断言失败后关闭连接。

为什么要故意送三个空格？工具说明里的 `minLength: 1` 只问长度够不够。三个空格也有长度，只有把首尾空白去掉，才知道姓名实际上是空的。可以在练习副本里把判断中的 `!name.trim()` 暂时换成 `!name`，其他地方不动。正常姓名仍会通过，第二次调用却收不到预期的错误标记。恢复原判断，再跑一次检查。

要是连第一条断言都没走到，先看报错。找不到 SDK 就检查安装依赖时所在的目录。找不到 `hello.mjs` 就检查启动位置。如果脚本通过，Claude 里却没有这个工具，回到 `/mcp` 核对注册的路径。这个脚本直接启动了当前目录下的服务，无法证明会话也指向同一份文件。

手动执行 `node hello.mjs` 时，程序会等待标准输入。终端安静是正常情况。排错日志用 `console.error` 写入标准错误，别用 `console.log` 把普通文字混进协议消息。练习完成后，可用 `claude mcp remove --scope local course-hello` 取消注册。

如果你希望每次编辑文件时都检查一次，而无需每次提醒 Claude，就看[工具调用前后的自动检查](05-Hooks系统完整指南.md)。

---

[返回 Claude Code 导航](快速导航卡.md) · [全部教程](../../README.md)
