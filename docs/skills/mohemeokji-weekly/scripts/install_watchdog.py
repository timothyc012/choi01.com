"""Install a per-user launchd recovery check. No credentials in the plist."""

import argparse
import os
from pathlib import Path
import plistlib
import subprocess
import sys

home = Path.home()
label = "com.choi01.mohemeokji.watchdog"
domain = f"gui/{os.getuid()}"
plist = home / "Library/LaunchAgents" / f"{label}.plist"
log = home / "Library/Logs" / f"{label}.log"
script = Path(__file__).resolve().with_name("update.py")
path = f"{home}/.local/bin:{home}/.opencode/bin:/opt/homebrew/bin:/usr/local/bin:/usr/bin:/bin:/usr/sbin:/sbin"

parser = argparse.ArgumentParser()
parser.add_argument("--repo", type=Path)
args = parser.parse_args()


def find_checkout(start):
    start = Path(start).resolve()
    for directory in (start, *start.parents):
        if (directory / "scripts/dortmund-week.mjs").is_file():
            return directory
    return None


if args.repo is not None:
    repo = args.repo.expanduser().resolve()
else:
    repo = find_checkout(Path.cwd()) or find_checkout(script.parent)

watch_args = [
    "/usr/bin/caffeinate",
    "-i",
    sys.executable,
    "-B",
    str(script),
    "--watchdog",
]
check_args = [sys.executable, "-B", str(script), "--check"]
if repo is not None:
    watch_args += ["--repo", str(repo)]
    check_args += ["--repo", str(repo)]

old_config = dict(
    Label=label,
    ProgramArguments=[sys.executable, "-B", str(script), "--watchdog"],
    EnvironmentVariables=dict(PATH=path, TZ="Europe/Berlin"),
    StartCalendarInterval=[dict(Weekday=0, Hour=h, Minute=5) for h in (10, 14, 18)],
    StandardOutPath=str(log),
    StandardErrorPath=str(log),
    Umask=0o077,
)
config = dict(
    old_config,
    ProgramArguments=watch_args,
    StartCalendarInterval=old_config["StartCalendarInterval"]
    + [dict(Weekday=6, Hour=16, Minute=5)],
)
data = plistlib.dumps(config)
old_data = plistlib.dumps(old_config)
plist.parent.mkdir(parents=True, exist_ok=True)


def is_loaded():
    return (
        subprocess.run(
            ["launchctl", "print", domain + "/" + label], capture_output=True
        ).returncode
        == 0
    )


def is_old_generated(raw):
    if raw == old_data:
        return True
    try:
        return plistlib.loads(raw) == old_config
    except Exception:
        return False


def backup_existing(raw):
    base = plist.with_name(plist.name + ".bak")
    n = 0
    while True:
        candidate = base if n == 0 else plist.with_name(f"{plist.name}.bak.{n}")
        try:
            fd = os.open(candidate, os.O_WRONLY | os.O_CREAT | os.O_EXCL, 0o600)
        except FileExistsError:
            n += 1
            continue
        try:
            with os.fdopen(fd, "wb") as f:
                f.write(raw)
        except BaseException:
            candidate.unlink(missing_ok=True)
            raise
        return candidate


existing = plist.read_bytes() if plist.exists() else None
migrate = existing is not None and existing != data
if migrate and not is_old_generated(existing):
    raise SystemExit(f"Existing configuration differs: {plist}")

subprocess.run(check_args, cwd=home, check=True, env=dict(os.environ, PATH=path))

if migrate:
    backup = backup_existing(existing)
    was_loaded = is_loaded()
    booted_out = False
    new_bootstrapped = False
    wrote_new = False
    try:
        if was_loaded:
            subprocess.run(["launchctl", "bootout", domain + "/" + label], check=True)
            booted_out = True
        wrote_new = True
        plist.write_bytes(data)
        subprocess.run(["launchctl", "bootstrap", domain, str(plist)], check=True)
        new_bootstrapped = True
    except BaseException:
        if new_bootstrapped or (wrote_new and was_loaded):
            subprocess.run(["launchctl", "bootout", domain + "/" + label], check=False)
        if wrote_new:
            plist.write_bytes(existing)
        if was_loaded and booted_out:
            subprocess.run(["launchctl", "bootstrap", domain, str(plist)], check=False)
        raise
else:
    if existing is None:
        plist.write_bytes(data)
    if not is_loaded():
        subprocess.run(["launchctl", "bootstrap", domain, str(plist)], check=True)
print(domain + "/" + label)

# Independent login and hourly monitor also catches an updater that never launched.
monitor = label + ".notice"
monitor_file = plist.with_name(monitor + ".plist")
settings = dict(
    Label=monitor,
    ProgramArguments=[sys.executable, "-B", str(script.with_name("notice.py"))],
    EnvironmentVariables=config["EnvironmentVariables"],
    StartInterval=3600,
    RunAtLoad=True,
    StandardOutPath=str(log),
    StandardErrorPath=str(log),
    Umask=0o077,
)
if not monitor_file.exists():
    monitor_file.write_bytes(plistlib.dumps(settings))
elif monitor_file.read_bytes() != plistlib.dumps(settings):
    raise SystemExit("Existing notice configuration differs")
if subprocess.run(
    ["launchctl", "print", domain + "/" + monitor], capture_output=True
).returncode:
    subprocess.run(["launchctl", "bootstrap", domain, str(monitor_file)], check=True)
print(domain + "/" + monitor)
