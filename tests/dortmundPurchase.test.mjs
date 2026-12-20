import test from 'node:test';
import assert from 'node:assert/strict';
import {JSDOM} from 'jsdom';
import {compileDortmundWeek} from '../scripts/lib/dortmund-week.mjs';
import recipes from '../data/mohemeokji/dortmund-recipes.json' with {type:'json'};
import products from '../data/mohemeokji/dortmund-products.json' with {type:'json'};

const MAIN = '226';
const addDays = (date, days) => new Date(Date.parse(date) + days * 86400000).toISOString().slice(0, 10);
const monday = '2026-12-21';
const wednesday = addDays(monday, 2);
const thursday = addDays(monday, 3);
const friday = addDays(monday, 4);
const mainRecipes = recipes.filter(recipe => String(recipe.main) === MAIN);

function csv(rows) {
  const keys = Object.keys(rows[0]);
  return [keys.join(','), ...rows.map(row => keys.map(key => '"' + String(row[key]).replaceAll('"', '""') + '"').join(','))].join('\n');
}
function offer(product, week, options = {}) {
  return {
    수집시각: addDays(week, -1) + 'T09:05:00+01:00',
    체인: product.store,
    지점: 'TEST',
    지점ID: 'A',
    우편번호: '44369',
    카테고리: 'test',
    행사기간: week + '/' + addDays(week, 6),
    상품명: product.product,
    상품정보: '',
    행사가격: '2.49',
    앱가격: '',
    할인율: '',
    기준가격: '',
    출처: 'https://example.invalid/flyer',
    출처등급: '공식',
    확인상태: '공식확인',
    할인조건: '없음',
    가격적용단위: '500 g',
    총포장량: '500 g',
    원문근거: 'fixture',
    근거페이지: '1',
    ...options
  };
}
function compile(rows, week = monday) {
  const branches = new Map();
  for (const row of rows) {
    const key = row.체인 + '|' + row.지점 + '|' + row.지점ID;
    if (!branches.has(key)) {
      branches.set(key, {
        대상주간: week, 실제우편번호: row.우편번호, 지점ID: row.지점ID,
        체인: row.체인, 지점: row.지점, 확인한URL: row.출처, 상태: '일부수집',
        수집상품수: 0, 원문페이지수: 2, 확인페이지수: 1
      });
    }
    branches.get(key).수집상품수++;
  }
  return compileDortmundWeek(csv(rows), csv([...branches.values()]), week);
}
function dishDate(dish) {
  return dish.closest('.day').id.slice(4);
}
function dishIndex(dish) {
  return (Date.parse(dishDate(dish)) - Date.parse(monday)) / 86400000;
}
function openTemplate(html) {
  return new JSDOM(html, {
    runScripts: 'dangerously',
    url: 'https://example.invalid/',
    beforeParse(window) {
      const showModal = function () { this.setAttribute('open', ''); };
      const close = function () { this.removeAttribute('open'); };
      if (window.HTMLDialogElement) {
        window.HTMLDialogElement.prototype.showModal = showModal;
        window.HTMLDialogElement.prototype.close = close;
      }
      window.HTMLElement.prototype.scrollIntoView ||= () => {};
    }
  });
}
function manuallyPlace(html, day) {
  const dom = openTemplate(html);
  const {document} = dom.window;
  const dish = document.querySelector('#weekly .dish');
  assert.ok(dish, 'fixture needs a rendered dish to place');
  const time = ['아침', '점심', '저녁'].indexOf(dish.closest('.slot').querySelector('h3').textContent);
  dish.querySelector('.place-dish').click();
  document.querySelector('#place-day').value = String(day);
  document.querySelector('#place-time').value = String(time);
  document.querySelector('#place-dialog form').dispatchEvent(new dom.window.Event('submit', {bubbles: true, cancelable: true}));
  document.querySelector('#shopping-button').click();
  return dom;
}
function mainRow(document) {
  return [...document.querySelectorAll('#shopping-items .grocery-row')]
    .find(row => row.querySelector('small')?.textContent.includes(products[MAIN].product));
}

test('a Mon-Thu deal allows Fri-Sun meals and shows the purchase deadline with storage notice', () => {
  assert.ok(mainRecipes.length > 0, 'fixture needs recipes for the main product');
  const {html, report} = compile([
    offer(products[MAIN], monday, {행사기간: monday + '/' + thursday})
  ]);
  assert.equal(report.week, monday);
  const doc = new JSDOM(html).window.document;
  const dishes = [...doc.querySelectorAll('#weekly .dish')];
  assert.equal(dishes.length, mainRecipes.length);
  const later = dishes.filter(dish => dishDate(dish) >= friday && dishDate(dish) <= addDays(monday, 6));
  assert.ok(later.length > 0, 'Fri-Sun meals must be allowed using ingredients bought by Thursday');
  for (const dish of later) {
    assert.equal(dish.dataset.purchaseDeadline, thursday);
    assert.match(dish.textContent, /구매 마감 12월 24일/);
    assert.match(dish.textContent, /유통기한·보관 상태를 확인한 뒤 후속 식사를 계획하세요/);
    assert.doesNotMatch(dish.textContent, /보장/);
  }
  const item = doc.querySelector('#item-' + MAIN);
  assert.equal(item.dataset.purchaseDeadline, thursday);
  assert.match(item.textContent, /구매 마감 12월 24일/);
  assert.match(item.textContent, /유통기한·보관 상태를 확인한 뒤 후속 식사를 계획하세요/);
  assert.ok(dishes.every(dish => dish.dataset.purchaseThrough === addDays(monday, Math.min(dishIndex(dish), 3))));
});

test('a later offer is never applied before its start date, including on another calendar week', () => {
  const week = '2027-01-04';
  const start = '2027-01-06';
  const end = '2027-01-07';
  const {html} = compile([
    offer(products[MAIN], week, {행사기간: start + '/' + end})
  ], week);
  const doc = new JSDOM(html).window.document;
  const dishes = [...doc.querySelectorAll('#weekly .dish')];
  assert.ok(dishes.length > 0);
  assert.equal(doc.querySelector('#day-' + week + ' .dish'), null);
  assert.equal(doc.querySelector('#day-' + addDays(week, 1) + ' .dish'), null);
  assert.ok(dishes.every(dish => dish.closest('.day').id.slice(4) >= start));
  for (const dish of dishes) {
    const date = dish.closest('.day').id.slice(4);
    assert.equal(dish.dataset.purchaseDeadline, date === start ? start : end);
    assert.match(dish.textContent, /유통기한·보관 상태를 확인한 뒤 후속 식사를 계획하세요/);
  }
  const item = doc.querySelector('#item-' + MAIN);
  assert.equal(item.dataset.purchaseDeadline, end);
  assert.match(item.textContent, /구매 마감 1월 7일/);
});

test('a secondary sale ingredient needs a common purchase date with the main offer', () => {
  const fixture = mainRecipes
    .flatMap(recipe => recipe.ingredients
      .filter(item => item.product !== recipe.main && item.product !== MAIN
        && products[item.product]?.store === products[MAIN].store
        && !(recipe.extras || []).includes(item.text))
      .map(item => ({recipe, item})))
    .at(0);
  assert.ok(fixture, 'fixture needs a same-store secondary ingredient');
  const secondary = products[fixture.item.product];
  const withoutCommon = compile([
    offer(products[MAIN], monday, {행사기간: monday + '/' + thursday}),
    offer(secondary, monday, {행사기간: friday + '/' + addDays(monday, 6)})
  ]);
  const doc = new JSDOM(withoutCommon.html).window.document;
  assert.equal(doc.querySelector('#item-' + fixture.item.product), null);
  const cards = [...doc.querySelectorAll('#weekly .dish')]
    .filter(card => card.querySelector('summary').textContent.startsWith(fixture.recipe.title));
  assert.ok(cards.length > 0);
  assert.ok(cards.every(card => ![...card.querySelectorAll('a[href^="#item-"]')]
    .some(link => link.hash === '#item-' + fixture.item.product)));
  assert.ok(cards.some(card => [...card.querySelectorAll('p')]
    .filter(p => p.querySelector('b')?.textContent === '별도 준비')
    .some(p => p.textContent.includes(fixture.item.text))));

  const withCommon = compile([
    offer(products[MAIN], monday, {행사기간: monday + '/' + thursday}),
    offer(secondary, monday, {행사기간: monday + '/' + thursday})
  ]);
  const withDoc = new JSDOM(withCommon.html).window.document;
  const secondaryItem = withDoc.querySelector('#item-' + fixture.item.product);
  assert.ok(secondaryItem);
  assert.equal(secondaryItem.dataset.purchaseDeadline, thursday);
  assert.match(secondaryItem.textContent, /구매 마감 12월 24일/);
  const saleCards = [...withDoc.querySelectorAll('#weekly .dish')]
    .filter(card => card.querySelector('summary').textContent.startsWith(fixture.recipe.title));
  assert.ok(saleCards.length > 0);
  assert.ok(saleCards.every(card => [...card.querySelectorAll('a[href^="#item-"]')]
    .some(link => link.hash === '#item-' + fixture.item.product)));
  assert.ok(saleCards.every(card => [...card.querySelectorAll('p')]
    .filter(p => p.querySelector('b')?.textContent === '별도 준비')
    .every(p => !p.textContent.includes(fixture.item.text))));
});

test('an early-ending deal at an irrelevant store does not add a deadline alert', () => {
  const unused = Object.keys(products).find(id => !recipes.some(recipe => String(recipe.main) === id));
  assert.ok(unused, 'fixture needs a product that is not a recipe main');
  const {html} = compile([
    offer(products[unused], monday, {행사기간: monday + '/' + thursday})
  ]);
  const dom = openTemplate(html);
  const {document} = dom.window;
  assert.doesNotMatch(document.querySelector('#weekly').textContent, /구매 마감|유통기한|보관 상태/);
  assert.doesNotMatch(document.querySelector('#offers').textContent, /구매 마감|유통기한|보관 상태/);
  assert.equal(document.querySelector('#weekly .dish'), null);
  dom.window.close();
});

test('manual placement before a deal starts is not counted at the sale price', () => {
  const {html} = compile([
    offer(products[MAIN], monday, {행사기간: wednesday + '/' + thursday})
  ]);
  const earlyDom = manuallyPlace(html, 0);
  const earlyDocument = earlyDom.window.document;
  const earlyRow = mainRow(earlyDocument);
  assert.ok(earlyRow);
  assert.ok(earlyRow.querySelector('.price-edit'), 'price must be entered manually before the offer starts');
  assert.doesNotMatch(earlyRow.textContent, /구매 예상/);
  assert.match(earlyDocument.querySelector('#cart-price').textContent, /미산정/);
  assert.doesNotMatch(earlyDocument.querySelector('#buy-notes').textContent, /구매 마감/);
  earlyDom.window.close();

  const laterDom = manuallyPlace(html, 4);
  const laterDocument = laterDom.window.document;
  const laterRow = mainRow(laterDocument);
  assert.ok(laterRow);
  assert.equal(laterRow.querySelector('.price-edit'), null);
  assert.match(laterRow.textContent, /구매 예상/);
  assert.match(laterRow.textContent, /구매 마감 12월 24일/);
  assert.match(laterRow.textContent, /유통기한·보관 상태를 확인한 뒤 후속 식사를 계획하세요/);
  assert.doesNotMatch(laterRow.textContent, /보장/);
  assert.match(laterDocument.querySelector('#buy-notes').textContent, /구매 마감 12월 24일/);
  laterDom.window.close();
});
