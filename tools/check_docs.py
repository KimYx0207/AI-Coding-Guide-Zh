"""Read-only Markdown local link audit. Python standard library only.

Usage: python tools/check_docs.py [ROOT] [--output audit-links.json]
Ignores fenced code and inline code examples; handles inline/reference links,
images, HTML anchors and GitHub Unicode heading IDs including duplicate slugs.
This is a static approximation: GitHub renderer remains authoritative.
"""
import argparse
from collections.abc import Iterable
import csv
from contextlib import contextmanager
import hashlib
import html
import json
import re
import shutil
import subprocess
import tempfile
import unicodedata
import uuid
from pathlib import Path
from urllib.parse import unquote, urlsplit


def visible_lines(text):
    fence = None
    for number, line in enumerate(text.splitlines(), 1):
        m = re.match(r"^\s{0,3}(`{3,}|~{3,})", line)
        if m:
            marker = m.group(1)
            if fence is None:
                fence = marker
            elif marker[0] == fence[0] and len(marker) >= len(fence) and not line[m.end():].strip():
                fence = None
            yield number, ""
            continue
        if fence:
            yield number, ""
        else:
            # Preserve text in code spans for headings but strip code links later.
            yield number, line


def slugify(title):
    title = re.sub(r"!?(?:\[([^\]]*)\])\([^)]*\)", r"\1", title)
    title = re.sub(r"<[^>]*>", "", title)
    title = html.unescape(title).lower().replace("`", "")
    title = "".join(c for c in title if c in " -_" or unicodedata.category(c)[0] in "LN M".replace(" ", ""))
    return title.replace(" ", "-")


def anchors(lines):
    result, used = set(), set()
    for i, (number, line) in enumerate(lines):
        for m in re.finditer(r'<(?:a|h[1-6])\b[^>]*\b(?:id|name)=["\']([^"\']+)', line, re.I):
            result.add(m.group(1))
        heading = re.match(r"^\s{0,3}#{1,6}\s+(.+?)(?:\s+#+)?\s*$", line)
        title = heading.group(1) if heading else None
        if title is None and i + 1 < len(lines) and line.strip() and re.match(r"^\s{0,3}(?:=+|-+)\s*$", lines[i + 1][1]):
            title = line.strip()
        if title is not None:
            base = slugify(title)
            slug, suffix = base, 0
            while slug in used:
                suffix += 1
                slug = f"{base}-{suffix}"
            used.add(slug)
            result.add(slug)
    return result


def scan(root):
    # Only public course content: local PRDs and ignored handoff notes are excluded.
    files = sorted(
        [p for p in (root / "README.md", root / "CHANGELOG.md") if p.exists()]
        + list((root / "docs").rglob("*.md"))
        + list((root / "examples").rglob("*.md"))
    )
    contents, structure_errors = {}, []
    for path in files:
        try:
            raw = path.read_text(encoding="utf-8-sig")
        except UnicodeError:
            structure_errors.append({"file": str(path.relative_to(root)).replace("\\", "/"), "reason": "invalid-utf8"})
            continue
        if "\ufffd" in raw:
            structure_errors.append({"file": path.relative_to(root).as_posix(), "reason": "replacement-character"})
        contents[path] = list(visible_lines(raw))
        fence, opening = None, None
        for number, line in enumerate(raw.splitlines(), 1):
            match = re.match(r"^\s{0,3}(`{3,}|~{3,})", line)
            if match:
                marker = match.group(1)
                if fence is None:
                    fence, opening = marker, number
                elif marker[0] == fence[0] and len(marker) >= len(fence) and not line[match.end():].strip():
                    fence = None
        if fence:
            structure_errors.append({"file": str(path.relative_to(root)).replace("\\", "/"), "line": opening, "reason": "unclosed-fence"})
    ids = {p.resolve(): anchors(lines) for p, lines in contents.items()}
    broken, external, local = [], [], []
    skipped = 0
    for source, lines in contents.items():
        refs = {}
        for number, line in lines:
            m = re.match(r"^\s{0,3}\[([^\]]+)\]:\s*(?:<([^>]+)>|(\S+))", line)
            if m:
                refs[m.group(1).strip().lower()] = m.group(2) or m.group(3)
        for number, raw in lines:
            if re.match(r"^(<<<<<<< |=======\s*$|>>>>>>> )", raw):
                structure_errors.append({"file": source.relative_to(root).as_posix(), "line": number, "reason": "merge-marker"})
            line = re.sub(r"(`+).*?\1", "", raw)
            if re.match(r"^\s{0,3}\[[^\]]+\]:", line):
                continue
            destinations = []
            destinations.extend(html.unescape(m.group(1)) for m in re.finditer(r'<(?:a|img)\b[^>]*\b(?:href|src)=["\']([^"\']+)', line, re.I))
            pattern = r"!?\[[^\]]*\]\(\s*(?:<([^>]+)>|([^\s)]+(?:\([^)]*\)[^\s)]*)?))(?:\s+[\"'][^\"']*[\"'])?\s*\)"
            destinations.extend((m.group(1) or m.group(2)) for m in re.finditer(pattern, line))
            for m in re.finditer(r"!?\[([^\]]+)\]\[([^\]]*)\]", line):
                key = (m.group(2) or m.group(1)).strip().lower()
                if key in refs:
                    destinations.append(refs[key])
            for destination in destinations:
                record = {"file": str(source.relative_to(root)).replace("\\", "/"), "line": number, "target": destination}
                url = urlsplit(destination)
                if url.scheme or destination.startswith("//"):
                    if url.scheme in ("https", "http"):
                        external.append(record)
                    else:
                        skipped += 1
                    continue
                if destination.startswith("/"):
                    # GitHub repo-absolute paths are resolved to this repository.
                    target = root / unquote(url.path.lstrip("/"))
                else:
                    target = source.parent / unquote(url.path) if url.path else source
                target = target.resolve()
                if not target.exists():
                    record["reason"] = "missing-path"
                    broken.append(record)
                elif url.fragment and target.suffix.lower() == ".md" and unquote(url.fragment) not in ids.get(target, set()):
                    record["reason"] = "missing-anchor"
                    record["available_anchors"] = sorted(ids.get(target, set()))
                    broken.append(record)
                else:
                    local.append(record)
    return {"markdown_files": len(files), "local_links": len(local), "external_links": len(external), "skipped_other_schemes": skipped, "structure_errors": structure_errors, "broken": broken, "external": external}


@contextmanager
def reference_directory(parent):
    # mkdir's inherited Windows ACL supports sandboxed execution; no sensitive data.
    directory = (parent / ("course-progress-check-" + uuid.uuid4().hex)).resolve()
    if directory.parent != parent.resolve():
        raise ValueError("Temporary directory escaped its parent")
    directory.mkdir()
    try:
        yield directory
    finally:
        # Delete only the two explicitly created files, without recursive deletion.
        for name in ("progress.cjs", "progress.test.cjs"):
            file = directory / name
            if file.exists():
                file.unlink()
        directory.rmdir()


def summarize_orders(orders: dict[str, list[str]]) -> dict:
    pending = []
    totals: dict[str, list[int]] = {}
    for order, (channel, amount, refund, _) in orders.items():
        if amount == "":
            pending.append(order)
            continue
        received, refunded = int(amount), int(refund)
        total = totals.setdefault(channel, [0, 0, 0, 0])
        for i, value in enumerate((1, received, refunded, received - refunded)):
            total[i] += value
    return {
        "pending": pending,
        "by_channel": totals,
        "total": [sum(t[i] for t in totals.values()) for i in range(4)],
    }


def check_orders(lines: Iterable[str]) -> tuple[dict, list[str]]:
    """Verify the original rows and recalculate both WB-03 variants from scratch."""
    reader = csv.reader(lines)
    if next(reader, None) != ["订单ID", "渠道", "实收金额", "退款金额", "日期"]:
        raise ValueError("Unexpected orders.csv header or column order")
    orders: dict[str, list[str]] = {}
    duplicates = []
    for row in reader:
        if len(row) != 5:
            raise ValueError(f"Expected five fields at line {reader.line_num}")
        order, *details = row
        if not order or order != order.strip():
            raise ValueError(f"Invalid order id at line {reader.line_num}")
        if order in orders:
            if orders[order] != details:
                raise ValueError(f"Order conflict for {order} at line {reader.line_num}")
            duplicates.append(order)
        else:
            orders[order] = details

    # Offsetting changes to two payments can leave every channel total unchanged.
    expected = {
        "A101": ["网站", "120", "0", "2026-09-07"],
        "A102": ["网站", "200", "20", "2026-09-07"],
        "B201": ["门店", "80", "0", "2026-09-08"],
        "B202": ["门店", "", "0", "2026-09-08"],
        "C301": ["网站", "0", "0", "2026-09-08"],
        "D401": ["门店", "150", "150", "2026-09-09"],
    }
    errors = [
        f"Unexpected order details for {order}" for order in sorted(expected.keys() | orders.keys())
        if orders.get(order) != expected.get(order)
    ]
    if duplicates != ["A102"]:
        errors.append("Only A102 should have one duplicate row")
    summary = summarize_orders(orders)
    summary.update(raw_rows=len(orders) + len(duplicates), duplicate_rows=len(duplicates))
    expected_totals = {"网站": [3, 320, 20, 300], "门店": [2, 230, 150, 80]}
    if summary["pending"] != ["B202"] or summary["by_channel"] != expected_totals:
        errors.append("Office CSV differs from documented 7-row exercise arithmetic")

    variants = {}
    for order, field, value, expected_variant in [
        ("B201", 2, "10", {"net_total": 370, "store_count": 2, "store_net": 70}),
        ("B202", 1, "40", {"net_total": 420, "store_count": 3, "store_net": 120}),
    ]:
        if order not in orders:
            continue  # Already reported as a missing row.
        changed = orders[order].copy()
        changed[field] = value
        updated = summarize_orders({**orders, order: changed})
        store = updated["by_channel"].get("门店", [0, 0, 0, 0])
        variants[order] = {"net_total": updated["total"][3], "store_count": store[0], "store_net": store[3]}
        if variants[order] != expected_variant:
            errors.append(f"Incorrect variant for {order}: {variants[order]}")
    report = {"orders": summary, "orders_variants": variants}
    if "B201" in variants:
        report["orders_variant_net_total"] = variants["B201"]["net_total"]
    return report, errors


def check_examples(root, temporary_parent=None):
    """Run intentional failure, fix a temporary copy, and verify CSV arithmetic."""
    errors, results = [], {}
    node = shutil.which("node")
    source_dir = root / "examples" / "progress-lab"
    source = source_dir / "progress.cjs"
    original = source.read_bytes()
    results["source_sha256"] = hashlib.sha256(original).hexdigest()
    if not node:
        errors.append("Node.js is required for exercise checks; --links-only skips them")
    else:
        baseline = subprocess.run([node, "progress.test.cjs"], cwd=source_dir, capture_output=True, text=True, encoding="utf-8", errors="replace", timeout=20)
        results["initial_exit_code"] = baseline.returncode
        results["initial_expected_failure"] = baseline.returncode != 0 and "NaN !== 0" in baseline.stderr and "AssertionError" in baseline.stderr
        if not results["initial_expected_failure"]:
            errors.append("Intentional NaN / zero failure was not reproduced")
        with reference_directory(temporary_parent or Path(tempfile.gettempdir())) as target_dir:
            shutil.copyfile(source_dir / "progress.test.cjs", target_dir / "progress.test.cjs")
            fixed = original.decode("utf-8").replace(
                "return Math.round((completed / total) * 100);",
                """if (total === 0) return 0;
  const scaled = BigInt(completed) * 100n;
  const count = BigInt(total);
  return Number((scaled + count / 2n) / count);""",
                1,
            )
            (target_dir / "progress.cjs").write_text(fixed, encoding="utf-8")
            passing = subprocess.run([node, "progress.test.cjs"], cwd=target_dir, capture_output=True, text=True, encoding="utf-8", errors="replace", timeout=20)
            results["reference_exit_code"] = passing.returncode
            results["reference_stdout"] = passing.stdout.strip()
            variants = """
                const assert = require('node:assert/strict');
                const {progressPercent} = require('./progress.cjs');
                for (const [done, total, expected] of [[3, 8, 38], [23, 40, 58], [29, 200, 15]]) {
                    assert.equal(progressPercent(done, total), expected, `${done}/${total}`);
                    console.log(`${done}/${total} = ${expected}`);
                }
            """
            variant = subprocess.run([node, "-e", variants], cwd=target_dir, capture_output=True, text=True, timeout=20)
            results["variant_exit_code"] = variant.returncode
            results["variant_stdout"] = variant.stdout.strip()
            if passing.returncode or passing.stdout.strip() != "progress checks passed":
                errors.append("The four original checks did not pass in the reference copy")
            if variant.returncode:
                errors.append(f"Progress rounding check failed: {variant.stderr.strip()}")
    results["original_unchanged"] = source.read_bytes() == original
    if not results["original_unchanged"]:
        errors.append("Intentional bug source changed during verification")
    with (root / "examples" / "office-lab" / "orders.csv").open(encoding="utf-8-sig", newline="") as file:
        try:
            order_report, order_errors = check_orders(file)
        except (ValueError, csv.Error) as error:
            errors.append(f"orders.csv: {error}")
        else:
            results.update(order_report)
            errors.extend(order_errors)
    results["errors"] = errors
    return results


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("root", type=Path, nargs="?", default=Path(__file__).resolve().parent.parent)
    parser.add_argument("--output", type=Path)
    parser.add_argument("--links-only", action="store_true", help="Skip Node.js and office fixture verification")
    parser.add_argument("--temp-parent", type=Path, help="Optional writable parent for the isolated reference copy")
    args = parser.parse_args()
    report = scan(args.root.resolve())
    if not args.links_only:
        report["examples"] = check_examples(args.root.resolve(), args.temp_parent.resolve() if args.temp_parent else None)
    if args.output:
        args.output.write_text(json.dumps(report, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(json.dumps({k: v for k, v in report.items() if k != "external"}, ensure_ascii=True, indent=2))
    raise SystemExit(bool(report["broken"] or report["structure_errors"] or report.get("examples", {}).get("errors")))
