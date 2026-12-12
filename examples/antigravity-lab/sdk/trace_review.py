"""Replay the course's own event format, not raw Antigravity SDK events."""

import sys
from collections.abc import Iterable
from pathlib import Path

from review import SOURCE, count, decode, verify


def inspect(events: Iterable[object]) -> dict[str, str]:
    expected = count(SOURCE.read_text(encoding="utf-8-sig"))
    states: dict[str, str] = {}
    pending: dict[str, object] = {}
    for number, event in enumerate(events, 1):
        if not isinstance(event, dict):
            raise ValueError(f"第 {number} 行不是事件对象")
        session, kind = event.get("session"), event.get("kind")
        if not isinstance(session, str) or not session.strip():
            raise ValueError(f"第 {number} 行缺少会话编号")
        if states.setdefault(session, "未结束") != "未结束":
            raise ValueError(f"{session} 结束后收到额外事件")
        if kind == "preview":
            continue
        if kind == "result":
            if session in pending:
                raise ValueError(f"{session} 重复答卷")
            if "payload" not in event:
                raise ValueError(f"第 {number} 行 {session} 缺少答卷内容")
            pending[session] = event["payload"]
        elif kind == "cancel":
            pending.pop(session, None)
            states[session] = "取消"
        elif kind == "end":
            if session not in pending:
                states[session] = "缺少答卷"
                continue
            try:
                verify(pending.pop(session), expected)
            except ValueError as err:
                states[session] = str(err)
            else:
                states[session] = "通过"
        else:
            raise ValueError(f"{session} 未知事件 {kind}")
    return states


if __name__ == "__main__":
    path = Path(__file__).with_name("turns.jsonl")
    try:
        with path.open(encoding="utf-8-sig") as records:
            states = inspect(decode(line) for line in records)
    except (OSError, ValueError) as exc:
        sys.exit(f"回放中断：{exc}")
    for key, status in states.items():
        print(key, status)
