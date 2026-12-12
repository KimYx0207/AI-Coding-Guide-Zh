"""Regression checks for course illustrations and the order exercise."""
import unittest
from pathlib import Path

from tools.check_docs import check_orders, visible_lines


class IllustrationChecks(unittest.TestCase):
    def test_active_lessons_have_described_figures(self):
        docs = Path(__file__).resolve().parents[1] / "docs"
        series = ("claude-code", "codex", "workbuddy", "grok-bot", "doubao-work", "dsh", "antigravity")
        for name in series:
            lessons = sorted((docs / name).glob("*[0-9][0-9]-*.md"))
            self.assertTrue(lessons, f"No numbered lessons found in {name}")
            for lesson in lessons:
                with self.subTest(lesson=lesson.name):
                    lines = visible_lines(lesson.read_text(encoding="utf-8-sig"))
                    figures = [line.strip() for _, line in lines if line.lstrip().startswith("![")]
                    self.assertTrue(figures, "Missing in-text illustration")
                    for figure in figures:
                        self.assertRegex(figure, r"^!\[\s*[^\s\]][^\]]*\]\((?:<[^<>\s]+>|[^<>\s]+)\)$")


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
