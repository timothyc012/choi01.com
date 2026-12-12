import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { JSDOM } from 'jsdom';

const page = readFileSync(new URL('../public/mohemeokji/menu-2026-12-14.html', import.meta.url), 'utf8');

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
  t.after(() => window.close());
  const get = selector => window.document.querySelector(selector);
  const all = selector => [...window.document.querySelectorAll(selector)];
  function change(selector, value) {
    get(selector).value = value;
    get(selector).dispatchEvent(new window.Event('change'));
  }
  return { window, get, all, change };
}

for (const store of ['REWE', 'EDEKA', 'Netto']) {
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
      for (const link of dish.querySelectorAll('a')) {
        assert.equal(get(link.hash).closest('ul').previousElementSibling.previousElementSibling.textContent, store);
      }
    }
    get('#shopping-button').click();
    assert.equal(get('#shopping-items h3').textContent, store);
    assert.match(get('#shopping-status').textContent, /21끼/);
    const first = get('.grocery-row strong').textContent;
    get('.grocery-row input').click();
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

test('sparse stores leave gaps and manual choices survive auto fill', t => {
  const { get, all, change } = openWeek(t);
  change('#shop-filter', 'Lidl');
  get('#fill-week').click();
  assert.equal(all('[data-slot]').filter(cell => cell.textContent !== '+').length, 1);
  change('#shop-filter', 'EDEKA');
  get('#fill-week').click();
  assert.ok(all('[data-slot]').some(cell => cell.textContent === '페스토 파스타'));
  get('#shopping-button').click();
  assert.deepEqual(all('#shopping-items h3').map(el => el.textContent).sort(), ['EDEKA','Lidl','기타 식재료와 양념']);
});
