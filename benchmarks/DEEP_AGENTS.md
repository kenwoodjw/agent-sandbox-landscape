# Deep Agents tool compatibility

The probe uses [Deep Agents 0.7.53](https://pypi.org/project/deepagents/0.7.53/) and its [sandbox backend interface](https://docs.langchain.com/oss/python/deepagents/sandboxes). It runs the real `create_deep_agent` graph. A scripted LangChain chat model requests three tools in a fixed sequence. No model credentials are needed. The probe disables LangSmith tracing.

| Tool | Required result |
| --- | --- |
| `write_file` | Create `atlas-deep-probe.txt` with the UTF-8 payload `atlas-deep-probe-v1` in the sandbox workspace. An existing file fails this check. |
| `read_file` | Read the same bytes through the backend and find the marker in the framework's tool response. |
| `execute` | Run Python 3 to sum 0 through 10. The tool must return a line containing exactly `atlas-result 55` and expose exit code 0. |

The harness supplies a synchronous `execute(command) -> (exit_code, stdout)` callback. All three operations pass through this callback and must share one fresh disposable working directory. The sandbox needs a POSIX shell, `cat`, and `python3`. Preserve stdout exactly and enforce the timeout in the runner. The probe creates one file. The runner owns workspace cleanup.

`pass` means all three calls worked via this single-file adapter for the observed sandbox and framework versions. `fail` indicates a tool, transport or framework failure. A missing dependency yields `unavailable`. The report stores check outcomes and exception classes without raw output. This scope excludes model quality, support for vendor-specific SDKs, other filesystem operations and isolation guarantees. Keep these calls outside timing samples.

## Verify the probe

From the repository root with [uv](https://docs.astral.sh/uv/) installed, run the following commands.

```sh
uv sync --project benchmarks --python 3.12 --locked
uv run --project benchmarks --python 3.12 --locked --offline python -m unittest discover -s tests -p 'test_deep_probe.py' -v
```

The first command needs access to the locked packages or a populated cache. The tests exercise the graph against a temporary local directory, including read errors, nonzero exits, file collisions and missing dependencies. Only runs of the benchmark harness against an actual sandbox qualify for the published compatibility results.
