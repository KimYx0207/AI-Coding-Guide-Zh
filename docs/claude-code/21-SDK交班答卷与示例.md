# 21 SDK 返回了正确格式的答卷，老师为什么不肯签字

做完[第 9 课](09-Agent-SDK完整指南.md)，你已经能用程序向 Claude 提问。SDK 是把这段能力接进自己应用的开发工具包。现在轮到你负责最后一步，把答卷交给下一班老师。

先做一个不需要账号的实验，看看“收到结果”和“结果能用”之间还差什么。

## 拿一份看似完整的答卷试试

解压[暗房练习](../../examples/claude-code-lab/darkroom/)，保持两个程序文件在一起。双击 `board.html`，点“按登记本排”，打开“检查一份交班答卷”。预填的 JSON 是一份按字段写好的文本。先不要改，直接点“按当前场景核对”。

![预填答卷把 N20 排在本批，四个字段被指出有问题，待授权字段没有报错](images/21-draft.png)

这份答卷没有拼写错误，张数也加得起来。可是 B12 放不下时，后面的 N20 不能先印。你需要从 `printing` 移走 N20，把它接在 `waiting` 的 B12 后面，`sheets` 改成 7，`free` 改成 1。`held` 里仍然是 H03。

再做两个小动作。先删掉一个双引号，检查器应当提醒你修复 JSON。修好后，点“按当前场景核对”，确认出现绿色的通过提示。再点“假如 B12 取消”，上一次绿色的通过提示应该消失。刚才已经核对过的答案，也会因为输入材料发生变化而过期。

## 接入程序时，谁负责检查哪件事

第一步是让程序约定五个字段。三个有顺序的单号列表中，每个编号都用字符串，免得 007 丢了两个零。另外两个字段用整数。TypeScript 版把规则交给 `options.outputFormat`，Python 版对应 `output_format`。下面只是处理 TypeScript 消息的一小段，放在你已有的消息循环里读。`orders` 与 `verifyDraft` 来自[练习程序](../../examples/claude-code-lab/darkroom/darkroom.js)。

```js
if (message.type === "result") {
  if (message.subtype !== "success" || message.is_error || !message.structured_output) {
    throw new Error("这一轮没有可复核的交班单");
  }
  const errors = verifyDraft(orders, message.structured_output);
  if (errors.length) throw new Error("请复核 " + errors.join("、"));
}
```

外层还要处理请求中断或循环抛错。只有本轮输入仍然相同、收到有效结果且检查完毕，才能把草稿标为可供老师确认。练习页做的是业务比对，不会替你发消息。真正接入时，可以按[结构化输出](https://code.claude.com/docs/en/agent-sdk/structured-outputs)定义格式，按[人工输入与授权](https://code.claude.com/docs/en/agent-sdk/user-input)区分“补充条件”和“同意执行”。

## 从八个官方项目里挑下一个实验

[官方示例仓库](https://github.com/anthropics/claude-agent-sdk-demos)里的程序用途相差很大。下面每一行都可以先在纸上做一次。右边写的是这套课的练习目标，运行上游项目还需各自的环境。

| 你现在想做什么 | 可以从哪个项目读起 | 用什么现象判断做对了 |
|---|---|---|
| 第一次读一份交班记录 | Hello World | 只提供登记本时，助手能问“小单能否补位”，没有捏造回电 |
| 接手旧版连续对话 | Hello World V2 | 找到旧的 `unstable_v2_` 调用，标出第一问、追问、恢复分别该交给谁 |
| 收到老师的两封回信 | Email Agent | 第一封询问“如果取消”，第二封确认“确已取消”，只有第二封改变名单 |
| 导出订单表 | Excel Demo | 导出再打开，007 和 7 仍能分别筛选，张数加起来是五 |
| 分人核对资料 | Research Agent | 一份报告给出原始规则，另一份给出反例，合并时保留 14:05 的出处 |
| 让柜台挑交班卡片 | AskUserQuestion Previews | 两张预览只换版式，单号一致。点取消时不替用户选第一张 |
| 把答卷接进聊天窗口 | Simple Chat App | 快速切换两个批次，迟到的第一批答复不能覆盖第二批 |
| 整理值班老师的经历 | Resume Generator | 给两位同名的虚构志愿者各一张履历，合成的一页简历不能串人。练习只用合成资料 |

第二行有个容易踩的坑。TypeScript SDK 从 **0.3.142** 移除了 V2 会话接口。旧示例仍然有助于理解受理问题、发送和接收的顺序。写新程序时按[迁移说明](https://code.claude.com/docs/en/agent-sdk/typescript-v2-preview)使用 `query()`。持续发送多轮消息可以给它异步消息流，跨进程续接则看 `options.resume`。拿旧接口报错去反复重装最新版，解决不了问题。

## 想学一项机制，可以从八份官方笔记本起步

[Claude Cookbook 的 SDK 目录](https://github.com/anthropics/claude-cookbooks/blob/main/claude_agent_sdk/README.md)提供了另一条路线。先选你正在卡住的一项，再读对应的笔记本。以下练习不需要连接真实邮件、商店或生产系统。

| 编号和方向 | 给自己的小作业 | 交卷前做一次反查 |
|---|---|---|
| 00 最小调研 | 用两份材料回答“能否插队” | 去掉回电，答案应退回待确认 |
| 01 日程助理 | 把更正、回电、延长营业三件事分配给柜台和店长 | 延长营业还没定，日历上不应多一班 |
| 02 运行观察 | 写三行模拟记录，读材料、生成草稿、复核失败 | 报告应指出失败在复核，不能笼统说请求超时 |
| 03 可靠性 | 让两次重试都拿到 A08 第二版 | 最终只有一份 A08，共两张 |
| 04 迁移现有助手 | 让原程序和新程序读同一批输入 | 对比五个字段、追问和拒绝行为，忽略语气差异 |
| 05 历史会话列表 | 两条同名会话分别用两种假设 | 按标识恢复正确的一条，标题相同也不能串答卷 |
| 06 防护复核 | 给一份模拟检查报告加上已修复和待确认两类条目 | 没有复查证据的项仍保留待确认 |
| 07 托管 | 模拟进程在答卷写到一半时退出 | 重启后显示未完成，不能把半张单据送出去 |

第 06 号笔记本只取“核实报告结论”这一步。官方另有[随编辑提醒的功能](https://code.claude.com/docs/en/security-guidance)与[单独的安全检查插件说明](https://code.claude.com/docs/en/claude-security)。课堂以虚构报告为材料，核对一项提醒由谁复查、什么时候有了修复证据。

另外，[官方商店参考项目](https://platform.claude.com/docs/en/about-claude/use-case-guides/commerce-agents)把顾客和商家分开。用同一个 B12 试两遍。顾客问自己的交付时间，只能看到自己仍在排队。商家需要看整个班次的相纸用量，却不需要把其他人的订单发给顾客。练习走到这一步就够了，不要创建交易。

准备把答卷接入长时间运行的程序时，继续看[第 28 课](28-SDK运行与成本追踪.md)，那里专门处理结果迟到、会话恢复与重复计费记录。

---

[上一篇　插件评测](20-插件评测与界面扩展.md) · [下一篇　十组团队案例](22-十个团队的实战练习.md) · [教程首页](../../README.md)

老金 · 核对截至 2026 年 12 月 12 日 · [MIT 许可](../../LICENSE)
