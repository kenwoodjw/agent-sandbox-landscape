"""Offline Deep Agents tool probe. Only the supplied sandbox runs commands."""

from __future__ import annotations

import shlex
from collections.abc import Callable
from importlib.metadata import PackageNotFoundError, version

Executor = Callable[[str], tuple[int, str]]
_FILE = "atlas-deep-probe.txt"
_CONTENT = "atlas-deep-probe-v1"
_COMMAND = """python3 -c 'print("atlas-result", sum(range(11)))'"""


def check_deep_agents(execute: Executor) -> dict:
    """Return JSON-safe results, without any workspace paths or raw tool output."""
    report = {
        "framework": "Deep Agents",
        "version": "unknown",
        "mode": "scripted-tool-calls",
        "status": "unavailable",
        "checks": [],
    }
    try:
        report["version"] = version("deepagents")
        from deepagents import create_deep_agent
        from deepagents.backends.protocol import (
            ExecuteResponse, ReadResult, SandboxBackendProtocol, WriteResult,
        )
        from deepagents.backends.utils import create_file_data
        from langchain_core.language_models.fake_chat_models import FakeMessagesListChatModel
        from langchain_core.messages import AIMessage, ToolMessage
        from langsmith import tracing_context
    except (PackageNotFoundError, ImportError) as exc:
        return {**report, "error": type(exc).__name__}

    class Workspace(SandboxBackendProtocol):
        """Single-file bridge between the agent's virtual root and the sandbox cwd."""

        id = "atlas-probe"
        written = False

        def write(self, file_path, content):
            if file_path != "/" + _FILE or content != _CONTENT:
                return WriteResult(error="Unexpected input")
            script = f"with open({_FILE!r}, 'x', encoding='utf8') as f: f.write({content!r})"
            code, _ = execute("python3 -c " + shlex.quote(script))
            self.written = code == 0
            return WriteResult(path=file_path) if self.written else WriteResult(error="Write failed")

        def read(self, file_path, offset=0, limit=2000):
            if file_path != "/" + _FILE or not self.written:
                return ReadResult(error="Probe file unavailable")
            code, content = execute("cat " + _FILE)
            if code or content != _CONTENT:
                return ReadResult(error="Read failed")
            return ReadResult(file_data=create_file_data(content))

        def execute(self, command, *, timeout=None):
            if command != _COMMAND:
                raise ValueError("Unexpected command")
            code, output = execute(command)
            return ExecuteResponse(output=output, exit_code=code)

    class ScriptedModel(FakeMessagesListChatModel):
        def bind_tools(self, tools, **kwargs):
            return self

    calls = [
        ("write_file", {"file_path": "/" + _FILE, "content": _CONTENT}),
        ("read_file", {"file_path": "/" + _FILE}),
        ("execute", {"command": _COMMAND}),
    ]
    try:
        with tracing_context(enabled=False):
            responses = [
                AIMessage(content="", tool_calls=[{"name": name, "args": args, "id": name}])
                for name, args in calls
            ]
            model = ScriptedModel(responses=[*responses, AIMessage(content="Done")])
            agent = create_deep_agent(model=model, backend=Workspace())
            result = agent.invoke({"messages": [("user", "Run the workspace probe.")]})
        messages = {m.tool_call_id: m for m in result["messages"] if isinstance(m, ToolMessage)}
        for name, _ in calls:
            msg = messages.get(name)
            ok = msg is not None and msg.name == name and msg.status == "success"
            if ok and name == "read_file":
                ok = _CONTENT in msg.text
            if ok and name == "execute":
                ok = (msg.artifact or {}).get("exit_code") == 0 and "atlas-result 55" in msg.text.splitlines()
            report["checks"].append({"name": name, "passed": ok})
        passed = all(check["passed"] for check in report["checks"])
        return {**report, "status": "pass" if passed else "fail"}
    except Exception as exc:
        return {**report, "status": "fail", "error": type(exc).__name__}
