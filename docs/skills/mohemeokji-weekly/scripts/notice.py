"""Persist weekly outcomes before requesting a local notification."""
import datetime as dt
import json
from pathlib import Path
import subprocess
import sys
import tempfile
from zoneinfo import ZoneInfo

BERLIN=ZoneInfo('Europe/Berlin')
STATE=Path.home()/'Library/Application Support/mohemeokji'


def emit(week,kind,message):
    STATE.mkdir(mode=0o700,parents=True,exist_ok=True)
    data=dict(time=dt.datetime.now(BERLIN).isoformat(),week=str(week),kind=kind,message=message)
    with tempfile.NamedTemporaryFile(mode='w',dir=STATE,delete=False) as f:
        json.dump(data,f,ensure_ascii=False)
    Path(f.name).replace(STATE/(str(week)+'.json'))
    with (STATE/'events.jsonl').open('a') as log:
        print(json.dumps(data,ensure_ascii=False),file=log)
    if kind=='started' or sys.platform!='darwin':
        return
    script='on run argv\n display notification (item 1 of argv) with title "모해먹지" sound name "Glass"\nend run'
    try:
        subprocess.run(['osascript','-e',script,str(week)+' · '+message],timeout=10,check=True)
    except (OSError,subprocess.SubprocessError):
        print('Mac notification request failed. See',STATE,file=sys.stderr)
        with (STATE/'events.jsonl').open('a') as log:
            print(json.dumps(dict(data,kind='notification-error'),ensure_ascii=False),file=log)


def report_result(week,result,backup_used):
    issues=[]
    missing=[k for k,v in result.get('stores',{}).items() if v['gaps']]
    if missing:
        issues.append('21끼 부족 '+', '.join(missing))
    if result.get('ontology',{}).get('mode')!='live' or result.get('ontology',{}).get('status')=='source-unavailable':
        issues.append('개인 DB 실시간 조회 실패')
    if result.get('photos',{}).get('failed'):
        issues.append('사진 생성 실패')
    if result.get('photos',{}).get('pending'):
        issues.append('사진 대기 '+str(result['photos']['pending'])+'건')
    audit=result.get('flyerAudit',{})
    if audit.get('missing'):issues.append('Netto 전단 페이지 누락')
    if audit.get('reviewPages'):issues.append('Netto 추가 검토 '+str(audit['reviewPages'])+'쪽')
    if audit.get('failedReviews'):issues.append('전단 이미지 재검토 실패')
    if backup_used:
        issues.insert(0,'기본 수집 실패, 백업 결과 확인 필요')
    if result.get('status')!='review-required':
        emit(week,'partial',' · '.join(issues) or '검토 필요 · '+result.get('status','미완료'))
    else:
        emit(week,'ready','검사 완료 · 게시 승인 대기')


def missed(now):
    # The latest scheduled Sunday, including a login after a missed weekend.
    sunday=now.date()-dt.timedelta(days=(now.weekday()+1)%7)
    if sunday==now.date() and now.hour<11:
        return
    week=sunday+dt.timedelta(days=1)
    target=STATE/(str(week)+'.json')
    if target.exists():
        item=json.loads(target.read_text())
        if item['kind']!='started' or now-dt.datetime.fromisoformat(item['time'])<dt.timedelta(hours=3):
            return
    emit(week,'missed','주간 실행 완료 기록이 없습니다. Mac 복구 로그를 확인하세요.')


if __name__=='__main__':
    missed(dt.datetime.now(BERLIN))
