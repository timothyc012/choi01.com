"""Project one selected branch per chain into the immutable MCP snapshot schema."""
import json, hashlib, sys
from pathlib import Path
from quarantine import load, save


def project(candidate, destination):
    report=json.loads((candidate/'report.json').read_text())
    source=candidate/'input'
    name='supermarket_food_offers_'+report['week']+'.csv'
    coverage=load(source/'coverage.csv')
    offers=load(source/name)
    for filename,field in [(name,'csv'),('coverage.csv','coverage')]:
        if hashlib.sha256((source/filename).read_bytes()).hexdigest()!=report['hashes'][field]:
            raise ValueError('Candidate inputs changed')
    selected=[]
    rows=[]
    for store,info in report['stores'].items():
        branches=[r for r in coverage if r['체인']==store and r['실제우편번호']=='44369'
                  and (not info['selected'] or '|'.join([store,r['지점'],r['지점ID']])==info['selected'])]
        if len(branches)!=1:
            raise ValueError('Unresolved branch: '+store)
        branch=branches[0]
        identity=dict(chain=store,postcode='44369',branch=branch['지점'].strip())
        key='branch-'+hashlib.sha256(json.dumps(identity,sort_keys=True,ensure_ascii=False,separators=(',',':')).encode()).hexdigest()[:16]
        matched=[dict(r,지점ID=key) for r in offers if r['체인']==store and r['우편번호']=='44369' and
                 r['지점']==branch['지점'] and r['지점ID']==branch['지점ID']]
        if len(matched)!=int(branch['수집상품수']):
            raise ValueError('Count mismatch: '+store)
        rows.extend(matched)
        selected.append(dict(branch,지점ID=key))
    destination.mkdir(mode=0o700)
    save(destination/name,rows)
    save(destination/'coverage.csv',selected)


if __name__=='__main__':
    project(*map(Path,sys.argv[1:]))
