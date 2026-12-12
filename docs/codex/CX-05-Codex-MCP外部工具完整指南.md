# CX-05 用 MCP 查官方文档，识别过期答案

有人说 Codex 可以在命令行里直接启动云端任务，另一位同事的电脑却不认这个选项。怎样分清是文档写错了，还是两个人装的版本不同？这次我们让 Codex 查官方资料，再拿本机的帮助信息对照。

MCP 是一套连接外部工具的协议。你配置好一个文档服务，Codex 就可以通过它搜索和读取资料。工具能查到什么、能不能写入，取决于服务能力和账号权限。

![OpenAI 官方示意图，助手借助 MCP 服务查到工单 123 仍处于打开状态](<https://learn.chatgpt.com/images/codex/custom-mcp/how-a-request-works-poster.webp>)

图中的助手是 ChatGPT，查的是工单 123。接下来把两端换成 Codex 和公开文档库，先查到资料，再对照自己电脑上的命令。

## 连接一个公开文档服务

先看 [OpenAI Docs MCP](https://developers.openai.com/learn/docs-mcp) 列出的服务地址。桌面端在设置中找 MCP servers，确认没有相同服务后，按页面提示添加 HTTP 服务。在应用里确认可以看到该服务提供的工具后，请跳到下一节。也可以选择下面的命令行方式。终端找不到 `codex` 时，先看 [CX-12 的安装步骤](./CX-12-Codex-CLI辅助完整指南.md#先认清正在用的版本)。

```bash
codex mcp list
codex mcp add openaiDeveloperDocs --url https://developers.openai.com/mcp
codex mcp get openaiDeveloperDocs
```

第一条列出现有配置。如果同名服务已经存在，先确认地址，跳过添加步骤。第二条会保存配置，第三条让你核对它。回到使用同一配置的 Codex，在 `/mcp` 或设置里检查能否看到具体工具。仅在配置里看到名字，还不能证明服务响应正常。

### 先试一条知道答案的查询

如果直接问「这个选项从哪版开始有」，查不到时就很难分清是连接出了问题，还是服务没收录那份发布说明。先用你刚打开过的页面做一次对照。

```text
请只用 openaiDeveloperDocs 查找 Docs MCP 的配置页。
先找到对应页面，再读其中配置 Codex 的小节。
告诉我它推荐的 HTTP 地址，给出页面链接。找不到就停在失败的那一步。
```

展开对话里的工具调用记录。搜索结果应该能带你回到配置页，读取页面后应能核对出 `https://developers.openai.com/mcp`。如果服务只返回了摘要，请点开原页检查。即使答案里有正确地址，只要记录里没用过这个服务，就不能确认连接可用。它也可能从已有知识或对话内容里答出来。

## 让它找出版本分歧

```text
请使用 OpenAI 官方文档 MCP 核对 codex exec --cloud。
给出官方页面、原文支持的用途和版本条件。
如果没有找到引入版本，就明确指出缺少什么证据。
不要创建云端任务，不要上传仓库内容。
```

这里有一处容易误判。开发者文档服务和 GitHub 发布记录覆盖的材料不同。助手如果找到了参数用法，却没有查到引入版本，可以把前半句留下，自己点开 [CLI 0.175.0 发布说明](https://github.com/openai/codex/releases/tag/rust-v0.175.0)，在页面内搜 `--cloud`。留意两处内容，一处讲脚本怎样发起云端任务，另一处讲旧命令 `codex cloud` 和 `codex apply` 的移除。只用桌面端的读者，可以据此修改一条过期教程。

装了 CLI 的读者，请在**平时运行脚本的终端**依次执行下面两条命令。它们只显示版本和帮助，无需用真实项目试跑云端任务。

```bash
codex --version
codex exec --help
```

| 掌握的证据 | 可以告诉同事什么 |
|---|---|
| 发布说明在 0.175.0 列出这项功能 | 这一版提供用脚本发起云端任务的入口。 |
| 本次核对的 0.167.0 在 `exec` 帮助里没列出 `--cloud` | 这份安装不能照搬新命令。不能据此断定账号没开通云端服务。 |
| 另一台机器的帮助列出了该参数 | 它识别这个选项。登录、环境访问和实际运行仍待验证。 |

假如同事刚升级，脚本仍然不认这个选项，先看它调用的是哪份程序。在 PowerShell 里用 `Get-Command codex -All`，在 macOS 或 Linux 的 Bash 中用 `type -a codex`。如果列出多个位置，比较脚本和交互终端各自运行的版本。同一个目录下的多个启动脚本可能共用一套安装，先别急着删文件。

现在可以给原教程补上一句具体的前提。「下文使用 0.175.0 发布说明中的云端入口。请先在运行脚本的环境里查看 `codex exec --help`，确认有 `--cloud` 再继续。」把版本依据附在这句话旁边，下次有人遇到同样的问题，就知道该查哪里。

## 官方示例有这一行，为什么我拿到的数据里没有

再接一张工单。编辑从 OpenAI 的示例里看到 `response.output_text`，就把教程写成“拿到原始 JSON，读取最外层的 `output_text`”。读者却说找不到这个字段。有人建议把它换成 `output[0].content[0].text`。先不动代码，用同一项文档服务查明两件事。

```text
请用 OpenAI 文档 MCP 查 Responses API 的文本输出。
原始 HTTP 返回体中的 output 和 SDK 示例里的 response.output_text 有什么关系？
能否保证 output 第一项就是要展示的文本？
找出分别支持这两个判断的官方页面和小节，注明适用语言或接口层次。
不要读取项目配置，不发实际 API 请求。查不到的部分分开列出。
```

这里多了两个名词。HTTP 返回体是接口直接返回的数据。SDK 是封装接口的开发工具包，它可以帮你把数据整理好再交给程序。打开[文本生成指南](https://developers.openai.com/api/docs/guides/text)和[响应对象的参考页](https://developers.openai.com/api/reference/python/resources/responses/methods/create)，在页面中查找 `output_text` 和 `output`。如果只看到一小段示例，继续读它下面关于输出顺序的说明。

- 支持这个便利属性的 SDK 可以把文本片段汇总为 `response.output_text`。仅看 SDK 的示例，推不出原始 JSON 最外层也有这个属性。
- `output` 是一组输出项，里面也可能有工具调用。读第一项之前就认定它是一条回复，程序会在换一个任务后出错。

### 做一个不用密钥的反例

新建 `read-reply.cjs`，只保存下面几行。这里有意只保留参与判断的字段，用来测试提取逻辑。它不包含真实调用，也不能拿去当作一份完整的 API 响应。

```js
const reply = {
  output: [
    { type: 'function_call', name: 'find_session' },
    { type: 'message', content: [
      { type: 'output_text', text: '下午场在二楼。' },
      { type: 'output_text', text: '请走东侧楼梯。' }
    ] }
  ]
};
console.log(reply.output[0].content?.[0]?.text);
const notes = reply.output
  .filter(item => item.type === 'message')
  .flatMap(item => item.content)
  .filter(part => part.type === 'output_text')
  .map(part => part.text);
console.log(notes.join(''));
```

执行 `node read-reply.cjs`。第一行会是 `undefined`，第二行是“下午场在二楼。请走东侧楼梯。”把第一项工具调用删掉重试。取第一项的办法现在能拿到前半句，依然漏了后半句。文档说“第一项未必是消息”，这个反例还让你看到“即使它是消息，也未必只有一段文字”。

现在可以给原教程留一条更具体的批注。

> 请注明用的是 SDK 还是原始 HTTP。使用支持该属性的 SDK 时可读 `response.output_text`。直接处理原始输出项时，需要按类型提取消息中的文本片段。没有拿到文本时，进一步检查响应状态和其他输出，不要一律告诉读者“接口返回了空答案”。

如果 MCP 没搜到第二份页面，你后来用浏览器补上了证据，把两个来源分别写在批注旁。文档服务覆盖哪些页面、代码在这组数据上怎样表现，是两项可以分别复查的结果。

如果不再需要这个连接，先确认没有其他任务依赖它，再到设置里移除这次添加的服务，或运行 `codex mcp remove openaiDeveloperDocs`。不要移除练习开始前就存在的配置。

## 换成团队工具，需要多核对什么

| 连接方式 | 需要准备什么 | 先验证什么 |
|---|---|---|
| 本地进程（stdio） | 可信的启动程序、参数、工作目录，以及它需要的环境变量 | 当前账号可否在相同环境启动程序，脚本是否能读到不相关文件 |
| 远程 HTTP | 允许访问的服务地址，以及服务要求的登录方式 | 账号、组织和目标资料是否正确，是否只授予必要权限 |
| 插件提供的服务 | 插件来源、版本和外部账号 | 在插件详情里确认启用的工具，避免重复注册同一服务 |

例如，团队服务使用访问令牌时，可按下列形式配置。`example.invalid` 是保留的示例域名，使用时换成管理员提供的地址。环境变量里存放真实令牌，配置文件只写变量名。

```toml
[mcp_servers."team/docs.v1"]
url = "https://example.invalid/mcp"
bearer_token_env_var = "TEAM_DOCS_TOKEN"
```

服务名包含点或斜杠，TOML 里要用引号包起来。[CLI 0.170.0](https://github.com/openai/codex/releases/tag/rust-v0.170.0) 增加了跨环境同名服务的实验支持。遇到两个相同名称时，先看它们各自连接的环境，再确认账号和资源。即便服务只读，查询时也只传必要的关键词。

## 出错后按现象排查

- **没有列出工具。** 先查进程启动记录或服务地址。如果首次加载太慢，区分可选服务共享的 `mcp_optional_startup_grace_ms` 和单服务的 `startup_timeout_sec`。前者设为 0 会改成等待各服务自己的启动时限。
- **显示 NotLoggedIn。** 如果服务使用 OAuth 授权，按提示重新连接，或用 `codex mcp login 服务名`，然后先做一次只读查询。服务返回 503 时，先排查服务可用性。登录恢复后，之前的写入是否执行过要查目标系统，别直接重发。
- **资料缺了一半。** 先缩小查询范围，再区分调用超时和输出截断。`tool_timeout_sec` 控制等待时间，`tools.<工具名>.output_token_limit` 控制单个工具的输出上限。字段位置和类型见[配置参考](https://developers.openai.com/codex/config-reference)。

开始接数据库或内部接口前，先用只读账号查一条已知样例。把预期结果、查询账号和数据范围核对清楚，任何写入另行确认。更多配置见 [MCP 指南](https://developers.openai.com/codex/mcp/)。

---

[CX-04 项目指令与权限](./CX-04-Codex项目指令权限配置完整指南.md) · [教程目录](../../README.md) · [CX-06 技能](./CX-06-Codex-Skills可复用工作流完整指南.md)

老金 · 公众号「老金带你玩AI」 · 2026-12-12 修订 · [MIT 许可](../../LICENSE)
