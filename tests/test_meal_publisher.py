"""Offline publication policy checks. No pushes, host calls or notifications."""

from datetime import datetime
import hashlib
import json
from pathlib import Path
import sys
from types import SimpleNamespace
from unittest.mock import patch
import pytest

sys.path.insert(
    0,
    str(Path(__file__).resolve().parents[1] / "docs/skills/mohemeokji-weekly/scripts"),
)
import autopublish as pilot
import shipping
import live
import stage

WEEK = "2026-12-21"
SID = "b" * 64


def test_same_week_across_sunday_and_monday():
    for d in (20, 21):
        assert pilot._week(None, datetime(2026, 12, d, 12, tzinfo=pilot.BERLIN)) == WEEK
    assert not pilot.due(datetime(2026, 12, 19, 16, 5, tzinfo=pilot.BERLIN))


def test_verified_partial_and_forged_receipt(tmp_path):
    p = tmp_path / "candidate"
    p.mkdir()
    report = {
        "week": WEEK,
        "collector": "aside",
        "status": "incomplete",
        "ontology": {"mode": "live", "status": "matched"},
        "photos": {"failed": 0, "pending": 0},
        "stores": {
            "Netto": {"menus": 33, "gaps": []},
            "Lidl": {"menus": 18, "gaps": ["금 저녁"]},
        },
    }
    assert pilot._good(report)
    assert not pilot._good(dict(report, collector="deepseek-backup"))
    assert not pilot._good(dict(report, photos={"failed": 0, "pending": 1}))
    assert not pilot._good(dict(report, ontology={"mode": "export"}))
    assert not pilot._good(
        dict(report, stores={"shop": {"menus": 35, "gaps": ["월 점심"]}})
    )
    f = p / "report.json"
    f.write_text(json.dumps(report))
    r = tmp_path / "last-2026-12-20.json"
    r.write_text(
        json.dumps(
            dict(run=p.name, hash=hashlib.sha256(f.read_bytes()).hexdigest(), code=2)
        )
    )
    assert pilot._receipt(r, tmp_path, WEEK) == p
    f.write_text("{}")
    with pytest.raises(pilot.E):
        pilot._receipt(r, tmp_path, WEEK)


def test_release_cannot_ship_arbitrary_code():
    prefix = "public/mohemeokji/"
    assert shipping._allowed(prefix + "data/current.json", WEEK, SID)
    assert shipping._allowed(
        prefix + f"data/snapshots/{WEEK}/{SID}/manifest.json", WEEK, SID
    )
    for name in [
        "scripts/update.py",
        ".env",
        "public/offers/passwords.csv",
        prefix + "meal-studio.js",
        prefix + f"data/snapshots/{WEEK}/{SID}/../../bad.json",
        prefix + "menu-2026-12-14.html",
    ]:
        assert not shipping._allowed(name, WEEK, SID)
    assert stage._scripts('<a onclick="f()">link</a>')[1]
    assert stage._scripts('<a href="javascript:alert(1)">link</a>')[1]


def test_pending_and_failed_checks():
    def checks(state, bucket, status):
        return SimpleNamespace(
            returncode=status,
            stdout=json.dumps(
                [dict(name="Cloudflare Pages", state=state, bucket=bucket)]
            ),
            stderr="",
        )

    with (
        patch.object(
            shipping,
            "_gh",
            side_effect=[
                checks("IN_PROGRESS", "pending", 8),
                checks("SUCCESS", "pass", 0),
            ],
        ),
        patch.object(shipping.time, "sleep"),
    ):
        assert shipping._wait_cloudflare(None, 1) == ["Cloudflare Pages"]
    with (
        patch.object(shipping, "_gh", return_value=checks("FAILURE", "fail", 1)),
        pytest.raises(RuntimeError),
    ):
        shipping._wait_cloudflare(None, 1)


def test_rollback_requires_three_consecutive_confirmations(tmp_path):
    mismatch = (SID, ("index.html",))
    with (
        patch.object(
            live,
            "_poll",
            side_effect=[
                mismatch,
                TimeoutError(),
                mismatch,
                None,
                mismatch,
                mismatch,
                mismatch,
            ],
        ) as poll,
        patch.object(live.time, "sleep"),
        pytest.raises(ValueError),
    ):
        live.verify(tmp_path, WEEK, SID)
    assert poll.call_count == 7
    with (
        patch.object(shipping, "_remote_main", return_value="newer"),
        patch.object(shipping, "_git") as git,
    ):
        assert (
            shipping._rollback(None, WEEK, "own", "base", 1, lambda *a, **k: None)
            is None
        )
        git.assert_not_called()


def test_no_automatic_same_week_correction(tmp_path):
    wd = tmp_path / "week"
    wd.mkdir()
    week = pilot._week(None, datetime.now(pilot.BERLIN))
    (wd / "autopublish.json").write_text(
        json.dumps({"week": week, "snapshotId": SID, "status": "success", "pr": 54})
    )

    def setup(cmd, *args, **kw):
        clone = Path(cmd[-1])
        data = clone / "public/mohemeokji/data"
        data.mkdir(parents=True)
        (data / "current.json").write_text(
            json.dumps(
                {"weekStart": week, "snapshotId": SID, "manifestPath": "manifest.json"}
            )
        )
        (data / "manifest.json").write_text("{}")

    with (
        patch.object(pilot, "_week_dir", return_value=wd),
        patch.object(pilot, "_run", side_effect=setup),
        patch.object(pilot, "_clone_ok"),
        patch.object(pilot, "_live_ok") as verify,
        patch.object(pilot, "_notice"),
        patch.object(shipping, "ship") as publish,
    ):
        assert pilot.main(["--repo", str(tmp_path)]) == 0
        verify.assert_called_once()
        publish.assert_not_called()
        assert json.loads((wd / "autopublish.json").read_text())["pr"] == 54


def test_roll_back_exact_own_tree_without_touching_other_changes(tmp_path):
    import subprocess

    def git(*args):
        return subprocess.check_output(["git", *args], cwd=tmp_path, text=True).strip()

    git("init", "-q", "--initial-branch=main")
    git("config", "user.name", "Local test")
    git("config", "user.email", "local@example.invalid")
    git("config", "commit.gpgsign", "false")
    f = tmp_path / "current.json"
    f.write_text("old")
    git("add", "current.json")
    git("commit", "-qm", "base")
    base = git("rev-parse", "HEAD")
    f.write_text("new")
    git("commit", "-qam", "data")
    merge = git("rev-parse", "HEAD")
    original = shipping._git

    def local_only(repo, *args, **kw):
        if args[0] == "push":
            return None
        return original(repo, *args, **kw)

    with (
        patch.object(shipping, "_remote_main", return_value=merge),
        patch.object(shipping, "_git", side_effect=local_only),
        patch.object(shipping, "_create_pr", return_value=(2, "local")),
        patch.object(shipping, "_gh"),
        patch.object(shipping, "_wait_cloudflare"),
        patch.object(
            shipping, "_fetch_main", side_effect=lambda r: git("rev-parse", "HEAD")
        ),
    ):
        assert (
            shipping._rollback(tmp_path, WEEK, merge, base, 1, lambda *a, **kw: None)[
                "pr"
            ]
            == 2
        )
        assert git("rev-parse", "HEAD^{tree}") == git("rev-parse", base + "^{tree}")
        assert f.read_text() == "old"
