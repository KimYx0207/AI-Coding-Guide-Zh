# 从虚构流水到交班记录

请保留整个 [antigravity-lab](../README.md) 的目录结构。Python 3.10 以上可在本目录运行下列离线练习，无需登录、安装 SDK 或联网。建议先复制一份再改。

- [第 15 至 18 课](../../../docs/antigravity/AG-15-命令行与编辑器接力.md)用 [queue.csv](queue.csv) 和 [counter.html](counter.html) 对照练习。网页内置了一份相同的起始材料，修改 CSV 不会改变网页。插件练习在 [receipt-check](receipt-check/)。
- [第 19 课](../../../docs/antigravity/AG-19-SDK第一份答卷.md)用 `python -X utf8 review.py demo` 复算上一级的 [events.log](../events.log)。`python -X utf8 review.py check wrong.json` 应当报错，换成 `answer.json` 才能通过。`ask` 是自选的在线分支，需要另行安装官方包和授权，可能计费。
- [第 20 课](../../../docs/antigravity/AG-20-流式回复与会话恢复.md)用 `python -X utf8 trace_review.py` 回放 [turns.jsonl](turns.jsonl)。事件由课程定义，文件不含真实通信记录。
- [第 21 课](../../../docs/antigravity/AG-21-工具与并行工作流.md)和[第 22 课](../../../docs/antigravity/AG-22-权限与异常恢复.md)用 `python -X utf8 handoff.py` 核对借用量。`python -X utf8 handoff.py --help` 可以看七种情形。程序只做本地计算，不能代替真实服务的权限控制。
- [第 23 课](../../../docs/antigravity/AG-23-十个综合示例怎么选.md)要审阅的 [shift-draft.md](shift-draft.md) 故意留了两处错误。请把改好的稿子另存，在原稿中保留这两处错误。

在本目录执行 `python -B -m unittest -v test_lab`，可以运行 17 项离线测试，检查票数、借用量、会话先后顺序和提前结束等情况。测试里用模拟对象替代在线服务。官方示例涉及真实服务或系统权限的部分，请按各课说明另行判断条件。
