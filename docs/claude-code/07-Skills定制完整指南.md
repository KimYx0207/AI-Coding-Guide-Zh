# 07 把订单核对做成一个可重复使用的技能

> 老金 · 公众号「老金带你玩AI」 · 2026-12-12 修订 · [官方文档](https://code.claude.com/docs/en/skills) · [版本记录](https://github.com/anthropics/claude-code/releases/tag/v2.1.346)

第三章把一段提问保存成了命令。现在换个更考验准确性的任务。每周你都要看一份订单表，找出重复行和缺少金额的订单，再算净收入。计算规则每周都一样，值得写进脚本。哪笔钱需要找谁确认，留给 Claude 根据证据解释。

## 先把计算规则讲清楚

把[练习订单](../../examples/office-lab/orders.csv)复制到空的练习目录，保留文件名 `orders.csv`。它包含七行虚构数据，金额是整数元。这里只处理这份样例的结构。

- 订单编号不能为空，首尾也不能有空白字符。发现异常就报出行号，先核对原表。
- 订单 A102 的两行完全相同，只算一次。若编号相同而内容不同，先停下来查原因。
- B202 的实收金额为空，单独列出，暂不计入金额。C301 明确填了 0，可以计入已核对的订单。
- D401 收了 150 元又退了 150 元，净收入为 0。实收和退款都要保留。

按这个约定，七行去掉一个重复项，剩下六笔。排除一笔待确认的订单，五笔可计算。实收 550 元，退款 170 元，净收入 380 元。

![七行订单逐行核对，A102 去重、B202 待查，五笔订单净收入合计 380 元](../../images/claude-code/07-orders.png)

假如你算出 380 元，却只报了三笔，先找 `C301` 和 `D401`。这两笔都没增加净收入，但每笔都有足够的记录说明钱去了哪里。只比合计就会漏掉这个错误。

## 先在终端验证脚本

新建 `.claude/skills/check-orders/scripts/summary.py`。这是一个只使用 Python 3 标准库的练习，不会修改原表。

```python
import csv
import json
import sys

orders = {}
duplicates = 0
pending = []
received = refunded = 0

with open(sys.argv[1], encoding="utf-8-sig", newline="") as source:
    rows = csv.reader(source)
    if next(rows, None) != ["订单ID", "渠道", "实收金额", "退款金额", "日期"]:
        raise ValueError("请先核对表头和列顺序")
    for row in rows:
        order, channel, amount, refund, date = row
        if not order or order != order.strip():
            raise ValueError(f"第 {rows.line_num} 行的订单编号为空或首尾有空白")
        if order in orders:
            if orders[order] != row:
                raise ValueError(f"订单 {order} 有冲突记录")
            duplicates += 1
            continue
        orders[order] = row
        if amount == "":
            pending.append(order)
            continue
        received += int(amount)
        refunded += int(refund)

print(json.dumps({
    "duplicates": duplicates,
    "pending": pending,
    "count": len(orders) - len(pending),
    "received": received,
    "refunded": refunded,
    "net": received - refunded
}))
```

从练习目录运行下面这条命令。系统用 `python3` 启动 Python 3 时，请在这里和后面的技能说明中一起替换。

```bash
python .claude/skills/check-orders/scripts/summary.py orders.csv
```

把实际输出和下面的预期值逐项比较，尤其注意 `pending` 里只有 B202。

```json
{"duplicates": 1, "pending": ["B202"], "count": 5, "received": 550, "refunded": 170, "net": 380}
```

## 给技能写一份使用说明

在 `.claude/skills/check-orders/SKILL.md` 写入下面的内容。脚本放在技能目录里，订单表仍留在练习目录，两者分开后换数据就不必改脚本。

```markdown
---
name: check-orders
description: 核对当前练习目录里的 orders.csv，列出净收入、重复项和待确认订单。
disable-model-invocation: true
---

先确认练习目录里有 orders.csv，找不到就停下来告诉我。
在该目录运行 python "${CLAUDE_SKILL_DIR}/scripts/summary.py" orders.csv
如果命令失败，说明出错位置和需要核对的内容，不要给出估算金额。
如果运行正常，按输出报告可计算的订单数、实收、退款和净收入。
用一句话单独说明去掉了几条重复行，以及哪些订单还需要补充资料。
只做核对，不修改表格，不发送结果。
```

`${CLAUDE_SKILL_DIR}` 会在加载技能时被替换成该技能的目录。直接在终端调试脚本时，用上一步的实际路径。

在练习目录启动 `claude`，输入 `/check-orders`。展开命令记录，看它读的是不是同一份表。如果回答写成“六笔订单合计 380 元”，金额虽对，笔数却有歧义。请它明确区分去重后的六笔和参与计算的五笔。

### 改一条数据，看看它会不会照抄旧结果

每次都从原表重新复制一份，只改一处，再运行同一条命令。

| 在副本里改什么 | 应当看到什么 |
|---|---|
| 把 A101 的退款从 0 改为 10 | 净收入降到 370 元，待确认的仍只有 B202 |
| 在第一条 A102 的编号与逗号之间加一个空格 | 脚本指出第 3 行的编号有问题，停止计算 |
| 只把第一条 A102 的实收从 200 改为 201 | 脚本指出 A102 的两条记录冲突，停止计算 |

为什么一个空格也要停下来？如果直接把两个编号当成两笔订单，200 元实收和 20 元退款就会多算一次，净收入会从 380 元变成 560 元。先查原始记录，再决定是否合并。

这个脚本假设金额是整数。同一订单分多次退款、涉及不同币种、需要处理小数时，先明确交易记录如何对应，再调整计算和测试。

## 有退款却没填实收，技能该怎么写交接说明

财务同事打开本周的新表，发现一笔 20 元的退款，技能报告却只写“退款 10 元”。脚本有没有漏算？先换一组能一眼看完的材料。

在练习目录把下列三行存为 `check.csv`，保留原有的 `orders.csv`。

```csv
订单ID,渠道,实收金额,退款金额,日期
T43,网站,90,10,2026-09-18
T44,门店,,20,2026-09-18
```

先不调用技能，直接在终端执行 `python .claude/skills/check-orders/scripts/summary.py check.csv`。结果应该只有一笔可计算订单，实收 90 元、退款 10 元、净收入 80 元，`pending` 里有 T44。

关键在脚本的 `continue`。它遇到实收空白，就把编号记进待确认列表，跳过本行剩余计算。T44 的 20 元确实在原表里，但报告的退款合计只覆盖已参与计算的订单。仅拿到脚本输出的人，甚至不知道 T44 填过退款金额。

可以按[官方的配套文件做法](https://code.claude.com/docs/en/skills#add-supporting-files)把这类少见情况放到技能旁边。新建 `.claude/skills/check-orders/pending.md`，写下两句。

```text
按待确认编号回查原表。若实收为空而退款有数，单列编号及已填的退款，不改已核对合计。
注明还缺哪一列，并说明本次合计只包含可计算的订单。
```

给原技能正文补一行。保持原来读取 `orders.csv` 的要求不变。

```text
如果 pending 非空，先读 ${CLAUDE_SKILL_DIR}/pending.md，再对照本次 orders.csv 处理待确认项。
```

另建一个空练习目录，复制完整的 `.claude/skills/check-orders` 进去，并把 `check.csv` 复制成新目录里的 `orders.csv`。从这个目录重新启动会话，输入 `/check-orders`。如果只回“有一笔待确认”，先核对它有没有打开 `pending.md` 和当前目录的原表。

> 已核对一笔，实收 90 元、退款 10 元、净收入 80 元。另有 T44 已填退款 20 元，实收待补，这一笔还没有计入上述金额。

最后给新目录中的 T44 补上 60 元实收。现在两笔都能计算，实收 150 元，退款 30 元，净收入 120 元。旧提醒也该随之消失。把这次的答案与第一轮放在一起看，新增的净收入只有 40 元，因为补齐实收的同时，那笔 20 元的退款也进入了合计。

## 把技能带到别的项目

将整个 `check-orders` 目录连同脚本一起复制到另一个项目的 `.claude/skills/`，或放入 `~/.claude/skills/` 供自己跨项目使用。切换项目后先用样例验证，确认路径、解释器和列名一致。若多个同事要一起维护，下一章介绍[怎么把技能打包成插件](08-Plugins生态完整指南.md)。

| 需要改变的行为 | 做法 |
| --- | --- |
| 让 Claude 根据情境选择技能 | 去掉 `disable-model-invocation: true`，在 `description` 中写明适用任务。用相近但不应触发的请求做对照 |
| 限制为用户手动调用 | 保留本例的设置。`user-invocable: false` 会隐藏手动入口，含义相反 |
| 在独立对话里处理较长的分析 | 设置 `context: fork`，明确写出要完成的任务。用 `agent` 选择具备所需工具的代理 |
| 必须等结果回来才能继续 | 给独立运行的技能设置 `background: false`。从 [2.1.337](https://github.com/anthropics/claude-code/releases/tag/v2.1.337) 起，部分桌面、云端和远程会话还提供转入后台的选择 |
| 减少工具确认 | `allowed-tools` 预先批准匹配的工具，不能靠它移除其他工具。要控制实际可用范围，另查权限规则 |

从 [2.1.332](https://github.com/anthropics/claude-code/releases/tag/v2.1.332) 起，部分 MCP 服务器提供的技能在菜单中以 `服务器名:技能名` 出现。看起来名字相近时，先核对来源。新建技能没有出现，先查 `/status` 的文件错误，再看 `/skills` 的启用状态。文件头只放简短设置，长例子放进配套文档，并在正文交代何时读取。

要用脚本批量调用技能，还需看进程退出码。[2.1.346](https://github.com/anthropics/claude-code/releases/tag/v2.1.346) 起，`claude -p` 使用文本或 JSON 输出时，若技能或自定义命令在构造提示词时失败，例如内嵌命令失败，会返回退出码 1。这个检查只覆盖构造提示词的阶段。上面例子里由模型随后执行的 Python 脚本，仍要核对它自己的退出结果。

---

[返回 Claude Code 导航](快速导航卡.md) · [全部教程](../../README.md)
