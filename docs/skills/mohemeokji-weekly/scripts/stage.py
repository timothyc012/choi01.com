import datetime
import hashlib
import json
import re
import shutil
import subprocess
from html.parser import HTMLParser
from pathlib import Path


def _v(ok):
    if not ok:
        raise ValueError("contract violation")


def _safe(root, *parts):
    p = Path(root)
    if p.is_symlink():
        raise ValueError("symlink")
    for part in parts:
        if (
            not part
            or part in (".", "..")
            or "/" in part
            or "\\" in part
            or Path(part).is_absolute()
        ):
            raise ValueError("traversal")
        p /= part
        if p.is_symlink():
            raise ValueError("symlink")
    return p


def _hash(p):
    return hashlib.sha256(Path(p).read_bytes()).hexdigest()


def _json(p):
    return json.loads(Path(p).read_text(encoding="utf-8"))


def _copy(src, root, *parts):
    dst = _safe(root, *parts)
    dst.parent.mkdir(parents=True, exist_ok=True)
    shutil.copyfile(src, dst)


class _P(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=False)
        self.scripts, self.cur, self.bad = [], None, False

    def handle_starttag(self, tag, attrs):
        for k, v in attrs:
            if k.startswith("on") or (
                v and "javascript:" in "".join(v.split()).lower()
            ):
                self.bad = True
        if tag == "script":
            self.cur = [attrs, []]

    def handle_data(self, data):
        self.cur is not None and self.cur[1].append(data)

    def handle_endtag(self, tag):
        if tag == "script" and self.cur is not None:
            attrs, body = self.cur
            self.scripts.append(
                (
                    tuple(
                        sorted((k, "" if k == "defer" else (v or "")) for k, v in attrs)
                    ),
                    "".join(body),
                )
            )
            self.cur = None


def _scripts(html):
    p = _P()
    p.feed(html)
    p.close()
    return p.scripts, p.bad


def stage(
    repo: Path, candidate: Path, release: Path, reviews: Path, work: Path
) -> dict:
    repo, candidate, release, reviews, work = map(
        Path, (repo, candidate, release, reviews, work)
    )
    for p in (repo, candidate, release, reviews, work):
        _v(not p.is_symlink())
    work.mkdir(parents=True, exist_ok=True)
    clone = repo
    _v(not clone.is_symlink())
    report = _json(_safe(candidate, "report.json"))
    week = report["week"]
    _v(isinstance(week, str) and re.fullmatch(r"\d{4}-\d{2}-\d{2}", week) is not None)
    _v(datetime.date.fromisoformat(week).weekday() == 0)
    _v(
        report["ontology"]["mode"] == "live"
        and report["ontology"]["status"] != "source-unavailable"
    )
    _v(report["collector"] != "deepseek-backup")
    h = report["hashes"]
    _v(
        h["csv"]
        == _hash(_safe(candidate, "input", f"supermarket_food_offers_{week}.csv"))
    )
    _v(h["coverage"] == _hash(_safe(candidate, "input", "coverage.csv")))
    menu_src = _safe(candidate, "public", "mohemeokji", f"menu-{week}.html")
    _v(h["page"] == _hash(menu_src))
    qa = _json(_safe(candidate, "qa", "report.json"))
    _v(qa["pageHash"] == h["page"])
    stores = qa["stores"]
    _v(isinstance(stores, list) and len(stores) >= 1)
    for e in stores:
        name = e["store"]
        _v(
            isinstance(name, str)
            and name not in ("", ".", "..")
            and "/" not in name
            and "\\" not in name
        )
        _v(
            e["meals"] == 21
            and e["pdfHash"] == _hash(_safe(candidate, "qa", f"{name}.pdf"))
        )
        rs = report["stores"][name]
        _v(rs["gaps"] == [] and rs["menus"] >= 21)
    _v(report["photos"]["failed"] == 0 and report["photos"]["pending"] == 0)
    graph_path = _safe(candidate, "recipe-images.jsonld")
    _v(report["photos"]["graphSha256"] == _hash(graph_path))
    graph = _json(graph_path)["@graph"]
    _v(isinstance(graph, list))
    hex64 = re.compile(r"[0-9a-f]{64}")
    icp = _safe(candidate, "image-check.json")
    checks = _json(icp) if icp.exists() else {}
    for g in graph:
        key, digest, review = g["recipeKey"], g["sha256"], g["review"]
        _v(isinstance(key, str) and hex64.fullmatch(key) is not None)
        _v(
            isinstance(digest, str)
            and hex64.fullmatch(digest) is not None
            and review in ("approved", "pending")
        )
        photo = _safe(candidate, "public", "mohemeokji", "photos", f"{key}.jpg")
        _v(
            _hash(photo) == digest
            and (review == "approved" or checks.get(digest) is True)
        )
    trusted = _safe(clone, "scripts", "data", "dortmund-week.html").read_text(
        encoding="utf-8"
    )
    ts, _ = _scripts(trusted)
    cs, bad = _scripts(menu_src.read_text(encoding="utf-8"))
    _v(not bad and cs == ts)
    receipt = _json(_safe(release, "release-receipt.json"))
    _v(
        all(
            k in receipt
            for k in ("weekStart", "approvalDigest", "snapshotId", "sourceSha256")
        )
    )
    _v(receipt["weekStart"] == week)
    rev_path = reviews
    rev = _json(rev_path)
    _v(
        rev["snapshotId"] == receipt["snapshotId"]
        and rev["csvSha256"] == receipt["sourceSha256"]
    )
    _copy(rev_path, clone, "data", "mohemeokji", "verified-reviews.json")
    subprocess.run(
        [
            "node",
            "scripts/mohemeokji-weekly-release.mjs",
            "publish",
            str(release),
            "--approval",
            receipt["approvalDigest"],
        ],
        cwd=clone,
        check=True,
    )
    for g in graph:
        _copy(
            _safe(candidate, "public", "mohemeokji", "photos", f"{g['recipeKey']}.jpg"),
            clone,
            "public",
            "mohemeokji",
            "photos",
            f"{g['recipeKey']}.jpg",
        )
    _copy(menu_src, clone, "public", "mohemeokji", f"menu-{week}.html")
    idx = _safe(clone, "public", "mohemeokji", "index.html")
    html = idx.read_text(encoding="utf-8")
    html = re.sub(r"menu-\d{4}-\d{2}-\d{2}\.html", f"menu-{week}.html", html)
    html = re.sub(
        r"도르트문트 [^<]+ 식단 · 아침·점심·저녁 한식과 양식",
        f"도르트문트 {week} 식단 · 아침·점심·저녁 한식과 양식",
        html,
    )
    idx.write_text(html, encoding="utf-8")
    subprocess.run(["node", "scripts/sync-meal-pages.mjs"], cwd=clone, check=True)
    subprocess.run(
        ["node", "scripts/sync-meal-pages.mjs", "--check"], cwd=clone, check=True
    )
    subprocess.run(
        [
            "git",
            "add",
            "--",
            "public/mohemeokji",
            "public/offers",
            "data/mohemeokji/verified-reviews.json",
        ],
        cwd=clone,
        check=True,
    )
    return receipt
