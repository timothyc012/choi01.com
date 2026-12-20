"""Opt-in, fixed-target repair for the mohemeokji runtime node dependency."""

import json
import subprocess
import sys
from pathlib import Path

import health

APPLY = 'bash "$HOME/.local/state/02ontology/meal-node-20261220/study.sh" --apply'
CHECK = r"""set -eu
d="$HOME/.local/state/02ontology"; p=02ontology-personal-q6; s=study-mcp
cd "$d"
ids=$(docker ps -q --filter "label=com.docker.compose.project=$p" --filter "label=com.docker.compose.service=$s")
[ "$(printf '%s\n' "$ids" | grep -c '^[0-9a-f]')" -eq 1 ]; id=$ids
lab() { docker inspect -f "{{index .Config.Labels \"$1\"}}" "$id"; }
[ "$(docker inspect -f '{{.State.Running}}' "$id")" = true ]
[ "$(lab com.docker.compose.project)" = "$p" ]
[ "$(lab com.docker.compose.service)" = "$s" ]
w=$(lab com.docker.compose.project.working_dir)
case "$w" in "$d"/services-deploy-*) ;; *) exit 1;; esac
case "${w##*/services-deploy-}" in ''|*[!0-9a-f]*) exit 1;; esac
[ "$(cd "$w" 2>/dev/null && pwd -P)" = "$w" ]
c=$(lab com.docker.compose.project.config_files)
case "$c" in "$w"/*) ;; *) exit 1;; esac
case "$c" in *,*) exit 1;; esac
[ -f "$c" ] && [ ! -L "$c" ]
[ "$(realpath "$c")" = "$c" ]
h=$(cd "$w" && docker compose -p "$p" -f "$c" config --hash study-mcp)
set -- $h
case "$#" in 1) h=$1;; 2) [ "$1" = "$s" ]; h=$2;; *) exit 1;; esac
r=$(lab com.docker.compose.config-hash)
[ "$h" = "$r" ]
case "$h" in ""|*[!0-9a-f]*) exit 1;; esac
[ "${#h}" -eq 64 ]
"""


def _opt_in():
    p = Path.home() / ".config/mohemeokji/enable-node-repair"
    try:
        return health._owned(p, True) and p.read_bytes().strip() == b"study-mcp"
    except OSError:
        return False


def _ssh(host, user, known, remote, timeout):
    args = [
        "ssh",
        "-F",
        "/dev/null",
        "-o",
        "BatchMode=yes",
        "-o",
        "StrictHostKeyChecking=yes",
        "-o",
        "ConnectTimeout=6",
        "-o",
        f"UserKnownHostsFile={known}",
        "-o",
        "GlobalKnownHostsFile=/dev/null",
        f"{user}@{host}",
        remote,
    ]
    try:
        done = subprocess.run(
            args,
            stdin=subprocess.DEVNULL,
            capture_output=True,
            text=True,
            timeout=timeout,
            shell=False,
            check=False,
        )
    except (OSError, subprocess.SubprocessError):
        return False
    return done.returncode == 0


def ensure_runtime():
    first = health.check_runtime()
    if not (
        isinstance(first, dict)
        and first.get("ok") is False
        and first.get("codes") == ["node-missing"]
    ):
        return first
    if not _opt_in():
        return first
    try:
        host, user, known = health._config()
    except (OSError, ValueError):
        return health.check_runtime()
    ok = _ssh(host, user, known, CHECK, 20)
    if ok:
        ok = _ssh(host, user, known, APPLY, 180)
    final = health.check_runtime()
    if not ok and isinstance(final, dict):
        final = dict(final, ok=False)
        if not final.get("codes"):
            final["codes"] = ["node-repair-failed"]
    return final


def main(argv=None):
    res = ensure_runtime()
    print(json.dumps(res, ensure_ascii=False))
    return 0 if isinstance(res, dict) and res.get("ok") is True else 1


if __name__ == "__main__":
    sys.exit(main())
