"""Run the same fixed offline task in fresh application sandboxes."""
from __future__ import annotations

import argparse
import hashlib
import json
import os
import platform
import selectors
import shutil
import signal
import statistics
import subprocess
import sys
import tempfile
import time
from contextlib import contextmanager
from datetime import datetime, timezone
from pathlib import Path

from deep_probe import check_deep_agents

HERE = Path(__file__).resolve().parent
MODULES = HERE / "node_modules"
HISTORY = HERE.parent / "public/benchmarks/history.json"
WORKLOAD = HERE / "workload.py"
TASK = "printf 'ATLAS_READY\\n' && exec python3 -I -B workload.py"
METRICS = ("coldMs", "executionMs", "cpuMs", "peakMiB", "arithmeticMs", "jsonMs", "fileMs",
           "totalMs", "processCpuMs", "processPeakMiB")
TIMEOUT = 30


def measure(argv, cwd, env):
    """Read unbuffered readiness marker, with a deadline for the entire process group."""
    with tempfile.TemporaryFile() as stderr, selectors.DefaultSelector() as sel:
        started = time.monotonic_ns()
        proc = subprocess.Popen(argv, cwd=cwd, env=env, stdin=subprocess.DEVNULL,
                                stdout=subprocess.PIPE, stderr=stderr, start_new_session=True)
        cold = None
        data = bytearray()
        try:
            with proc.stdout as stream:
                sel.register(stream, selectors.EVENT_READ)
                while True:
                    remaining = TIMEOUT - (time.monotonic_ns() - started) / 1e9
                    if remaining <= 0 or not sel.select(remaining):
                        raise TimeoutError()
                    chunk = os.read(stream.fileno(), 8192)
                    if not chunk:
                        break
                    data.extend(chunk)
                    if cold is None and b"ATLAS_READY\n" in data:
                        cold = (time.monotonic_ns() - started) / 1e6
                    if len(data) > 65536:
                        raise ValueError("unexpected stdout volume")
            # Per-invocation accounting, unlike the cumulative RUSAGE_CHILDREN.
            while True:
                pid, status, usage = os.wait4(proc.pid, os.WNOHANG)
                if pid:
                    proc.returncode = os.waitstatus_to_exitcode(status)
                    break
                if time.monotonic_ns() - started >= TIMEOUT * 1e9:
                    raise TimeoutError()
                time.sleep(.001)
        except BaseException:
            try:
                os.killpg(proc.pid, signal.SIGKILL)
            except ProcessLookupError:
                pass
            proc.wait()
            raise
        elapsed = (time.monotonic_ns() - started) / 1e6
        if proc.returncode:
            stderr.seek(0)
            print(stderr.read(600).decode(errors="replace"), file=sys.stderr)
        return proc.returncode, data.decode(), cold, elapsed, usage


class Provider:
    def __init__(self, key):
        self.key = key
        if key.startswith("srt-"):
            self.id = "anthropic-srt"
            package = MODULES / key
            metadata = json.loads((package / "package.json").read_text())
            self.version = metadata["version"]
            locked = json.loads((HERE / "package-lock.json").read_text())["packages"]["node_modules/" + key]
            if metadata["name"] != "@anthropic-ai/sandbox-runtime" or self.version != locked["version"]:
                raise ValueError("Run npm ci --prefix benchmarks first")
            self.binary = package / "dist/cli.js"
            self.artifact = locked["integrity"]
        else:
            from nono_provider import version
            self.id = "nono"
            self.binary = MODULES / ".nono" / key.removeprefix("nono-") / "nono"
            self.version = version(str(self.binary)).removeprefix("v")
            if key != "nono-" + self.version:
                raise ValueError("Unexpected nono binary version")
            self.artifact = "sha256:" + hashlib.sha256(self.binary.read_bytes()).hexdigest()

    @contextmanager
    def session(self):
        with tempfile.TemporaryDirectory(prefix="atlas-") as tmp, \
             tempfile.TemporaryDirectory(prefix=".atlas-home-", dir=MODULES) as home:
            work = Path(tmp).resolve()
            shutil.copyfile(WORKLOAD, work / "workload.py")
            path = ["/Library/Developer/CommandLineTools/usr/bin", "/usr/bin", "/bin", "/usr/sbin", "/sbin"]
            rg = shutil.which("rg")
            if rg:
                path.append(str(Path(rg).parent))
            env = {"HOME": home, "TMPDIR": str(work), "PATH": os.pathsep.join(path),
                   "LANG": "C", "TERM": "dumb", "NO_COLOR": "1"}
            if self.id == "anthropic-srt":
                config = Path(home) / "srt.json"
                config.write_text(json.dumps({
                    "network": {"allowedDomains": [], "deniedDomains": []},
                    "filesystem": {"allowWrite": [str(work)], "denyWrite": [], "denyRead": []},
                }))

            def execute(command):
                if self.id == "anthropic-srt":
                    argv = [shutil.which("node"), self.binary, "--settings", config, "-c", command]
                else:
                    from nono_provider import build_command
                    argv = build_command(str(self.binary), work, command)
                return measure(argv, work, env)
            yield execute


def sample(provider):
    with provider.session() as execute:
        code, output, cold, total, usage = execute(TASK)
    if code or cold is None:
        raise ValueError(f"exit {code} or no ready marker")
    result = json.loads(output.split("ATLAS_READY\n", 1)[1])
    if (result["checksum"], result["rows"], result["bytes"]) != (6020401001, 4096, 4194304):
        raise ValueError("incorrect task output")
    result.update(coldMs=cold, totalMs=total, processCpuMs=(usage.ru_utime + usage.ru_stime) * 1000,
                  processPeakMiB=usage.ru_maxrss / (1048576 if sys.platform == "darwin" else 1024))
    return {"python": result["python"], **{key: round(result[key], 4) for key in METRICS}}


def summarize(samples):
    summary = {}
    for key in METRICS:
        values = sorted(row[key] for row in samples)
        if values:
            summary[key] = {"median": round(statistics.median(values), 4),
                            "p95": values[(95 * len(values) - 1) // 100]}
    return summary


def environment():
    mac = sys.platform == "darwin"
    cpu = subprocess.check_output(["sysctl", "-n", "machdep.cpu.brand_string"], text=True).strip() if mac else next(
        (line.split(":", 1)[1].strip() for line in Path("/proc/cpuinfo").read_text().splitlines()
         if line.startswith("model name")), platform.machine())
    return {"os": "macOS " + platform.mac_ver()[0] if mac else "Linux " + platform.release(),
            "arch": platform.machine(), "cpu": cpu, "cores": os.cpu_count(),
            "runnerPython": platform.python_version(),
            "node": subprocess.check_output(["node", "-v"], text=True).strip()}


def run(providers, rounds):
    batch = {"startedAt": datetime.now(timezone.utc).isoformat(timespec="seconds"), "suite": "local-process-v1",
             "taskSha256": hashlib.sha256(WORKLOAD.read_bytes()).hexdigest(),
             "host": environment(), "rounds": rounds, "results": []}
    for p in providers:
        batch["results"].append({"id": p.id, "version": p.version, "adapter": p.key,
                                 "artifact": p.artifact, "samples": [], "failures": []})
    for index in range(rounds):
        for offset in range(len(providers)):
            position = (index + offset) % len(providers)
            p = providers[position]
            row = batch["results"][position]
            try:
                point = sample(p)
                row["samples"].append({"round": index + 1, **point})
                print(p.key, index + 1, point["coldMs"], point["executionMs"], flush=True)
            except (OSError, ValueError, KeyError, subprocess.SubprocessError) as exc:
                print(p.key, index + 1, exc, file=sys.stderr)
                row["failures"].append({"round": index + 1, "error": type(exc).__name__})
    for p, row in zip(providers, batch["results"]):
        row["summary"] = summarize(row["samples"])
        with p.session() as execute:
            row["compatibility"] = check_deep_agents(lambda command: execute(command)[:2])
        print(p.key, row["compatibility"], flush=True)
    batch["finishedAt"] = datetime.now(timezone.utc).isoformat(timespec="seconds")
    return batch


def append_batch(path, batch):
    path.parent.mkdir(parents=True, exist_ok=True)
    history = json.loads(path.read_text()) if path.exists() else {"schemaVersion": 1, "batches": []}
    if history["schemaVersion"] != 1:
        raise ValueError("Unknown history format")
    history["batches"].append(batch)
    with tempfile.NamedTemporaryFile(mode="w", dir=path.parent, delete=False) as f:
        json.dump(history, f, ensure_ascii=False, indent=2, allow_nan=False)
        f.write("\n")
    os.replace(f.name, path)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--rounds", type=int, choices=range(1, 101), metavar="1..100", default=12)
    parser.add_argument("--providers", nargs="+", default=["srt-previous", "srt-current"],
                        choices=["srt-previous", "srt-current", "nono-0.83.0", "nono-0.84.0"])
    parser.add_argument("--output", type=Path, default=HISTORY)
    args = parser.parse_args()
    if len(args.providers) != len(set(args.providers)):
        parser.error("Select each adapter once")
    batch = run([Provider(key) for key in args.providers], args.rounds)
    append_batch(args.output, batch)
    if any(r["failures"] or r["compatibility"]["status"] != "pass" for r in batch["results"]):
        sys.exit("Test failures or unavailable Deep Agents probe. See the recorded results.")
