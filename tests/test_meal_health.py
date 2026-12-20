import hashlib
import importlib.util
import json
from pathlib import Path

_spec = importlib.util.spec_from_file_location(
    "health",
    Path(__file__).resolve().parents[1]
    / "docs/skills/mohemeokji-weekly/scripts/health.py",
)
health = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(health)
SID, WEEK = "a" * 64, "2026-12-14"
PATH = f"snapshots/{WEEK}/{SID}/manifest.json"
OK_RUNTIME = lambda: {"ok": True, "node": "v20.0.0"}


def _manifest(postcode="44369"):
    raw = json.dumps(
        {
            "snapshotId": SID,
            "weekStart": WEEK,
            "locations": [
                {
                    "postcode": postcode,
                    "store": "Netto",
                    "branch": "Haupt",
                    "branchId": "branch-1",
                }
            ],
        }
    ).encode()
    return raw, hashlib.sha256(raw).hexdigest()


def _run(week=WEEK, hash_=None, path=PATH, runtime=OK_RUNTIME, postcode="44369"):
    raw, sha = _manifest(postcode)
    ptr = json.dumps(
        {
            "snapshotId": SID,
            "weekStart": WEEK,
            "manifestSha256": hash_ or sha,
            "manifestPath": path,
        }
    ).encode()
    urls = []

    def fetch(url):
        urls.append(url)
        return ptr if url == health.CURRENT_URL else raw

    return health.probe(week, fetch=fetch, runtime=runtime), urls


def test_good():
    res, urls = _run()
    assert res["ok"] and res["codes"] == [] and len(urls) == 2


def test_stale():
    res, _ = _run(week="2026-12-21")
    assert res["codes"] == ["stale"]


def test_bad_hash():
    res, _ = _run(hash_="b" * 64)
    assert res["codes"] == ["manifest-integrity"]


def test_wrong_postcode():
    res, _ = _run(postcode="44368")
    assert res["codes"] == ["manifest-integrity"]


def test_path_traversal():
    res, urls = _run(path=f"snapshots/{WEEK}/../../manifest.json")
    assert res["codes"] == ["pointer-failure"] and len(urls) == 1


def test_node_missing():
    res, _ = _run(runtime=lambda: {"ok": False, "codes": ["node-missing"]})
    assert res["codes"] == ["node-missing"]


def test_ssh_unavailable():
    res, _ = _run(runtime=lambda: None)
    assert res["codes"] == ["ssh-unavailable"]
