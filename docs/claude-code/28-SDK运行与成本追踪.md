# 28 交班单回来了两次，该记两次费用吗

老师按了“重新核对”。第一轮迟到的答卷恰好也回来了。网页上立刻亮起绿色，过一会儿又闪了一次。老师想知道自己看到的是哪一轮结果，财务想知道到底要记几笔费用。

要回答这两个问题，先给每次请求一个独立编号，再把途中看到的文字和真正的结束记录分开。

## 在自己电脑上重放四条消息

进入[暗房练习目录](../../examples/claude-code-lab/darkroom/)。运行下面两行，只需要 Node.js，不会连接 Claude，也不会消耗模型额度。

```bash
node replay.cjs
node --test replay.test.cjs
```

[回放程序](../../examples/claude-code-lab/darkroom/replay.cjs)把四条虚构记录写在 `sample` 中。`run` 是这家工作室自己分配的编号，`preview` 是应用给用户看的预览。它们是经过简化的教学数据，不能当成 SDK 原始通信格式。

| 收到顺序 | 属于哪次请求 | 内容 | 此时正在看第二轮，应该怎么做 |
|---|---|---|---|
| 1 | sat-2 | 预览里写着本批已经排好 | 暂时显示进度，不亮绿灯 |
| 2 | sat-1 | 上一轮的最终答卷，排了八张 | 留在上一轮的历史里 |
| 3 | sat-2 | 当前答卷，按登记本排了七张 | 逐项核对，标为可复核 |
| 4 | sat-2 | 原封不动重发了第 3 条 | 不改名单，不把估算费用再加一遍 |

运行结果会从三个位置观察同一份记录。只读前两条、查看第二轮时，状态为“未完成”。改看第一轮，会是“待更正”，因为它让 N20 插了队。读完四条再看第二轮，应该得到“可复核”，其中 `foreign` 和 `repeated` 各为 1。

打开测试文件，把最后一题里的估算数改成另一个值。只要同一轮的两条最终记录互相矛盾，程序就报告“结果冲突”。这个简化练习只允许每个编号有一份最终答卷。真实多轮会话每问一轮都可能有一条结束记录，不能只按会话号删掉后面的结果。

## 真正接到 SDK 时，怎样知道它说完了

先看项目导入的包名。[旧版 SDK 迁移指南](https://code.claude.com/docs/en/agent-sdk/migration-guide)里，TypeScript 从 `@anthropic-ai/claude-code` 迁到 `@anthropic-ai/claude-agent-sdk`，Python 从 `claude-code-sdk` 迁到 `claude-agent-sdk`。如果已经使用新包，却遇到旧的 V2 会话方法不存在，要回到第 21 课查接口变动。

助手可能先输出一句解释，接着要求读取材料，再把工具结果带回下一次推理。流式输出让你能边等边看到文字，不能用第一句“已经完成”判断整轮结束。跟踪[消息循环](https://code.claude.com/docs/en/agent-sdk/agent-loop)和[实时输出](https://code.claude.com/docs/en/agent-sdk/streaming-output)时，至少区分下面三种状态。

1. **还在生成。** 可以展示文字片段与正在进行的动作。某些模型会通过任务跟踪工具更新进度，有些不会。没有待办列表不能推出任务停了。
2. **正在等人。** “能否跳过 B12”是在问业务规则。“能否把答卷发到柜台”是在请求执行。一个答案不能替另一个授权。需要追加照片、消息或中断时，按[连续输入](https://code.claude.com/docs/en/agent-sdk/streaming-vs-single-mode)组织对话。
3. **收到结果。** 检查结果类型、错误状态和结构化答卷，再按[第 21 课](21-SDK交班答卷与示例.md)核对名单。若连接中断、程序抛错或结束记录缺失，先保留未完成状态。

## 统计费用时，哪两个数不能相加

[成本说明](https://code.claude.com/docs/en/agent-sdk/cost-tracking)里，最终结果的 `total_cost_usd` 是客户端估算。回放中第二轮报告了虚构的 0.014 美元，两次收到同一份记录，仍只显示一次 0.014。第一轮的 0.009 属于另一项工作。它虽然答错了，也不能据此推断没有花费用量。

若把两轮按任务汇总，估算合计是 0.023 美元。不要再把各段输出里已经算过的用量叠加进去。程序收到明确的 0 会显示零，没有字段则显示“未知”。正式费用要与实际用量和账单对账。

![官方终端状态栏示例可以同时展示模型、目录、上下文和费用。这里的读数只用于说明位置，和暗房模拟金额无关](https://mintcdn.com/claude-code/HDAmBwgbrZVk0pOt/images/statusline-multiline.png?fit=max&auto=format&n=HDAmBwgbrZVk0pOt&q=85&s=a9d0a2fe8e446d80b1abc46da3f93270)

终端可以配置[状态栏](https://code.claude.com/docs/en/statusline)。团队服务要观察持续时间、出错阶段和工具使用时，则看 [OpenTelemetry 记录](https://code.claude.com/docs/en/agent-sdk/observability)。先收任务编号、阶段与结果，尽量不把问题原文和顾客资料写进日志。若要展示待办，查[任务跟踪工具的可用范围](https://code.claude.com/docs/en/agent-sdk/todo-tracking)。

## 换一台机器接班，今天的答案还找得回来吗

先用两个名字相同的模拟会话，一条按原单，一条推演 B12 取消。恢复时选择准确的会话标识，重新核对来源版本，再提一个追问。想保留原来的判断，就另开分支。直接续接最容易把“如果取消”带回正式登记记录。

[会话记录](https://code.claude.com/docs/en/agent-sdk/sessions)通常保存在运行机器上。多个工作进程没有共用磁盘时，可评估[外部会话存储](https://code.claude.com/docs/en/agent-sdk/session-storage)。恢复问答不等于同步了工作目录或取回了照片。给第二台机器只提供会话记录，观察它能否诚实报告原始材料缺失。要恢复文件本身，另看[文件检查点](https://code.claude.com/docs/en/agent-sdk/file-checkpointing)。外部发送、普通命令产生的改动，都不能指望一次回退全部撤销。

## 接入更多工具，怎样保留可查的边界

先把“查询某一单还有几张”做成一个[自定义只读工具](https://code.claude.com/docs/en/agent-sdk/custom-tools)。需要外部服务时再接 [MCP](https://code.claude.com/docs/en/agent-sdk/mcp)，工具很多可看[按需查找](https://code.claude.com/docs/en/agent-sdk/tool-search)。拿 007 与 7 分别查询，结果应该是三张和两张。顺便给一个不存在的编号，检查返回的是“没有记录”，还是被误当成零张。

要把查单与核算分开，可以给[子代理](https://code.claude.com/docs/en/agent-sdk/subagents)各一份材料。固定的角色要求写进[系统提示](https://code.claude.com/docs/en/agent-sdk/modifying-system-prompts)，可点名复用的核算步骤放到[技能](https://code.claude.com/docs/en/agent-sdk/skills)，需要整体分发时才用[插件](https://code.claude.com/docs/en/agent-sdk/plugins)。核对 `settingSources` 或 `setting_sources`，确认服务器实际读取的是哪份配置。再分开测试[工具权限](https://code.claude.com/docs/en/agent-sdk/permissions)和[事件检查](https://code.claude.com/docs/en/agent-sdk/hooks)。

最后做一轮交叉测试。让两位虚构柜员开同名会话，A 切换成取消推演，B 仍看原单。两边都刷新，B 仍应只见自己的七张。若答案串了，先停止扩大试用。上线前还需按[托管说明](https://code.claude.com/docs/en/agent-sdk/hosting)和[部署隔离](https://code.claude.com/docs/en/agent-sdk/secure-deployment)复核工作目录、存储、凭据和网络范围。

---

[上一篇　排障索引](27-命令配置与排障索引.md) · [下一篇　官方目录选课](29-官方目录与选课路线.md) · [教程首页](../../README.md)

老金 · 核对截至 2026 年 12 月 12 日 · [MIT 许可](../../LICENSE)
