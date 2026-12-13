import test from 'node:test';
import assert from 'node:assert/strict';
import {JSDOM} from 'jsdom';
import {extractReviewEvidence} from '../scripts/verify-meal-reviews.mjs';
import {collectOntology} from '../scripts/lib/dortmund-ontology.mjs';
import {compileDortmundWeek} from '../scripts/lib/dortmund-week.mjs';

const offer = {
  체인:'Netto',우편번호:'44369',지점:'Test',지점ID:'A',재료명:'감자',상품명:'Speisekartoffeln',
  수집시각:'2026-12-13T10:00:00+01:00',카테고리:'채소',행사기간:'2026-12-14/2026-12-19',
  상품정보:'5 kg',행사가격:'4.99',앱가격:'',할인율:'',기준가격:'',출처:'https://example.invalid/flyer',
  가격적용단위:'5 kg',총포장량:'5 kg',할인조건:'없음',출처등급:'공식',확인상태:'공식확인',원문근거:'fixture',근거페이지:'1'
};
const deals = new Map([['100',offer]]);
const expected={author:'작성자',sourceServingText:'2인분',ingredients:[{label:'감자 2개'}],steps:[{instruction:'감자를 익힌다.'}]};
const source={sourceRecipeId:'1234',sourceTitle:'감자 요리'};
function page(changes={}) {
  const recipe={'@type':'Recipe', name:source.sourceTitle,author:{name:expected.author},recipeYield:'2 servings',
    recipeIngredient:['감자 2개'],recipeInstructions:[{text:'감자를 익힌다.'}],aggregateRating:{reviewCount:3,ratingValue:4.5},...changes};
  return '<link rel="canonical" href="https://www.10000recipe.com/recipe/1234">'+
    '<script type="application/ld+json">'+JSON.stringify(recipe)+'</script><div class="view_reply"><div class="reply_tit">요리 후기 3</div></div>';
}

test('current review count cannot validate changed source facts',()=>{
  assert.equal(extractReviewEvidence(page(),source,expected).status,'verified');
  for (const change of [{author:{name:'다른 사람'}},{recipeYield:'4 servings'},{recipeIngredient:['감자 3개']},
    {recipeInstructions:[{text:'생략'}]}, {aggregateRating:{reviewCount:9,ratingValue:5}}]) {
    assert.equal(extractReviewEvidence(page(change),source,expected).status,'unverified');
  }
});

test('missing DB and a valid empty query have distinct results, and unrelated exports fail',async()=>{
  const db={findCandidateMetadata:()=>{throw new Error('offline');},exportCandidateFacts:()=>[]};
  const offline=await collectOntology(deals,{db});
  assert.equal(offline.report.status,'source-unavailable');
  assert.equal(offline.report.candidates,null);
  db.findCandidateMetadata=({tenant})=>{assert.equal(tenant,'recipe-full'); return [];};
  const empty=await collectOntology(deals,{db});
  assert.equal(empty.report.candidates,0);
  assert.equal(empty.report.status,'no-eligible-sources');
  await assert.rejects(collectOntology(deals,{sourceExport:{database:'other',tenant:'recipe-full'}}),/onto_personal/);
});

test('verified source attribution and local preference survive rendering without exposing private evidence',()=>{
  const csv=Object.keys(offer).join(',')+'\n'+Object.values(offer).join(',');
  const coverage='대상주간,실제우편번호,지점ID,체인,지점,확인한URL,상태,수집상품수,원문페이지수,확인페이지수\n'+
    '2026-12-14,44369,A,Netto,Test,https://example.invalid/flyer,일부수집,1,2,1';
  const dish={title:'시험용 감자 한 끼',main:'100',minutes:20,meal:'점심',day:0,cuisine:'원문 추천',kind:'more',
    ingredients:[{product:'100',text:'감자 2개'}],extras:['양파 1개'],steps:['감자 손질','양파 손질','함께 익히기'],
    source:{id:'1234',url:'https://www.10000recipe.com/recipe/1234',author:'작성자',title:'감자 요리',
      rating:4.5,reviewCount:3,changes:'계량 표기 정리',checkedAt:'2026-12-13',hash:'private-test-hash'}};
  const {html,report}=compileDortmundWeek(csv,coverage,'2026-12-14',[dish]);
  assert.equal(report.sourceMenus,1);
  assert.ok(!html.includes('private-test-hash'));
  const dom=new JSDOM(html,{url:'https://example.invalid/',runScripts:'dangerously'});
  const doc=dom.window.document;
  const card=doc.querySelector('#weekly [data-source-id]');
  assert.equal(card.querySelector('.recipe-credit'),null);
  assert.equal(card.querySelector('.source-attribution a').href,dish.source.url);
  assert.match(card.textContent,/원문 후기 3개/);
  doc.querySelector('#fill-week').click();
  assert.equal(doc.querySelector('[data-slot="0-1"]').textContent,dish.title);
  doc.querySelector('#undo-fill').click();
  card.querySelector('[data-preference="avoid"]').click();
  doc.querySelector('#fill-week').click();
  assert.notEqual(doc.querySelector('[data-slot="0-1"]').textContent,dish.title);
  dom.window.close();
});
