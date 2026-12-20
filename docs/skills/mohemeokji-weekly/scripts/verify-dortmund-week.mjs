// Run from the website checkout on a reviewed weekly page. No network or publication.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { mkdirSync, readFileSync, realpathSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve, sep } from 'node:path';
import { homedir } from 'node:os';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const { JSDOM } = createRequire(resolve('package.json'))('jsdom');
const usdaCheck = fileURLToPath(new URL('./verify-meal-usda.py', import.meta.url));

const [week, archive, output, pageRoot = 'public/mohemeokji', ...partialStores] = process.argv.slice(2);
assert(week && archive && output, 'Usage: node scripts/verify-dortmund-week.mjs YYYY-MM-DD USDA.zip NEW_PRIVATE_DIR');
const monday = new Date(week + 'T00:00:00Z');
assert(monday.getUTCDay() === 1 && monday.toISOString().slice(0, 10) === week, 'Expected a Monday');
const filename = 'menu-' + week + '.html';
const html = readFileSync(join(pageRoot, filename), 'utf8');
const entry = readFileSync(join(pageRoot, 'index.html'), 'utf8');
const studio = readFileSync(join(pageRoot, 'meal-studio.js'), 'utf8');
const styles = readFileSync(join(pageRoot, 'meal-studio.css'), 'utf8');
assert(html.includes('src="meal-studio.js"') && html.includes('href="meal-studio.css"'));
assert(entry.includes("location.replace('/mohemeokji/" + filename + "')"), 'Weekly entry points to another week');
const sha = bytes => createHash('sha256').update(bytes).digest('hex');
const sourceHash = sha(readFileSync(archive));
assert.equal(sourceHash, 'b80817294b8850530aaedf2e515c02593b1824f763a0ff356e5c2081643e6fd0', 'Unexpected SR Legacy archive');
const root = realpathSync('public');
const parent = realpathSync(dirname(resolve(output)));
assert(parent !== root && !parent.startsWith(root + sep), 'Use a private directory outside public/');
mkdirSync(output, {mode: 0o700});

function openPage(saved = {}) {
  const dom = new JSDOM(html, {
    url: 'https://choi01.com/mohemeokji/' + filename,
    runScripts: 'dangerously',
    beforeParse(window) {
      for (const [key, value] of Object.entries(saved)) window.localStorage.setItem(key, value);
      window.HTMLDialogElement.prototype.showModal = function () { this.open = true; };
      window.HTMLDialogElement.prototype.close = function () { this.open = false; };
    }
  });
  dom.window.eval(studio);
  const doc = dom.window.document;
  assert.equal(doc.body.dataset.screen,'week');
  assert.equal(doc.querySelector('#meal-board').dataset.week, week);
  return {dom, doc, get: selector => doc.querySelector(selector), all: selector => [...doc.querySelectorAll(selector)]};
}

const {dom, all, get} = openPage();
const dishes = all('#weekly .dish');
const titles = new Set(dishes.map(dish => dish.dataset.recipe));
const requirements = new Map();
assert.equal(titles.size, dishes.length);
assert.equal(all('#weekly .day').length, 7);
for (const [index, day] of all('#weekly .day').entries()) {
  const date = new Date(monday);
  date.setUTCDate(date.getUTCDate() + index);
  const label = date.getUTCMonth() + 1 + '월 ' + date.getUTCDate() + '일 ' + '월화수목금토일'[index] + '요일';
  assert.equal(day.querySelector('h2').textContent, label);
  assert.deepEqual([...day.querySelectorAll('.slot h3')].map(h => h.textContent), ['아침','점심','저녁']);
  for (const slot of day.querySelectorAll('.slot')) {
    if (!partialStores.length) for (const cuisine of ['한식','양식']) {
      assert([...slot.querySelectorAll('.cuisine')].some(group =>
        group.querySelector('h4').textContent === cuisine && group.querySelector('.dish')), label + ' ' + cuisine);
    }
  }
}

const estimates = [];
for (const dish of dishes) {
  const name = dish.dataset.recipe;
  const steps = [...dish.querySelectorAll('.recipe-steps li')].map(step => step.textContent.trim());
  assert(steps.length >= 3 && steps.every(Boolean) && new Set(steps).size === steps.length, name);
  assert.match(dish.querySelector('h5').textContent, /2인분/, name);
  assert.match(dish.querySelector('summary small').textContent, /[1-9]\d*분/, name);
  const links = [...dish.querySelectorAll('a[href^="#item-"]')];
  assert(links.some(link => link.hash === '#item-' + dish.dataset.main), name);
  for (const link of links) {
    const offer = get(link.hash);
    assert(offer?.querySelector('[lang="de"]')?.textContent.trim(), name + ' ' + link.hash);
    assert(dish.querySelector('small').textContent.startsWith(dom.window.offerStore(offer)), name);
  }
  const ingredients = links.map(link => link.textContent);
  for (const label of dish.querySelectorAll('p b')) {
    if (label.textContent === '별도 준비') ingredients.push(...label.parentElement.textContent.slice(6).split(', '));
  }
  requirements.set(name, ingredients.filter((text,index) => index < links.length || !/^물 [0-9¼½⅓]/.test(text)).map((text, index) => {
    const item = dom.window.readIngredient(text);
    assert(item.quantity?.amount > 0, name + ' ' + text);
    const offer = links[index] && get(links[index].hash);
    return {...item, product:offer?.textContent};
  }));
  const panel = dish.querySelector('.nutrition');
  if (!panel) continue;
  const inputs = [...panel.querySelectorAll('a')].map((link, index) => {
    const id = link.href.match(/^https:\/\/fdc\.nal\.usda\.gov\/food-details\/(\d+)\/nutrients$/);
    const match = link.textContent.match(/^(.+) ([\d.]+)g · (.+)$/);
    assert(id && match && Number(match[2]) > 0, name);
    const ingredient = dom.window.readIngredient(ingredients[index]);
    assert.equal(match[1], ingredient.name, name);
    if (ingredient.quantity.unit === 'g') assert.equal(Number(match[2]), ingredient.quantity.amount, name);
    return {id:id[1], grams:Number(match[2]), food:match[3]};
  });
  assert.equal(inputs.length, ingredients.length, name);
  const stats = panel.querySelector('strong').textContent;
  const values = stats.match(/추정 · (\d+) kcal · 단백질 ([\d.]+)g · 식이섬유 ([\d.]+)g · 나트륨 (\d+)mg/);
  assert(values, name);
  estimates.push({name, inputs, displayed:values.slice(1).map(Number)});
}
dom.window.close();

// Rebuild each displayed row from the original recipes, including its contributors.
// Discarding matched inputs also catches omissions, duplicates and incorrect grouping.
function verifyAmounts(page, planned) {
  const pending = new Map(planned.map(title => [title, [...requirements.get(title)]]));
  for (const row of page.all('.grocery-row')) {
    const [label, amount] = row.querySelector('strong').textContent.split(' · ');
    const product = row.querySelector('div > small')?.textContent;
    const totals = new Map();
    for (const use of row.querySelectorAll('details small')) {
      const title = use.textContent.slice(use.textContent.indexOf(' · ') + 3);
      const inputs = pending.get(title);
      const index = inputs.findIndex(item => item.product === product && item.name === label);
      const match = index >= 0 ? index : inputs.findIndex(item => product && item.product === product);
      assert(match >= 0, title + ' unexpected ingredient ' + label);
      const {amount: value, unit} = inputs.splice(match, 1)[0].quantity;
      totals.set(unit, (totals.get(unit) || 0) + value);
    }
    const expected = [...totals].map(([unit, value]) => Number(value.toFixed(2)) + unit);
    assert.deepEqual(amount.split(' + ').sort(), expected.sort(), label);
  }
  for (const [title, inputs] of pending) assert.equal(inputs.length, 0, title + ' missing grocery items');
}

const stores = ['Netto', 'Lidl', 'ALDI Nord', 'REWE', 'EDEKA'];
assert(partialStores.every(store=>stores.includes(store)));
const report = {week, partial:partialStores.length>0, pageHash:sha(html), studioHash:sha(studio), styleHash:sha(styles), sourceHash, dishes:dishes.length, estimates:estimates.length, stores:[]};
for (const store of partialStores.length ? partialStores : stores) {
  const page = openPage();
  const select = page.get('#shop-filter');
  select.value = store;
  assert.equal(select.value, store);
  select.dispatchEvent(new page.dom.window.Event('change'));
  page.get('#fill-week').click();
  const planned = page.all('[data-slot]').map(slot => slot.textContent);
  assert.equal(planned.length, 21);
  assert(planned.every(title => titles.has(title)) && new Set(planned).size === 21, store + ' needs 21 distinct meals');
  for (const cell of page.all('[data-slot]')) {
    cell.click();
    assert.equal(page.get('#place-name').value, cell.textContent);
    assert(page.all('#selected-recipe .recipe-steps li').length >= 3, cell.textContent);
    page.get('#cancel-meal').click();
  }
  page.get('#shopping-button').click();
  assert.equal(page.get('#shopping-items h3').textContent, store);
  const rows = '#shopping-items section:not(.handled) .grocery-row';
  const lines = p => p.all(rows + ' strong').map(el => el.textContent);
  verifyAmounts(page, planned);
  const before = lines(page);
  assert(before.length > 2 && before.every(line => !line.includes('수량 확인')), store);
  const excluded = [];
  for (const action of [0,1]) {
    excluded.push(lines(page)[0]);
    page.get(rows).querySelectorAll('input[type="checkbox"]')[action].click();
  }
  const restored = openPage({...page.dom.window.localStorage});
  page.dom.window.close();
  restored.get('#shopping-button').click();
  const wanted = lines(restored);
  assert.deepEqual(restored.all('.handled h3').map(el => el.textContent), ['집에 있음','담은 품목']);
  assert.deepEqual(wanted, before.slice(2));
  assert.deepEqual(restored.all('[data-slot]').map(cell => cell.textContent), planned);
  const prefix = join(output, store.replaceAll(' ', '-'));
  // Screen-only styles are excluded from the standalone print fixture.
  restored.get('link[href="meal-studio.css"]').remove();
  restored.dom.window.print = () => writeFileSync(prefix + '.html', restored.dom.serialize());
  restored.get('#print-list').click();
  restored.dom.window.close();
  const isolatedWeasyprint = join(homedir(), '.local/share/mohemeokji/print/bin/weasyprint');
  let weasyprint = 'uvx';
  let weasyprintArgs = ['--offline','--from','weasyprint==70.0','weasyprint'];
  try {
    const version = execFileSync(isolatedWeasyprint, ['--version'], {encoding:'utf8', stdio:['ignore','pipe','ignore']});
    if (version.trim() === 'WeasyPrint version 70.0') {
      weasyprint = isolatedWeasyprint;
      weasyprintArgs = [];
    }
  } catch {}
  execFileSync(weasyprint, [...weasyprintArgs,'-q',prefix+'.html',prefix+'.pdf']);
  const pdf = execFileSync('pdftotext',['-raw',prefix+'.pdf','-'],{encoding:'utf8'});
  const compact = text => text.replace(/\s/g,'').normalize('NFC');
  const rowsPrinted = pdf.split('□').slice(1).map(compact);
  assert.equal(rowsPrinted.length, wanted.length, store + ' PDF row count');
  for (const [i,line] of wanted.entries()) assert(rowsPrinted[i].startsWith(compact(line)), store + ' ' + line);
  for (const line of excluded) assert(!rowsPrinted.some(row => row.startsWith(compact(line))), store + ' ' + line);
  report.stores.push({store, meals:planned.length, excluded, printed:wanted.length, pdfHash:sha(readFileSync(prefix+'.pdf'))});
}
execFileSync('python3', [usdaCheck,archive], {input:JSON.stringify(estimates),stdio:['pipe','inherit','inherit']});
writeFileSync(join(output,'report.json'), JSON.stringify(report,null,2)+'\n');
console.log(JSON.stringify(report));
