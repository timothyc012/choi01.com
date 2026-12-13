"""Preserve original session files and exclude offers without a validity period."""
from collections import Counter
import csv
import hashlib
import json
from urllib.parse import urlsplit
from pathlib import Path
import sys
import subprocess
import flyer_pages


def load(path):
    with path.open(encoding='utf-8-sig',newline='') as stream:
        return list(csv.DictReader(stream,strict=True))


def save(path,rows):
    with path.open('x',encoding='utf-8',newline='') as stream:
        writer=csv.DictWriter(stream,fieldnames=list(rows[0]),quoting=csv.QUOTE_ALL)
        writer.writeheader()
        writer.writerows(rows)


def bind_lidl(raw,branches,offers):
    # A local address key is distinct from a retailer-issued ID. Require the
    # actual branch snapshot and a matching dated brochure link for every row.
    folder=raw/'lidl_evidence'
    snapshot=folder/'branch-snapshot.txt'
    links=folder/'branch-links.json'
    if not (snapshot.is_file() and links.is_file()):
        return
    url='https://www.lidl.de/s/de-DE/filialen/dortmund/huckarder-allee-27/'
    address='Huckarder Allee 27, 44369 Dortmund'
    if url not in snapshot.read_text() or 'Huckarder Allee 27' not in snapshot.read_text():
        return
    paths=set()
    for entry in json.loads(links.read_text()):
        link=urlsplit(entry.get('href',''))
        if link.scheme=='https' and link.netloc=='www.lidl.de' and link.path.startswith('/l/prospekte/aktionsprospekt-'):
            paths.add(link.path.split('/')[3])
    for branch in branches:
        if (branch['체인']!='Lidl' or branch['지점ID'] or branch['지점']!=address
                or branch['실제우편번호']!='44369' or not branch['확인한URL'].startswith(url)):
            continue
        rows=[r for r in offers if r['체인']=='Lidl' and r['지점']==address and not r['지점ID']]
        sources=[urlsplit(r['출처']) for r in rows]
        if rows and all(s.scheme=='https' and s.netloc=='www.lidl.de' and
                        any(s.path.startswith('/l/prospekte/'+p+'/') for p in paths) for s in sources):
            for r in [branch,*rows]:
                r['지점ID']='local-lidl-44369-huckarder-allee-27'
            branch['누락이유']+=' 공식 지점 URL과 전단 연결 대조, 내부 주소 키 사용.'


def verified_prices(raw,branches,offers):
    # An app discount can be unresolved while the regular shelf offer is valid.
    # Require exact source page bytes and human-reviewed price and unit.
    rules=json.loads((Path(__file__).resolve().parents[1]/'references/verified-prices.json').read_text())
    for branch in branches:
        week=branch['대상주간'] if '대상주간' in branch else None
        review=raw/f'offer_review_{week}.csv'
        if week not in rules or branch['체인']!='Lidl' or not review.is_file():
            continue
        seen={r['상품명'] for r in offers if r['체인']=='Lidl'}
        for row in load(review):
            product=row['상품명']
            if (product in seen or product not in rules[week] or row['체인']!='Lidl' or
                    row['지점']!=branch['지점'] or row['지점ID']!=branch['지점ID'] or row['우편번호']!='44369'):
                continue
            page,digest,price,unit=rules[week][product]
            src=raw/'lidl_evidence/weekly-pages'/f'page-{page:02}.jpg'
            if (not src.is_file() or hashlib.sha256(src.read_bytes()).hexdigest()!=digest or
                    row['행사가격']!=price or row['가격적용단위']!=unit or
                    row['행사시작일']!=week or row['행사종료일']!='2026-12-19' or
                    not urlsplit(row['출처']).path.endswith('/page/'+str(page))):
                continue
            item={k:row[k] for k in offers[0]}
            item.update(앱가격='',할인조건='없음',총포장량=unit,판매방식='포장판매',
                        원문근거=f'{product} · {unit} · {price} EUR (Lidl Plus 제외)')
            offers.append(item)
            seen.add(product)
            branch['수집상품수']=int(branch['수집상품수'])+1



def inspect_netto(raw,inputs,branches,offers,cache):
    """The PDF audit is independent of collection. Never promote inferred rows."""
    folder=raw/'netto_evidence'
    stores=[b for b in branches if b['체인']=='Netto' and b['실제우편번호']=='44369']
    if not stores:return
    checks=[]
    files=sorted(folder.glob('*.pdf'))
    for pdf in files:
        if pdf.is_symlink() or not pdf.resolve().is_relative_to(raw.resolve()):continue
        try:
            rows=[r for r in offers if r['체인']=='Netto' and r['우편번호']=='44369'
                  and ('/'+pdf.stem+'/' in r['출처'] or len(files)==1)]
            check=flyer_pages.audit(pdf,rows,cache)
            checks.append(check)
        except (ValueError,OSError,subprocess.SubprocessError,TypeError) as err:
            checks.append({'error':type(err).__name__})
    pages=sum(c.get('processed',0) for c in checks)
    gaps=sum(len(c.get('failed',[])) for c in checks)
    review=sum(len(c.get('reviewPages',[])) for c in checks)
    unavailable=not checks or any(c.get('error') for c in checks)
    failedReviews=sum(bool(v.get('error')) for c in checks for v in c.get('visualChecks',[]))
    expected=max([int(b['원문페이지수'] or 0) for b in stores])
    missing=unavailable or gaps>0 or pages<expected
    summary=dict(processed=pages,missing=missing,failedPages=gaps,reviewPages=review,
                 failedReviews=failedReviews,needsReview=bool(missing or review or failedReviews))
    flyer_pages.atomic(inputs.parent/'flyer-pages.json',dict(summary=summary,files=checks))
    if summary['needsReview']:
        for b in stores:
            if b['상태']=='수집완료':b['상태']='일부수집'
            b['누락이유']+=' '+('전단 원문 또는 페이지 누락. ' if missing else '')+f'자동 대조 후 검토 대상 {review}쪽.'
    print('Netto PDF audit:',summary,flush=True)


def prepare(raw,inputs,name,cache=None):
    offers=load(raw/name)
    branches=load(raw/'coverage.csv')
    key=lambda row: (row['체인'],row['지점ID'],row['지점'],row.get('우편번호',row.get('실제우편번호')))
    totals=Counter(map(key,offers))
    if any(totals[key(r)]!=int(r['수집상품수']) for r in branches) or set(totals)-set(map(key,branches)):
        raise ValueError('Raw branch totals differ')
    verified_prices(raw,branches,offers)
    bind_lidl(raw,branches,offers)
    totals=Counter(map(key,offers))
    blocked=[r for r in offers if not r['행사기간'].strip()]
    if blocked:
        save(inputs.parent/'missing-period.csv',blocked)
    conflicts=[r for r in offers if r['행사기간'].strip() and flyer_pages.unit_conflict(r)]
    if conflicts:
        save(inputs.parent/'unit-conflicts.csv',conflicts)
    kept=[r for r in offers if r['행사기간'].strip() and r not in conflicts]
    if not kept:
        raise ValueError('No dated offers')
    counts=Counter(map(key,kept))
    for row in branches:
        missing=totals[key(row)]-counts[key(row)]
        if missing:
            row['수집상품수']=counts[key(row)]
            mismatches=sum(key(item)==key(row) for item in conflicts)
            if missing>mismatches:row['누락이유']+=f' 행사기간 누락 {missing-mismatches}건 별도 보류.'
            if mismatches:row['누락이유']+=f' 단가 불일치 {mismatches}건 별도 보류.'
            if row['상태']=='수집완료':
                row['상태']='일부수집'
    if cache is not None:
        inspect_netto(raw,inputs,branches,kept,cache)
    save(inputs/name,kept)
    save(inputs/'coverage.csv',branches)
    print('Dated offers:',len(kept),'Missing period:',len(blocked))


if __name__=='__main__':
    prepare(Path(sys.argv[1]),Path(sys.argv[2]),sys.argv[3],Path(sys.argv[4]) if len(sys.argv)>4 else None)
