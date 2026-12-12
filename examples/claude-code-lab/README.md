# Claude Code 的影展与暗房练习

配套[第 14 课](../../docs/claude-code/14-命令行批量核对.md)。打开[课程压缩包](https://github.com/KimYx0207/AI-Coding-Guide-Zh/archive/refs/heads/main.zip)，解压后将 `examples/claude-code-lab` 复制到空白练习目录。所有影片与记录均为本课虚构。

先读 [handover.txt](handover.txt)，自己判断四部短片的状态。再打开终端，在这个目录执行下面两条命令。练习使用 Node.js 24，不需要下载软件包或连接模型。

```bash
node review.cjs sample.json
node --test review.test.cjs
```

[sample.json](sample.json) 是模拟回执。[review.cjs](review.cjs) 依据这四部短片的参考答案逐条复核，检查全部通过才打印结果。[三组反例测试](review.test.cjs)覆盖乱序、调换分类、缺少证据和运行异常。

要尝试真实的模型调用，先核对[请求脚本](ask.cjs)、[输出格式](result.schema.json)和上面课程里的账号说明。`node ask.cjs` 默认不发送请求。显式加上 `--live` 才使用本机 Claude Code 发送一批四条虚构记录，并可能产生用量。练习不要求提供真实的影片或授权文件。

继续做[第 15 课](../../docs/claude-code/15-撤回修改与浏览器复测.md)时，使用另一套[选座练习](../antigravity-lab/README.md)。

## 桥北暗房

先把[登记本](darkroom/notes.md)单独交给助手，等它问出一个会影响本批排单的问题，再给[回电](darkroom/reply.md)。打开 [board.html](darkroom/board.html)，点“假如 B12 取消”。把当前判断放在一旁，切回原单再答一次。网页读取同目录中的 [darkroom.js](darkroom/darkroom.js)，不会上传文件。

[第 16 课](../../docs/claude-code/16-把会议记录变成排单规则.md)从交班开始。[第 19 课](../../docs/claude-code/19-审查一份看似正确的改动.md)有两种不同的错误可以故意造出来。要换一个任务，用[第二份任务单](darkroom/desk.md)练习 D-17 和报错复核。回放程序使用模拟记录，展示同一份答卷迟到和重发会怎样影响界面与用量估算。

在 `examples/claude-code-lab` 目录运行以下命令。

```bash
node --test darkroom/darkroom.test.cjs darkroom/replay.test.cjs
node darkroom/replay.cjs
```

## 给计数器做离线测试

[第 20 课](../../docs/claude-code/20-插件评测与界面扩展.md)沿用第 8 课的插件代码，另配了[两道独立测试](guide-tool-counter/tests/desk.test.ts)。先读清单和 [register.js](guide-tool-counter/hooks/register.js)，再用支持 Mod 测试的 Claude Code 运行 `claude plugin test guide-tool-counter`。不需要在个人环境安装这个插件。
