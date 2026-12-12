"""Verify ticket counts offline. Only the explicit ask subcommand calls the SDK."""

import argparse
import asyncio
import json
import os
import re
import sys
from pathlib import Path

SOURCE = Path(__file__).resolve().parents[1] / "events.log"
ROW = re.compile(
    r"\d\d:\d\d \w+ request=(\d+) before=(\d+) accepted=(yes|no) after=(\d+)"
)
FIELDS = ("requests", "accepted", "seats")
SCHEMA = {
    "type": "object",
    "properties": {key: {"type": "integer"} for key in FIELDS},
    "required": list(FIELDS),
    "additionalProperties": False,
}


def decode(text: str) -> object:
    """Read a local answer or event without silently keeping the last duplicate key."""

    def unique(pairs: list[tuple[str, object]]) -> dict[str, object]:
        result: dict[str, object] = {}
        for key, value in pairs:
            if key in result:
                raise ValueError(f"JSON 字段重复：{key}")
            result[key] = value
        return result

    return json.loads(text, object_pairs_hook=unique)


def count(text: str) -> dict[str, int]:
    """Compute the historical result, without applying today's sales rule."""
    lines = text.splitlines()
    if not lines:
        raise ValueError("流水为空")
    report = {"requests": len(lines), "accepted": 0, "seats": 0}
    for number, line in enumerate(lines, 1):
        match = ROW.fullmatch(line)
        if not match:
            raise ValueError(f"第 {number} 行格式错误")
        requested, before, status, after = match.groups()
        sold = int(requested) if status == "yes" else 0
        if int(before) - sold != int(after):
            raise ValueError(f"第 {number} 行余票与处理结果不符")
        report["accepted"] += int(status == "yes")
        report["seats"] += sold
    return report


def verify(actual: object, expected: dict[str, int]) -> None:
    """Require exact types as well as correct numbers. In Python, True == 1."""
    if not isinstance(actual, dict) or set(actual) != set(FIELDS):
        raise ValueError("只接受 requests、accepted、seats 三个顶层字段")
    for key in FIELDS:
        if type(actual[key]) is not int:
            raise ValueError(f"{key} 必须是整数")
        if actual[key] != expected[key]:
            raise ValueError(f"{key} 应为 {expected[key]}，收到 {actual[key]}")


async def ask(text: str) -> object:
    if not os.environ.get("GEMINI_API_KEY"):
        raise ValueError("未配置 GEMINI_API_KEY。没有发起请求，可改用 demo。")
    from google.antigravity import (
        Agent,
        BuiltinTools,
        CapabilitiesConfig,
        LocalAgentConfig,
        types,
    )

    config = LocalAgentConfig(
        vertex=False,
        capabilities=CapabilitiesConfig(
            enabled_tools=BuiltinTools.none(), enable_subagents=False
        ),
        response_schema=SCHEMA,
    )
    prompt = (
        "请核对下面的虚构售票流水。requests 为全部行数，accepted 为 accepted=yes 的行数，"
        "seats 是这些成功行的 request 合计。不要按新规则重放。\n" + text
    )
    async with Agent(config) as agent:
        response = await agent.chat(prompt)
        payload = await response.structured_output()
        if response.stop_reason != types.StopReason.UNSPECIFIED:
            raise ValueError(
                f"本轮提前停止：{response.stop_reason.value}，请先核对原因"
            )
        return payload


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    commands = parser.add_subparsers(dest="mode", required=True)
    commands.add_parser("demo", help="只做本地复算")
    commands.add_parser(
        "ask", help="将这份虚构流水交给已获准使用的 Gemini 服务，可能计费"
    )
    commands.add_parser("check", help="检查一份本地答卷").add_argument(
        "file", type=Path
    )
    args = parser.parse_args()
    raw = SOURCE.read_text(encoding="utf-8-sig")
    expected = count(raw)
    if args.mode == "demo":
        print(json.dumps(expected))
        return
    if args.mode == "check":
        payload = decode(args.file.read_text(encoding="utf-8-sig"))
    else:
        payload = asyncio.run(ask(raw))
    verify(payload, expected)
    print("复核通过", json.dumps(payload))


if __name__ == "__main__":
    try:
        main()
    except (ValueError, OSError, ImportError) as exc:
        print(f"未通过：{exc}", file=sys.stderr)
        sys.exit(1)
