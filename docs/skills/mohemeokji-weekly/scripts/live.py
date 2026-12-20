import json
import subprocess
import time
from pathlib import Path

BASE = "https://choi01.com/mohemeokji/"
CURRENT = BASE + "data/current.json"


def _get(url):
    try:
        p = subprocess.run(
            ["curl", "-fsSL", "--compressed", "--max-time", "15", url],
            capture_output=True,
            timeout=20,
        )
    except (OSError, subprocess.TimeoutExpired, ValueError) as exc:
        raise TimeoutError("transport failure: " + url) from exc
    if p.returncode or not isinstance(p.stdout, (bytes, bytearray)):
        raise TimeoutError("transport failure: " + url)
    return bytes(p.stdout)


def _trusted(path):
    return (
        isinstance(path, str)
        and path.startswith("snapshots/")
        and not any(c in path for c in "\\\0")
        and all(p not in ("", ".", "..") for p in path.split("/"))
    )


def _load(path):
    try:
        return path.read_bytes()
    except (OSError, ValueError) as exc:
        raise TimeoutError("missing local file: " + str(path)) from exc


def _need(ok, what):
    if not ok:
        raise TimeoutError("ambiguous " + what)


def _json(raw, what):
    try:
        return json.loads(raw)
    except (TypeError, ValueError) as exc:
        raise TimeoutError("ambiguous " + what) from exc


def _poll(root, week, expected):
    raw = _get(CURRENT)
    current = _json(raw, "current.json")
    _need(isinstance(current, dict), "current.json")
    snapshot, start = current.get("snapshotId"), current.get("weekStart")
    _need(isinstance(snapshot, str) and isinstance(start, str), "current.json")
    if snapshot != expected or start != week:
        return None
    manifest_path = current.get("manifestPath")
    _need(_trusted(manifest_path), "manifest path")
    local_current_raw = _load(root / "data/current.json")
    local_current = _json(local_current_raw, "current.json")
    _need(
        isinstance(local_current, dict)
        and local_current.get("manifestPath") == manifest_path,
        "current.json",
    )
    manifest = _json(_load(root / "data" / manifest_path), "manifest")
    _need(
        isinstance(manifest, dict) and isinstance(manifest.get("locations"), list),
        "manifest",
    )
    locations = []
    for item in manifest["locations"]:
        path = item.get("path") if isinstance(item, dict) else None
        _need(_trusted(path), "location path")
        locations.append(path)
    names = ["data/current.json", "data/" + manifest_path]
    names += ["data/" + path for path in locations]
    targets = [(name, BASE + name) for name in names] + [
        ("meal-studio.js", BASE + "meal-studio.js"),
        ("meal-studio.css", BASE + "meal-studio.css"),
        ("index.html", BASE),
        ("menu-" + week + ".html", BASE + "menu-" + week),
    ]
    mismatched = []
    if raw != local_current_raw:
        mismatched.append("data/current.json")
    for name, url in targets[1:]:
        if _get(url) != _load(root / name):
            mismatched.append(name)
    return (snapshot, tuple(mismatched)) if mismatched else False


def verify(repo, week, expected_snapshot):
    if not isinstance(week, str) or not week or any(c in week for c in "/\\\0"):
        raise TimeoutError("ambiguous week")
    root = Path(repo) / "public" / "mohemeokji"
    deadline = time.monotonic() + 600
    last, count = None, 0
    while True:
        try:
            result = _poll(root, week, expected_snapshot)
        except TimeoutError:
            last, count = None, 0
        else:
            if result is False:
                try:
                    from mcp_probe import smoke

                    return {
                        "snapshotId": expected_snapshot,
                        "mcp": smoke(week, expected_snapshot),
                    }
                except ValueError as exc:
                    raise TimeoutError("mcp probe failed") from exc
            if result is None:
                last, count = None, 0
            else:
                last, count = result, count + 1 if result == last else 1
            if count >= 3:
                raise ValueError("published snapshot differs from local files")
        if time.monotonic() >= deadline:
            break
        time.sleep(10)
    raise TimeoutError("timed out waiting for published snapshot")
