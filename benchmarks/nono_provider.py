"""nono CLI adapter. Each task starts a fresh supervised process."""

import re
import subprocess
from pathlib import Path


def version(binary: str) -> str:
    banner = subprocess.check_output(
        [str(Path(binary).resolve(strict=True)), "--version"],
        text=True, timeout=10, env={"PATH": "/usr/bin:/bin"},
    ).strip()
    match = re.fullmatch(r"nono v?(\d+\.\d+\.\d+)", banner)
    if not match:
        raise ValueError(f"Unexpected nono version banner: {banner!r}")
    return match[1]


def build_command(binary: str, workspace: Path, command: str) -> list[str]:
    """Pass cwd=workspace and set HOME to a separate temporary directory."""
    return [
        str(Path(binary).resolve(strict=True)), "run", "--silent",
        "--allow", str(workspace.resolve(strict=True)), "--block-net",
        "--", "/bin/sh", "-c", command,
    ]
