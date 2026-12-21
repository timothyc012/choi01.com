import {readFileSync} from 'node:fs';
import test from 'node:test';
import assert from 'node:assert/strict';
import {JSDOM} from 'jsdom';
import {compileDortmundWeek, cookingEvidence, nextMonday} from '../scripts/lib/dortmund-week.mjs';
import {buildTemplates} from '../scripts/lib/flyer-recipes.mjs';
import recipes from '../data/mohemeokji/dortmund-recipes.json' with {type:'json'};
import products from '../data/mohemeokji/dortmund-products.json' with {type:'json'};

const studio = readFileSync(new URL('../public/mohemeokji/meal-studio.js',import.meta.url),'utf8');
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

test('Berlin week rolls over at local midnight and generated pages cross calendar years', () => {
  assert.equal(nextMonday(new Date('2026-12-27T22:59Z')), week);
  assert.equal(nextMonday(new Date('2026-12-27T23:00Z')), '2027-01-04');
  const rows = Object.values(products).map(p=>offer(p));
  const {html,report} = compile(rows);
  assert.equal(report.complete,true);
  assert.equal(report.recipeAudit.length,recipes.length);
  assert.equal(report.cookTested,0);
  assert.match(html,/1월 3일 일요일/);
  assert.doesNotMatch(html,/2026-12-14|12월 14일|€5\.49/);
  assert.equal(compile(rows).html,html);
});

test('one store cannot borrow a second branch price or carry old discounts into a new week', () => {
  const {html,report}=compile([
    offer(products[226],{지점:'<img src=x onerror=alert(1)>'}),
    offer(products[97],{지점:'B',지점ID:'B'}),
    offer(products[201],{지점:'<img src=x onerror=alert(1)>',행사가격:'',앱가격:'0.49',할인조건:'쿠폰'}),
    offer(products[218],{지점:'<img src=x onerror=alert(1)>',상품명:'Unreviewed smoked salmon'}),
  ]);
  const dom=new JSDOM(html,{runScripts:'dangerously',url:'https://example.invalid/'});
  const doc=dom.window.document;
  assert.equal(report.complete,false);
  assert.equal(report.review.length,2);
  assert.equal(doc.querySelectorAll('#offers img').length,0);
  assert.equal(doc.querySelectorAll('#weekly .dish').length,10);
  assert.equal(doc.querySelector('#item-97'),null);
  assert.match(doc.querySelector('[data-recipe="목살 김치 두루치기"]').textContent,/별도 준비.*양파/);
  assert.equal(doc.querySelector('#item-226').dataset.pack,'500');
  assert.match(doc.querySelector('#chosen-price').textContent,/€2.49/);
  dom.window.close();
  assert.throws(()=>compile([offer(products[226],{행사기간:'2026-12-14/2026-12-19'})]),/outside target week/);
});

test('limited offers remain usable after their day with purchase deadlines and ambiguous variants are withheld', () => {
  const offerStart='2026-12-29';
  const {html}=compile([
    offer(products[99],{행사기간:`${offerStart}/${offerStart}`}),
    offer(products[226]),offer(products[226],{가격적용단위:'1 kg'}),
  ]);
  const doc=new JSDOM(html).window.document;
  assert.equal(doc.querySelector('#item-226'),null);
  const hits=[...doc.querySelectorAll('[data-main="99"]')];
  assert.ok(hits.length>0);
  assert.ok(hits.every(d=>d.closest('.day').id>=`day-${offerStart}`));
  assert.ok(hits.some(d=>d.closest('.day').id>`day-${offerStart}`));
  assert.ok(hits.every(d=>d.dataset.purchaseDeadline===offerStart));
});

test('a cook record is invalidated when recipe contents change', () => {
  const recipe=structuredClone(recipes[0]);
  const {digest}=cookingEvidence(recipe);
  recipe.cookTest={digest,date:'2026-12-01',reference:'fixture',notes:'test',result:'passed'};
  assert.equal(cookingEvidence(recipe).status,'tested');
  recipe.steps[0]+=' 변경';
  assert.equal(cookingEvidence(recipe).status,'changed');
});

test('flyer browsing keeps conditional rows separate from purchasable ingredients', () => {
  const 출처 = 'https://wochenprospekt.netto-online.de/weekly/page/1';
  const marker = 'New </div><img src=x onerror=alert(1)> product';
  const rows = [
    offer(products[505],{출처}),offer(products[95],{출처}),
    offer(products[95],{출처,상품명:marker}),
    offer(products[98],{출처,할인조건:'쿠폰',앱가격:'0.49'}),
    offer(products[95],{출처:'https://wochenprospekt.netto-online.de.invalid/weekly',상품명:'wrong host'}),
    offer(products[95],{출처,지점:'OTHER',지점ID:'B',상품명:'other branch'})
  ];
  const doc = new JSDOM(compile(rows).html).window.document;
  const catalog = JSON.parse(doc.querySelector('#flyer-catalog').textContent);
  assert.deepEqual(catalog.map(row=>row.de), rows.slice(0,4).map(row=>row.상품명));
  assert.deepEqual(catalog.map(row=>row.main),['505','95','','']);
  assert.equal(catalog[3].app,49);
  assert.equal(doc.querySelector('#item-98,img[onerror]'),null);
});

test('quick buttons cover all main ingredients and equivalent meats retain their own offer', () => {
  const all = new JSDOM(compile(Object.values(products).map(p=>offer(p))).html).window.document;
  const ids = [...all.querySelectorAll('#main-ingredient option')].map(o=>o.value).filter(id=>id!=='week');
  assert(ids.length>10);
  assert.deepEqual([...all.querySelectorAll('#quick button')].map(b=>b.value),ids);
  const rows = [offer(products[505],{행사가격:'6.99'}),offer(products[320],{행사가격:'8.99'})];
  const doc = new JSDOM(compile(rows).html).window.document;
  const alt = doc.querySelector('.dish[data-alternative][data-main="505"]');
  assert(alt?.querySelector('a[href="#item-505"]'));
  assert.equal(alt.querySelector('a[href="#item-320"]'),null);
  assert.match(doc.querySelector('#item-505').textContent,/€6\.99/);
  assert(doc.querySelector('.dish[data-main="320"][data-recipe-key="'+alt.dataset.recipeKey+'"]'));
});

test('flyer recipes cover the selected week without entering automatic plans or charging conditional prices', () => {
  const page = new JSDOM(readFileSync(new URL('../public/mohemeokji/menu-2026-12-21.html',import.meta.url),'utf8'),{
    runScripts:'dangerously',url:'https://choi01.com/mohemeokji/menu-2026-12-21.html'
  });
  const {document,weeklyItems,quote}=page.window;
  try {
    const rows=JSON.parse(document.getElementById('flyer-catalog').textContent);
    assert(rows.length>0);
    const guides=[...document.querySelectorAll('.dish[data-guide]')];
    assert(guides.length>0);
    assert.equal(guides.length,rows.filter(row=>row.guide).length);
    assert.equal(document.querySelectorAll('#weekly [data-guide]').length,0);
    assert.equal(document.querySelector('#match-count').textContent,document.querySelectorAll('#weekly .dish:not([hidden])').length+'개 메뉴');
    assert.equal(new Set(rows.filter(row=>row.guide).map(row=>row.guide.title)).size,guides.length);
    const byId=new Map(guides.map(dish=>[dish.dataset.main,dish]));
    assert.equal(byId.size,guides.length);
    for(const row of rows) {
      if(!row.guide) {
        assert(document.querySelector('#weekly .dish[data-main="'+row.main+'"]'),row.de);
        continue;
      }
      const dish=byId.get(row.main);
      assert.equal(dish.dataset.recipe,row.guide.title);
      assert(dish.querySelectorAll('.recipe-steps li').length>=3);
      assert(!dish.textContent.includes('@'));
      const items=weeklyItems({'6-2':row.guide.title});
      assert(items.every(i=>!i.unknown),row.de);
      const main=items.find(i=>i.offer);
      assert.equal(main.store,row.store);
      assert.equal(main.offer.querySelector('span').textContent,row.de);
      if(row.condition||row.app) assert.equal(quote(main),null,row.de);
    }
  } finally { page.window.close(); }
});

test('flyer guides name colliding products, report unlinked rows and price only matching units', () => {
  const 출처 = 'https://wochenprospekt.netto-online.de/weekly/page/1';
  const marker = 'Kräuter </option><img src=x onerror=alert(1)>';
  const flyer = (재료명,상품명,options={}) => offer({store:'Netto',product:상품명},{출처,재료명,가격적용단위:'200 g',총포장량:'200 g',...options});
  const rows = [
    offer(products[505],{출처,재료명:''}),
    flyer('크림치즈','Frischkäse Natur'), flyer('크림치즈',marker),
    flyer('트러플 크림치즈','Frischkäse Trüffel',{할인조건:'쿠폰'}),
    flyer('케첩','Ketchup Flasche',{가격적용단위:'500 ml',총포장량:'500 ml'}),
    flyer('케첩','Ketchup Eimer',{가격적용단위:'1 kg',총포장량:'1 kg'}),
    flyer('세라노 햄','Serrano Schinken'),
    flyer('머스터드','Senf'), flyer('머스터드','Senf',{행사가격:'3.99',가격적용단위:'500 g',총포장량:'500 g'}),
    flyer('조리법이 없는 재료','Unbekannt')
  ];
  const {html,report} = compile(rows);
  assert.deepEqual(report.flyerGuides,{linked:8,unlinked:['Netto Unbekannt']});
  const page = new JSDOM(html,{runScripts:'dangerously',url:'https://choi01.com/mohemeokji/menu-'+week+'.html',beforeParse(window) {
    window.HTMLDialogElement.prototype.showModal = function () { this.open = true; };
    window.HTMLDialogElement.prototype.close = function () { this.open = false; };
  }});
  const {document,weeklyItems,quote} = page.window;
  try {
    const catalog = JSON.parse(document.getElementById('flyer-catalog').textContent);
    assert.equal(catalog.length,rows.length);
    const guide = de => catalog.find(row=>row.de===de).guide;
    const price = de => quote(weeklyItems({'6-2':guide(de).title}).find(item=>item.offer));
    assert.equal(guide('Unbekannt'),undefined);
    assert.equal(guide('Frischkäse Natur').title,'크림치즈 베이글 브런치 · Netto · Frischkäse Natur');
    assert.equal(guide(marker).title,'크림치즈 베이글 브런치 · Netto · '+marker);
    assert.equal(guide('Serrano Schinken').title.split(' · ').length,2);
    assert.deepEqual(catalog.filter(row=>row.de==='Senf').map(row=>row.guide.title),
      ['머스터드 감자 샐러드 · Netto · Senf · 200 g','머스터드 감자 샐러드 · Netto · Senf · 500 g']);
    assert(guide('Frischkäse Natur').steps.some(step=>step.includes('크림치즈를 고루')));
    assert(guide('Serrano Schinken').steps.some(step=>step.includes('세라노 햄과 달걀')));
    assert.equal(price('Frischkäse Natur').cents,249);
    assert.equal(price('Ketchup Flasche').cents,249);
    assert.equal(price('Frischkäse Trüffel'),null);
    assert.equal(price('Ketchup Eimer'),null);
    assert.equal(document.querySelector('#match-count').textContent,document.querySelectorAll('#weekly .dish:not([hidden])').length+'개 메뉴');
    for (const select of ['#main-ingredient','#place-name']) {
      const grouped = [...document.querySelectorAll(select+' optgroup option')];
      assert.equal(grouped.length,8,select);
      assert.equal(document.querySelectorAll(select+' > option').length,document.querySelectorAll(select+' option').length-8,select);
    }

    page.window.eval(studio);
    const more = document.getElementById('flyer-more');
    for (let clicks = 0; clicks < 50 && !more.hidden; clicks++) more.click();
    const buttons = [...document.querySelectorAll('.flyer-menu-btn')].map(button=>button.textContent);
    assert.equal(buttons.length,9);
    assert.match(buttons[0],/^메뉴 \d+개 보기$/);
    assert.deepEqual(buttons.slice(1),Array(8).fill('AI 레시피 보기'));
    document.querySelectorAll('.flyer-menu-btn')[1].click();
    const shown = document.querySelector('#choices .dish summary').textContent;
    assert.equal(shown.split('Netto').length,2,shown);
    document.querySelector('#choices .dish .place-dish').click();
    const title = document.querySelector('#place-name').value;
    assert(catalog.some(row=>row.guide?.title===title));
    document.querySelector('#place-dialog form').dispatchEvent(new page.window.Event('submit',{cancelable:true}));
    assert(Object.values(JSON.parse(page.window.localStorage.getItem('mohemeokji:44369:'+week))).includes(title));
    assert.equal(document.querySelector('img[onerror]'),null);
  } finally { page.window.close(); }
});

test('a malformed flyer recipe stops the build instead of silently losing its products', () => {
  assert.throws(()=>buildTemplates([{names:['이름만 있는 조리법']}]),/Invalid recipe template 0/);
  assert.throws(()=>buildTemplates({}),/must be a list/);
});
