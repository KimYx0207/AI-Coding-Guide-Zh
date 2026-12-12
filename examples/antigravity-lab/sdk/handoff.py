"""An offline exercise in concurrent reads and human review. No network or SDK."""

import argparse
import asyncio
import csv
import sys
from collections.abc import Iterable
from pathlib import Path

STOCK = {"R01": 4, "R02": 1}
BATCH = "D2"
CASES = ("clean", "reversed", "missing", "stale", "conflict", "over", "cancel")


Receipt = tuple[str, str, dict[str, int]]


def load(path: Path = Path(__file__).with_name("queue.csv")) -> list[dict[str, str]]:
    with path.open(encoding="utf-8-sig", newline="") as f:
        table = csv.DictReader(f)
        if table.fieldnames != ["receipt", "room", "sets"]:
            raise ValueError("请核对申请表表头，应为 receipt,room,sets")
        rows = list(table)
    if not rows:
        raise ValueError("申请表没有数据，请先核对原件")
    for number, row in enumerate(rows, 2):
        if None in row or any(not value or not value.strip() for value in row.values()):
            raise ValueError(f"申请表第 {number} 行缺少内容或多了一列")
    return rows


def totals(rows: Iterable[dict[str, str]]) -> dict[str, int]:
    seen: dict[str, tuple[str, int]] = {}
    counts: dict[str, int] = {}
    for row in rows:
        receipt, room = row["receipt"].strip(), row["room"].strip()
        if not receipt or room not in STOCK or not row["sets"].strip().isdecimal():
            raise ValueError(f"申请无效：{receipt}")
        qty = int(row["sets"])
        if qty < 1:
            raise ValueError(f"申请数量应大于零：{receipt}")
        if receipt in seen:
            if seen[receipt] != (room, qty):
                raise ValueError(f"同号冲突：{receipt}")
            continue
        seen[receipt] = (room, qty)
        counts[room] = counts.get(room, 0) + qty
    return counts


def combine(results: Iterable[Receipt]) -> dict[str, int]:
    by_role = {}
    for role, batch, data in results:
        if batch != BATCH:
            raise ValueError(f"批次不同：{role} 属于 {batch}")
        if role in by_role:
            raise ValueError(f"重复回执：{role}")
        by_role[role] = data
    if set(by_role) != {"stock", "orders"}:
        raise ValueError("缺少库存或申请回执")
    stock, orders = by_role["stock"], by_role["orders"]
    if set(stock) != set(STOCK) or not set(orders) <= set(stock):
        raise ValueError("缺少房间库存")
    left = {room: n - orders.get(room, 0) for room, n in stock.items()}
    if any(n < 0 for n in left.values()):
        raise ValueError("库存不足，未生成交接单")
    return left


def decide(action: str, room: str) -> str:
    if room not in STOCK:
        return "拒绝"
    return {"inspect": "允许", "propose": "请人确认"}.get(action, "拒绝")


async def run(case: str) -> dict[str, int]:
    async def orders() -> Receipt:
        await asyncio.sleep(0)
        data = load()
        if case == "conflict":
            if len(data) < 3 or data[2]["receipt"] != "T11":
                raise ValueError("请先恢复原申请表的第三笔 T11")
            data[2]["sets"] = "3"
        if case == "over":
            data.append({"receipt": "T14", "room": "R02", "sets": "1"})
        return "orders", BATCH, totals(data)

    async def inventory() -> Receipt:
        await asyncio.sleep(0)
        if case == "cancel":
            raise asyncio.CancelledError
        return "stock", "D1" if case == "stale" else BATCH, STOCK.copy()

    results = list(await asyncio.gather(orders(), inventory()))
    if case == "reversed":
        results.reverse()
    if case == "missing":
        results.pop()
    return combine(results)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("case", choices=CASES, nargs="?", default="clean")
    args = parser.parse_args()
    try:
        print(asyncio.run(run(args.case)))
    except asyncio.CancelledError:
        print("本轮已取消，未生成交接单", file=sys.stderr)
        sys.exit(2)
    except (ValueError, OSError, csv.Error) as exc:
        print(exc, file=sys.stderr)
        sys.exit(1)
