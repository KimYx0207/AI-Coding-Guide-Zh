# CX-05 用 MCP 查官方文档，识别过期答案

有人说 Codex 可以在命令行里直接启动云端任务，另一位同事的电脑却不认这个选项。怎样分清是文档写错了，还是两个人装的版本不同？这次我们让 Codex 查官方资料，再拿本机的帮助信息对照。

MCP 是一套连接外部工具的协议。你配置好一个文档服务，Codex 就可以通过它搜索和读取资料。工具能查到什么、能不能写入，取决于服务能力和账号权限。

## 连接一个公开文档服务

先看 [OpenAI Docs MCP](https://developers.openai.com/learn/docs-mcp) 列出的服务地址。桌面端在设置中找 MCP servers，确认没有相同服务后，按页面提示添加 HTTP 服务。在应用里确认可以看到该服务提供的工具后，请跳到下一节。也可以选择下面的命令行方式。终端找不到 `codex` 时，先看 [CX-12 的安装步骤](./CX-12-Codex-CLI辅助完整指南.md#先认清正在用的版本)。

```bash
codex mcp list
codex mcp add openaiDeveloperDocs --url https://developers.openai.com/mcp
codex mcp get openaiDeveloperDocs
```

第一条列出现有配置。如果同名服务已经存在，先确认地址，跳过添加步骤。第二条会保存配置，第三条让你核对它。回到使用同一配置的 Codex，在 `/mcp` 或设置里检查能否看到具体工具。仅在配置里看到名字，还不能证明服务响应正常。

## 让它找出版本分歧

```text
请使用 OpenAI 官方文档 MCP 核对 codex exec --cloud。
给出官方页面、原文支持的用途和版本条件。
如果没有找到引入版本，就明确指出缺少什么证据。
不要创建云端任务，不要上传仓库内容。
```

只用桌面端时，打开 [CLI 0.175.0 发布说明](https://github.com/openai/codex/releases/tag/rust-v0.175.0)，检查助手给出的版本和用途。找到说明并指出这项功能从哪个版本开始支持，即可完成本题。装了 CLI 的读者再运行 `codex --version` 和 `codex exec --help`，检查本机能否使用。比如本次核对的 0.167.0 帮助里就没有 `--cloud` 选项。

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
