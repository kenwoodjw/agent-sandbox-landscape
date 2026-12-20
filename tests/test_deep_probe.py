"""Verify the real Deep Agents graph with a disposable local test workspace."""

import json
import subprocess
import tempfile
import unittest
from importlib.metadata import PackageNotFoundError, version
from importlib.util import find_spec
from pathlib import Path
from unittest.mock import patch

from benchmarks.deep_probe import check_deep_agents


class ProbeAvailabilityTests(unittest.TestCase):
    def test_missing_dependency_is_unavailable(self):
        with patch("benchmarks.deep_probe.version", side_effect=PackageNotFoundError):
            result = check_deep_agents(lambda _: self.fail("executor must not run"))
        self.assertEqual(result["status"], "unavailable")
        self.assertEqual(result["checks"], [])


@unittest.skipUnless(find_spec("deepagents"), "run with uv run --project benchmarks --locked")
class DeepAgentsTests(unittest.TestCase):
    def setUp(self):
        directory = tempfile.TemporaryDirectory()
        self.addCleanup(directory.cleanup)
        self.cwd = Path(directory.name)

    def execute(self, command):
        completed = subprocess.run(
            ["/bin/sh", "-c", command], cwd=self.cwd, capture_output=True, text=True, timeout=5,
        )
        return completed.returncode, completed.stdout

    def test_tool_calls_share_a_workspace_offline(self):
        with patch("socket.socket.connect", side_effect=AssertionError("network access")):
            result = check_deep_agents(self.execute)
        self.assertEqual(result["version"], version("deepagents"))
        self.assertEqual(result["status"], "pass", result)
        self.assertEqual(result["checks"], [
            {"name": name, "passed": True} for name in ("write_file", "read_file", "execute")
        ])
        self.assertEqual((self.cwd / "atlas-deep-probe.txt").read_text(), "atlas-deep-probe-v1")

    def test_existing_file_is_not_overwritten_or_reported(self):
        path = self.cwd / "atlas-deep-probe.txt"
        path.write_text("existing data")
        result = check_deep_agents(self.execute)
        self.assertEqual(path.read_text(), "existing data")
        self.assertEqual(result["status"], "fail")
        self.assertNotIn("existing data", json.dumps(result))
        self.assertEqual([c["passed"] for c in result["checks"]], [False, False, True])

    def test_bad_read_and_nonzero_exit_fail_even_with_expected_command_output(self):
        def broken_transport(command):
            if command.startswith("cat "):
                return 0, "unexpected data"
            if "sum(range" in command:
                return 7, "atlas-result 55\n"
            return self.execute(command)

        result = check_deep_agents(broken_transport)
        self.assertEqual(result["status"], "fail")
        self.assertEqual([c["passed"] for c in result["checks"]], [True, False, False])
        self.assertNotIn("unexpected data", json.dumps(result))


if __name__ == "__main__":
    unittest.main()
