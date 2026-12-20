# Sandbox Atlas benchmark protocol

[Browse measurements](https://agent-sandbox-landscape.vercel.app/?view=benchmarks) · [Release tracker](https://agent-sandbox-landscape.vercel.app/?view=versions) · [Raw samples](https://agent-sandbox-landscape.vercel.app/benchmarks/history.json) · [Source](https://github.com/kenwoodjw/agent-sandbox-landscape/tree/main/benchmarks)

## Reproduce the local-process-v1 runs

Use an Apple Silicon Mac with Xcode Command Line Tools (including python3), Node.js, npm, ripgrep and [uv](https://docs.astral.sh/uv/). The original host used macOS 27.2.1, Apple M6, arm64, 12 logical cores, Node v26.12.1, runner Python 3.12.16 and guest Python 3.9.6. Match the environment if comparing timings. Quit other heavy workloads. No cloud account or model API key is needed.

Clone [the repository](https://github.com/kenwoodjw/agent-sandbox-landscape) and check out the commit containing the batch you want to reproduce. Run from its root.

```sh
npm ci --prefix benchmarks --ignore-scripts
sh benchmarks/install-nono.sh
uv sync --project benchmarks --python 3.12 --locked
npm run test:bench
npm run bench -- --output /tmp/atlas-run.json
```

The first three commands fetch dependencies. The installer verifies SHA-256 for each pinned [nono](https://github.com/nolabs-ai/nono/releases) archive. The npm lockfile pins the [Anthropic Sandbox Runtime](https://github.com/anthropics/sandbox-runtime) packages and integrity hashes. The Python lockfile pins the Deep Agents toolchain. Running npm ci again removes the installed nono executables, so follow the steps in order.

The report is a JSON document. Each batch contains the environment, UTC timestamps, task SHA-256, version identifiers, artifact digests, per-round observations, failures, summaries and compatibility checks. The nono artifact digest covers the installed executable, while the SRT identifier is the npm package integrity value. The guest Python version is recorded per sample. The test suite verifies the workload hash, recomputes summaries and accounts for every published round.

## Test conditions

- Test SRT 0.0.83 and 0.0.84, then nono 0.83.0 and 0.84.0. Rotate this sequence left one position after each round. Run each version once per round for 20 rounds per batch, sequentially, with no discarded warm-ups.
- Start each invocation with a new temporary working directory, a copy of the workload, a separate temporary HOME and a minimal environment. SRT uses its settings file with the working directory writable and an empty allowed-domain list. nono receives the workspace path and its block-network flag. The workload uses no external service. Each runtime retains its own default policy. Results do not establish equivalent security guarantees.
- Use a monotonic host clock around the CLI. The shell prints a readiness marker and replaces itself with the system Python interpreter running workload.py in isolated mode. The runner terminates the process group on a 30-second timeout.
- Compute the sum of (i² + 31i) modulo 10007 for each integer i from 0 through 1,199,999. The expected sum is 6,020,401,001. Create, encode and decode 4,096 JSON objects. Create a 4 MiB payload, write it to disk, read it and unlink the file. Use buffered I/O without fsync. Validate the sum, JSON equality and restored bytes after timing. Reject incorrect outputs.

## Metrics

| JSON field | Unit | Scope |
| --- | --- | --- |
| coldMs | ms | From immediately before launching the CLI until the host reads the shell marker. Fresh process startup, including launcher overhead. Excludes installation, downloads and workspace preparation. OS caches may be warm. |
| executionMs | ms | Elapsed guest workload time including the three subtasks, excluding interpreter launch, imports and final validation. |
| arithmeticMs, jsonMs, fileMs | ms | Guest wall times for the individual tasks. |
| totalMs | ms | Host wall time through process exit and collection. Includes interpreter startup, validation and teardown. |
| processCpuMs | ms | User plus system CPU returned by wait4 for the invocation, including child usage attributed by the OS. |
| processPeakMiB | MiB | Peak resident set reported by wait4 for the invocation. This does not sum simultaneous memory across processes. |
| cpuMs, peakMiB | ms, MiB | Guest process CPU during the workload and guest peak RSS at the end of the workload. |

Each statistic uses successful samples for one version in one batch. The median averages the two middle observations for even counts. The nearest-rank P95 is the sorted observation at rank ceil(0.95 × n), starting at 1. With 20 successes it is the 19th value. Report failures separately. A version with zero successes has no summary. A displayed percentage equals 100 × (value / previous value − 1) for the next older tested version of the same runtime in the same batch. A small number of rounds, cache effects, system scheduling and load can move these values. Inspect each batch separately before drawing conclusions. Local process startup does not predict remote provisioning latency.

## Framework compatibility

After the timed runs, exercise [Deep Agents 0.7.53](https://pypi.org/project/deepagents/0.7.53/) once per version through a single-file sandbox backend. The actual agent graph receives scripted tool calls. Each call starts the sandbox CLI against the same disposable workspace. Require a successful write, an exact read-back and a Python command returning the expected output and zero exit code. The [probe contract and tests](https://github.com/kenwoodjw/agent-sandbox-landscape/blob/main/benchmarks/DEEP_AGENTS.md) document the scope. No live model, other framework integrations or cloud backends were measured.

## History and release tracking

The default `npm run bench` appends a complete batch to `public/benchmarks/history.json`. Use the output flag above for a private run. A failed sample or unavailable framework check is recorded and causes a nonzero exit. Review the batch and run the tests before committing. When adding new builds, pin package versions or checksums first. Use a new suite identifier if the workload or measurement boundary changes. Preserve older records and their original source revision.

Run `npm run versions:track` from the repository root to refresh release metadata. The daily check reads GitHub releases (up to 50, falling back to 100 tags), npm and PyPI. It considers numeric stable versions, seeds up to five per project and appends newly observed higher versions. The snapshot timestamp records the saved scan. A source error retains the prior observation with a warning. Missing sources or releases remain explicit. The [mapping](https://github.com/kenwoodjw/agent-sandbox-landscape/blob/main/scripts/version-sources.mjs) distinguishes SDKs and upstream projects from provider software. Release discovery never executes newly published code. Performance measurements use separately reviewed, pinned versions.
