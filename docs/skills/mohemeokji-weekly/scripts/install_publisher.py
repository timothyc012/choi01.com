#!/usr/bin/env python3
"""Install the autopublish LaunchAgent without touching other services."""

from __future__ import annotations

import argparse
import os
import plistlib
import shlex
import subprocess
import sys
import tempfile
from pathlib import Path
from typing import Dict, Optional, Sequence, Tuple


LABEL = "com.choi01.mohemeokji.publish"
TZ = "Europe/Berlin"
DYLD_FALLBACK_LIBRARY_PATH = "/opt/homebrew/lib"
SCHEDULE: Tuple[Tuple[int, int, int], ...] = (
    # launchd weekdays: Sunday = 0, Monday = 1.
    (0, 11, 15),
    (0, 15, 15),
    (0, 19, 15),
    (0, 22, 15),
    (1, 6, 15),
)
WEEKDAY_NAMES = {
    0: "Sunday",
    1: "Monday",
    2: "Tuesday",
    3: "Wednesday",
    4: "Thursday",
    5: "Friday",
    6: "Saturday",
}


class InstallerError(Exception):
    """A validation or installation error that is safe to show to the user."""


def script_path() -> Path:
    return Path(__file__).resolve().parent / "autopublish.py"


def launch_agents_dir() -> Path:
    return Path.home() / "Library" / "LaunchAgents"


def plist_path() -> Path:
    return launch_agents_dir() / f"{LABEL}.plist"


def log_path() -> Path:
    return Path.home() / "Library" / "Logs" / f"{LABEL}.log"


def validate_repo(raw_repo: str) -> Path:
    if not os.path.isabs(raw_repo):
        raise InstallerError("--repo must be an absolute path")
    try:
        repo = Path(raw_repo).resolve(strict=True)
    except OSError as exc:
        raise InstallerError(f"--repo does not exist: {raw_repo}") from exc
    if not repo.is_dir():
        raise InstallerError(f"--repo is not a directory: {repo}")
    marker = repo / ".git"
    if not marker.exists() or not (marker.is_dir() or marker.is_file()):
        raise InstallerError(f"--repo is not a git checkout: {repo}")
    return repo


def environment(home: Path) -> Dict[str, str]:
    path = (
        f"{home}/.local/bin:{home}/.opencode/bin:"
        "/opt/homebrew/bin:/usr/local/bin:/usr/bin:/bin:/usr/sbin:/sbin"
    )
    return {
        "PATH": path,
        "TZ": TZ,
        "DYLD_FALLBACK_LIBRARY_PATH": DYLD_FALLBACK_LIBRARY_PATH,
    }


def build_plist(
    repo: Path, program_script: Path, home: Path, log: Path
) -> Dict[str, object]:
    return {
        "Label": LABEL,
        "ProgramArguments": [
            "/usr/bin/caffeinate",
            "-i",
            sys.executable,
            "-B",
            str(program_script),
            "--repo",
            str(repo),
            "--apply",
        ],
        "EnvironmentVariables": environment(home),
        "StartCalendarInterval": [
            {"Weekday": weekday, "Hour": hour, "Minute": minute}
            for weekday, hour, minute in SCHEDULE
        ],
        "StandardOutPath": str(log),
        "StandardErrorPath": str(log),
    }


def inspect_existing(path: Path, expected: Dict[str, object]) -> Optional[bytes]:
    """Return existing bytes if current, None if absent, or reject a competitor."""
    if not (path.exists() or path.is_symlink()):
        return None
    if not path.is_file():
        raise InstallerError(f"existing path is not a regular plist file: {path}")
    try:
        raw = path.read_bytes()
    except OSError as exc:
        raise InstallerError(f"cannot read existing plist {path}: {exc}") from exc
    try:
        existing = plistlib.loads(raw)
    except Exception as exc:
        raise InstallerError(
            f"existing file is not a valid plist; refusing to overwrite: {path}"
        ) from exc
    if existing != expected:
        raise InstallerError(
            f"existing plist does not match {LABEL}; refusing to overwrite competing configuration: {path}"
        )
    return raw


def write_plist(path: Path, data: bytes) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    fd, temporary = tempfile.mkstemp(
        prefix=f".{path.name}.", suffix=".tmp", dir=str(path.parent)
    )
    try:
        with os.fdopen(fd, "wb") as handle:
            handle.write(data)
            handle.flush()
            os.fsync(handle.fileno())
        os.chmod(temporary, 0o644)
        os.replace(temporary, path)
    except BaseException:
        try:
            os.unlink(temporary)
        except OSError:
            pass
        raise


def run_launchctl(arguments: Sequence[str]) -> subprocess.CompletedProcess:
    try:
        return subprocess.run(
            ["launchctl", *arguments],
            capture_output=True,
            text=True,
            check=False,
            timeout=30,
        )
    except FileNotFoundError as exc:
        raise InstallerError("launchctl was not found") from exc
    except subprocess.TimeoutExpired as exc:
        raise InstallerError(f"launchctl {' '.join(arguments)} timed out") from exc
    except OSError as exc:
        raise InstallerError(f"could not run launchctl: {exc}") from exc


def launchctl_error(result: subprocess.CompletedProcess) -> str:
    message = (result.stderr or result.stdout or "").strip()
    if message:
        return message
    return f"exit status {result.returncode}"


def print_summary(
    repo: Path,
    program_script: Path,
    plist: Path,
    log: Path,
    payload: Dict[str, object],
) -> None:
    print(f"Label: {LABEL}")
    print(f"Repo: {repo}")
    print(f"Plist: {plist}")
    print(f"Log: {log}")
    print("Program: " + shlex.join(payload["ProgramArguments"]))  # type: ignore[arg-type]
    print("Environment:")
    for key, value in payload["EnvironmentVariables"].items():  # type: ignore[union-attr]
        print(f"  {key}={value}")
    print("Schedule:")
    for weekday, hour, minute in SCHEDULE:
        print(f"  {WEEKDAY_NAMES[weekday]} {hour:02d}:{minute:02d}")


def install(args: argparse.Namespace) -> int:
    dry_run = bool(args.dry_run or not args.apply)

    repo = validate_repo(args.repo)
    home = Path.home()
    program_script = script_path()
    plist = plist_path()
    log = log_path()
    payload = build_plist(repo, program_script, home, log)
    rendered = plistlib.dumps(payload, fmt=plistlib.FMT_XML, sort_keys=False)

    existing = inspect_existing(plist, payload)
    print_summary(repo, program_script, plist, log, payload)

    if dry_run:
        if existing is None:
            print("Would install the LaunchAgent plist.")
            print("Would bootstrap it if unloaded.")
        else:
            print("The installed plist already matches; it would be left unchanged.")
        print("Dry run: no files were written and launchctl was not called.")
        return 0

    plist.parent.mkdir(parents=True, exist_ok=True)
    log.parent.mkdir(parents=True, exist_ok=True)
    if existing is None:
        write_plist(plist, rendered)
        print(f"Installed plist: {plist}")
    elif existing == rendered:
        print(f"Plist already current: {plist}")
    else:
        print(f"Plist already current (equivalent plist left in place): {plist}")

    uid = os.getuid()
    domain = f"gui/{uid}"
    probe = run_launchctl(["print", f"{domain}/{LABEL}"])
    if probe.returncode == 0:
        print(f"LaunchAgent already loaded in {domain}; left running unchanged.")
        return 0

    bootstrap = run_launchctl(["bootstrap", domain, str(plist)])
    if bootstrap.returncode != 0:
        raise InstallerError(
            f"launchctl bootstrap {domain} failed: {launchctl_error(bootstrap)}"
        )
    print(f"Bootstrapped {LABEL} in {domain}.")
    return 0


def make_parser() -> argparse.ArgumentParser:
    parser = argparse.ArgumentParser(
        description=f"Install the {LABEL} LaunchAgent for autopublish.py."
    )
    parser.add_argument(
        "--repo",
        required=True,
        help="absolute path to the autopublish git checkout",
    )
    parser.add_argument(
        "--apply",
        action="store_true",
        help="write the plist and bootstrap the LaunchAgent if it is unloaded",
    )
    parser.add_argument(
        "--dry-run",
        action="store_true",
        help="print the installation summary without changing anything",
    )
    return parser


def main(argv: Optional[Sequence[str]] = None) -> int:
    args = make_parser().parse_args(argv)
    try:
        return install(args)
    except InstallerError as exc:
        print(f"error: {exc}", file=sys.stderr)
        return 1
    except OSError as exc:
        print(f"error: {exc}", file=sys.stderr)
        return 1


if __name__ == "__main__":
    raise SystemExit(main())
