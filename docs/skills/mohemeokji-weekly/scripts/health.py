"""Read-only weekly dependency health gate for mohemeokji."""

import argparse
import datetime as dt
import hashlib
import json
import os
import re
import stat
import subprocess
import sys
from pathlib import Path
from urllib.request import Request, urlopen
from zoneinfo import ZoneInfo

BASE = "https://choi01.com/mohemeokji/data/"
CURRENT_URL = BASE + "current.json"
HEX = re.compile(r"^[0-9a-f]{64}$")
DATE = re.compile(r"^\d{4}-\d{2}-\d{2}$")
PATH = re.compile(r"^snapshots/(\d{4}-\d{2}-\d{2})/([0-9a-f]{64})/manifest\.json$")
HOST = re.compile(
    r"^(?=.{1,253}$)[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?(?:\.[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?)*$"
)
USER = re.compile(r"^[a-z_][a-z0-9_-]{0,31}$")
VER = re.compile(r"^v?\d+\.\d+\.\d+(?:[-+][0-9A-Za-z.-]+)?$")
STALE = {"stale", "expired", "outdated", "old", "superseded"}


def fetch_url(url):
    req = Request(
        url, headers={"Cache-Control": "no-store", "User-Agent": "mohemeokji-health/1"}
    )
    with urlopen(req, timeout=10) as res:
        raw = res.read(2_000_001)
    if len(raw) > 2_000_000:
        raise ValueError("large")
    return raw


def _json(raw):
    if isinstance(raw, (bytes, bytearray)):
        raw = bytes(raw).decode("utf-8")
    obj = (
        raw
        if isinstance(raw, dict)
        else json.loads(raw)
        if isinstance(raw, str)
        else None
    )
    if not isinstance(obj, dict):
        raise ValueError("json")
    return obj


def _date(v):
    try:
        return (
            isinstance(v, str)
            and bool(DATE.fullmatch(v))
            and dt.date.fromisoformat(v).isoformat() == v
        )
    except ValueError:
        return False


def _hex(v):
    return isinstance(v, str) and bool(HEX.fullmatch(v))


def _digest(raw):
    return (
        hashlib.sha256(raw.encode() if isinstance(raw, str) else bytes(raw)).hexdigest()
        if isinstance(raw, (str, bytes, bytearray))
        else None
    )


def _pointer(raw):
    p = _json(raw)
    sid, sha, week, path = (
        p.get(k) for k in ("snapshotId", "manifestSha256", "weekStart", "manifestPath")
    )
    m = PATH.fullmatch(path) if isinstance(path, str) else None
    if not (
        _hex(sid)
        and _hex(sha)
        and _date(week)
        and m
        and m.group(1) == week
        and m.group(2) == sid
    ):
        raise ValueError("pointer")
    return p, sid, sha, week, BASE + path


def _stale(p, expected):
    s = p.get("status")
    return (
        p["weekStart"] != expected
        or p.get("stale") is True
        or (isinstance(s, str) and s.strip().lower() in STALE)
    )


def _manifest(raw, sid, sha, week):
    if _digest(raw) != sha:
        return False
    m = _json(raw)
    locs = m.get("locations")
    if (
        m.get("snapshotId") != sid
        or m.get("weekStart") != week
        or not isinstance(locs, list)
        or not locs
    ):
        return False
    return all(
        isinstance(x, dict)
        and x.get("postcode") == "44369"
        and all(isinstance(x.get(k), str) and x[k] for k in ("store", "branch"))
        and isinstance(x.get("branchId"), str)
        and x["branchId"].startswith("branch-")
        for x in locs
    )


def _owned(path, exact=False):
    st = os.lstat(path)
    return (
        stat.S_ISREG(st.st_mode)
        and st.st_uid == os.geteuid()
        and (stat.S_IMODE(st.st_mode) == 0o600 if exact else not st.st_mode & 0o022)
    )


def _config():
    base = Path.home() / ".config/mohemeokji"
    cfg, known = base / "meal-source.json", base / "known_hosts"
    if not (
        _owned(cfg, True)
        and _owned(known)
        and known.stat().st_size > 0
        and not any(c.isspace() or c in "\"'\\" for c in str(known))
    ):
        raise ValueError("config")
    data = json.loads(cfg.read_text(encoding="utf-8"))
    host, user = (
        (data.get("host"), data.get("sshUser"))
        if isinstance(data, dict)
        else (None, None)
    )
    allowed = {"host", "sshUser", "database", "container", "role"}
    if (
        not isinstance(data, dict)
        or set(data) - allowed
        or not {"host", "sshUser", "database"} <= set(data)
        or data.get("database") != "onto_personal"
    ):
        raise ValueError("config")
    if not (
        isinstance(host, str)
        and HOST.fullmatch(host)
        and isinstance(user, str)
        and USER.fullmatch(user)
    ):
        raise ValueError("config")
    return host, user, known


def check_runtime():
    try:
        host, user, known = _config()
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
            "docker",
            "exec",
            "02ontology-personal-q6-study-mcp-1",
            "node",
            "--version",
        ]
        done = subprocess.run(
            args,
            stdin=subprocess.DEVNULL,
            capture_output=True,
            text=True,
            timeout=10,
            shell=False,
            check=False,
        )
    except (OSError, ValueError, subprocess.SubprocessError):
        return {"ok": False, "codes": ["ssh-unavailable"]}
    out = (getattr(done, "stdout", "") or "").strip()
    if done.returncode == 0:
        return (
            {"ok": True, "codes": [], "node": out}
            if VER.fullmatch(out)
            else {"ok": False, "codes": ["node-missing"]}
        )
    err = (getattr(done, "stderr", "") or "").lower()
    if done.returncode == 255 or any(
        x in err
        for x in (
            "ssh:",
            "permission denied",
            "connection refused",
            "connection timed out",
            "could not resolve",
            "host key",
        )
    ):
        return {"ok": False, "codes": ["ssh-unavailable"]}
    return {"ok": False, "codes": ["node-missing"]}


def _runtime(res):
    if isinstance(res, dict):
        if res.get("ok") is True:
            return [], res.get("node")
        return list(res.get("codes") or ["ssh-unavailable"]), None
    if res is None:
        return ["ssh-unavailable"], None
    if res is True:
        return [], None
    if isinstance(res, str):
        return (
            ([], res.strip())
            if VER.fullmatch(res.strip())
            else (["ssh-unavailable"], None)
        )
    return ["ssh-unavailable"], None


def probe(expected_week, *, fetch=None, runtime=None):
    """Check pointer/manifest integrity and SSH/node dependencies; never runs an MCP query."""
    if not _date(expected_week):
        return {
            "ok": False,
            "weekStart": expected_week,
            "codes": ["invalid-week"],
            "checks": {"pointer": False, "manifest": False, "runtime": False},
            "node": None,
            "mcpQuery": "not-run",
        }
    fetch, runtime = fetch or fetch_url, runtime or check_runtime
    codes, ptr_ok, man_ok, node = [], False, False, None
    try:
        ptr, sid, sha, week, url = _pointer(fetch(CURRENT_URL))
        ptr_ok = True
    except Exception:
        codes.append("pointer-failure")
    if ptr_ok:
        if _stale(ptr, expected_week):
            codes.append("stale")
        try:
            man_ok = _manifest(fetch(url), sid, sha, week)
        except Exception:
            man_ok = False
        if not man_ok:
            codes.append("manifest-integrity")
    try:
        res = runtime()
    except Exception:
        res = False
    rcodes, node = _runtime(res)
    codes += [c for c in rcodes if c not in codes]
    return {
        "ok": not codes,
        "weekStart": expected_week,
        "codes": codes,
        "checks": {"pointer": ptr_ok, "manifest": man_ok, "runtime": not rcodes},
        "node": node,
        "mcpQuery": "not-run",
    }


def main(argv=None):
    ap = argparse.ArgumentParser(
        description="Read-only mohemeokji weekly dependency health gate"
    )
    ap.add_argument("--week-start")
    week = ap.parse_args(argv).week_start or (
        lambda d: (d - dt.timedelta(days=d.weekday())).isoformat()
    )(dt.datetime.now(ZoneInfo("Europe/Berlin")).date())
    result = probe(week)
    print(json.dumps(result, ensure_ascii=False))
    return 0 if result["ok"] else 1


if __name__ == "__main__":
    sys.exit(main())
