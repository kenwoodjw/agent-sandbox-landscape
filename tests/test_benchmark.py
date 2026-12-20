"""Offline checks of the published evidence and the benchmark runner."""

import hashlib
import json
import math
import sys
import tempfile
import unittest
from contextlib import nullcontext
from pathlib import Path
from types import SimpleNamespace
from unittest.mock import patch

ROOT = Path(__file__).resolve().parents[1]
with patch.object(sys, "path", [str(ROOT / "benchmarks"), *sys.path]):
    from benchmarks import run as runner


class BenchmarkTests(unittest.TestCase):
    def test_published_v1_history_reproduces_from_raw_samples(self):
        history = json.loads((ROOT / "public/benchmarks/history.json").read_text())
        self.assertEqual(history["schemaVersion"], 1)
        batches = [b for b in history["batches"] if b["suite"] == "local-process-v1"]
        self.assertTrue(batches)
        digest = hashlib.sha256((ROOT / "benchmarks/workload.py").read_bytes()).hexdigest()
        for batch in batches:
            self.assertEqual(batch["taskSha256"], digest)
            self.assertTrue(batch["results"])
            for row in batch["results"]:
                with self.subTest(batch=batch["startedAt"], adapter=row["adapter"]):
                    samples = row["samples"]
                    rounds = [s["round"] for s in samples + row["failures"]]
                    self.assertEqual(sorted(rounds), list(range(1, batch["rounds"] + 1)))
                    for sample in samples:
                        for field in runner.METRICS:
                            self.assertTrue(math.isfinite(sample[field]))
                            self.assertGreaterEqual(sample[field], 0)
                        self.assertLessEqual(sample["coldMs"], sample["totalMs"])
                    self.assertEqual(runner.summarize(samples), row["summary"])

    def test_median_and_nearest_rank_p95(self):
        for count, median, p95 in [(20, 10.5, 19), (21, 11, 20), (1, 1, 1)]:
            with self.subTest(count=count):
                samples = [dict.fromkeys(runner.METRICS, n) for n in range(count, 0, -1)]
                self.assertEqual(runner.summarize(samples)["coldMs"], {"median": median, "p95": p95})
        self.assertEqual(runner.summarize([]), {})

    def test_append_preserves_prior_batches_and_rejects_unknown_schema(self):
        with tempfile.TemporaryDirectory() as tmp:
            path = Path(tmp) / "reports" / "history.json"
            first, second = {"startedAt": "first"}, {"startedAt": "second"}
            runner.append_batch(path, first)
            runner.append_batch(path, second)
            self.assertEqual(json.loads(path.read_text()), {"schemaVersion": 1, "batches": [first, second]})
            original = '{"schemaVersion": 99, "batches": []}'
            path.write_text(original)
            with self.assertRaises(ValueError):
                runner.append_batch(path, first)
            self.assertEqual(path.read_text(), original)

    def test_sample_rejects_failed_or_invalid_output(self):
        invalid = 'ATLAS_READY\n{"checksum": 0, "rows": 4096, "bytes": 4194304}'
        for code, output, cold in [(2, "", 1), (0, "", None), (0, invalid, 1)]:
            with self.subTest(code=code, cold=cold):
                provider = SimpleNamespace(session=lambda: nullcontext(
                    lambda _: (code, output, cold, 10, None)
                ))
                with self.assertRaises(ValueError):
                    runner.sample(provider)


if __name__ == "__main__":
    unittest.main()
