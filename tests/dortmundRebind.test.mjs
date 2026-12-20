import test from 'node:test';
import assert from 'node:assert/strict';
import {JSDOM} from 'jsdom';
import {compileDortmundWeek, cookingEvidence, nextMonday} from '../scripts/lib/dortmund-week.mjs';
import recipes from '../data/mohemeokji/dortmund-recipes.json' with {type:'json'};
import products from '../data/mohemeokji/dortmund-products.json' with {type:'json'};

const week = '2026-12-28';
const period = week+'/2027-01-02';
function csv(rows) {
  const keys = Object.keys(rows[0]);
  return [keys.join(','), ...rows.map(row=>keys.map(key=>'"'+String(row[key]).replaceAll('"','""')+'"').join(','))].join('\n');
}
function offer(product, options={}) {
  return {수집시각:'2026-12-27T09:05:00+01:00', 체인:product.store, 지점:'TEST', 지점ID:'A',
    우편번호:'44369', 카테고리:'test', 행사기간:period, 상품명:product.product, 상품정보:'', 행사가격:'2.49',
    앱가격:'', 할인율:'', 기준가격:'', 출처:'https://example.invalid/flyer', 출처등급:'공식', 확인상태:'공식확인',
    할인조건:'없음', 가격적용단위:'500 g', 총포장량:'500 g', 원문근거:'fixture', 근거페이지:'1', ...options};
}
function compile(rows) {
  const branches = new Map();
  for (const row of rows) {
    const key = row.체인 + row.지점ID;
    if (!branches.has(key)) branches.set(key,{대상주간:week, 실제우편번호:row.우편번호, 지점ID:row.지점ID,
      체인:row.체인,지점:row.지점,확인한URL:row.출처,상태:'일부수집',수집상품수:0,원문페이지수:2,확인페이지수:1});
    branches.get(key).수집상품수++;
  }
  return compileDortmundWeek(csv(rows),csv([...branches.values()]),week);
}

test('a different branch can supply an equivalent fresh ingredient without borrowing prices',()=>{
  const {html,report}=compile([offer(products[500]),offer(products[97])]);
  const doc=new JSDOM(html).window.document;
  const recipe=recipes.find(r=>r.main==='94');
  const card=[...doc.querySelectorAll('details.dish')].find(el=>el.querySelector('summary').textContent.startsWith(recipe.title));
  assert.equal(card.dataset.main,'500');
  assert.equal(card.dataset.recipeKey,cookingEvidence(recipe).digest);
  assert.match(card.querySelector('small').textContent,/EDEKA/);
  assert.equal(card.querySelector('a[href="#item-97"]'),null);
  assert.equal(report.matches.find(r=>r.id==='500').store,'EDEKA');
  assert.ok(report.stores.EDEKA.menus>0);
  assert.equal(compile([offer(products[500],{상품상태:'냉동'})]).report.stores.EDEKA.menus,0);
});
