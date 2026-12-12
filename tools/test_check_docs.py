"""Regression checks for course illustrations, official indexes and the order exercise."""
import re
import unittest
from pathlib import Path

from tools.check_docs import check_orders, visible_lines


SERIES = ("claude-code", "codex", "workbuddy", "grok-bot", "doubao-work", "dsh", "antigravity")


class IllustrationChecks(unittest.TestCase):
    def test_active_lessons_have_described_figures(self):
        docs = Path(__file__).resolve().parents[1] / "docs"
        for name in SERIES:
            lessons = sorted((docs / name).glob("*[0-9][0-9]-*.md"))
            self.assertTrue(lessons, f"No numbered lessons found in {name}")
            for lesson in lessons:
                with self.subTest(lesson=lesson.name):
                    lines = visible_lines(lesson.read_text(encoding="utf-8-sig"))
                    figures = [line.strip() for _, line in lines if line.lstrip().startswith("![")]
                    self.assertTrue(figures, "Missing in-text illustration")
                    for figure in figures:
                        self.assertRegex(figure, r"^!\[\s*[^\s\]][^\]]*\]\((?:<[^<>\s]+>|[^<>\s]+)\)$")


class OfficialIndexChecks(unittest.TestCase):
    def test_lesson_references_and_coverage_counts(self) -> None:
        root = Path(__file__).resolve().parents[1]
        home = (root / "README.md").read_text(encoding="utf-8-sig")
        links: set[str] = set()
        for _, text in visible_lines(re.sub(r"<!--.*?-->", "", home, flags=re.S)):
            text = re.sub(r"(`+).*?\1", "", text)
            links.update(re.findall(r"(?<!!)\[[^\]]+\]\(([^)\s]+)\)", text))
        before = ("实操", "提及", "缺失")
        after = ("实操", "说明", "受限")
        for name in SERIES:
            with self.subTest(series=name):
                path = root / "examples" / "official-index" / f"{name}.md"
                targets = set()
                lessons = sorted((root / "docs" / name).glob("*[0-9][0-9]-*.md"))
                for page in [path, *lessons]:
                    href = page.relative_to(root).as_posix()
                    if href not in links:
                        self.fail(f"README.md: missing link to {href}")
                    if page != path:
                        number = f"第 {int(page.name[:2])} 课" if name == "claude-code" else page.name[:5]
                        targets.add(f"[{number}](../../{href})")

                group = ""
                totals: dict[str, list[int]] = {}
                counts = {label: [0] * 6 for label in ("功能", "案例", "合计")}
                seen: dict[str, int] = {}
                for row, line in visible_lines(path.read_text(encoding="utf-8-sig")):
                    where = f"{path.name}:{row}"
                    if line in {"## 功能", "## 案例"}:
                        group = line[3:]
                    if line.startswith(("| 功能 |", "| 案例 |", "| 合计 |")):
                        label, *values = [s.strip() for s in line.strip("|").split("|")]
                        self.assertNotIn(label, totals, where)
                        self.assertEqual(len(values), 6, where)
                        self.assertTrue(all(v.isdecimal() for v in values), f"{where}: invalid counts")
                        totals[label] = [int(v) for v in values]
                    if not line.startswith("| ["):
                        continue
                    fields = [s.strip() for s in line.strip("|").split("|")]
                    self.assertEqual(len(fields), 5, where)
                    item, old, current, target, evidence = fields
                    self.assertIn(group, ("功能", "案例"), where)
                    self.assertRegex(item, r"^\[[^\]]+\]\(https://[^/\s)]+(?:/[^\s)]*)?\)$", where)
                    # A single official page may describe several distinct cases.
                    if item in seen:
                        self.fail(f"{where}: duplicate of line {seen[item]}: {item}")
                    seen[item] = row
                    if target not in targets:
                        self.fail(f"{where}: incorrect lesson link {target}")
                    self.assertTrue(evidence, f"{where}: missing evidence")
                    self.assertIn(old, before, where)
                    self.assertIn(current, after, where)
                    for label in (group, "合计"):
                        counts[label][before.index(old)] += 1
                        counts[label][3 + after.index(current)] += 1
                self.assertTrue(seen)
                self.assertEqual(totals, counts, path.name)


class OrderChecks(unittest.TestCase):
    csv = (Path(__file__).resolve().parents[1] / "examples/office-lab/orders.csv").read_text(encoding="utf-8-sig")

    def test_original_and_independent_variants(self):
        result, errors = check_orders(self.csv.splitlines())
        self.assertEqual(errors, [])
        self.assertEqual(result["orders"]["duplicate_rows"], 1)
        self.assertEqual(result["orders"]["total"], [5, 550, 170, 380])
        self.assertEqual(result["orders_variants"], {
            "B201": {"net_total": 370, "store_count": 2, "store_net": 70},
            "B202": {"net_total": 420, "store_count": 3, "store_net": 120},
        })

    def test_wrong_header_invalid_ids_and_conflicts(self):
        for old, new, reason in [
            ("实收金额,退款金额", "退款金额,实收金额", "header"),
            ("C301", "", "line 7"),
            ("C301", "  ", "line 7"),
            ("A102", "A102 ", "line 3"),
            ("C301", "A101", "conflict.*A101"),
        ]:
            with self.subTest(new=new):
                with self.assertRaisesRegex(ValueError, reason):
                    check_orders(self.csv.replace(old, new, 1).splitlines())

    def test_changed_details_with_unchanged_totals(self):
        for text, order, actual in [
            (self.csv.replace("80,0,", "80,10,").replace("150,150,", "150,140,"), "B201", 380),
            (self.csv.replace("B202,门店,,0", "B202,门店,,20"), "B202", 400),
            (self.csv.replace("120,0,", "119,0,").replace("200,20,", "201,20,"), "A101", None),
        ]:
            with self.subTest(order=order):
                result, errors = check_orders(text.splitlines())
                self.assertEqual(result["orders"]["total"], [5, 550, 170, 380])
                self.assertIn(order, " ".join(errors))
                if actual is not None:
                    self.assertEqual(result["orders_variants"][order]["net_total"], actual)
