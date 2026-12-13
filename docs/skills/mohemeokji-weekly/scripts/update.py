#!/usr/bin/env python3
"""Run the weekly compiler from a checkout, with a resumable private workspace."""
import argparse
import datetime as dt
import fcntl
import hashlib
import json
import os
from pathlib import Path
import shutil
import subprocess
import sys
import tempfile
from zoneinfo import ZoneInfo

SKILL = Path(__file__).resolve().parents[1]
BERLIN = ZoneInfo("Europe/Berlin")
USDA_SHA = "b80817294b8850530aaedf2e515c02593b1824f763a0ff356e5c2081643e6fd0"


def checkout(explicit):
    candidates = [Path(explicit)] if explicit else [Path.cwd(), SKILL.parents[2]]
    if not explicit:
        configured = os.environ.get("MOHEMEOKJI_CHECKOUT")
        if configured:
            candidates.insert(0, Path(configured))
        canonical = Path.home() / "Desktop/DEVProject/choi01.com"
        if canonical.is_dir():
            paths = subprocess.check_output(["git", "-C", str(canonical), "worktree", "list", "--porcelain"], text=True)
            candidates.extend(Path(line[9:]) for line in paths.splitlines() if line.startswith("worktree "))
    for candidate in candidates:
        if ((candidate / "scripts/dortmund-week.mjs").is_file()
                and (candidate / "data/mohemeokji/dortmund-recipes.json").is_file()
                and (candidate / "docs/skills/mohemeokji-weekly/SKILL.md").is_file()
                and (candidate / "docs/skills/mohemeokji-weekly/SKILL.md").read_bytes() == (SKILL / "SKILL.md").read_bytes()):
            return candidate.resolve()
    raise SystemExit("Matching choi01.com checkout unavailable. Specify --repo PATH.")


def digest(path):
    with path.open('rb') as stream:
        return hashlib.file_digest(stream, "sha256").hexdigest()


def usda_archive(base, explicit):
    if explicit:
        path = Path(explicit).resolve(strict=True)
        if digest(path) != USDA_SHA:
            raise SystemExit("Unexpected USDA archive hash")
        return path
    for path in sorted(base.glob("*/*/choi-sr-legacy.zip")):
        if path.is_file() and digest(path) == USDA_SHA:
            return path
    return None


def reusable_input(directory, today):
    """Retry a failed source check without collecting the same flyers again."""
    receipts = sorted(directory.glob("last-*.json"), reverse=True)
    for receipt in receipts:
        try:
            last = json.loads(receipt.read_text())
            candidate = (directory / last["run"]).resolve()
            if not candidate.is_relative_to(directory.resolve()):
                continue
            report = candidate / "report.json"
            if digest(report) != last["hash"]:
                continue
            result = json.loads(report.read_text())
            inputs = candidate / "input"
            if result["week"] != directory.name:
                continue
            if (digest(inputs / f"supermarket_food_offers_{directory.name}.csv") != result["hashes"]["csv"]
                    or digest(inputs / "coverage.csv") != result["hashes"]["coverage"]):
                continue
            same_day = receipt.stem == f"last-{today}"
            if same_day and last["code"] == 0:
                return report, None
            if same_day or result["complete"]:
                return None, inputs
            break
        except (OSError, ValueError, KeyError, TypeError):
            continue
    return None, None


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--repo")
    parser.add_argument("--week-start", type=dt.date.fromisoformat)
    parser.add_argument("--input", type=Path)
    parser.add_argument("--source-export", type=Path)
    parser.add_argument("--usda", default=os.environ.get("USDA_ZIP"))
    parser.add_argument("--check", action="store_true", help="Resolve inputs without starting collection")
    parser.add_argument("--refresh", action="store_true", help="Recollect after a completed same-day run")
    args = parser.parse_args()
    today = dt.datetime.now(BERLIN).date()
    monday = args.week_start or today + dt.timedelta(days=7-today.weekday())
    if monday.weekday() != 0:
        parser.error("--week-start must be a Monday")
    repo = checkout(args.repo)
    common = subprocess.check_output(["git", "rev-parse", "--path-format=absolute", "--git-common-dir"],
                                     cwd=repo, text=True).strip()
    canonical = Path(common).resolve().parent
    base = canonical / ".omo/mohemeokji"
    directory = base / monday.isoformat()
    if not directory.resolve().is_relative_to(canonical) or directory.resolve().is_relative_to(canonical / 'public'):
        raise SystemExit("Unsafe private output path")
    subprocess.run(["git", "check-ignore", "-q", str(directory / "run/check")], cwd=canonical, check=True)
    archive = usda_archive(base, args.usda)
    if args.input:
        for name in [f"supermarket_food_offers_{monday}.csv", "coverage.csv"]:
            if not (args.input/name).is_file():
                parser.error(f"Missing input: {args.input/name}")
    mode = "input" if args.input else "aside"
    print(json.dumps({"checkout": str(repo), "week": str(monday), "mode": mode,
                      "usda": bool(archive), "source": "export" if args.source_export else "live",
                      "aside": bool(shutil.which("aside")), "jsdom": (repo/"node_modules/jsdom").is_dir()}), flush=True)
    if args.check:
        return 0
    if not (repo/"node_modules/jsdom").is_dir():
        raise SystemExit("Run npm ci in the selected checkout first")
    directory.mkdir(mode=0o700, parents=True, exist_ok=True)
    with (directory / "weekly.lock").open("a") as lock:
        try:
            fcntl.flock(lock, fcntl.LOCK_EX | fcntl.LOCK_NB)
        except BlockingIOError:
            raise SystemExit("An update for this week is already running")
        receipt = directory / f"last-{today}.json"
        automatic = not (args.input or args.source_export)
        if not args.refresh and not args.input:
            previous, retry = reusable_input(directory, today)
            if previous and not args.source_export:
                print("Same-day result:", previous, flush=True)
                return 0
            args.input = retry or (previous.parent / "input" if previous else None)
            if args.input:
                print("Retrying with verified CSVs:", args.input, flush=True)
        name = Path(tempfile.mkdtemp(dir=directory, prefix="update-")).name
        output = directory/name/"candidate"
        command = ["node", "scripts/dortmund-week.mjs", "--week-start", str(monday), "--output", str(output)]
        command.extend(["--input", str(args.input.resolve(strict=True))] if args.input else ["--aside"])
        if args.source_export:
            command.extend(["--source-export", str(args.source_export.resolve(strict=True))])
        if not args.source_export:
            # Only the owner's locally preserved, hash-checked recipe-full export is eligible.
            backup = canonical.parent / "02ontology/.omc/artifacts"
            for summary in sorted(backup.glob("mohemeokji-weekly-*/discovery-summary.json"), reverse=True):
                try:
                    record = json.loads(summary.read_text())
                    source = summary.parent / "recipe-candidates.json"
                    if (record.get("database") == "onto_personal" and record.get("tenant") == "recipe-full"
                            and record.get("readOnly") is True and not source.is_symlink()
                            and source.resolve().is_relative_to(backup.resolve())
                            and digest(source) == record.get("reportSha256")):
                        command.extend(["--fallback-export", str(source)])
                        break
                except (ValueError, OSError):
                    continue
        if archive:
            command.extend(["--usda", str(archive)])
        env = os.environ.copy()
        if Path("/opt/homebrew/lib/libpango-1.0.dylib").exists():
            env.setdefault("DYLD_FALLBACK_LIBRARY_PATH", "/opt/homebrew/lib")
        result = subprocess.run(command, cwd=repo, env=env)
        report = output/"report.json"
        if automatic and result.returncode in (0, 2) and report.is_file():
            temp = receipt.with_suffix(".tmp")
            temp.write_text(json.dumps({"run":str(output.relative_to(directory)), "hash":digest(report),
                                        "code":result.returncode}))
            temp.replace(receipt)
        return result.returncode


if __name__ == "__main__":
    sys.exit(main())
