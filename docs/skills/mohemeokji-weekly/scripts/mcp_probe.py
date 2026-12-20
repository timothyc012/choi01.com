import json
import re
import subprocess

import health

_REMOTE = """\
import json
from onto_packs.recipe.meal_snapshot import MealSnapshotService
svc = MealSnapshotService()
loc = svc.locations(date=week, postcode='44369')
if not (loc['snapshot_id'] == sid and loc['week_start'] == week):
    raise RuntimeError('location snapshot mismatch')
stores = details = 0
for e in loc['locations']:
    if e.get('current_menu_count', 0) <= 0:
        continue
    r = svc.recommend(postcode='44369', store=e['store'], date=week, limit=1)
    if r['snapshot_id'] != sid:
        raise RuntimeError('recommend snapshot mismatch')
    d = svc.detail(snapshot_id=sid, source_recipe_id=r['recommendations'][0]['source_recipe_id'], servings=2)
    if d['snapshot_id'] != sid:
        raise RuntimeError('detail snapshot mismatch')
    stores += 1
    details += 1
if not (stores > 0 and details > 0):
    raise RuntimeError('no stores or details')
print(json.dumps({'stores': stores, 'details': details}))
"""


def smoke(week, sid):
    if not isinstance(week, str) or not re.fullmatch(r"\d{4}-\d{2}-\d{2}", week):
        raise TimeoutError("week must be YYYY-MM-DD")
    if not isinstance(sid, str) or not re.fullmatch(r"[0-9a-f]{64}", sid):
        raise TimeoutError("sid must be 64 lowercase hex chars")
    host, user, known = health._config()
    cmd = [
        "ssh",
        "-F",
        "/dev/null",
        "-o",
        "BatchMode=yes",
        "-o",
        "StrictHostKeyChecking=yes",
        "-o",
        f"UserKnownHostsFile={known}",
        "-o",
        "ConnectTimeout=8",
        f"{user}@{host}",
        "docker",
        "exec",
        "-i",
        "02ontology-personal-q6-study-mcp-1",
        "python",
        "-",
    ]
    script = f"week = {week!r}\nsid = {sid!r}\n" + _REMOTE
    try:
        p = subprocess.run(
            cmd, input=script, capture_output=True, text=True, timeout=130
        )
        if p.returncode != 0:
            raise TimeoutError
        lines = [ln for ln in p.stdout.splitlines() if ln.strip()]
        data = json.loads(lines[-1])
        if type(data.get("stores")) is not int or type(data.get("details")) is not int:
            raise TimeoutError
        return {"stores": data["stores"], "details": data["details"]}
    except Exception:
        raise TimeoutError("remote probe timed out or failed") from None
