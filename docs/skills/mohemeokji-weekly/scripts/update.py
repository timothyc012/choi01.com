#!/usr/bin/env python3
"""Run the weekly compiler from a checkout, with a resumable private workspace."""

import argparse
import backup
import notice
import health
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


def checkout(explicit, watchdog=False):
    if explicit:
        candidates = [Path(explicit)]
    else:
        candidates = []
        configured = os.environ.get("MOHEMEOKJI_CHECKOUT")
        if configured:
            candidates.append(Path(configured))
        canonical = Path.home() / "Desktop/DEVProject/choi01.com"
        if watchdog:
            candidates.append(canonical)
        else:
            candidates.append(Path.cwd())
            candidates.append(SKILL.parents[2])
            if canonical.is_dir():
                paths = subprocess.check_output(
                    ["git", "-C", str(canonical), "worktree", "list", "--porcelain"],
                    text=True,
                )
                candidates.extend(
                    Path(line[9:])
                    for line in paths.splitlines()
                    if line.startswith("worktree ")
                )
    for candidate in candidates:
        if (
            (candidate / "scripts/dortmund-week.mjs").is_file()
            and (candidate / "data/mohemeokji/dortmund-recipes.json").is_file()
            and (candidate / "docs/skills/mohemeokji-weekly/SKILL.md").is_file()
            and (candidate / "docs/skills/mohemeokji-weekly/SKILL.md").read_bytes()
            == (SKILL / "SKILL.md").read_bytes()
        ):
            return candidate.resolve()
    raise SystemExit("Matching choi01.com checkout unavailable. Specify --repo PATH.")


def digest(path):
    with path.open("rb") as stream:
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


def source_review_required(summary):
    try:
        return "source-review-required" in json.dumps(summary, ensure_ascii=False)
    except (TypeError, ValueError):
        return False


def retry_needed(summary):
    ontology = summary.get("ontology") or {}
    photos = summary.get("photos") or {}
    return (
        not summary.get("complete", False)
        or ontology.get("mode") != "live"
        or ontology.get("status") == "source-unavailable"
        or bool(photos.get("failed"))
        or source_review_required(summary)
    )


def report_rank(summary):
    stores = summary.get("stores") or {}
    try:
        filled = sum(max(0, 21 - len(store["gaps"])) for store in stores.values())
    except (AttributeError, KeyError, TypeError, ValueError):
        filled = 0
    try:
        menus = sum(int(store.get("menus", 0)) for store in stores.values())
    except (AttributeError, TypeError, ValueError):
        menus = 0
    return (
        summary.get("collector") != "deepseek-backup",
        summary.get("complete") is True,
        filled,
        (summary.get("ontology") or {}).get("mode") == "live",
        menus,
    )


def verified_receipt(directory, receipt):
    try:
        last = json.loads(receipt.read_text())
        candidate = (directory / last["run"]).resolve()
        if not candidate.is_relative_to(directory.resolve()):
            return None
        report = candidate / "report.json"
        if digest(report) != last["hash"]:
            return None
        summary = json.loads(report.read_text())
        if not isinstance(summary, dict) or summary.get("week") != directory.name:
            return None
        hashes = summary["hashes"]
        inputs = candidate / "input"
        page = candidate / "public/mohemeokji" / f"menu-{directory.name}.html"
        if (
            digest(page) != hashes["page"]
            or digest(inputs / f"supermarket_food_offers_{directory.name}.csv")
            != hashes["csv"]
            or digest(inputs / "coverage.csv") != hashes["coverage"]
        ):
            return None
        return last, summary, report
    except (OSError, ValueError, KeyError, TypeError):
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
            page = candidate / "public/mohemeokji" / f"menu-{directory.name}.html"
            if digest(page) != result["hashes"]["page"]:
                continue
            if "photos" in result:
                graph = candidate / "recipe-images.jsonld"
                if digest(graph) != result["photos"]["graphSha256"]:
                    continue
                for item in json.loads(graph.read_text())["@graph"]:
                    if (
                        digest(page.parent / "photos" / (item["recipeKey"] + ".jpg"))
                        != item["sha256"]
                    ):
                        raise ValueError("Photo changed")
            if result["week"] != directory.name:
                continue
            if (
                digest(inputs / f"supermarket_food_offers_{directory.name}.csv")
                != result["hashes"]["csv"]
                or digest(inputs / "coverage.csv") != result["hashes"]["coverage"]
            ):
                continue
            same_day = receipt.stem == f"last-{today}"
            if same_day and last["code"] == 0:
                return report, None
            if result.get("collector") == "deepseek-backup":
                continue
            if same_day:
                if retry_needed(result):
                    return None, inputs
                continue
            if result["complete"]:
                return None, inputs
            break
        except (OSError, ValueError, KeyError, TypeError):
            continue
    return None, None


def health_codes(result):
    if isinstance(result, dict):
        codes = result.get("codes")
    else:
        codes = getattr(result, "codes", None)
    return list(codes) if codes else []


def record_health(output, week):
    try:
        probe = health.probe(week)
    except Exception as exc:
        probe = {
            "week": week,
            "codes": ["health-probe-failed"],
            "error": type(exc).__name__,
        }
    codes = health_codes(probe)
    try:
        payload = json.dumps(probe, ensure_ascii=False, indent=2)
    except (TypeError, ValueError):
        probe = {"week": week, "codes": ["health-probe-failed"]}
        payload = json.dumps(probe, ensure_ascii=False, indent=2)
    try:
        (output / "health.json").write_text(payload)
    except OSError:
        pass
    return codes or health_codes(probe)


def health_text(codes):
    return f"의존성 경고 {len(codes)}건 · 상태 확인 필요"


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--repo")
    parser.add_argument("--archive", type=Path)
    parser.add_argument(
        "--aside-session", help="Recover an already collected local session"
    )
    parser.add_argument(
        "--watchdog", action="store_true", help="Recover a missed Sunday only"
    )
    parser.add_argument("--photo-limit", type=int, choices=range(11), default=2)
    parser.add_argument("--week-start", type=dt.date.fromisoformat)
    parser.add_argument("--input", type=Path)
    parser.add_argument("--source-export", type=Path)
    parser.add_argument("--usda", default=os.environ.get("USDA_ZIP"))
    parser.add_argument(
        "--check",
        action="store_true",
        help="Resolve inputs without starting collection",
    )
    parser.add_argument(
        "--refresh",
        action="store_true",
        help="Recollect after a completed same-day run",
    )
    args = parser.parse_args()
    now = dt.datetime.now(BERLIN)
    today = now.date()
    if args.watchdog:
        if today.weekday() == 5:
            if now.hour != 16 or now.minute < 5:
                return 0
        elif today.weekday() == 6:
            if now.hour not in (10, 14, 18):
                return 0
        else:
            return 0
    monday = args.week_start or today + dt.timedelta(days=7 - today.weekday())
    if monday.weekday() != 0:
        parser.error("--week-start must be a Monday")
    repo = checkout(args.repo, args.watchdog)
    common = subprocess.check_output(
        ["git", "rev-parse", "--path-format=absolute", "--git-common-dir"],
        cwd=repo,
        text=True,
    ).strip()
    canonical = Path(common).resolve().parent
    base = canonical / ".omo/mohemeokji"
    directory = base / monday.isoformat()
    if not directory.resolve().is_relative_to(
        canonical
    ) or directory.resolve().is_relative_to(canonical / "public"):
        raise SystemExit("Unsafe private output path")
    subprocess.run(
        ["git", "check-ignore", "-q", str(directory / "run/check")],
        cwd=canonical,
        check=True,
    )
    archive = usda_archive(base, args.usda)
    if args.input:
        for name in [f"supermarket_food_offers_{monday}.csv", "coverage.csv"]:
            if not (args.input / name).is_file():
                parser.error(f"Missing input: {args.input / name}")
    mode = "input" if args.input else "aside"
    print(
        json.dumps(
            {
                "checkout": str(repo),
                "week": str(monday),
                "mode": mode,
                "usda": bool(archive),
                "source": "export" if args.source_export else "live",
                "aside": bool(shutil.which("aside")),
                "jsdom": (repo / "node_modules/jsdom").is_dir(),
            }
        ),
        flush=True,
    )
    if args.check:
        return 0
    if not (repo / "node_modules/jsdom").is_dir():
        raise SystemExit("Run npm ci in the selected checkout first")
    directory.mkdir(mode=0o700, parents=True, exist_ok=True)
    with (directory / "weekly.lock").open("a") as lock:
        try:
            fcntl.flock(lock, fcntl.LOCK_EX | fcntl.LOCK_NB)
        except BlockingIOError:
            print("An update for this week is already running", flush=True)
            return 0
        receipt = directory / f"last-{today}.json"
        automatic = not (args.input or args.source_export)
        if args.watchdog and args.refresh and today.weekday() == 5:
            existing = verified_receipt(directory, receipt)
            if (
                existing
                and existing[1].get("complete") is True
                and existing[1].get("collector") != "deepseek-backup"
            ):
                print("Saturday result already complete", flush=True)
                return 0
        if (
            not args.refresh
            and not args.input
            and not args.aside_session
            and not args.archive
        ):
            previous, retry = reusable_input(directory, today)
            if previous and not args.source_export:
                print("Same-day result:", previous, flush=True)
                return 0
            args.input = retry or (previous.parent / "input" if previous else None)
            if args.input:
                print("Retrying with verified CSVs:", args.input, flush=True)
        if args.watchdog:
            marker = directory / f"watchdog-{today}-{now.hour}"
            if marker.exists():
                return 0
            if args.input and receipt.exists():
                try:
                    prior = json.loads((args.input.parent / "report.json").read_text())
                except (OSError, ValueError):
                    prior = {}
                if now.hour == 14 and (
                    not prior.get("complete")
                    or prior.get("flyerAudit", {}).get("needsReview")
                ):
                    # Repeat the official collection only once after a partial morning.
                    args.input = None
                elif now.hour == 18 and retry_needed(prior):
                    print("Retrying unavailable sources", flush=True)
                else:
                    return 0
            marker.touch(exist_ok=False)
            print("Missed run recovery", monday, flush=True)
        if automatic and __name__ == "__main__":
            try:
                notice.emit(monday, "started", "주간 갱신 시작")
            except Exception:
                print("Start notice unavailable", flush=True)
        name = Path(tempfile.mkdtemp(dir=directory, prefix="update-")).name
        output = directory / name / "candidate"
        command = [
            "node",
            "scripts/dortmund-week.mjs",
            "--week-start",
            str(monday),
            "--output",
            str(output),
        ]
        command.extend(
            ["--input", str(args.input.resolve(strict=True))]
            if args.input
            else ["--aside"]
        )
        if (
            automatic
            and "--photo-limit" not in sys.argv
            and not any(a.startswith("--photo-limit=") for a in sys.argv)
        ):
            command.append("--batch-photos")
        if args.archive:
            if args.input or args.aside_session:
                parser.error("Choose one collection source")
            command.extend(["--archive", str(args.archive.resolve(strict=True))])
        if args.aside_session:
            if args.input:
                parser.error("Use --aside-session or --input, not both")
            command.extend(["--session", args.aside_session])
        if args.source_export:
            command.extend(
                ["--source-export", str(args.source_export.resolve(strict=True))]
            )
        if not args.source_export:
            # Only the owner's locally preserved, hash-checked recipe-full export is eligible.
            artifacts = canonical.parent / "02ontology/.omc/artifacts"
            for summary in sorted(
                artifacts.glob("mohemeokji-weekly-*/discovery-summary.json"),
                reverse=True,
            ):
                try:
                    record = json.loads(summary.read_text())
                    source = summary.parent / "recipe-candidates.json"
                    if (
                        record.get("database") == "onto_personal"
                        and record.get("tenant") == "recipe-full"
                        and record.get("readOnly") is True
                        and not source.is_symlink()
                        and source.resolve().is_relative_to(artifacts.resolve())
                        and digest(source) == record.get("reportSha256")
                    ):
                        command.extend(["--fallback-export", str(source)])
                        break
                except (ValueError, OSError):
                    continue
        if archive:
            command.extend(["--usda", str(archive)])
        env = os.environ.copy()
        profile = Path.home() / ".config/mohemeokji/meal-source.json"
        if (
            profile.is_file()
            and not profile.is_symlink()
            and profile.stat().st_uid == os.getuid()
            and not profile.stat().st_mode & 0o077
        ):
            if not profile.with_name("known_hosts").is_file():
                raise SystemExit("Missing personal host pins")
            env.setdefault("MOHEMEOKJI_RECIPE_SOURCE_CONFIG", str(profile))
        if Path("/opt/homebrew/lib/libpango-1.0.dylib").exists():
            env.setdefault("DYLD_FALLBACK_LIBRARY_PATH", "/opt/homebrew/lib")
        env["MEAL_PYTHON"] = sys.executable
        command.extend(["--photo-limit", str(args.photo_limit)])
        result = subprocess.run(command, cwd=repo, env=env)
        if (
            result.returncode not in (0, 2)
            and automatic
            and not args.input
            and not args.aside_session
            and not args.archive
            and not (output / "ontology.json").exists()
        ):
            print("Recovering flyer collection with", backup.MODEL, flush=True)
            rescue = directory / name / "backup-input"
            backup.recover(rescue, monday)
            output = directory / name / "backup-candidate"
            command[command.index("--output") + 1] = str(output)
            pos = command.index("--aside")
            command[pos : pos + 1] = ["--input", str(rescue), "--backup"]
            result = subprocess.run(command, cwd=repo, env=env)
        if automatic and __name__ == "__main__" and output.is_dir():
            current = (today - dt.timedelta(days=today.weekday())).isoformat()
            codes = record_health(output, current)
            if codes:
                try:
                    notice.emit(current, "dependency-warning", health_text(codes))
                except Exception:
                    print("Dependency warning notice unavailable", flush=True)
        report = output / "report.json"
        if automatic and report.is_file() and (args.watchdog or result.returncode == 2):
            summary = json.loads(report.read_text())
            counts = {
                k: [v["menus"], len(v["gaps"])] for k, v in summary["stores"].items()
            }
            try:
                note = backup.ask(
                    "No tools. In Korean, summarize the missing meal slots per store "
                    "and suggest a recovery order. Report only known counts. "
                    f"Week {monday}. [menus, missing slots]: {json.dumps(counts)}"
                )
                if not note:
                    raise ValueError("Empty backup review")
                (output / "backup-review.txt").write_text(backup.MODEL + "\n" + note)
            except (OSError, ValueError, subprocess.SubprocessError):
                print("Independent backup review unavailable", flush=True)
        result_code = result.returncode
        if automatic and result.returncode in (0, 2) and report.is_file():
            summary = json.loads(report.read_text())
            existing = verified_receipt(directory, receipt)
            if existing and report_rank(existing[1]) > report_rank(summary):
                print(
                    "Keeping better existing result:",
                    existing[0].get("run"),
                    flush=True,
                )
                report = existing[2]
                result_code = existing[0].get("code", 0)
            else:
                temp = receipt.with_suffix(".tmp")
                temp.write_text(
                    json.dumps(
                        {
                            "run": str(output.relative_to(directory)),
                            "hash": digest(report),
                            "code": result.returncode,
                        }
                    )
                )
                temp.replace(receipt)
        if automatic and report.is_file() and __name__ == "__main__":
            notice.report_result(
                monday,
                json.loads(report.read_text()),
                report.parent.name == "backup-candidate",
            )
        return result_code


if __name__ == "__main__":
    code = 1
    try:
        code = main()
    finally:
        if (
            code not in (0, 2)
            and "--check" not in sys.argv
            and "--input" not in sys.argv
        ):
            today = dt.datetime.now(BERLIN).date()
            notice.emit(
                today + dt.timedelta(days=7 - today.weekday()),
                "failed",
                "주간 실행 실패 · 공개 페이지 유지 · 갱신 로그 확인 필요",
            )
    sys.exit(code)
