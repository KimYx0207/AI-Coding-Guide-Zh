"""Offline checks for the Antigravity lessons. No SDK, account, or network needed."""

import asyncio
import unittest
from pathlib import Path
from tempfile import TemporaryDirectory
from unittest.mock import AsyncMock, MagicMock, patch

import handoff
import review
import trace_review


class ReportTests(unittest.TestCase):
    def setUp(self):
        self.expected = {"requests": 6, "accepted": 2, "seats": 5}

    def test_original_log(self):
        self.assertEqual(
            review.count(review.SOURCE.read_text(encoding="utf-8")), self.expected
        )
        review.verify(self.expected, self.expected)

    def test_amount_is_not_request_volume(self):
        with self.assertRaisesRegex(ValueError, "seats"):
            review.verify({**self.expected, "seats": 11}, self.expected)

    def test_bool_and_text_do_not_count_as_integers(self):
        for bad in (True, 5.0, "5", None):
            with self.subTest(bad=bad), self.assertRaisesRegex(ValueError, "整数"):
                review.verify({**self.expected, "seats": bad}, self.expected)

    def test_cli_wrapper_is_not_the_sdk_payload(self):
        with self.assertRaisesRegex(ValueError, "字段"):
            review.verify(
                {"status": "SUCCESS", "structured_output": self.expected}, self.expected
            )

    def test_truncated_and_empty_reply(self):
        for bad in (None, {}, {"seats": 5}, {**self.expected, "note": "ok"}):
            with self.subTest(bad=bad), self.assertRaises(ValueError):
                review.verify(bad, self.expected)

    def test_new_data_recomputes_expectations(self):
        row = "09:10 H02 request=3 before=4 accepted=yes after=1"
        self.assertEqual(review.count(row), {"requests": 1, "accepted": 1, "seats": 3})
        with self.assertRaisesRegex(ValueError, "第 1 行"):
            review.count(row.replace("after=1", "after=2"))
        with self.assertRaisesRegex(ValueError, "空"):
            review.count("")

    def test_json_cannot_revise_a_field_in_place(self):
        with self.assertRaisesRegex(ValueError, "重复.*seats"):
            review.decode('{"requests":6,"accepted":2,"seats":11,"seats":5}')

    def test_ask_uses_the_announced_service_and_requires_normal_completion(self):
        # Simulate the optional SDK. No request leaves this test process.
        sdk = MagicMock()
        agent = sdk.Agent.return_value.__aenter__.return_value
        response = MagicMock()
        response.structured_output = AsyncMock(return_value=self.expected)
        agent.chat = AsyncMock(return_value=response)
        env = {"GEMINI_API_KEY": "mock", "GOOGLE_GENAI_USE_VERTEXAI": "True"}
        with (
            patch.dict("sys.modules", {"google.antigravity": sdk}),
            patch.dict("os.environ", env, clear=True),
        ):
            response.stop_reason = sdk.types.StopReason.UNSPECIFIED
            self.assertEqual(asyncio.run(review.ask("虚构流水")), self.expected)
            self.assertIs(sdk.LocalAgentConfig.call_args.kwargs.get("vertex"), False)
            response.stop_reason = sdk.types.StopReason.QUOTA_EXHAUSTED
            with self.assertRaisesRegex(ValueError, "提前"):
                asyncio.run(review.ask("虚构流水"))


class TraceTests(unittest.TestCase):
    def test_result_needs_its_own_end(self):
        source = Path(__file__).with_name("turns.jsonl")
        events = [
            review.decode(line)
            for line in source.read_text(encoding="utf-8").splitlines()
        ]
        expected = {
            "S1": "通过",
            "S2": "取消",
            "S3": "seats 应为 5，收到 11",
            "S4": "未结束",
        }
        self.assertEqual(trace_review.inspect(events), expected)
        events.append({"session": "S4", "kind": "end"})
        self.assertEqual(trace_review.inspect(events), {**expected, "S4": "通过"})
        events.append({"session": "S2", "kind": "end"})
        with self.assertRaisesRegex(ValueError, "结束后"):
            trace_review.inspect(events)

    def test_missing_or_duplicate_answer(self):
        self.assertEqual(
            trace_review.inspect([{"session": "S1", "kind": "end"}]), {"S1": "缺少答卷"}
        )
        result = {"session": "S1", "kind": "result", "payload": {}}
        with self.assertRaisesRegex(ValueError, "重复"):
            trace_review.inspect([result, result])
        with self.assertRaisesRegex(ValueError, "第 1.*会话"):
            trace_review.inspect([{"kind": "end"}])


class QueueTests(unittest.TestCase):
    def test_unreadable_table_cannot_mean_zero_orders(self):
        with TemporaryDirectory() as tmp:
            source = Path(tmp) / "queue.csv"
            for sample in (
                "",
                "receipt,room,sets\n",
                "receipt,room,sets\nT31,R01\n",
                "receipt,room,sets\nT31,R01,1,3\n",
                "receipt,room,sets\n  ,R01,2\n",
            ):
                with self.subTest(sample=sample), self.assertRaises(ValueError):
                    source.write_text(sample, encoding="utf-8")
                    handoff.totals(handoff.load(source))

    def test_source_order_and_duplicate(self):
        work = handoff.load()
        self.assertEqual(handoff.totals(work), {"R01": 3, "R02": 1})

    def test_race_does_not_change_counts(self):
        first = asyncio.run(handoff.run("clean"))
        flipped = asyncio.run(handoff.run("reversed"))
        self.assertEqual(first, flipped)
        self.assertEqual(first, {"R01": 1, "R02": 0})

    def test_skip_incomplete_jobs_and_resume(self):
        for name, reason in [
            ("missing", "缺"),
            ("stale", "批次"),
            ("conflict", "冲突"),
            ("over", "不足"),
        ]:
            with self.subTest(name=name), self.assertRaisesRegex(ValueError, reason):
                asyncio.run(handoff.run(name))
        self.assertEqual(asyncio.run(handoff.run("clean")), {"R01": 1, "R02": 0})

    def test_cancel_keeps_prior_result(self):
        previous = {"R01": 4, "R02": 1}
        with self.assertRaises(asyncio.CancelledError):
            asyncio.run(handoff.run("cancel"))
        self.assertEqual(handoff.STOCK, previous)

    def test_read_only_policy(self):
        self.assertEqual(handoff.decide("inspect", "R01"), "允许")
        self.assertEqual(handoff.decide("inspect", "R03"), "拒绝")
        self.assertEqual(handoff.decide("send", "R01"), "拒绝")
        self.assertEqual(handoff.decide("propose", "R02"), "请人确认")

    def test_structured_call_needs_complete_result(self):
        with self.assertRaisesRegex(ValueError, "缺"):
            handoff.combine([("orders", "D2", {"R01": 1})])


if __name__ == "__main__":
    unittest.main()
