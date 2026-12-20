"""Weekly data-only shipping with validated commit, PR checks, verification, and guarded revert."""

from __future__ import annotations
import hashlib
import json
import os
import re
import secrets
import subprocess
import tempfile
import time
from datetime import datetime, timezone
from pathlib import Path
from typing import Any, Callable

OWNER_REPO = "timothyc012/choi01.com"
CHECK_TIMEOUT, CHECK_INTERVAL = 12 * 60, 10
REGULAR, ZERO = {"100644"}, re.compile(r"^0+$")
FAIL_STATES = {
    "FAILURE",
    "ERROR",
    "CANCELLED",
    "TIMED_OUT",
    "ACTION_REQUIRED",
    "STARTUP_FAILURE",
}
PENDING_STATES = {
    "PENDING",
    "QUEUED",
    "IN_PROGRESS",
    "WAITING",
    "REQUESTED",
    "EXPECTED",
}


def _run(cmd, repo, *args, check=True):
    cp = subprocess.run(
        [cmd, *args], cwd=repo, capture_output=True, text=True, check=False, timeout=180
    )
    if check and cp.returncode:
        raise subprocess.CalledProcessError(
            cp.returncode, cp.args, cp.stdout, cp.stderr
        )
    return cp


def _git(repo, *args, check=True):
    return _run("git", repo, *args, check=check)


def _gh(repo, *args, check=True):
    return _run("gh", repo, *args, check=check)


def _out(repo, *args):
    return _git(repo, *args).stdout.strip()


def _record(path, data, stage, **info):
    data["stages"].append(
        {"stage": stage, "at": datetime.now(timezone.utc).isoformat(), **info}
    )
    path.parent.mkdir(parents=True, exist_ok=True)
    fd, tmp = tempfile.mkstemp(dir=path.parent, prefix=f".{path.name}.", suffix=".tmp")
    try:
        with os.fdopen(fd, "w", encoding="utf-8") as f:
            json.dump(data, f, indent=2, sort_keys=True, default=str)
            f.flush()
            os.fsync(f.fileno())
        os.replace(tmp, path)
    except BaseException:
        try:
            os.unlink(tmp)
        except OSError:
            pass
        raise


def _segment(v, name, limit=128):
    if (
        not isinstance(v, str)
        or len(v) > limit
        or ".." in v
        or not re.fullmatch(r"[A-Za-z0-9][A-Za-z0-9._-]*", v)
    ):
        raise ValueError(f"invalid {name}")
    return v


def _norm(v):
    return re.sub(r"^sha(?:256)?:", "", v.strip().lower())


def _check_pointer(repo, week, digest, snapshot):
    cp = _git(repo, "show", ":public/mohemeokji/data/current.json", check=False)
    if cp.returncode:
        raise ValueError("missing staged public/mohemeokji/data/current.json")
    try:
        doc = json.loads(cp.stdout)
    except json.JSONDecodeError as e:
        raise ValueError("invalid staged public/mohemeokji/data/current.json") from e
    if not isinstance(doc, dict):
        raise ValueError("invalid staged public/mohemeokji/data/current.json")
    if doc.get("snapshotId") != snapshot:
        raise ValueError("wrong staged snapshot pointer")
    if doc.get("weekStart") != week:
        raise ValueError("wrong staged week pointer")
    manifest_path = f"snapshots/{week}/{snapshot}/manifest.json"
    if doc.get("manifestPath") != manifest_path:
        raise ValueError("wrong staged manifest path pointer")
    cp = subprocess.run(
        ["git", "show", f":public/mohemeokji/data/{manifest_path}"],
        cwd=repo,
        capture_output=True,
        check=False,
        timeout=180,
    )
    if cp.returncode:
        raise ValueError("missing staged manifest")
    if doc.get("manifestSha256") != hashlib.sha256(cp.stdout).hexdigest():
        raise ValueError("wrong staged manifest hash")


def _allowed(path, week, snapshot):
    fixed = {
        "data/mohemeokji/verified-reviews.json",
        "public/offers/coverage.csv",
        f"public/offers/supermarket_food_offers_{week}.csv",
        "public/mohemeokji/index.html",
        "public/mohemeokji/meal-verified-evidence.js",
        "public/mohemeokji/meal-package-prices.js",
        f"public/mohemeokji/menu-{week}.html",
        "public/mohemeokji/data/current.json",
    }
    if path in fixed or re.fullmatch(
        r"public/mohemeokji/(?:[A-Za-z0-9]+/index\.html|photos/[0-9a-f]{64}\.jpg)", path
    ):
        return True
    pre = f"public/mohemeokji/data/snapshots/{week}/{snapshot}/"
    return (
        path.endswith(".json")
        and path.startswith(pre)
        and len(path) > len(pre)
        and all(
            p not in {"", ".", ".."} and "\\" not in p
            for p in path[len(pre) :].split("/")
        )
    )


def _remote_main(repo):
    refs = [
        x.split("\t", 1)
        for x in _git(
            repo, "ls-remote", "--exit-code", "origin", "refs/heads/main"
        ).stdout.splitlines()
        if x.endswith("\trefs/heads/main")
    ]
    if len(refs) != 1 or not re.fullmatch(r"[0-9a-f]{40}(?:[0-9a-f]{24})?", refs[0][0]):
        raise RuntimeError("cannot resolve origin/main")
    return refs[0][0]


def _fetch_main(repo):
    _git(
        repo, "fetch", "--no-tags", "origin", "refs/heads/main:refs/remotes/origin/main"
    )
    return _out(repo, "rev-parse", "--verify", "refs/remotes/origin/main^{commit}")


def _preflight(repo, week, digest, snapshot):
    if Path(_out(repo, "rev-parse", "--show-toplevel")).resolve() != repo:
        raise RuntimeError("not worktree root")
    origin = _out(repo, "remote", "get-url", "origin").rstrip("/")
    if not re.fullmatch(
        rf"(?:https://github\.com/|(?:ssh://)?git@github\.com[:/]){re.escape(OWNER_REPO)}(?:\.git)?",
        origin,
        re.I,
    ):
        raise RuntimeError("wrong origin repository")
    base = _out(repo, "rev-parse", "--verify", "HEAD^{commit}")
    if (
        _git(repo, "symbolic-ref", "--quiet", "--short", "HEAD", check=False).returncode
        or _out(repo, "rev-parse", "--verify", "refs/remotes/origin/main^{commit}")
        != base
        or _remote_main(repo) != base
    ):
        raise RuntimeError("HEAD branch is not at origin/main")
    entries = _git(
        repo,
        "status",
        "--porcelain=v1",
        "-z",
        "--untracked-files=all",
        "--ignore-submodules=none",
    ).stdout.split("\0")[:-1]
    if not entries or any(
        len(e) < 4
        or e[2] != " "
        or e[:2] not in {"A ", "M "}
        or not _allowed(e[3:], week, snapshot)
        for e in entries
    ):
        raise RuntimeError("unrelated, unstaged, deleted, or disallowed change")
    names = [
        p
        for p in _git(
            repo, "diff", "--cached", "--name-only", "-z", "--no-renames"
        ).stdout.split("\0")
        if p
    ]
    if not names or any(not _allowed(p, week, snapshot) for p in names):
        raise RuntimeError("path outside data-only allowlist")
    raw = _git(
        repo,
        "diff",
        "--cached",
        "--raw",
        "--no-abbrev",
        "-z",
        "--no-renames",
        "--no-ext-diff",
    ).stdout.split("\0")[:-1]
    if len(raw) != 2 * len(names):
        raise RuntimeError("ambiguous staged diff")
    new, added = {}, set()
    for i in range(0, len(raw), 2):
        m = re.fullmatch(
            r":([0-7]{6}) ([0-7]{6}) ([0-9a-f]{40,64}) ([0-9a-f]{40,64}) ([A-Z][0-9]*)",
            raw[i],
        )
        om, nm, oo, no, st = m.groups() if m else (None,) * 5
        path = raw[i + 1]
        if (
            not m
            or st[0] not in {"A", "M"}
            or nm not in REGULAR
            or not _allowed(path, week, snapshot)
        ):
            raise RuntimeError("only regular added/modified data files allowed")
        if st[0] == "A" and nm != "100644":
            raise RuntimeError("only mode 100644 allowed for new data")
        if (st[0] == "A" and (om != "000000" or not ZERO.fullmatch(oo))) or (
            st[0] == "M" and om not in REGULAR
        ):
            raise RuntimeError("invalid staged mode or pointer")
        if st[0] == "A":
            added.add(path)
        new[path] = no
    items = [
        e.partition("\t")
        for e in _git(repo, "ls-files", "--stage", "-z", "--", *names).stdout.split(
            "\0"
        )[:-1]
    ]
    if set(new) != set(names) or any(
        not sep
        or len(meta.split()) != 3
        or meta.split()[2] != "0"
        or meta.split()[0] not in REGULAR
        or (path in added and meta.split()[0] != "100644")
        for meta, sep, path in items
    ):
        raise RuntimeError(
            "unmerged, symlink, gitlink, duplicate, or malformed staged entry"
        )
    idx = {path: meta.split()[1] for meta, _, path in items}
    if len(idx) != len(items) or idx != new:
        raise RuntimeError("wrong staged pointer IDs")
    _check_pointer(repo, week, digest, snapshot)
    _git(repo, "diff", "--cached", "--check")
    return base


def _branch(repo, prefix):
    for _ in range(20):
        name = f"{prefix}-{secrets.token_hex(6)}"
        if (
            _git(
                repo,
                "show-ref",
                "--verify",
                "--quiet",
                f"refs/heads/{name}",
                check=False,
            ).returncode
            == 1
        ):
            return name
    raise RuntimeError("cannot allocate unique branch")


def _create_pr(repo, branch, title, body):
    out = _gh(
        repo,
        "pr",
        "create",
        "--repo",
        OWNER_REPO,
        "--base",
        "main",
        "--head",
        branch,
        "--title",
        title,
        "--body",
        body,
    ).stdout
    m = re.search(r"/pull/(\d+)", out) or (
        re.match(r"(\d+)$", out.strip()) if out.strip().isdigit() else None
    )
    if not m:
        raise RuntimeError("gh pr create did not return a PR number")
    n = int(m.group(1))
    u = re.search(r"https?://\S+/pull/\d+", out)
    return n, (u.group(0) if u else f"https://github.com/{OWNER_REPO}/pull/{n}")


def _wait_cloudflare(repo, pr):
    deadline = time.monotonic() + CHECK_TIMEOUT
    while True:
        cp = _gh(
            repo,
            "pr",
            "checks",
            str(pr),
            "--repo",
            OWNER_REPO,
            "--json",
            "name,state,bucket",
            check=False,
        )
        if cp.returncode not in {0, 8}:
            if (
                "no checks reported"
                not in ((cp.stderr or "") + (cp.stdout or "")).lower()
            ):
                raise RuntimeError(f"cannot read PR checks: {cp.stderr.strip()}")
            checks = []
        else:
            try:
                checks = json.loads(cp.stdout)
            except json.JSONDecodeError as e:
                raise RuntimeError(f"cannot read PR checks: {cp.stderr.strip()}") from e
        cf = (
            [
                c
                for c in checks
                if isinstance(c, dict)
                and re.search(
                    r"cloudflare.*pages|pages.*cloudflare", str(c.get("name", "")), re.I
                )
            ]
            if isinstance(checks, list)
            else []
        )
        if cf:
            pairs = [
                (
                    str(c.get("state", "")).upper(),
                    str(c.get("bucket", "")).lower(),
                    c.get("name"),
                )
                for c in cf
            ]
            if any(
                b == "fail"
                or s in FAIL_STATES
                or (
                    not (s == "SUCCESS" and b in {"", "pass"})
                    and not (b in {"", "pending"} and s in PENDING_STATES)
                )
                for s, b, _ in pairs
            ):
                raise RuntimeError(
                    f"Cloudflare Pages check failed or did not pass: {pairs}"
                )
            if not any(
                b in {"", "pending"} and s in PENDING_STATES for s, b, _ in pairs
            ):
                return [n for _, _, n in pairs]
        left = deadline - time.monotonic()
        if left <= 0:
            if not cf:
                raise TimeoutError("Cloudflare Pages check never registered")
            raise TimeoutError("Cloudflare Pages check timed out")
        time.sleep(min(CHECK_INTERVAL, left))


def _rollback(repo, week, merge, base, pr, rec):
    if _remote_main(repo) != merge:
        rec("rollback_skipped", reason="main moved")
        return None
    if _git(repo, "rev-list", "--parents", "-n", "1", merge).stdout.split()[1:] != [
        base
    ]:
        rec("rollback_skipped", reason="not a direct squash merge")
        return None
    rb = _branch(repo, "revert-ship-" + re.sub(r"[^A-Za-z0-9-]+", "-", week).strip("-"))
    _git(repo, "switch", "--create", rb, merge)
    _git(repo, "revert", "--no-edit", merge)
    rc = _out(repo, "rev-parse", "HEAD")
    rtree, btree = (
        _out(repo, "rev-parse", f"{rc}^{{tree}}"),
        _out(repo, "rev-parse", f"{base}^{{tree}}"),
    )
    if (
        _git(repo, "rev-list", "--parents", "-n", "1", rc).stdout.split()[1:] != [merge]
        or rtree != btree
    ):
        raise RuntimeError("rollback commit is not a clean revert")
    _git(repo, "push", "--set-upstream", "origin", f"refs/heads/{rb}:refs/heads/{rb}")
    rec("rollback_pushed", branch=rb, commit=rc)
    if _remote_main(repo) != merge:
        rec("rollback_skipped", reason="main moved before revert PR")
        return None
    rpr, rurl = _create_pr(
        repo,
        rb,
        f"Revert weekly data shipment {week}",
        f"Reverts #{pr} ({merge}); production verification failed.",
    )
    rec("rollback_pr_created", pr=rpr, url=rurl, commit=rc)
    _wait_cloudflare(repo, rpr)
    rec("rollback_check_passed", pr=rpr)
    if _remote_main(repo) != merge:
        rec("rollback_skipped", reason="main moved before revert merge")
        return None
    _gh(
        repo,
        "pr",
        "merge",
        str(rpr),
        "--repo",
        OWNER_REPO,
        "--squash",
        "--match-head-commit",
        rc,
    )
    rm = _fetch_main(repo)
    if _out(repo, "rev-parse", f"{rm}^{{tree}}") != rtree:
        raise RuntimeError("rollback merged tree mismatch")
    result = {"pr": rpr, "pr_url": rurl, "merge_sha": rm}
    rec("rollback_merged", reverted_merge_sha=merge, **result)
    return result


def ship(
    repo: Path,
    week: str,
    digest: str,
    expected_snapshot: str,
    verify: Callable[[], Any],
    audit: Path,
) -> dict:
    repo, audit = Path(repo).resolve(strict=True), Path(audit)
    data = {
        "repo": OWNER_REPO,
        "week": week,
        "digest": digest,
        "expected_snapshot": expected_snapshot,
        "stages": [],
    }
    rec = lambda stage, **info: _record(audit, data, stage, **info)
    stage = "validation"
    try:
        _segment(week, "week", 40)
        if not isinstance(expected_snapshot, str) or not re.fullmatch(
            r"[0-9a-f]{64}", expected_snapshot
        ):
            raise ValueError("invalid expected_snapshot")
        if not isinstance(digest, str) or not re.fullmatch(r"[0-9a-f]{64}", digest):
            raise ValueError("invalid digest")
        rec("started")
        stage = "preflight"
        base = _preflight(repo, week, digest, expected_snapshot)
        rec("preflight", base=base)
        stage = "commit"
        branch = _branch(
            repo, "ship-" + re.sub(r"[^A-Za-z0-9-]+", "-", week).strip("-")
        )
        _git(repo, "switch", "--create", branch)
        _git(repo, "commit", "-m", f"Ship weekly data {week} {digest}")
        commit = _out(repo, "rev-parse", "HEAD")
        if commit == base or _out(repo, "rev-parse", "HEAD^") != base:
            raise RuntimeError("candidate is not a single child of preflight main")
        rec("committed", branch=branch, commit=commit)
        stage = "push"
        _git(
            repo,
            "push",
            "--set-upstream",
            "origin",
            f"refs/heads/{branch}:refs/heads/{branch}",
        )
        rec("pushed", branch=branch)
        stage = "pr"
        pr, url = _create_pr(
            repo,
            branch,
            f"Weekly data ship {week}",
            f"Automated data-only shipment for {week}.\n\nDigest: {digest}\nSnapshot: {expected_snapshot}\n",
        )
        rec("pr_created", pr=pr, url=url)
        stage = "checks"
        rec("checks_passed", checks=_wait_cloudflare(repo, pr))
        stage = "main_recheck"
        if _remote_main(repo) != base:
            raise RuntimeError("origin/main changed before merge")
        rec("main_rechecked", main=base)
        stage = "merge"
        _gh(
            repo,
            "pr",
            "merge",
            str(pr),
            "--repo",
            OWNER_REPO,
            "--squash",
            "--match-head-commit",
            commit,
        )
        rec("merge_requested", pr=pr, head=commit)
        stage = "merge_confirm"
        merge = _fetch_main(repo)
        if merge == base:
            raise RuntimeError("merge not visible on origin/main")
        tree, base_tree = (
            _out(repo, "rev-parse", f"{merge}^{{tree}}"),
            _out(repo, "rev-parse", f"{base}^{{tree}}"),
        )
        if tree != _out(repo, "rev-parse", f"{commit}^{{tree}}") or tree == base_tree:
            raise RuntimeError("merged origin/main tree differs from shipped commit")
        own = _git(repo, "rev-list", "--parents", "-n", "1", merge).stdout.split() == [
            merge,
            base,
        ]
        rec("merged", merge_sha=merge, tree=tree, own_direct_squash=own)
        stage = "verify"
        try:
            verification = verify()
        except ValueError as exc:
            rec("verify_failed", error=f"{type(exc).__name__}: {exc}")
            rollback = None
            if own and _remote_main(repo) == merge:
                try:
                    rollback = _rollback(repo, week, merge, base, pr, rec)
                except Exception as rx:
                    rec("rollback_failed", error=f"{type(rx).__name__}: {rx}")
                    raise RuntimeError(
                        "verification failed and rollback failed"
                    ) from rx
            else:
                rec("rollback_skipped", reason="origin/main is not exactly this merge")
            if rollback is None:
                raise
            raise RuntimeError(
                f"verification failed; rollback shipped: PR {rollback['pr']}, merge {rollback['merge_sha']}"
            ) from exc
        except BaseException as exc:
            rec("verify_uncertain", error=f"{type(exc).__name__}: {exc}")
            raise
        rec("verified", verification=verification)
        return {
            "pr": pr,
            "pr_url": url,
            "merge_sha": merge,
            "verification": verification,
            "rollback": None,
        }
    except BaseException as exc:
        rec("failed", at_stage=stage, error=f"{type(exc).__name__}: {exc}")
        raise
