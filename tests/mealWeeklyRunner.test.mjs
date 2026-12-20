import test from 'node:test';
import {execFileSync} from 'node:child_process';

test('missed primary run recovers via DeepSeek, validates backup separately and never promotes it',()=>{
  execFileSync('python3',['-B','-c',`
import tempfile,sys,json,datetime
from zoneinfo import ZoneInfo
from pathlib import Path
from unittest.mock import patch
from types import SimpleNamespace
sys.path.insert(0,'docs/skills/mohemeokji-weekly/scripts')
import update
assert update.backup.MODEL=='opencode-go/deepseek-v4.1-flash'
with tempfile.TemporaryDirectory() as work:
    repo = Path(work)
    (repo/'node_modules/jsdom').mkdir(parents=True)
    today=datetime.datetime.now(ZoneInfo('Europe/Berlin')).date()
    week=(today+datetime.timedelta(days=((7-today.weekday())%7 or 7))).isoformat()
    url='https://www.rewe.de/angebote/dortmund/'
    offer_header='체인,지점ID,지점,우편번호,출처,상품명,상품정보,행사기간,수집시각,행사가격,확인상태,출처등급,원문근거,가격적용단위'
    coverage_header='대상주간,체인,지점ID,지점,실제우편번호,확인한URL,수집상품수,상태,원문페이지수,확인페이지수,누락이유,요청우편번호,수집시각'
    offer_row=','.join(['REWE','R1','Markt','44369',url,'Butter','250 g',week+'/'+week,week+'T09:00:00+01:00','1.99','공식확인','공식','REWE Angebot','250 g'])
    coverage_row=','.join([week,'REWE','R1','Markt','44369',url,'1','수집완료','1','1','','44369',week+'T09:00:00+01:00'])
    offer_csv=chr(10).join([offer_header,offer_row])
    coverage_csv=chr(10).join([coverage_header,coverage_row])
    ask_output='===OFFERS==='+chr(10)+offer_csv+chr(10)+'===COVERAGE==='+chr(10)+coverage_csv
    calls=[]
    def run(cmd,**kwargs):
        if cmd[0]=='git':
            return SimpleNamespace(returncode=0)
        calls.append(list(cmd))
        output = Path(cmd[cmd.index('--output')+1])
        output.mkdir()
        if '--aside' in cmd:
            return SimpleNamespace(returncode=1)
        assert '--backup' in cmd and '--input' in cmd
        input_dir=Path(cmd[cmd.index('--input')+1])
        assert url in (input_dir/'coverage.csv').read_text()
        assert url in (input_dir/f'supermarket_food_offers_{week}.csv').read_text()
        (output/'report.json').write_text('{"collector":"deepseek-backup","stores":{}}')
        return SimpleNamespace(returncode=2)
    with patch.object(update,'checkout',return_value=repo),patch.object(update.subprocess,'check_output',return_value=str(repo/'.git')),patch.object(update.subprocess,'run',side_effect=run),patch.object(update.backup,'ask',return_value=ask_output),patch.object(sys,'argv',['update.py']):
        assert update.main()==2 and len(calls)==2
        receipt=next(repo.rglob('last-*.json'))
        assert json.loads(receipt.read_text())['code']==2
`]);
});

test('backup recovery rejects non-https sources without saving data',()=>{
  execFileSync('python3',['-B','-c',`
import tempfile,sys,datetime
from zoneinfo import ZoneInfo
from pathlib import Path
from unittest.mock import patch
sys.path.insert(0,'docs/skills/mohemeokji-weekly/scripts')
import backup
with tempfile.TemporaryDirectory() as work:
    root=Path(work)
    today=datetime.datetime.now(ZoneInfo('Europe/Berlin')).date()
    week=(today+datetime.timedelta(days=((7-today.weekday())%7 or 7))).isoformat()
    url='http://www.rewe.de/angebote/dortmund/'
    offer_header='체인,지점ID,지점,우편번호,출처,상품명,상품정보,행사기간,수집시각,행사가격,확인상태,출처등급,원문근거,가격적용단위'
    coverage_header='대상주간,체인,지점ID,지점,실제우편번호,확인한URL,수집상품수,상태,원문페이지수,확인페이지수,누락이유,요청우편번호,수집시각'
    offer_row=','.join(['REWE','R1','Markt','44369',url,'Butter','250 g',week+'/'+week,week+'T09:00:00+01:00','1.99','공식확인','공식','REWE Angebot','250 g'])
    coverage_row=','.join([week,'REWE','R1','Markt','44369',url,'1','수집완료','1','1','','44369',week+'T09:00:00+01:00'])
    bad='===OFFERS==='+chr(10)+offer_header+chr(10)+offer_row+chr(10)+'===COVERAGE==='+chr(10)+coverage_header+chr(10)+coverage_row
    with patch.object(backup,'ask',return_value=bad) as ask:
        raised=False
        try:
            backup.recover(root/'bad', datetime.date.fromisoformat(week))
        except ValueError:
            raised=True
        assert raised and 0 < ask.call_count <= 2
        assert not any(root.rglob('*.csv'))
`]);
});

test('session recovery keeps the raw counts and quarantines only undated rows',()=>{
  execFileSync('python3',['-B','-c',`
import tempfile,sys,json
from pathlib import Path
sys.path.insert(0,'docs/skills/mohemeokji-weekly/scripts')
from quarantine import prepare,save,load
with tempfile.TemporaryDirectory() as work:
    raw=Path(work)/'original'
    inputs=Path(work)/'input'
    folder=raw/'lidl_evidence'
    folder.mkdir(parents=True)
    inputs.mkdir()
    url='https://www.lidl.de/s/de-DE/filialen/dortmund/huckarder-allee-27/'
    source='https://www.lidl.de/l/prospekte/aktionsprospekt-week/'
    (folder/'branch-snapshot.txt').write_text(url+' Huckarder Allee 27')
    (folder/'branch-links.json').write_text(json.dumps([{'href':source+'ar/1'}]))
    common=dict(체인='Lidl',지점ID='',지점='Huckarder Allee 27, 44369 Dortmund')
    week='2026-12-14'
    save(raw/'coverage.csv',[dict(common,실제우편번호='44369',확인한URL=url,수집상품수=2,누락이유='',상태='수집완료')])
    save(raw/f'supermarket_food_offers_{week}.csv',[dict(common,우편번호='44369',출처=source+'view/1',행사기간=p) for p in ['14.12.2026-19.12.2026','']])
    prepare(raw,inputs,f'supermarket_food_offers_{week}.csv')
    result=load(inputs/'coverage.csv')[0]
    assert result['지점ID'].startswith('local-') and result['수집상품수']=='1'
    assert result['상태']=='일부수집' and '누락 1건' in result['누락이유']
    assert len(load(raw/f'supermarket_food_offers_{week}.csv'))==2 and len(load(raw.parent/'missing-period.csv'))==1
`]);
});

test('independent notice monitor reports missed and stalled updates once, including Monday login',()=>{
  execFileSync('python3',['-B','-c',`
import tempfile,sys,json,datetime
from pathlib import Path
from unittest.mock import patch
sys.path.insert(0,'docs/skills/mohemeokji-weekly/scripts')
import notice
with tempfile.TemporaryDirectory() as work, patch.object(notice.sys,'platform','darwin'),patch.object(notice.subprocess,'run') as sent:
    notice.STATE=Path(work)
    sunday=datetime.datetime(2026,12,13,10,5,tzinfo=notice.BERLIN)
    notice.missed(sunday)
    assert not sent.called
    notice.missed(sunday+datetime.timedelta(days=1))
    notice.missed(sunday+datetime.timedelta(days=1,hours=1))
    assert sent.call_count==1
    state=notice.STATE/'2026-12-14.json'
    state.write_text(json.dumps(dict(kind='started',time=sunday.isoformat())))
    notice.missed(sunday+datetime.timedelta(hours=1))
    assert sent.call_count==1
    notice.missed(sunday+datetime.timedelta(hours=4))
    assert sent.call_count==2
    notice.report_result('2026-12-14',{'status':'incomplete','stores':{'REWE':{'gaps':['Mon']}}},False)
    assert 'REWE' in json.loads(state.read_text())['message']
    notice.missed(sunday+datetime.timedelta(days=1))
    assert sent.call_count==3
`]);
});

test('flyer audit distinguishes missing pages, unmatched products and inconsistent unit prices',()=>{
  execFileSync('python3',['-B','-c',`
import tempfile,sys,json
from pathlib import Path
from unittest.mock import patch
sys.path.insert(0,'docs/skills/mohemeokji-weekly/scripts')
import flyer_pages as f
assert f.unit_conflict(dict(가격적용단위='500 g',행사가격='1.99',원문근거='Paprika (3.38 / kg)'))
assert not f.unit_conflict(dict(가격적용단위='500 g',행사가격='1.99',원문근거='Paprika (3,98 / kg)'))
rows=[dict(상품명='Lauch',근거페이지='62')]
assert 'Lauch' in f.compare(dict(page=2,text='Lauch',attempts=1),rows)['unmatched']
assert not f.compare(dict(page=62,text='Lauch',attempts=1),rows)['unmatched']
with tempfile.TemporaryDirectory() as work:
    cache=Path(work)
    doc=cache/'test.pdf'
    doc.write_bytes(b'flyer')
    attempts=[]
    def extract(argv,**kwargs):
        if argv[0]=='pdfinfo':return 'Pages: 3'
        if argv[0]=='pdftoppm':
            n=int(argv[2]);attempts.append(n)
            if n==2 and attempts.count(n)==1 or n==3:raise OSError()
            Path(argv[-1]+'.jpg').write_bytes(b'image')
        return 'Lauch and Mozzarella'
    with patch.object(f,'command',side_effect=extract):
        audit=f.audit(doc,rows,cache,False)
        assert audit['total']==3 and audit['processed']==2 and audit['failed']==[3]
        assert sorted(attempts)==[1,2,2,3,3]
        attempts.clear()
        f.audit(doc,rows,cache,False)
        assert attempts==[3,3]
`]);
});
