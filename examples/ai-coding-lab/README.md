# 10 个编程练习，学会检查助手给出的结果

助手算出订单净收入是 8000，你会先检查什么？在第 4 题里，金额单位是分。一张订单少了实收金额，助手即使漏掉那张订单，合计也可能完全正确。这时还得检查它有没有把缺少金额的订单列出来。

这里有五组练习，每组两题。可以用 Claude Code、Codex 或自己的程序来做。下面先用第 4 题学会检查一份答案，再选其他题。

## 先试一道题

准备 Node.js 24 或更高版本。打开教程仓库的根目录，也就是能同时看到 `docs` 和 `examples` 的位置。在 PowerShell 里运行下面两条命令。

```powershell
node --version
node examples/ai-coding-lab/check.cjs
```

第二条命令应该输出 `10 exercises; 58 checks passed. Offline fixtures, no model execution.` 这 58 项检查用的是虚构样例，验证练习材料和评分脚本是否正常。三个配套脚本都只用 Node.js 自带的功能，可以离线运行。

### 把自己算出的答案交给脚本

打开 [cases.json](cases.json)，找到 `orders-net` 的 `input`。O1 收了 10000 分，退了 2000 分。O2 的实收金额是 `null`，表示还不知道。先把 O2 放进待核对清单，只用 O1 算出 8000 分，也就是 80 元。

在仓库内新建空目录 `.drafts/lab/orders-net`。如果已经做过这道题，请另选一个新目录，并同步修改下方路径。用文本编辑器在目录里创建 `candidate.json`，保存为 UTF-8，只写下面这一行。

```json
{"netCents":8000,"pending":["O2"]}
```

回到仓库根目录，运行下面两行。第二行查看上一条命令的退出码，也就是程序结束时返回的数字。

```powershell
node examples/ai-coding-lab/evaluate.cjs orders-net .drafts/lab/orders-net/candidate.json
$LASTEXITCODE
```

你应该看到 `"passed":true` 和退出码 `0`。试着把自己文件里的 `["O2"]` 改成 `[]`，再运行一次。虽然金额没变，结果却应该变成 `false`，退出码为 `1`。如果看到 `2`，先检查题号、文件路径和 JSON 格式。检查完把自己的答案改回来。

### 再让助手自己写程序

刚才验证了手算的答案。现在另建空目录 `.drafts/lab/my-orders`，把下面的任务交给助手。第一次最好自己先看一遍代码，再决定是否允许运行。

```text
请用 Node.js 写一个程序，读取 examples/ai-coding-lab/cases.json 里
id 为 orders-net 的 input。只在 .drafts/lab/my-orders 中创建 candidate.cjs。
从仓库根目录运行 node .drafts/lab/my-orders/candidate.cjs 时，
程序要把结果写入 .drafts/lab/my-orders/candidate.json。
逐笔用实收减退款，金额单位为整数分。实收缺失时，把订单号放进 pending。
输出对象的两个字段为 netCents 和 pending。只按输入计算，不复制 expected。
不要修改练习材料或评分脚本，不要联网或安装依赖。先给我看代码和运行命令。
```

检查代码是否只读规定的输入、只写指定目录。确认后，在仓库根目录执行这两条命令。第一条运行你刚看过的程序，第二条检查它写出的答案。

```powershell
node .drafts/lab/my-orders/candidate.cjs
node examples/ai-coding-lab/evaluate.cjs orders-net .drafts/lab/my-orders/candidate.json
```

评分脚本只读答案文件，不会运行助手写的程序。对象的字段可以换顺序，数组里各项的顺序要一致。如果算错，可以用 `node examples/ai-coding-lab/reference.cjs orders-net` 查看参考结果。固定答案和输入在同一个文件里，所以只凭一次答对，无法判断它换份数据还能不能算对。

## 选题

换题时，把命令里的 `orders-net` 换成表中的题号，并指向相应的答案文件。给助手的要求也要换成对应一行的规则。下面五组练习都需要保留原始材料，额外测试只改副本。

| 子任务 | 题号 | 实操要求 | 怎样算对 |
|---|---|---|---|
| LAB-01 | `tasks-unique` | 去掉完全重复的任务，同一 ID 的内容有冲突时应报错 | 保留首次出现顺序与原字段 |
| LAB-02 | `tasks-pending` | 排除已完成任务 | 保留未知的截止日期 `null`，状态无法识别时应报错 |
| LAB-03 | `orders-unique` | 去重订单，不把重复订单计两遍 | 相同 ID 的不同金额不能合并 |
| LAB-04 | `orders-net` | 按整数分计算实收减退款 | 缺实收的订单列入 `pending`，不当作零 |
| LAB-05 | `docs-effective` | 在指定日期选最新已生效正式文件 | 排除草稿及未来版本；同日版本冲突应报错 |
| LAB-06 | `docs-evidence` | 核对每条结论所引用的文件和字段 | 只接受来源 ID、字段、值全部吻合的主张 |
| LAB-07 | `code-progress` | 按输入顺序计算整数百分比，恰好半个百分点时向上取整 | 四组输入应返回 `[0, 38, 58, 15]`。完成数超过总数时应报错 |
| LAB-08 | `code-diagnostics` | 分出错误与警告 | 保留原日志 ID；未知等级应报错 |
| LAB-09 | `agent-plan` | 先安排被其他任务依赖的步骤 | 只排顺序，不执行任务。依赖缺失或循环时应报错 |
| LAB-10 | `agent-acceptance` | 检查每项必需的验收结果 | `not_run`、失败及缺失均不能验收 |

## 五组练习各多试一步

| 练习 | 用原始材料核对 | 在副本里再试一次 |
|---|---|---|
| 01、02 整理待办 | 先把三条记录去重为两条，再去掉已完成的 A。B 的截止时间仍为 `null` | 给 B 再加一条状态不同的记录。第一步就应指出冲突，不能只保留最后一条 |
| 03、04 计算净收入 | 先去掉重复的 O1，再计算实收减退款。检查上一节的金额和待核对清单 | 在去重后的副本里分别试退款超过实收、金额含小数分两种输入。程序都应报错 |
| 05、06 给结论找出处 | 截至 2026 年 10 月 1 日，正式生效的是 v1。它写了价格，没写折扣，所以第一个说法有依据，第二个没有 | 把查询日改成 8 月 1 日，应返回 `null`。另造两份生效日相同、价格冲突的正式文件，程序应指出冲突 |
| 07、08 修代码和读日志 | 先做[进度计算练习](../progress-lab/README.md)。回到仓库根目录，运行 `node examples/ai-coding-lab/reference.cjs code-progress`，按顺序核对空列表、3/8、23/40 和 29/200。样例日志里 L1 是错误，L3 是警告 | 让完成数为 9、总数为 8，检查程序是否拒绝。在另一份日志里添加未知级别，也应报错 |
| 09、10 区分计划和完成 | 先取资料，再写稿，最后审阅。示例中的业务检查尚未执行，所以 `accepted` 应为 `false`，`missing` 应包含 `business` | 让两个任务互相依赖，检查程序能否指出循环。再从结果里删去一项必需检查，确认仍不能通过 |

每组的前后两题分别有自己的固定输入。把前一题的结果交给下一题之前，先核对字段是否齐全。例如，第 6 题除了第 5 题选出的来源，还需要待核对的两个说法。

自己设计的反例要交给你写的程序，评分脚本只认识原题的固定答案。最后保留输入、代码、结果文件和实际运行记录。第 10 题能识别缺失的检查，也不代表你已经审过稿件。真正看过草稿并确认内容后，才能在自己的记录里把它改成已完成。

[一页速查卡](../../docs/ai-coding/速查卡.md) · [项目指令与权限](../../docs/codex/CX-04-Codex项目指令权限配置完整指南.md) · [Claude Code 基础使用](../../docs/claude-code/02-基础使用完整指南.md) · [MIT 许可](../../LICENSE)
