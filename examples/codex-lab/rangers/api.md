# 离线接口迁移说明

旧版是数组，每条包含 ticket 和 observedAt。新版是对象，version 必须是数字 2，readings 是数组，记录改用 id 和 at。输入不含账号信息。两个版本都使用 L 和两位十进制数字作为编号，UTC 时间固定为 YYYY-MM-DDTHH:mm:ssZ，精确到秒，不接受不存在的日期。内容以 notes.md 的交接规则为准。

用法为 node records.cjs 文件名 --day YYYY-MM-DD，可在末尾追加 --json。成功退出码为 0，哪怕当日没有记录。失败时退出码 1，标准错误说明问题，标准输出不留半张名单。程序只读指定文件。

机器结果为一个 JSON 对象。day 是查询的北京时间日期，ids 是按编号升序排列且无重复的字符串数组。命令行的 --day 不接受时分秒。
