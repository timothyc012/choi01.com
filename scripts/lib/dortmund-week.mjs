import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
import {JSDOM} from 'jsdom';
import {cents, parseCsv, parseCsvTable, parsePeriod} from '../generate-meal-offers.mjs';
import {inspectWeek} from '../prepare-meal-week.mjs';
import {inspectCoverage} from '../mohemeokji-weekly-release.mjs';
import products from '../../data/mohemeokji/dortmund-products.json' with {type:'json'};
import legacy from '../../data/mohemeokji/legacy-photo-keys.json' with {type:'json'};
import recipes from '../../data/mohemeokji/dortmund-recipes.json' with {type:'json'};

export const stores = ['Netto', 'Lidl', 'ALDI Nord', 'REWE', 'EDEKA'];
const moments = ['아침','점심','저녁'];
const days = [...'월화수목금토일'];
const template = readFileSync(new URL('../data/dortmund-week.html',import.meta.url),'utf8');
const iso = date => date.toISOString().slice(0,10);
const offset = (week, n) => iso(new Date(Date.parse(week) + n * 86400000));
const shortDate = date => Number(date.slice(5,7)) + '월 ' + Number(date.slice(8)) + '일';
const normalize = text => text.normalize('NFC').trim().replace(/\s+/g,' ').toLowerCase();
const productKey = (store, text) => store + '|' + normalize(text);
const branchKey = row => [row.체인, row.지점, row.지점ID].join('|');

export function nextMonday(now = new Date()) {
  const local = new Intl.DateTimeFormat('sv-SE', {timeZone:'Europe/Berlin'}).format(now);
  return offset(local, 7 - (new Date(local).getUTCDay()+6)%7);
}

function checkInputs(csv, coverageCsv, week) {
  const rows = parseCsv(csv);
  const coverage = parseCsvTable(coverageCsv, ['대상주간','실제우편번호','지점ID','체인','지점','확인한URL','상태','수집상품수','원문페이지수','확인페이지수']);
  const preflight = inspectWeek(rows, week);
  const checked = inspectCoverage(rows, coverage, week);
  const errors = [...preflight.errors, ...checked.errors];
  if (errors.length) throw new Error(JSON.stringify(errors.slice(0,10)));
  const scoped = coverage.filter(row => row.실제우편번호 === '44369' && stores.includes(row.체인));
  const branches = new Map(scoped.map(row => [branchKey(row),row]));
  if (branches.size !== scoped.length) throw new Error('Duplicate branch ID or name');
  for (const row of scoped) {
    if (+row.수집상품수 !== rows.filter(r => r.우편번호 === '44369' && branchKey(r) === branchKey(row)).length) {
      throw new Error('지점별 상품 수 불일치: ' + row.지점);
    }
  }
  return {rows, branches, warnings:preflight.warnings};
}

// Names are approved per store. New cuts, variants and conditional prices wait for review.
function reviewReason(row, branch, id) {
  if (!row.지점ID || !branch || !['일부수집','수집완료'].includes(branch.상태)) return '지점 확인 필요';
  if (!id) return '신규 상품명';
  if (!['공식','공식확인'].includes(row.출처등급) || row.확인상태 !== '공식확인' ||
      !row.원문근거 || !row.근거페이지 || !row.가격적용단위) return '원문·단위 확인 필요';
  if (!cents(row.행사가격) || +row.최소구매수량 > 1 || row.구매한도 || row.보증금 ||
      !['없음','none','unconditional'].includes(row.할인조건)) return '조건 또는 일반가 확인 필요';
  if (row.변형정보 || /훈제|조리완료|양념육/.test(row.상품상태)) return '변형·가공 상태 확인 필요';
  const url = new URL(row.출처);
  if (url.protocol !== 'https:' || url.username || url.password) return '원문 주소 확인 필요';
  return '';
}

function matchOffers(rows, branches, report) {
  const known = new Map();
  for (const [id, product] of Object.entries(products)) {
    for (const name of [product.product,...(product.aliases || [])]) {
      const key = productKey(product.store,name);
      if (known.has(key)) throw new Error('상품명 중복: ' + key);
      known.set(key,id);
    }
  }
  const byBranch = new Map();
  for (const row of rows) {
    if (row.우편번호 !== '44369' || !stores.includes(row.체인)) continue;
    const branch = branchKey(row);
    let id = known.get(productKey(row.체인,row.상품명));
    if (!id && row.체인==='Netto') {
      if (row.상품명==='Schweine-Nacken' && /^ohne Knochen, vakuumverpackt/.test(row.상품정보)) id='226';
      if (row.상품명==='Schweine-Schnitzel' && row.상품정보==='aus der Oberschale') id='202';
      if (row.상품명==='Hähnchen-Schenkel' && row.상품정보==='mit Rückenstück, natur') id='203';
    }
    // Some official flyers put the cut and thawing state on the second line.
    if (!id && row.체인==='Lidl' && row.상품명==='Norwegische Lachsseite' &&
        row.상품상태==='해동' && /^Mit Haut; aufgetaut;/.test(row.상품정보)) id='417';
    if (!id && row.체인==='EDEKA' && row.상품명==='Frische Hähnchenschenkel' &&
        row.상품정보==='mit Rückenstück, Handelsklasse A') id='322';
    if (!id && row.체인==='EDEKA' && row.상품명==='Weiß- oder Rotkohl' &&
        row.가격적용단위==='1 kg' && row.원문근거.includes('Weiß- oder Rotkohl;')) id='323';
    const reason = reviewReason(row, branches.get(branch), id);
    if (reason) {
      report.review.push({branch, product:row.상품명, reason});
      continue;
    }
    if (!byBranch.has(branch)) byBranch.set(branch,new Map());
    const offers = byBranch.get(branch);
    if (offers.has(id)) {
      report.review.push({branch,product:row.상품명, reason:'같은 상품의 복수 규격·기간'});
      offers.set(id,null);
    } else {
      offers.set(id,{...row, ...parsePeriod(row.행사기간)});
    }
  }
  const matched = new Map();
  for (const store of stores) {
    // One coherent branch per store, chosen by number of usable primary recipes.
    const options = [];
    for (const [key, offers] of byBranch) {
      if (branches.get(key).체인 !== store) continue;
      const count = recipes.filter(recipe => offers.get(recipe.main)).length;
      options.push({key, count, offers});
    }
    options.sort((a,b) => b.count-a.count || a.key.localeCompare(b.key,'de'));
    report.stores[store] = {branches:options.map(({key,count}) => ({key,count})), selected:options[0]?.key || null, gaps:[], menus:0};
    for (const [id, offer] of options[0]?.offers || []) if (offer) matched.set(id,offer);
  }
  return matched;
}

function packInfo(row) {
  const match = row.총포장량?.trim().replace(/^ca\.\s*/i,'').match(/^(\d+(?:[.,]\d+)?)\s*(kg|g|l|ml|Stück|개)$/i);
  if (!match) return null;
  const unit = match[2].toLowerCase();
  const amount = Number(match[1].replace(',','.')) * (['kg','l'].includes(unit) ? 1000 : 1);
  const basis = row.가격적용단위.trim().replace(',','.').match(/^[\d.]+\s*(kg|g|l|ml|Stück|개)$/i);
  const kind = u => ['kg','g'].includes(u) ? 'mass' : ['l','ml'].includes(u) ? 'volume' : 'piece';
  return basis && kind(basis[1].toLowerCase()) === kind(unit) && amount>0 ? amount : null;
}

// Never infer a cook test from a similar title, flyer, nutrient value or third-party review.
export function cookingEvidence(recipe) {
  const {title, minutes, steps, extras} = recipe;
  const ingredients = recipe.ingredients.map(({product, text}) => [products[product].product, text]);
  const digest = createHash('sha256').update(JSON.stringify({title, servings:2, ingredients, extras, minutes, steps})).digest('hex');
  const record = recipe.cookTest;
  if (!record) return {title, digest, status:'untested'};
  if (record.digest !== digest) return {title, digest, status:'changed'};
  if (!/^\d{4}-\d{2}-\d{2}$/.test(record.date) || !Number.isFinite(Date.parse(record.date))
      || iso(new Date(record.date)) !== record.date || !record.reference?.trim() || !record.notes?.trim()
      || record.result !== 'passed') return {title, digest, status:'review-required'};
  return {title, digest, status:'tested', date:record.date, reference:record.reference};
}

function plan(offers, report, sourced) {
  const slots = days.map(() => moments.map(() => []));
  const needed = new Set();
  const titles = new Set();
  const existing = new Set(recipes.map(recipe => recipe.title));
  const additions = sourced.filter(recipe => {
    if (existing.has(recipe.title)) {
      report.skippedSources.push({id:recipe.source.id, reason:'duplicate-title'});
      return false;
    }
    existing.add(recipe.title);
    return true;
  });
  for (const recipe of [...additions, ...recipes]) {
    if (titles.has(recipe.title) || !recipe.ingredients.some(i=>i.product===recipe.main) ||
        recipe.ingredients.some(i=>!products[i.product]) || !moments.includes(recipe.meal) ||
        !Number.isInteger(recipe.day) || !days[recipe.day] || !recipe.title || recipe.steps.length < 3) {
      throw new Error('레시피 정보 확인: ' + recipe.title);
    }
    titles.add(recipe.title);
    const evidence = cookingEvidence(recipe);
    report.recipeAudit.push({...evidence, source:recipe.source || null});
    const main = offers.get(recipe.main);
    if (!main) continue;
    if (main.validFrom > offset(report.week,5)) continue;
    const start = Math.max(0,(Date.parse(main.validFrom)-Date.parse(report.week))/86400000);
    const choices = slots.map((slot,i)=>({day:i,group:slot[moments.indexOf(recipe.meal)]}))
      .filter(({day}) => day >= start && offset(report.week,Math.min(day,5)) <= main.validThrough);
    if (!choices.length) continue;
    const count = slot => slot.group.filter(d=>d.store===main.체인).length;
    choices.sort((a,b)=>count(a)-count(b) || Number(b.day===recipe.day)-Number(a.day===recipe.day) || a.day-b.day);
    const {day,group} = choices[0];
    const date = offset(report.week,Math.min(day,5));
    const sale = [], extras = [...recipe.extras];
    for (const item of recipe.ingredients) {
      const offer = offers.get(item.product);
      if (offer && offer.체인===main.체인 && offer.validFrom<=date &&
          offer.validThrough>=date) {
        sale.push(item);
        needed.add(item.product);
      } else extras.push(item.text);
    }
    const kind = extras.length > recipe.extras.length ? 'more' : recipe.kind;
    group.push({...recipe,evidence,store:main.체인,sale,kind,extras});
    report.stores[main.체인].menus++;
    if (recipe.source) report.sourceMenus++;
  }
  slots.forEach((day,i)=>day.forEach((slot,j)=>{
    for (const store of stores) {
      if (!slot.some(d=>d.store===store)) report.stores[store].gaps.push(days[i]+' '+moments[j]);
    }
    for (const cuisine of ['한식','양식']) {
      if (!slot.some(d=>d.cuisine===cuisine)) report.missingCuisine.push(days[i]+' '+moments[j]+' '+cuisine);
    }
  }));
  report.unusedProducts = [...offers].filter(([id])=>!needed.has(id)).map(([,row])=>row.체인+' '+row.상품명);
  return {slots,needed};
}

function render(offers, branches, report, {slots,needed}) {
  const doc = new JSDOM(template).window.document;
  const find = id => doc.getElementById(id);
  function add(parent,tag,text) {
    const child = doc.createElement(tag);
    if (text !== undefined) child.textContent = text;
    parent.append(child);
    return child;
  }
  const label = report.week + ' ~ ' + offset(report.week,6);
  doc.title = '도르트문트 '+label+' 식단 · 모해먹지?';
  doc.querySelector('header strong').textContent = '식단 '+label;
  doc.querySelectorAll('header p')[1].textContent = '전단 확인일 '+report.collected+' · 품목별 행사 기간은 전단 가격에서 확인하세요.';
  find('meal-board').dataset.week = report.week;
  const nav = find('weekly').querySelector('nav');
  const mainNames = new Map();
  for (const [i, day] of slots.entries()) {
    const date = offset(report.week,i);
    const section = add(find('weekly'),'section');
    section.className = 'day';
    section.id = 'day-'+date;
    const jump = doc.createElement('a');
    jump.href = '#'+section.id;
    jump.textContent = days[i];
    nav.lastElementChild.before(jump);
    add(section,'h2',shortDate(date)+' '+days[i]+'요일');
    for (const [j, slot] of day.entries()) {
      const article = add(section,'article');
      article.className = 'slot';
      add(article,'h3',moments[j]);
      const groups = new Map();
      for (const dish of slot) {
        if (!groups.has(dish.cuisine)) {
          const group = add(article,'div');
          group.className = 'cuisine';
          add(group,'h4',dish.cuisine);
          groups.set(dish.cuisine,group);
        }
        const card = add(groups.get(dish.cuisine),'details');
        card.className = 'dish';
        card.dataset.main = dish.main;
        card.dataset.recipeKey = dish.evidence.digest;
        const picture = legacy.indexOf(dish.evidence.digest);
        if (!dish.source && picture >= 0) card.dataset.legacyPhoto = picture;
        card.dataset.kind = dish.kind;
        if (dish.cooking) card.dataset.cooking = dish.cooking;
        if (dish.evidence.status === 'tested') card.dataset.cooked = dish.evidence.date;
        const summary = add(card,'summary',dish.title+' ');
        add(summary,'small',dish.store+' · '+dish.minutes+'분');
        if (dish.source) {
          const ref = dish.source;
          card.dataset.sourceId = ref.id;
          const note = add(card,'div');
          note.className = 'source-attribution';
          add(note,'a',ref.title+' · '+ref.author).href = ref.url;
          add(note,'small','원문 후기 '+ref.reviewCount+'개 · 평점 '+ref.rating+'/5 · '+ref.checkedAt.slice(0,10)+' 확인');
          add(note,'small',ref.changes+' · 직접 조리 미검증');
        }
        const ingredients = add(card,'p');
        add(ingredients,'b','할인 재료');
        for (const [k,item] of dish.sale.entries()) {
          ingredients.append(k?' · ':'　');
          add(ingredients,'a',item.text).href = '#item-'+item.product;
          if (item.product===dish.main) mainNames.set(dish.main,item.text.replace(/\s+(약 )?[\d¼½⅓].*$/,'')+' · '+dish.store);
        }
        if (dish.extras.length) {
          const extra = add(card,'p');
          add(extra,'b','별도 준비');
          extra.append('　'+dish.extras.join(', '));
        }
        add(card,'h5','만드는 순서 · 2인분');
        const steps = add(card,'ol');
        steps.className = 'recipe-steps';
        for (const text of dish.steps) add(steps,'li',text);
      }
    }
  }
  const picker = find('main-ingredient');
  for (const [id,name] of mainNames) {
    const option = doc.createElement('option');
    option.value = id;
    option.textContent = name;
    picker.lastElementChild.before(option);
    if (find('quick').childElementCount<10) add(find('quick'),'button',name).value = id;
  }
  picker.firstElementChild.setAttribute('selected','');
  for (const store of stores) {
    const relevant = [...offers].filter(([id,row])=>row.체인===store && needed.has(id));
    if (!relevant.length) {
      const option = [...find('shop-filter').options].find(option=>option.value===store);
      option.disabled = true;
      option.textContent = store+' · 지점 행사 미확인';
      continue;
    }
    const branch = branches.get(report.stores[store].selected);
    const target = find('offers');
    add(target,'h3',store).id = store.toLowerCase().replaceAll(' ','-');
    const info = add(target,'p');
    add(info,'a',branch.지점).href = branch.확인한URL.split(/\s/)[0];
    info.append(' · '+branch.상태);
    const list = add(target,'ul');
    for (const [id,row] of relevant) {
      const item = add(list,'li');
      item.id = 'item-'+id;
      const pack = packInfo(row);
      if (pack) item.dataset.pack = pack;
      if (pack && /^ca\./i.test(row.총포장량.trim())) item.dataset.approx = 'true';
      if (row.판매방식==='중량판매') item.dataset.sale = 'weight';
      item.dataset.start = Math.max(0,(Date.parse(row.validFrom)-Date.parse(report.week))/86400000);
      item.dataset.end = Math.min(6,(Date.parse(row.validThrough)-Date.parse(report.week))/86400000);
      const period = shortDate(row.validFrom)+'~'+shortDate(row.validThrough);
      if (item.dataset.start==='0' && Number(item.dataset.end)>=5) {
        delete item.dataset.start;
        delete item.dataset.end;
      } else item.dataset.notice = row.상품명+' '+period+' 행사';
      add(item,'span',row.상품명).lang = 'de';
      item.append(' · '+row.가격적용단위+'당 €'+(cents(row.행사가격)/100).toFixed(2)+' · '+period+' · ');
      if (item.dataset.approx) item.append('한 팩 약 '+row.총포장량.replace(/^ca\.\s*/i,'')+' · 실중량 기준 · ');
      if (cents(row.앱가격)) item.append('앱 €'+(cents(row.앱가격)/100).toFixed(2)+' (조건 확인) · ');
      const page = row.근거페이지.match(/(?:^|S\.\s*|뷰어\s*)(\d+)(?:쪽|\)|$)/)?.[1];
      add(item,'a',page ? '전단 '+page+'쪽' : '가격 근거').href = row.출처.split(/\s+;\s+/)[0];
    }
  }
  return '<!doctype html>\n'+doc.documentElement.outerHTML+'\n';
}

export function prepareDortmundInputs(csv, coverage, week) {
  const {rows,branches,warnings} = checkInputs(csv,coverage,week);
  const collection = [...branches.values()].map(row=>({store:row.체인,branch:row.지점,status:row.상태,
    offers:Number(row.수집상품수),reason:row.누락이유,checked:row.확인페이지수,total:row.원문페이지수}));
  const report = {week,collection,stores:{},missingCuisine:[],review:[],recipeAudit:[],sourceMenus:0,skippedSources:[],warnings};
  for (const row of branches.values()) {
    const url = new URL(row.확인한URL);
    if (url.protocol!=='https:' || url.username || url.password) throw new Error('Invalid store link');
  }
  const offers = matchOffers(rows,branches,report);
  report.collected = [...offers.values()].map(row=>row.수집시각.slice(0,10)).sort().at(-1) || '미확인';
  return {offers,branches,report};
}

export function compileDortmundWeek(csv, coverage, week, sourced=[]) {
  const {offers,branches,report} = prepareDortmundInputs(csv, coverage, week);
  const result = plan(offers,report,sourced);
  report.cookTested = report.recipeAudit.filter(row => row.status === 'tested').length;
  report.complete = !report.missingCuisine.length && stores.every(store=>!report.stores[store].gaps.length);
  return {html:render(offers,branches,report,result),report};
}
