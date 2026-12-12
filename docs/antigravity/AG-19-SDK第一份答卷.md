# AG-19 Python 拿到第一份 SDK 答卷，谁来判断那五张票算得对不对？

你想每天从程序里问一句“昨天卖出了几张票”，然后把结果放进报表。这时最麻烦的回复，可能长得非常规整。

```json
{"requests": 6, "accepted": 2, "seats": 11}
```

字段齐全，三项都是整数。可前台说只卖出了 5 张。哪一步该发现这个问题？

[Google Antigravity SDK](https://antigravity.google/docs/sdk/overview/) 是让 Python 程序自己调用助手、接收结果、决定下一步做什么的开发工具包。我们先把自己负责的核对程序做好，再接外部模型。这一课前半段不需要安装 SDK、填写密钥或登录。

## 先用两份答卷试出错误

下载[整套练习](../../examples/antigravity-lab/README.md)，保留目录关系。`events.log` 在 `sdk` 的上一层。打开 `sdk` 目录里的终端，先运行第一条，再单独运行第二条。

```bash
python -X utf8 review.py demo
python -X utf8 review.py check wrong.json
```

第一条本地复算[旧流水](../../examples/antigravity-lab/events.log)。六笔申请里只有两笔写着 `accepted=yes`，分别是 4 张和 1 张。把所有申请都加起来才是 11 张。第二条故意读取[填错一项的答卷](../../examples/antigravity-lab/sdk/wrong.json)，应提示 `seats 应为 5，收到 11` 并返回退出码 1。

换成[正确答卷](../../examples/antigravity-lab/sdk/answer.json)，接着运行。

```bash
python -X utf8 review.py check answer.json
python -B -m unittest -v test_lab
```

第一条应显示“复核通过”。第二条运行 17 项[随课测试](../../examples/antigravity-lab/sdk/test_lab.py)，会检查缺字段、用字符串代替数字、重复申请、回执没到等情况。测试中用模拟对象代替在线服务。你的系统若用 `python3` 运行 Python，全文替换命令里的 `python` 即可。

![流水、模型答卷和独立复算分走两条路线。格式正确的 11 张仍然要被拦下](images/19-ticket.png)

再做一个容易漏的实验。把正确答卷复制到 `copy.json`，把 `5` 改成带双引号的 `"5"`，执行 `python -X utf8 review.py check copy.json`。这次应该报告类型错误。接下来改成 `5.0`，仍应挡住。课程要求是整数，这两次都没有按约定交卷。

最后，把副本里的 `"seats": 5.0` 换成 `"seats": 11, "seats": 5`。普通的 Python JSON 解析器会留下最后一个数字，前一个错误就被藏起来了。这里的 `decode()` 在读取本地答卷时会提醒你“JSON 字段重复”。回到原始记录确认哪一个数有依据，再提交只有一项 `seats` 的答卷。

## 把核对程序接到真正的 SDK

先读[官方快速开始](https://antigravity.google/docs/sdk/quickstart/)。需要 Python 3.10 或以上和受支持的平台。为了减少平台安装包差异，第一次可选 3.11 至 3.13。以下是一套可选的隔离环境，已经有获准的项目环境就用原环境。请在练习所在电脑上**单独找一个空目录**放环境，避免把配置放进要公开的课程文件夹。

```bash
python -m venv .venv
```

Windows PowerShell 用 `.\.venv\Scripts\Activate.ps1` 激活，macOS 或 Linux 用 `source .venv/bin/activate`。如果公司策略禁止激活脚本，直接用环境里的 Python 可执行文件运行后面的命令，无需改系统策略。接下来两行会安装官方包，并打印当前解释器实际使用的版本。

```bash
python -m pip install google-antigravity
python -c "from importlib.metadata import version; print(version('google-antigravity'))"
```

[官方源码仓库](https://github.com/google-antigravity/antigravity-sdk-python)和 [PyPI 安装包](https://pypi.org/project/google-antigravity/)承担不同用途。示例在仓库中，预编译运行程序 `localharness` 随平台安装包提供。只有源码，可能在真正启动时找不到运行程序。优先核对当前解释器、操作系统和安装包，不要随便从别处复制二进制文件。

### 只在准备好调用服务后做这一步

打开[认证说明](https://antigravity.google/docs/sdk/authentication/)，选择获准的服务。课程的 `ask` 分支只演示 Gemini 开发者接口，读取当前进程已有的 `GEMINI_API_KEY`。不要把密钥写进练习表、源代码、聊天或截图。以下操作会把日志文本交给模型服务，可能计费。先确认使用的是本课六行虚构流水。

保持环境激活，回到 `antigravity-lab/sdk`，执行 `python -X utf8 review.py ask`。没有配置时，程序会在发请求之前停下，仍可使用 `demo` 和 `check`。这份教材只附本地复算结果，没有把它当成付费模型的实测回执。

在[完整脚本](../../examples/antigravity-lab/sdk/review.py)中找 `ask()`，按三步看。

1. `LocalAgentConfig` 把 `vertex` 明确设为 `False`，以免终端里已有的企业配置把练习发往其他服务。脚本把日志文字放入提问，用 `BuiltinTools.none()` 关闭常规内置工具，还关闭了子助手。设置 `response_schema` 后，框架会为结构化结果提供结束工具。名称里的 Local 也不能保证模型在本机运行。
2. `async with Agent(config)` 管理助手从启动到退出的生命周期。在这个范围内调用 `await agent.chat(prompt)`，再调用 `await response.structured_output()` 读完这一轮。按[流式回复说明](https://antigravity.google/docs/sdk/streaming/)，正常结束对应 `StopReason.UNSPECIFIED`。若提前停止，先核对原因。
3. `count()` 在提问之前就按流水独立算好了答案。`verify()` 检查答卷的三个字段和整数类型，再与这份答案逐项核对。未收到对象、字段不全、数字类型不对、数量算错都会停下来。

做过[命令行练习](AG-08-命令行与自动检查.md)的读者尤其要注意，那里检查 `status` 和 `structured_output` 外层回执。这里已经通过 SDK 取出了里面的结果，再包一层会变成错误答卷。关于两种数据结构的差异，见[结构化输出](https://antigravity.google/docs/sdk/structured-output/)。

## 官方六个入门脚本，先挑一个和你当前的问题对应

[官方示例目录](https://antigravity.google/docs/sdk/examples/)分成 28 个单项示例和 10 个综合项目。下面几课都将脚本名直接连到 Google 源文件。跟做时下载完整仓库，保留 `examples/resources/` 和 `skills/`。在仓库根目录运行相应路径，例如 `python examples/getting_started/hello_world.py`。先查脚本所需账号、模型和工具权限，尤其不要在含有私人资料的工作区里直接试运行。

**连不上服务。** [`hello_world.py`](https://github.com/google-antigravity/antigravity-sdk-python/blob/main/examples/getting_started/hello_world.py) 用最短的一次对话排查安装和身份。先让它只返回“已收到测试”，成功以后才接课程日志。团队已有 Google Cloud 部署时看 [`vertex.py`](https://github.com/google-antigravity/antigravity-sdk-python/blob/main/examples/getting_started/vertex.py)。区分使用密钥的 Express 方式与按项目、区域和应用默认凭据运行的标准方式，先核对费用归属。

**必须用本地模型，或要查请求使用了哪档服务。** [`local_models.py`](https://github.com/google-antigravity/antigravity-sdk-python/blob/main/examples/getting_started/local_models.py) 对应[本地模型](https://antigravity.google/docs/sdk/local-models/)，一条路使用 LiteRT 模型文件，另一条使用已启动的本机兼容服务。先看脚本 `--help` 和 `--dry_run`，没有可用模型时只能核配置。[`prioritized_inference.py`](https://github.com/google-antigravity/antigravity-sdk-python/blob/main/examples/getting_started/prioritized_inference.py) 对应[模型与配置](https://antigravity.google/docs/sdk/models/)。它检查回复中的 `usage_metadata.service_tier`，用来确认是否回落到了其他服务档位。优先档可能有额外费用，没必要为了票数练习开启。

**回答采用了错误口径。** [`persona_config.py`](https://github.com/google-antigravity/antigravity-sdk-python/blob/main/examples/getting_started/persona_config.py) 用来比较保留框架指令和完全替换指令的差别。试着加一句“只统计实际成交”，再换一份申请总量不同的表，观察结果有没有照旧写成 5。[`slash_commands.py`](https://github.com/google-antigravity/antigravity-sdk-python/blob/main/examples/getting_started/slash_commands.py) 则用交互模式把 `/plan` 作为有类型的命令提交。适合先看方案、之后再决定是否执行。要分辨角色说明、系统指令和命令该放哪里，看[身份与指令说明](https://antigravity.google/docs/sdk/personas/)。

---

[上一篇　迁移规则与插件审查](AG-18-迁移规则与插件审查.md) · [下一篇　流式回复与会话恢复](AG-20-流式回复与会话恢复.md) · [教程目录](../../README.md)

老金 · 老金带你玩AI · 2026-12-12 核对官方资料 · [MIT 许可](../../LICENSE)
