import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { JSDOM } from 'jsdom';

const page = readFileSync(new URL('../public/mohemeokji/menu-2026-12-14.html', import.meta.url), 'utf8');

const studio = readFileSync(new URL('../public/mohemeokji/meal-studio.js', import.meta.url), 'utf8');

function openWeek(t, saved = {}) {
  const dom = new JSDOM(page, {
    url: 'https://choi01.com/mohemeokji/menu-2026-12-14',
    runScripts: 'dangerously',
    beforeParse(window) {
      for (const [key, value] of Object.entries(saved)) window.localStorage.setItem(key, value);
      window.HTMLDialogElement.prototype.showModal = function () { this.open = true; };
      window.HTMLDialogElement.prototype.close = function () { this.open = false; };
    }
  });
  const { window } = dom;
  window.eval(studio);
  t.after(() => window.close());
  const get = selector => window.document.querySelector(selector);
  const all = selector => [...window.document.querySelectorAll(selector)];
  function change(selector, value) {
    get(selector).value = value;
    get(selector).dispatchEvent(new window.Event('change'));
  }
  return { window, get, all, change };
}

for (const store of ['REWE', 'EDEKA', 'Netto', 'Lidl']) {
  test(store + ' fills all 21 meals with branch-specific offers and restores the list', t => {
    const { get, all, change, window } = openWeek(t);
    change('#shop-filter', store);
    get('#fill-week').click();
    const planned = all('[data-slot]').map(slot => slot.textContent);
    assert.equal(planned.length, 21);
    assert.equal(new Set(planned).size, 21);
    assert.ok(!planned.includes('+'));
    for (const name of planned) {
      const dish = all('#weekly .dish').find(item => item.dataset.recipe === name);
      assert.ok(dish.querySelector('small').textContent.startsWith(store));
      assert.ok(dish.querySelector('a[href="#item-' + dish.dataset.main + '"]'));
      for (const link of dish.querySelectorAll('a[href^="#item-"]')) {
        assert.equal(get(link.hash).closest('ul').previousElementSibling.previousElementSibling.textContent, store);
      }
    }
    get('#shopping-button').click();
    assert.equal(get('#shopping-items h3').textContent, store);
    assert.match(get('#shopping-status').textContent, /21끼/);
    const first = get('.grocery-row strong').textContent;
    get('.grocery-row input[type=checkbox]').click();
    assert.equal(get('.handled strong').textContent, first);
    const restored = openWeek(t, {...window.localStorage});
    restored.get('#shopping-button').click();
    assert.equal(restored.get('.handled strong').textContent, first);
    assert.deepEqual(restored.all('[data-slot]').map(slot => slot.textContent), planned);
    get('#back-to-plan').click();
    get('#undo-fill').click();
    assert.ok(all('[data-slot]').every(slot => slot.textContent === '+'));
  });
}

test('repeated servings add quantities and invalidate a smaller purchase', t => {
  const { get, all, change, window } = openWeek(t);
  change('#shop-filter', 'REWE');
  change('#main-ingredient', '300');
  function add(day) {
    get('#choices .place-dish').click();
    change('#place-day', day);
    get('#place-action').click();
    get('#shopping-button').click();
  }
  const chicken = () => all('.grocery-row').find(row => row.querySelector('strong').textContent.includes('닭가슴살'));
  add('0');
  assert.match(chicken().textContent, /120g/);
  chicken().querySelectorAll('input')[1].click();
  assert.ok(chicken().closest('.handled'));
  get('#back-to-plan').click();
  add('1');
  assert.match(chicken().textContent, /240g/);
  assert.equal(chicken().closest('.handled'), null);
  let printed = false;
  window.print = () => { printed = true; };
  get('#print-list').click();
  assert.ok(printed);
  get('#back-to-plan').click();
  get('#fill-week').click();
  assert.equal(get('[data-slot="0-0"]').textContent, get('[data-slot="1-0"]').textContent);
});

test('a restricted filter leaves gaps and existing choices survive auto fill', t => {
  const { get, all, change } = openWeek(t);
  change('#shop-filter', 'Lidl');
  change('#ingredient-filter', 'basic');
  get('#fill-week').click();
  const filled = all('[data-slot]').filter(cell => cell.textContent !== '+');
  assert.ok(filled.length > 0 && filled.length < 21);
  const first = filled[0].textContent;
  change('#ingredient-filter', 'all');
  change('#shop-filter', 'EDEKA');
  get('#fill-week').click();
  assert.ok(all('[data-slot]').some(cell => cell.textContent === first));
  get('#shopping-button').click();
  assert.deepEqual(all('#shopping-items h3').map(el => el.textContent).sort(), ['EDEKA','Lidl','기타 식재료와 양념']);
});

test('weekly recipes have complete measures and are readable from a scheduled meal', t => {
  const { get, all, window, change } = openWeek(t);
  const recipes = all('#weekly .dish');
  assert.equal(new Set(recipes.map(dish => dish.dataset.recipe)).size, recipes.length);
  for (const dish of recipes) {
    assert.ok(dish.querySelectorAll('.recipe-steps li').length >= 3, dish.dataset.recipe);
    for (const label of dish.querySelectorAll('p b')) {
      const row = label.parentElement;
      const amounts = label.textContent === '별도 준비'
        ? row.textContent.slice(6).split(', ')
        : [...row.querySelectorAll('a')].map(a => a.textContent);
      for (const text of amounts) assert.ok(window.readIngredient(text).quantity?.amount > 0, text);
    }
  }
  const aldi=get('#shop-filter option:disabled');
  assert.match(aldi.textContent,/ALDI Nord.*지점 행사 미확인/);
  assert.equal(all('#weekly .dish').some(d=>d.querySelector('summary small').textContent.startsWith('ALDI Nord')),false);
  change('#shop-filter', 'Netto');
  get('#fill-week').click();
  get('[data-slot="0-0"]').click();
  assert.ok(get('#selected-recipe').open);
  assert.ok(get('#selected-recipe .recipe-steps'));
  get('#cancel-meal').click();
  get('#shopping-button').click();
  assert.doesNotMatch(get('#shopping-items').textContent, /ALDI Nord/);
  assert.doesNotMatch(get('#shopping-items').textContent, /수량 확인/);
});

test('nutrition estimates show all input references or stay unavailable', t => {
  const { get, all, change } = openWeek(t);
  change('#meal-goal', 'estimated');
  const visible = all('#weekly .dish:not([hidden])');
  assert.ok(visible.length > 0);
  for (const dish of visible) {
    const stats = dish.querySelector('.nutrition');
    assert.match(stats.textContent, /1인분 추정.*kcal.*단백질.*식이섬유.*나트륨/);
    const extras = [...dish.querySelectorAll('p b')].find(label => label.textContent === '별도 준비');
    assert.equal(stats.querySelectorAll('a').length, dish.querySelectorAll('a[href^="#item-"]').length
      + (extras ? extras.parentElement.textContent.split(', ').length : 0));
  }
  assert.ok(get('[data-recipe="목살 김치 두루치기"]').hidden);
});

test('pork shoulder pack cost, leftovers and candidates track servings and pantry', t => {
  const { get, window, change } = openWeek(t);
  window.place({title:'목살 김치 두루치기'}, '0-1');
  assert.match(get('#weekly-price').textContent, /€13\.18/);
  assert.match(get('#leftovers').textContent, /2100g/);
  get('#leftovers button').click();
  assert.ok(get('#selected-recipe .recipe-steps'));
  get('#place-action').click();
  assert.match(get('#leftovers').textContent, /1650g/);
  assert.match(get('#weekly-price').textContent, /€13\.18/);
  change('#portion-count', '8');
  assert.match(get('#leftovers').textContent, /1800g/);
  assert.match(get('#weekly-price').textContent, /€26\.35/);
  get('#shopping-button').click();
  get('input[aria-label="목살 집에 있음"]').click();
  assert.equal(get('#leftovers').children.length, 0);
  assert.doesNotMatch(get('#cart-price').textContent, /26\.35/);
  const restored = openWeek(t, {...window.localStorage});
  assert.equal(restored.get('#portion-count').value,'8');
  assert.equal(restored.get('#leftovers').children.length, 0);
});

test('scaling preserves fractional quantities, per-person nutrients and cook steps', t => {
  const { get, all, window, change } = openWeek(t);
  const measured = get('#weekly .dish:has(.nutrition)');
  window.place({title:measured.dataset.recipe}, '0-0');
  window.place({title:'목살 김치 두루치기'}, '0-1');
  const summary = get('#weekly-nutrients').textContent;
  assert.match(summary, /1\/2끼.*kcal/);
  assert.equal(all('#weekly [data-cook]').length, 205);
  assert.equal(all('#weekly .meal-photo').length, 205);
  change('#portion-count', '1');
  assert.ok(get('#weekly').textContent.includes('양파 0.125개'));
  assert.equal(get('#weekly-nutrients').textContent, summary);
  get('[data-slot="0-1"]').click();
  get('#selected-recipe [data-cook]').click();
  assert.match(get('#cook-title').textContent, /목살 김치 두루치기 · 1인분/);
  assert.match(get('#cook-measures').textContent, /목살 150g/);
  get('#next-step').click();
  assert.match(get('#cook-text').textContent, /50ml/);
  change('#duration', '4');
  assert.equal(get('#countdown').textContent, '4:00');
  get('#toggle-clock').click();
  assert.equal(get('#toggle-clock').textContent, '일시정지');
  get('#reset-clock').click();
  assert.equal(get('#toggle-clock').textContent, '시작');
  get('#end-cooking').click();
  get('#cancel-meal').click();
  change('#portion-count','2');
  assert.ok(get('#weekly').textContent.includes('양파 ¼개'));
});

test('weekly budget reprices packages without losing manual meals, including on reload', t => {
  const { get, window, change } = openWeek(t);
  window.place({title:'목살 김치 두루치기'}, '0-1');
  change('#weekly-budget','40,00');
  get('#rebudget').click();
  assert.equal(get('[data-slot="0-1"]').textContent,'목살 김치 두루치기');
  assert.ok(window.weeklyCost(window.weeklyItems()).cents <= 4000);
  assert.match(get('#budget-status').textContent,/예산 충족 미확인/);
  const loaded = openWeek(t, {...window.localStorage});
  assert.equal(loaded.get('#weekly-budget').value, '40');
  loaded.change('#weekly-budget','10');
  loaded.get('#rebudget').click();
  assert.equal(loaded.get('[data-slot="0-1"]').textContent,'목살 김치 두루치기');
  assert.match(loaded.get('#budget-status').textContent,/초과/);
  get('#undo-fill').click();
  assert.match(get('#board-status').textContent,/^1\/21끼/);
});

test('budget includes cart, excludes pantry and accepts a price for exact current quantity only', t => {
  const { get, window, change } = openWeek(t);
  change('#weekly-budget','20');
  window.place({title:'목살 김치 두루치기'}, '0-1');
  get('#shopping-button').click();
  assert.match(get('#cart-budget').textContent,/€13.18/);
  get('[aria-label="목살 카트에 담음"]').click();
  assert.match(get('#cart-budget').textContent,/€13.18/);
  get('[aria-label="목살 카트에 담음"]').click();
  get('[aria-label="목살 집에 있음"]').click();
  assert.match(get('#cart-budget').textContent,/€0.00/);
  change('[aria-label="양파 주간 구매 총액 유로"]','2,30');
  assert.match(get('#cart-budget').textContent,/€2.30/);
  get('#back-to-plan').click();
  change('#portion-count','4');
  assert.match(get('#budget-status').textContent,/€13.18/);
  change('#weekly-budget','-1');
  assert.equal(get('#rebudget').disabled,true);
});

test('strict budget never treats an unknown item as free', t => {
  const { get, change, window } = openWeek(t);
  change('#weekly-budget','80');
  get('#priced-only').click();
  get('#rebudget').click();
  const cost = window.weeklyCost(window.weeklyItems());
  assert.equal(cost.missing,0);
  assert.ok(cost.cents > 0 && cost.cents <= 8000);
  assert.match(get('#budget-status').textContent,/빈칸/);
});

test('studio routes preserve the plan, scaled portions, pantry and saved recipes', t => {
  const {get, all, window} = openWeek(t);
  const tab = view => get('.top-tabs [data-view="' + view + '"]').click();
  assert.equal(window.document.body.dataset.screen, 'week');
  assert.equal(get('.highlight .card-title').textContent,'목살 김치 두루치기');
  get('.highlight .cover').click();
  assert.ok(get('.recipe-main .meal-photo'));
  assert.equal(all('.recipe-main .recipe-steps li').length,5);
  get('.serving-stepper button:last-child').click();
  assert.match(get('.recipe-side').textContent,/450g/);
  get('[aria-label="목살 주간 필요량 보유"]').click();
  get('.recipe-side .bookmark').click();
  const destination = get('#place-day').value+'-'+get('#place-time').value;
  get('#place-action').click();
  assert.equal(get('[data-slot="'+destination+'"]').textContent,'목살 김치 두루치기');
  tab('shop');
  assert.match(get('.handled').textContent,/목살 · 450g/);
  tab('recipes');
  get('.favorites').click();
  assert.equal(all('.recipe-results .studio-card').length,1);
  get('.recipe-results .card-title').click();
  get('#dismiss-recipe').click();
  tab('browse');
  assert.ok(get('#choices summary .meal-photo'));
  get('#choices .dish summary').click();
  assert.ok(get('#place-dialog').open);
  get('#cancel-meal').click();
  tab('week');
  assert.equal(get('#portion-count').value,'3');
  assert.equal(get('[data-slot="'+destination+'"]').textContent,'목살 김치 두루치기');
});

test('changing or cancelling a recipe does not apply stale pantry edits', t => {
  const {get,change} = openWeek(t);
  get('.highlight .card-title').click();
  get('[aria-label="목살 주간 필요량 보유"]').click();
  get('#cancel-meal').click();
  get('.highlight .card-title').click();
  assert.equal(get('[aria-label="목살 주간 필요량 보유"]').checked,false);
  change('#place-name','닭가슴살 배추죽');
  assert.match(get('#place-heading').textContent,/닭가슴살 배추죽/);
  assert.equal(get('[aria-label="목살 주간 필요량 보유"]'),null);
});

test('Netto weekend loin uses the estimated pack price, not the kilo quote', t=>{
  const {get,window}=openWeek(t);
  const loin=get('#item-228');
  assert.equal(loin.dataset.pack,'2000');
  assert.equal(loin.dataset.start,'4');
  assert.equal( get('#item-218').dataset.pack,'1000');
  window.place({title:'등심 생강구이 덮밥'},'4-1');
  get('#shopping-button').click();
  assert.match(get('#shopping-items').textContent,/€7\.98.*실중량/);
  assert.match(get('#shopping-items').textContent,/1700g/);
});
