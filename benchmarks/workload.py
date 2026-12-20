"""Fixed offline workload, invoked by the guest's system Python."""
import json
import platform
import resource
import sys
import time
from pathlib import Path

start = time.perf_counter_ns()
cpu_start = time.process_time_ns()
checksum = sum((i * i + 31 * i) % 10007 for i in range(1_200_000))
arithmetic_done = time.perf_counter_ns()

records = [{"i": i, "word": "sandbox", "enabled": i % 2 == 0} for i in range(4096)]
decoded = json.loads(json.dumps(records, separators=(",", ":")))
json_done = time.perf_counter_ns()

payload = bytes(range(256)) * 16384
target = Path("atlas-payload.bin")
target.write_bytes(payload)
restored = target.read_bytes()
target.unlink()
end = time.perf_counter_ns()
cpu_end = time.process_time_ns()
rss = resource.getrusage(resource.RUSAGE_SELF).ru_maxrss

if checksum != 6020401001 or records != decoded or len(restored) != 4194304 or restored != payload:
    raise RuntimeError("Workload validation failed")

print(json.dumps({
    "python": platform.python_version(),
    "arithmeticMs": (arithmetic_done - start) / 1e6,
    "jsonMs": (json_done - arithmetic_done) / 1e6,
    "fileMs": (end - json_done) / 1e6,
    "executionMs": (end - start) / 1e6,
    "cpuMs": (cpu_end - cpu_start) / 1e6,
    "peakMiB": rss / (1048576 if sys.platform == "darwin" else 1024),
    "checksum": checksum, "rows": len(decoded), "bytes": len(restored),
}))
