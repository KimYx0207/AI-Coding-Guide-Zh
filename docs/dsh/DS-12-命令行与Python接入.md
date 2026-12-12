# DS-12 让程序接手周报，先学会拒收一份错误答案

人工交接时，看见“本周可交付三段”，你会追问编号。改成程序收件以后，最容易忘了问这句。一次任务可能正常退出，也给了三个编号，却把 K04 错写成了 K05。你希望它报错，还是照常把清单交出去？

这节课有三条路线。先用随课回执离线验证。需要在终端跑一次时，用 `headless`。要让自己的 Python 程序继续提问、暂停审阅或管理会话，再看后半段。选其中一条即可。

## 先把正确答案算清楚

复制[听音展练习包](../../examples/dsh-lab/exhibition/README.md)，打开同目录的 [week.md](../../examples/dsh-lab/exhibition/week.md) 和 [week.csv](../../examples/dsh-lab/exhibition/week.csv)。约定按 16:30 至 17:00 的最终验收结果交付，整点算在内。用 Node.js 24 运行下列命令，不会访问网络。

```bash
node weekly.cjs
node receipt.cjs receipt.jsonl 0
```

第一条从原始流水重算，第二条检查[手写的模拟回执](../../examples/dsh-lab/exhibition/receipt.jsonl)。结尾的 `0` 是练习里假定的原进程退出码。最后应看到 `可交付 K01,K02,K04`。K03 在结束后一分钟才通过，K05 只有开始前一分钟的记录。

打开模拟回执。一行是一个 JSON 对象，这类按行排列的文件常称为 JSONL。为方便阅读，示例只保留会话开始、阶段变化、一段回答和最后结果。有关字段取自[指定版本的事件实现](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.2.2-rc.5/packages/bundle/headless/src/json-stream.ts)，练习中的编号与目录均为虚构。

![验收分三步。进程退出码为零，首尾会话一致且正常结束，最后核对 K01、K02、K04](images/12-receipt.png)

### 故意让它分四种方式出错

每次都从原件另存为 `trial.jsonl`，只做表中指定的改动。运行 `node receipt.cjs trial.jsonl 0`。第二个参数只有在最后一行练习中换成 `1`。

| 改动 | 程序应当怎样处理 | 你接下来查什么 |
|---|---|---|
| 去掉最后那行 `final` | 拒收。上一行就算有正确编号，仍缺结束记录 | 输出是否被截断、任务是否仍在运行 |
| 只改第一行的会话编号 | 拒收。开头和结尾属于不同会话 | 两次任务是否写到了同一文件 |
| 只把最后一行里的 K04 改为 K05 | 拒收。格式、个数都对，名单不符 | 查 K05 的 16:29 与 K04 的 17:00 |
| 文件不改，命令末尾传入 `1` | 拒收。进程异常退出 | 保留错误输出，先确定程序停在哪一步 |

再试一个相反的变化。只把第三行，也就是 `type` 为 `text` 的中间答复改错，保留最后一行原样。该练习仍会接受最后交付的清单。检查程序[只验最后的结果](../../examples/dsh-lab/exhibition/receipt.cjs)，无法证明执行过程里每一步都正确。如果还需证明读过哪份文件，需要查工具记录。

## 在有可用模型的机器上接一次真输出

下面会产生一次模型用量。没有账号可以跳过。先在独立副本执行 `npx @deepseek-ai/dsh@0.2.2-rc.5 headless --help`，首次执行可能下载软件。看到 `--json`、`--session-id` 和 `--permission-mode`，再使用对应终端的命令。先确认 `actual.jsonl` 是新的文件名，避免覆盖自己的记录。

**Windows PowerShell**

```powershell
$events = npx @deepseek-ai/dsh@0.2.2-rc.5 headless --json --permission-mode read-only "只读 week.md 和 week.csv，按规定时段取最后结果。只输出可交付编号，按升序，用英文逗号连接，无空格、无换行解释。"
$status = $LASTEXITCODE
$events | Set-Content -LiteralPath actual.jsonl -Encoding utf8
node receipt.cjs actual.jsonl $status
```

**macOS 和 Linux 终端**

```bash
npx @deepseek-ai/dsh@0.2.2-rc.5 headless --json --permission-mode read-only "只读 week.md 和 week.csv，按规定时段取最后结果。只输出可交付编号，按升序，用英文逗号连接，无空格、无换行解释。" > actual.jsonl
status_code=$?
node receipt.cjs actual.jsonl "$status_code"
```

先在自己的环境确认支持所选只读预设。权限不可用或模型配置失败时，保留错误，退回离线题。不要为了得到答案切成完全权限。用真实命令时必须取实际退出码，不能沿用练习里写死的 0。

- **文件里只有一段人能读的回答。** 检查是否漏了 `--json`。普通模式把最终文字交给标准输出，带该选项时才会按行写事件。
- **文件开头混着警告。** 诊断信息走标准错误。检查有没有把标准错误也重定向进文件。把错误删掉再交卷会丢证据，最好保留旧记录，换个新文件名重试。
- **工具返回 completed，清单却没拿到。** 工具返回和它执行的命令退出是两件事。展开结果查命令退出码，再看末行 `reason.kind`。进程失败、缺末行、结束原因不对，都不能作完成处理。
- **编号正确但带一段说明。** 这里约定只接收一行英文逗号分隔的编号。先把输出约定说清楚。若业务要改成多行，连同检查程序和测试一起改，别把所有出现过的编号拼成结果。

[单次运行说明](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.2.2-rc.5/packages/bundle/headless/README.zh.md)还给出了两种输入方式。用 `-` 代替整段任务，可以从管道读取指令。已经给了位置参数时，管道里另塞一段正文不会自动补进去。需要继续同一会话，先看进程确已结束，再从真实第一行取 `sessionId`，在同目录重新调用时加 `--session-id` 和该值。虚构的 `session-demo` 不能用来恢复。上一轮可能已经读过旧表，更换输入后要明确要求重读。

## 一个程序为什么有这么多入口

[固定版本命令帮助](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.2.2-rc.5/docs/cli-help.zh.md)列出不同运行配置，文档里常写作 profile。你可以只查帮助，不实际启动服务。例如执行 `npx @deepseek-ai/dsh@0.2.2-rc.5 sdk-minimal --help`，看看它准备跟谁通信。

| 要做的事 | 应查的入口 | 选错后容易误会什么 |
|---|---|---|
| 在浏览器里操作 | `web --help` | 打印的是服务地址，要在相应主机上打开 |
| 处理一次输入，取回答或事件 | `headless --help` | 等待管道输入时，看上去像没有开始 |
| 让支持 ACP 的编辑器连接 | `acp --help` | ACP 是编辑器和助手通信的协议。启动后需要对应客户端读写消息 |
| 从程序管理会话 | `sdk --help`、`sdk-minimal --help` | 两者通过标准输入输出交换 JSON-RPC 消息，工具清单不同。直接在终端等一条聊天回复没有意义 |
| 核对组件安装到哪套配置 | `plugin --help` | Web 能用的插件未必装进了 Python 程序选择的配置 |

## Python 接入先用哪个例子

[Python SDK](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.2.2-rc.5/docs/user/guide/python-sdk.zh.md)让你在自己的程序里调用 DSH。本课版本的官方示例要求 Python 3.10 或更高版本，并列出 Linux x64 或 arm64、配备 Apple 芯片且系统为 macOS 14 及以上的 Mac、Windows x64。请给样例准备临时工作目录与独立配置目录。Python 包提供匹配的运行时，跟前面用 Node.js 启动的 Web 页面是两条安装路线。先核对 Python 包版本和示例来源，不要假设它与当前 npm 标签同号。

在获准安装软件的独立 Python 环境里，按指南用 `python -m pip install deepseek-harness-sdk` 安装。已有环境可以直接用 `python -m pip show deepseek-harness-sdk` 查看版本和安装位置。接着在对应版本的 DSH 源码根目录打开终端。下面只查参数，不给模型发送任务。

```bash
python python/sdk/examples/minimal.py --help
python python/sdk/examples/plan.py --help
```

如果当前目录只有 `week.csv`，这两条命令会找不到脚本。脚本位于[官方示例目录](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.2.2-rc.5/python/sdk/examples/README.zh.md)，需要单独取得对应版本的源码。若环境没有安装 SDK、没有隔离工作区或没有可用的模型，就先做下面的选例题。

### 让第一条 Python 请求只做一道算术题

这一步会请求模型，可能计费。只在准备好可丢弃的隔离环境、已有授权且已按指南配置 `DEEPSEEK_API_KEY` 时做。别把密钥写进命令行参数或练习文件。把下面两个占位路径换成两个不同的空目录的绝对路径。

```bash
python python/sdk/examples/minimal.py --workspace "练习工作区的绝对路径" --dsh-home "独立配置目录的绝对路径" --session-id quarter-001 "不要调用工具。去年同期净收入 300 元，本季度 390 元，同比增长百分之几？只回答百分数。"
```

第 10 课的去年同期净收入是 300 元，正确结果为 `(390 − 300) ÷ 300 = 30%`。若答成 130%，说明把本期占基期的比例当成了增长率。想再试一次，换一个未用过的会话编号，把问题换成“上季度净收入 320 元，本季度 390 元，环比增长百分之几”，要求保留两位小数，这次应答 21.88%。

`--workspace` 指任务从哪里开始，`--dsh-home` 用来存放生成的运行配置和会话日志。即使是极简配置，也可能提供可执行命令的终端。只写“不要调用工具”无法替代环境隔离。练习后检查这次的会话日志，别把包含请求原文的目录一并交出去。

### 需要计划、目标或压缩时再换示例

**选例题。** 同事想让助手先检查那份交付清单，再提交改动计划，只有人按键同意才能继续。用哪个示例？如果只想把一个乘法题算完，能否用同一个入口判断它已完成？

| 入口 | 换成自己的练习怎么试 | 去哪里判断结果 |
|---|---|---|
| [minimal.py](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.2.2-rc.5/python/sdk/examples/minimal.py) | 在一次性环境里只问“390 比 300 多百分之几” | 应答 30%。极简配置没有完整的文件工具和斜杠命令，仍可能有可执行命令的终端 |
| [compact.py](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.2.2-rc.5/python/sdk/examples/compact.py) | 在工作区的 README.md 写入交接时段，要求压缩后复述 | 查压缩返回和后续答复是否仍含 17:00。漏掉时回读原文件 |
| [permission.py](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.2.2-rc.5/python/sdk/examples/permission.py) | 选择 `--preset read-only`，让它报告当前策略 | 启动默认值和当前会话值可能不同。程序里应传具体预设，裸命令没有 Web 弹窗 |
| [plan.py](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.2.2-rc.5/python/sdk/examples/plan.py) | 先要求只提交“周报增加期后列”的计划。第一次按 `k` 要求保留原列，第二次按 `d` 关闭 | 能收到修订计划且没有开始改文件。`a` 表示批准，后面可能继续执行 |
| [goal.py](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.2.2-rc.5/python/sdk/examples/goal.py) | 给出“独立算出 17 × 19，核对后停止” | 要有目标终态与最后的 323。等待超时要单列，不能记作完成 |
| [manage_plugins.py](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.2.2-rc.5/python/sdk/examples/manage_plugins.py) | 先读脚本，圈出额外下载、人工审批和要求重启的分支 | 这会改变环境，本题不执行。配置保存和新进程加载是两个检查点 |

选例题的第一项用 `plan.py`，第二项可用 `goal.py`。真正写程序时，还要分别检查调用的结束原因、`final_response` 和你自己能验证的业务结果。**把 323 改成 322，即使模型正常结束，也应该有独立检查把它拦下来。**

### 同一段程序换到服务器上，先看这三处

假设本机按北京时间做周报，服务器却用世界协调时（UTC）。上周的对话还允许写文件，本周只想复核。迁到 0.3.0-rc.1 时，可以先拿纸笔写下这三项预期。

| 核对点 | 怎样试 | 本题的判断 |
|---|---|---|
| 这一次提问按哪个时区理解“今天” | 在 [Python 客户端](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.3.0-rc.1/python/sdk/src/deepseek_harness/client.py)的 `session_prompt` 里指定 `time_zone="Asia/Shanghai"`，同时把数据的时区写进任务 | 北京时间 17:00 对应当天 09:00 UTC。参数不会自动改写 CSV 里的时间，K03 的 17:01 仍属期后 |
| 恢复会话会不会沿用旧权限 | 在 `resume_session` 的 `options` 里用 `permission_mode` 显式传入当前环境支持的只读预设，再确认实际生效的策略 | 旧会话曾能写入，不能凭一句“这次别改”就当作权限已经改变 |
| 新默认模式会不会影响旧记录 | 客户端选择 [`sdk-preset`](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.3.0-rc.1/packages/bundle/sdk-preset/README.zh.md)，假设默认值已换成 `ptc`，分别恢复记有 `standard` 的会话和从未记过模式的会话 | 前者沿用 `standard`，后者才用 `ptc`。已有记录指定的模式未安装时，请求会失败 |

写的是 Python 客户端时，第二行用下划线拼写。对应的通信字段才叫 `permissionMode`。如果用的仍是上一节的旧版示例，先看本机接口，别直接添新版参数。

---

[上一篇　周报与后台任务](DS-11-周报与后台任务.md) · [教程首页](../../README.md) · [下一篇　插件与工具实战](DS-13-插件与工具实战.md)

老金 · 老金带你玩AI · 2026-12-12 核对官方资料 · [MIT 许可](../../LICENSE)
