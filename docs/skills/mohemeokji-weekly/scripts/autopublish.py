import argparse
import fcntl
import hashlib
import json
import os
import stat
import subprocess
import sys
import tempfile
from datetime import date, datetime, timedelta, timezone
from pathlib import Path
from zoneinfo import ZoneInfo
import notice
import snapshot_input
import stage
import shipping
import live
import health
import visual
from qa import validate

URL = "https://github.com/timothyc012/choi01.com.git"
BERLIN = ZoneInfo("Europe/Berlin")
IDENTITY = (
    "scripts/lib/dortmund-week.mjs",
    "scripts/data/dortmund-week.html",
    "public/mohemeokji/meal-studio.js",
)


class E(Exception):
    pass


def _notice(week, kind, msg):
    if week:
        try:
            notice.emit(week + "-publish", kind, msg)
        except Exception:
            pass
    print(msg)


def _sha(raw):
    return hashlib.sha256(raw).hexdigest()


def _json(path):
    return json.loads(Path(path).read_text(encoding="utf-8"))


def _wdate(value):
    if not isinstance(value, str) or not value:
        return None
    try:
        return date.fromisoformat(value[:10])
    except ValueError:
        try:
            return (
                date.fromisocalendar(int(value[:4]), int(value[6:8]), 1)
                if len(value) >= 8 and value[4:6] == "-W"
                else None
            )
        except ValueError:
            return None


def due(now=None):
    now = (
        datetime.now(BERLIN)
        if now is None
        else (now if now.tzinfo else now.replace(tzinfo=BERLIN)).astimezone(BERLIN)
    )
    return (now.weekday() == 6 and now.hour >= 11) or now.weekday() == 0


def _week(value, now):
    if value:
        try:
            d = date.fromisoformat(value)
        except ValueError:
            raise E("주차 시작일 형식이 올바르지 않습니다.")
        if d.weekday() != 0:
            raise E("주차 시작일은 월요일이어야 합니다.")
        return d.isoformat()
    d = now.date()
    d = (
        d + timedelta(days=1)
        if now.weekday() == 6
        else d
        if now.weekday() == 0
        else d - timedelta(days=now.weekday())
    )
    return d.isoformat()


def _run(cmd, cwd=None, env=None):
    p = subprocess.run(
        cmd,
        cwd=str(cwd) if cwd else None,
        env=env,
        capture_output=True,
        text=True,
        timeout=1800,
    )
    if p.returncode:
        raise E("릴리스 작업이 실패했습니다. 세부 내용은 로컬에서 확인하세요.")
    return p.stdout


def _git(repo, *args):
    return _run(["git", "-C", str(repo), *args]).strip()


def _week_dir(repo, week):
    p = subprocess.run(
        [
            "git",
            "-C",
            str(repo),
            "rev-parse",
            "--path-format=absolute",
            "--git-common-dir",
        ],
        capture_output=True,
        text=True,
    )
    if p.returncode or not p.stdout.strip():
        raise E("저장소 경로를 확인하지 못했습니다.")
    common = Path(p.stdout.strip())
    canonical = common.parent if common.name == ".git" else common
    wd = (canonical / ".omo" / "mohemeokji" / week).resolve()
    wd.mkdir(parents=True, exist_ok=True, mode=0o700)
    return wd


def _candidate(raw, wd):
    p = Path(raw)
    p = p if p.is_absolute() else wd / p
    try:
        p = p.resolve(strict=True)
    except (OSError, ValueError):
        raise E("후보 경로를 찾지 못했습니다.")
    if p == wd or not p.is_relative_to(wd):
        raise E("후보는 이번 주차 디렉터리 안에 있어야 합니다.")
    return p


def _status_ok(obj):
    if not isinstance(obj, dict):
        return True
    if obj.get("status") in ("unknown", "unverified"):
        return bool(obj.get("location"))
    return True


def _good(rep):
    o, ph, st = rep.get("ontology"), rep.get("photos"), rep.get("stores")
    return (
        isinstance(o, dict)
        and o.get("mode") == "live"
        and o.get("status") != "source-unavailable"
        and _status_ok(o)
        and _status_ok(rep)
        and isinstance(ph, dict)
        and ph.get("failed") == 0
        and ph.get("pending") == 0
        and rep.get("collector") != "deepseek-backup"
        and isinstance(st, dict)
        and any(
            isinstance(s, dict)
            and _status_ok(s)
            and s.get("gaps") == []
            and isinstance(s.get("menus"), int)
            and not isinstance(s.get("menus"), bool)
            and s["menus"] >= 21
            for s in st.values()
        )
    )


def _report(p, week):
    try:
        rep = json.loads(p.read_bytes().decode("utf-8"))
    except Exception:
        raise E("보고서를 확인하지 못했습니다.")
    if not isinstance(rep, dict) or rep.get("week") != week:
        raise E("보고서 주차가 일치하지 않습니다.")
    if not _good(rep):
        raise E("보고서 검증 조건을 충족하지 못했습니다.")
    return rep


def _receipt(path, wd, week):
    try:
        r = _json(path)
    except Exception:
        raise E("영수증을 확인하지 못했습니다.")
    if (
        not isinstance(r, dict)
        or set(r) != {"run", "hash", "code"}
        or type(r.get("code")) is not int
        or r["code"] not in (0, 2)
    ):
        raise E("영수증 형식이 올바르지 않습니다.")
    run = r.get("run")
    if not isinstance(run, str) or not run or Path(run).is_absolute():
        raise E("영수증 경로가 안전하지 않습니다.")
    p = _candidate(run, wd)
    if not p.is_dir():
        raise E("후보 경로를 찾지 못했습니다.")
    try:
        raw = (p / "report.json").read_bytes()
    except OSError:
        raise E("보고서를 확인하지 못했습니다.")
    if not isinstance(r.get("hash"), str) or _sha(raw) != r["hash"].lower():
        raise E("보고서 해시를 확인하지 못했습니다.")
    _report(p / "report.json", week)
    return p


def _source_env():
    p = Path.home() / ".config" / "mohemeokji" / "meal-source.json"
    try:
        st = p.lstat()
    except OSError:
        raise E("레시피 소스 설정을 찾지 못했습니다.")
    if not stat.S_ISREG(st.st_mode) or st.st_mode & 0o077 or st.st_uid != os.getuid():
        raise E("레시피 소스 설정의 권한이 안전하지 않습니다.")
    try:
        cfg = _json(p)
    except Exception:
        raise E("레시피 소스 설정을 읽지 못했습니다.")
    prof = cfg
    if (
        not isinstance(prof, dict)
        or prof.get("database") != "onto_personal"
        or not all(
            isinstance(prof.get(k), str) and prof.get(k)
            for k in ("host", "role", "container", "sshUser")
        )
    ):
        raise E("레시피 소스 프로필이 올바르지 않습니다.")
    if not (p.parent / "known_hosts").is_file():
        raise E("레시피 소스 known_hosts를 찾지 못했습니다.")
    env = os.environ.copy()
    env["MOHEMEOKJI_RECIPE_SOURCE_CONFIG"] = str(p)
    return env


def _clone_ok(repo, clone):
    if _git(clone, "rev-parse", "HEAD") != _git(
        clone, "rev-parse", "refs/remotes/origin/main"
    ):
        raise E("저장소 HEAD가 origin/main과 일치하지 않습니다.")
    for rel in IDENTITY:
        a, b = repo / rel, clone / rel
        if not (a.is_file() and b.is_file() and a.read_bytes() == b.read_bytes()):
            raise E("고정 체크아웃과 운영 저장소의 필수 파일이 일치하지 않습니다.")
    src, dst, nm, link = (
        repo / "package-lock.json",
        clone / "package-lock.json",
        repo / "node_modules",
        clone / "node_modules",
    )
    if not (src.is_file() and dst.is_file()) or src.read_bytes() != dst.read_bytes():
        raise E("패키지 잠금 파일이 일치하지 않습니다.")
    if not nm.is_dir():
        raise E("의존성을 찾지 못했습니다.")
    exclude = clone / ".git" / "info" / "exclude"
    exclude.parent.mkdir(parents=True, exist_ok=True)
    lines = (
        exclude.read_text(encoding="utf-8").splitlines() if exclude.is_file() else []
    )
    if "/node_modules" not in lines:
        exclude.write_text(
            "\n".join([*lines, "/node_modules"]) + "\n", encoding="utf-8"
        )
    if not link.exists() and not link.is_symlink():
        os.symlink(str(nm), str(link), target_is_directory=True)


def _previous(clone):
    data = clone / "public" / "mohemeokji" / "data"
    cur = _json(data / "current.json")
    if not isinstance(cur, dict):
        raise E("현재 매니페스트를 확인하지 못했습니다.")
    if isinstance(cur.get("current"), dict):
        cur = {**cur, **cur["current"]}
    mp = cur.get("manifestPath")
    if not isinstance(mp, str) or not mp or os.path.isabs(mp):
        raise E("현재 매니페스트를 확인하지 못했습니다.")
    rel = Path("public/mohemeokji/data") / mp
    full = (clone / rel).resolve()
    if not full.is_relative_to(data.resolve()) or not full.is_file():
        raise E("현재 매니페스트를 확인하지 못했습니다.")
    return rel.as_posix(), _wdate(
        cur.get("weekStart") or cur.get("week_start") or cur.get("week")
    )


def _already(wd, week):
    try:
        r = _json(wd / "autopublish.json")
    except Exception:
        return None
    return (
        r
        if isinstance(r, dict)
        and r.get("week") == week
        and (r.get("status") == "success" or r.get("ok") is True)
        else None
    )


def _live_ok(clone, week, sid):
    r = live.verify(clone, week, sid)
    if r is False or (
        isinstance(r, dict) and (r.get("ok") is False or r.get("success") is False)
    ):
        raise E("운영 사이트 상태를 확인하지 못했습니다.")


def _atomic(path, data):
    fd, tmp = tempfile.mkstemp(prefix=".receipt-", suffix=".tmp", dir=str(path.parent))
    try:
        os.fchmod(fd, 0o600)
        with os.fdopen(fd, "w", encoding="utf-8") as f:
            json.dump(data, f, ensure_ascii=False, sort_keys=True)
            f.write("\n")
            f.flush()
            os.fsync(f.fileno())
        os.replace(tmp, path)
    except BaseException:
        try:
            os.unlink(tmp)
        except OSError:
            pass
        raise


def main(argv=None):
    ap = argparse.ArgumentParser(description="주간 레시피 자동 배포")
    ap.add_argument("--repo", required=True)
    ap.add_argument("--apply", action="store_true")
    ap.add_argument("--week-start")
    ap.add_argument("--candidate")
    a = ap.parse_args(argv)
    lock = None
    week = None
    try:
        now = datetime.now(BERLIN)
        auto = _week(None, now)
        week = _week(a.week_start, now)
        if a.apply and (not due(now) or week != auto):
            raise E("지금은 자동 배포 시간이 아니거나 대상 주차가 아닙니다.")
        repo = Path(a.repo).resolve()
        wd = _week_dir(repo, week)
        lock = os.open(str(wd / "autopublish.lock"), os.O_CREAT | os.O_RDWR, 0o600)
        try:
            fcntl.flock(lock, fcntl.LOCK_EX | fcntl.LOCK_NB)
        except OSError:
            raise E("이번 주차 자동 배포가 이미 실행 중입니다.")
        done = _already(wd, week)
        cand = None
        if done is None:
            if a.candidate is not None:
                cand = _candidate(a.candidate, wd)
                if not cand.is_dir():
                    raise E("후보 경로를 찾지 못했습니다.")
                _report(cand / "report.json", week)
            else:
                receipts = sorted(
                    wd.glob("last-*.json"),
                    key=lambda p: (p.stat().st_mtime_ns, p.name),
                    reverse=True,
                )
                if not receipts:
                    raise E("검증된 최신 영수증을 찾지 못했습니다.")
                try:
                    cand = _receipt(receipts[0], wd, week)
                except (OSError, ValueError, E) as e:
                    raise E("검증된 최신 영수증을 찾지 못했습니다.") from e
        env = _source_env() if done is None else None
        work = Path(tempfile.mkdtemp(prefix="autopublish-", dir=str(wd)))
        os.chmod(work, 0o700)
        clone = work / "repo"
        _run(
            [
                "git",
                "clone",
                "--single-branch",
                "--branch",
                "main",
                "--depth",
                "1",
                URL,
                str(clone),
            ]
        )
        _clone_ok(repo, clone)
        prev_manifest, current_week = _previous(clone)
        target = date.fromisoformat(week)
        if a.apply:
            from repair_runtime import ensure_runtime

            ensure_runtime()
            runtime = health.check_runtime()
            if not isinstance(runtime, dict) or runtime.get("ok") is not True:
                raise E("런타임 상태 점검이 통과하지 못했습니다.")
        if current_week == target:
            cur = _json(clone / "public" / "mohemeokji" / "data" / "current.json")
            if isinstance(cur, dict) and isinstance(cur.get("current"), dict):
                cur = {**cur, **cur["current"]}
            sid = cur.get("snapshotId") if isinstance(cur, dict) else None
            _live_ok(clone, week, sid)
            if a.apply and done is None and cand is not None:
                _atomic(
                    wd / "autopublish.json",
                    {
                        "status": "success",
                        "week": week,
                        "snapshotId": sid,
                        "candidate": cand.name,
                        "publishedAt": datetime.now(timezone.utc).isoformat(),
                    },
                )
            _notice(week, "success", "성공: 이번 주차는 이미 최신 상태입니다.")
            return 0
        if done is not None:
            raise E(
                "이번 주차는 이미 배포되었지만 운영 사이트가 대상 주차와 일치하지 않습니다."
            )
        if current_week and current_week > target:
            raise E("이전 주차로 되돌릴 수 없습니다.")
        inp, release, reviews = work / "input", work / "release", work / "reviews.json"
        snapshot_input.project(cand, inp)
        csv = inp / f"supermarket_food_offers_{week}.csv"
        _run(
            [
                "node",
                "scripts/mohemeokji-weekly-release.mjs",
                "prepare",
                str(csv),
                "--coverage",
                str(inp / "coverage.csv"),
                "--week-start",
                week,
                "--staging-dir",
                str(release),
                "--database",
                "onto_personal",
                "--tenant",
                "recipe-full",
                "--registry",
                "data/mohemeokji/recipe-publication-registry.json",
                "--rollover",
                "--previous-manifest",
                prev_manifest,
            ],
            clone,
            env,
        )
        _run(
            [
                "node",
                "scripts/verify-meal-reviews.mjs",
                "--data-root",
                str(release / "data"),
                "--csv",
                str(csv),
                "--output",
                str(reviews),
            ],
            clone,
            env,
        )
        if not visual.review(cand):
            raise E("시각 검토를 통과하지 못했습니다.")
        staged = stage.stage(clone, cand, release, reviews, work)
        validate(clone, work, staged["snapshotId"])
        if not isinstance(staged, dict):
            raise E("릴리스 승인 결과를 확인하지 못했습니다.")
        digest = staged.get("approvalDigest")
        snapshot_id = staged.get("snapshotId")
        if not digest or not snapshot_id:
            raise E("릴리스 승인 결과를 확인하지 못했습니다.")
        if not a.apply:
            _notice(
                week,
                "success",
                "성공: 배포 전 검증을 마쳤습니다. 실제 배포는 --apply로 실행하세요.",
            )
            return 0
        result = shipping.ship(
            clone,
            week,
            digest,
            snapshot_id,
            lambda: live.verify(clone, week, snapshot_id),
            work / "ship.json",
        )
        if result is False or (
            isinstance(result, dict)
            and (result.get("ok") is False or result.get("success") is False)
        ):
            raise E("운영 저장소 배포에 실패했습니다.")
        _atomic(
            wd / "autopublish.json",
            {
                "status": "success",
                "week": week,
                "approvalDigest": digest,
                "snapshotId": snapshot_id,
                "candidate": cand.name,
                "publishedAt": datetime.now(timezone.utc).isoformat(),
            },
        )
        _notice(week, "success", "성공: 이번 주차 레시피를 운영에 배포했습니다.")
        return 0
    except E as e:
        _notice(week, "error", "실패: " + str(e))
        return 1
    except Exception:
        _notice(
            week,
            "error",
            "실패: 자동 배포 중 오류가 발생했습니다. 세부 내용은 로컬에서 확인하세요.",
        )
        return 1
    finally:
        if lock is not None:
            try:
                fcntl.flock(lock, fcntl.LOCK_UN)
            finally:
                os.close(lock)


if __name__ == "__main__":
    sys.exit(main())
