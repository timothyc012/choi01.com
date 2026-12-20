import hashlib
import importlib.util
import json
import sys
import types
from pathlib import Path

import pytest

ROOT = Path(__file__).resolve().parents[1]
UPDATE = ROOT / "docs/skills/mohemeokji-weekly/scripts/update.py"


def load_update():
    for name in ("backup", "notice", "health"):
        sys.modules.setdefault(name, types.ModuleType(name))
    sys.modules["backup"].MODEL = "deepseek"
    spec = importlib.util.spec_from_file_location("meal_update_under_test", UPDATE)
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module


UPDATE_MODULE = load_update()


def sha(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()


def summary(collector="official", complete=True, gaps=(), menus=0, mode="live"):
    return {
        "collector": collector,
        "complete": complete,
        "ontology": {"mode": mode},
        "stores": {"a": {"menus": menus, "gaps": list(gaps)}},
    }


def test_report_rank_uses_covered_slots_and_ordering():
    rank = UPDATE_MODULE.report_rank
    backup = summary(collector="deepseek-backup", gaps=[], menus=1)
    assert rank(backup) < rank(summary(complete=False, gaps=[0] * 21, mode="stale"))
    assert rank(summary(complete=False)) < rank(summary())
    assert rank(summary(gaps=[0] * 3, menus=100)) < rank(summary(gaps=[], menus=0))
    assert rank(summary(mode="stale")) < rank(summary())
    assert rank(summary(menus=0)) < rank(summary(menus=1))
    two = {
        "collector": "official",
        "complete": True,
        "ontology": {"mode": "live"},
        "stores": {"a": {"menus": 0, "gaps": [0] * 4}, "b": {"menus": 0, "gaps": []}},
    }
    assert rank(two)[2] == 17 + 21


def test_same_day_code2_source_review_required_is_retried(tmp_path):
    u = UPDATE_MODULE
    today = "2026-12-20"
    directory = tmp_path / "2026-12-21"
    candidate = directory / "run1"
    inputs = candidate / "input"
    inputs.mkdir(parents=True)
    (candidate / "public/mohemeokji").mkdir(parents=True)
    page = candidate / "public/mohemeokji" / f"menu-{directory.name}.html"
    page.write_text("<html></html>")
    csv = inputs / f"supermarket_food_offers_{directory.name}.csv"
    coverage = inputs / "coverage.csv"
    csv.write_text("offers")
    coverage.write_text("coverage")
    report = candidate / "report.json"
    report.write_text(
        json.dumps(
            {
                "week": directory.name,
                "complete": True,
                "collector": "official",
                "ontology": {"mode": "live", "status": "source-review-required"},
                "stores": {},
                "hashes": {
                    "page": sha(page),
                    "csv": sha(csv),
                    "coverage": sha(coverage),
                },
            }
        )
    )
    (directory / f"last-{today}.json").write_text(
        json.dumps(
            {
                "run": "run1",
                "hash": sha(report),
                "code": 2,
            }
        )
    )
    assert u.reusable_input(directory, today) == (None, inputs)


def test_watchdog_checkout_only_uses_pinned_locations(tmp_path, monkeypatch):
    u = UPDATE_MODULE
    skill = tmp_path / "skill"
    skill.mkdir()
    (skill / "SKILL.md").write_text("matching skill\n")
    monkeypatch.setattr(u, "SKILL", skill)

    def make_checkout(path):
        (path / "scripts").mkdir(parents=True)
        (path / "data/mohemeokji").mkdir(parents=True)
        (path / "docs/skills/mohemeokji-weekly").mkdir(parents=True)
        (path / "scripts/dortmund-week.mjs").write_text("")
        (path / "data/mohemeokji/dortmund-recipes.json").write_text("{}")
        (path / "docs/skills/mohemeokji-weekly/SKILL.md").write_text("matching skill\n")
        return path

    cwd = make_checkout(tmp_path / "cwd")
    home = tmp_path / "home"
    home.mkdir()
    monkeypatch.chdir(cwd)
    monkeypatch.setenv("HOME", str(home))
    monkeypatch.delenv("MOHEMEOKJI_CHECKOUT", raising=False)
    with pytest.raises(SystemExit):
        u.checkout(None, watchdog=True)
    canonical = make_checkout(home / "Desktop/DEVProject/choi01.com")
    assert u.checkout(None, watchdog=True) == canonical.resolve()
