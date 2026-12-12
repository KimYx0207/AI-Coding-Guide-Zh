# 桥下影展交接单

配套[第 14 课](../../docs/claude-code/14-命令行批量核对.md)。打开[课程压缩包](https://github.com/KimYx0207/AI-Coding-Guide-Zh/archive/refs/heads/main.zip)，解压后将 `examples/claude-code-lab` 复制到空白练习目录。所有影片与记录均为本课虚构。

先读 [handover.txt](handover.txt)，自己判断四部短片的状态。再打开终端，在这个目录执行下面两条命令。练习使用 Node.js 24，不需要下载软件包或连接模型。

```bash
node review.cjs sample.json
node --test review.test.cjs
```

[sample.json](sample.json) 是模拟回执。[review.cjs](review.cjs) 依据这四部短片的参考答案逐条复核，检查全部通过才打印结果。[三组反例测试](review.test.cjs)覆盖乱序、调换分类、缺少证据和运行异常。

要尝试真实的模型调用，先核对[请求脚本](ask.cjs)、[输出格式](result.schema.json)和上面课程里的账号说明。`node ask.cjs` 默认不发送请求。显式加上 `--live` 才使用本机 Claude Code 发送一批四条虚构记录，并可能产生用量。练习不要求提供真实的影片或授权文件。

继续做[第 15 课](../../docs/claude-code/15-撤回修改与浏览器复测.md)时，使用另一套[选座练习](../antigravity-lab/README.md)。
