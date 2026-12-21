import { createHash } from 'node:crypto';
import templates from '../../data/mohemeokji/flyer-recipes.json' with { type: 'json' };
import { cents, parsePeriod } from '../generate-meal-offers.mjs';

const DAY = 86400000;
const clip = (value, max) => String(value ?? '').normalize('NFC').replace(/[\u0000-\u001f\u007f]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, max);
const nfc = value => String(value ?? '').normalize('NFC').trim();
const relevant = (value, max) => {
  const text = clip(value, max);
  return text && !['없음', 'none', 'unconditional'].includes(text.toLowerCase()) ? text : '';
};
const sha256 = value => createHash('sha256').update(value).digest('hex');

const validTemplate = template => {
  if (!template || typeof template !== 'object' || Array.isArray(template)) return null;
  if (!Array.isArray(template.names) || !template.names.length) return null;
  const names = [];
  const seen = new Set();
  for (const raw of template.names) {
    if (typeof raw !== 'string') return null;
    const name = nfc(raw);
    if (!name || seen.has(name)) return null;
    seen.add(name);
    names.push(name);
  }
  if (typeof template.title !== 'string' || !nfc(template.title)) return null;
  if (typeof template.amount !== 'string' || !/^\d+\s*(?:g|ml|개)$/.test(nfc(template.amount).replaceAll('@', '').trim())) return null;
  if (!Array.isArray(template.extras) || template.extras.some(item => typeof item !== 'string' || !nfc(item))) return null;
  if (!Number.isFinite(template.minutes) || template.minutes <= 0) return null;
  const meal = nfc(template.meal);
  if (!['아침', '점심', '저녁'].includes(meal)) return null;
  const cuisine = nfc(template.cuisine);
  if (!['한식', '양식'].includes(cuisine)) return null;
  if (!Array.isArray(template.steps) || template.steps.length < 3 || template.steps.some(step => typeof step !== 'string' || !nfc(step))) return null;
  return {
    names,
    title: nfc(template.title),
    amount: nfc(template.amount),
    extras: template.extras.map(nfc),
    minutes: template.minutes,
    meal,
    cuisine,
    steps: template.steps.map(nfc),
  };
};

export const buildTemplates = source => {
  if (!Array.isArray(source)) throw new Error('Recipe templates must be a list');
  const valid = source.map((template, index) => {
    const checked = validTemplate(template);
    if (!checked) throw new Error(`Invalid recipe template ${index}`);
    return checked;
  });
  const counts = new Map();
  for (const template of valid) {
    for (const name of template.names) counts.set(name, (counts.get(name) || 0) + 1);
  }
  for (const [name, count] of counts) {
    if (count > 1) throw new Error(`Duplicate recipe template name: ${name}`);
  }
  const byName = new Map();
  for (const template of valid) {
    for (const name of template.names) byName.set(name, template);
  }
  return byName;
};

const templatesByName = buildTemplates(templates);

const utc = iso => Date.parse(`${iso}T00:00:00Z`);
const addDays = (iso, days) => new Date(utc(iso) + days * DAY).toISOString().slice(0, 10);
const shortDate = iso => `${String(iso).slice(5, 7)}.${String(iso).slice(8, 10)}`;
const earlier = (a, b) => (a <= b ? a : b);

const mixedPack = value => {
  const text = clip(value, 120);
  if (!text) return true;
  const normalized = text.replace(/(\d),(\d)/g, '$1.$2');
  if (/[+/,;&×]/.test(normalized)) return true;
  if (/\d\s*(?:x|×|\*)\s*\d/i.test(text)) return true;
  if (/\b(?:mix|sorten|verschiedene|versch\.|je|oder|bis)\b/i.test(text)) return true;
  return /\d\s*[-–~]\s*\d/.test(text);
};

const packAmount = value => {
  const match = clip(value, 80).match(/^(?:ca\.\s*)?(\d+(?:[.,]\d+)?)\s*(kg|g|ml|l|Stück|개)$/i);
  if (!match) return null;
  const amount = Number(match[1].replace(',', '.'));
  const unit = match[2].toLowerCase();
  const scaled = amount * (unit === 'kg' || unit === 'l' ? 1000 : 1);
  if (!Number.isFinite(scaled) || scaled <= 0) return null;
  return String(Math.round(scaled * 1000) / 1000);
};

const rawMatches = (row, raw) => {
  if (clip(raw.체인, 80) !== row.store) return false;
  if (clip(raw.지점, 80) !== row.branch) return false;
  if (clip(raw.상품명, 120) !== row.de) return false;
  if (cents(raw.행사가격) !== row.price) return false;
  const first = String(raw.출처 ?? '').split(/\s+;\s+/)[0].trim();
  let href;
  try {
    href = new URL(first).href;
  } catch {
    return false;
  }
  if (clip(href, 500) !== row.url) return false;
  const period = parsePeriod(raw.행사기간);
  return !!period && period.validFrom === row.from && period.validThrough === row.through;
};

const autoEvidence = (row, raw) => {
  if (!raw) return null;
  if (clip(row.condition, 240)) return null;
  if (row.app !== null && row.app !== undefined) return null;
  if (relevant(raw.앱가격, 80)) return null;
  if (relevant(raw.할인조건, 100)) return null;
  if (relevant(raw.구매한도, 80)) return null;
  if (relevant(raw.보증금, 40)) return null;
  if (relevant(raw.변형정보, 80)) return null;
  if (Number.parseFloat(String(raw.최소구매수량 ?? '').replace(',', '.')) > 1) return null;
  if (!relevant(raw.원문근거, 240)) return null;
  if (!relevant(raw.근거페이지, 120)) return null;
  if (clip(raw.확인상태, 40) !== '공식확인') return null;
  if (!['공식', '공식확인'].includes(clip(raw.출처등급, 40))) return null;

  const unit = clip(row.unit, 40);
  if (!unit) return null;
  if (clip(raw.가격적용단위, 40) !== unit) return null;
  const total = clip(raw.총포장량, 80);
  const sale = clip(raw.판매방식, 40);
  const pack = total && unit === total ? packAmount(total) : null;
  const weight = sale === '중량판매' && !mixedPack(unit);
  if (!pack && !weight) return null;
  return { pack: pack || '', approx: !!pack && /^ca\./i.test(total), weight };
};

const makeMain = (row, ids, allocated) => {
  const basis = JSON.stringify([
    row.store, row.branch, row.de, row.price, row.app, row.unit, row.discount,
    row.from, row.through, row.condition, row.url, row.category,
  ]);
  let counter = 1;
  let id;
  do {
    id = `f${sha256(counter === 1 ? basis : `${basis}\u0000${counter}`).slice(0, 16)}`;
    counter++;
  } while (ids.has(id) || ids.has(`item-${id}`) || allocated.has(id));
  allocated.add(id);
  return id;
};

const findItem = (doc, main) => {
  const id = `item-${main}`;
  if (typeof doc.getElementById === 'function') return doc.getElementById(id);
  return doc.querySelector(`[id="${id.replace(/["\\]/g, '\\$&')}"]`);
};

const findStoreList = (doc, store) => {
  const root = doc.querySelector('#offers') || doc;
  const target = clip(store, 80);
  for (const ul of root.querySelectorAll('ul')) {
    const label = ul.previousElementSibling?.previousElementSibling;
    if (label && clip(label.textContent, 80) === target) return ul;
  }
  return null;
};

const collectWeeklyMains = doc => {
  const mains = new Set();
  for (const dish of doc.querySelectorAll('#weekly .dish')) {
    if (dish.dataset?.main) mains.add(dish.dataset.main);
  }
  return mains;
};

const collectMenuTitles = doc => {
  const titles = new Set();
  const add = value => {
    const title = nfc(value);
    if (title) titles.add(title);
  };
  for (const dish of doc.querySelectorAll('#weekly .dish')) {
    if (dish.dataset?.title) add(dish.dataset.title);
    for (const el of dish.querySelectorAll('h3,.dish-title,[data-title]')) add(el.textContent);
    const summary = dish.querySelector('summary');
    if (summary) {
      const nodes = Array.from(summary.childNodes || []);
      const textNode = nodes.find(node => node.nodeType === 3 && String(node.nodeValue || '').trim());
      if (textNode) add(textNode.nodeValue);
      else {
        let prefix = '';
        for (const node of nodes) {
          const name = String(node.tagName || node.nodeName || '').toLowerCase();
          if (name === 'small') break;
          prefix += node.textContent ?? node.nodeValue ?? '';
        }
        add(prefix || summary.textContent);
      }
    }
  }
  return titles;
};

const makeRecipe = (ingredient, template) => {
  const replace = value => value.replaceAll('@', ingredient);
  const bare = ingredient.replace(/[\s\p{P}]+$/gu, '');
  const code = bare.slice(-1).codePointAt(0);
  const jong = code >= 0xac00 && code <= 0xd7a3 ? (code - 0xac00) % 28 : 0;
  const inflect = particle => {
    if (particle === '는' || particle === '은') return jong ? '은' : '는';
    if (particle === '와' || particle === '과') return jong ? '과' : '와';
    if (particle === '를' || particle === '을') return jong ? '을' : '를';
    if (particle === '가' || particle === '이') return jong ? '이' : '가';
    return jong && jong !== 8 ? '으로' : '로';
  };
  const replaceKorean = value => value.replace(
    /(?:(["'])@\1|@)(?:(는|은|와|과|를|을|가|이|으로|로)(?=$|[\s\p{P}]))?/gu,
    (match, quote, particle) => ingredient + (particle ? inflect(particle) : '')
  );
  const content = {
    title: replaceKorean(template.title),
    amount: replace(template.amount),
    extras: template.extras.map(replace),
    minutes: template.minutes,
    meal: replace(template.meal),
    cuisine: replace(template.cuisine),
    steps: template.steps.map(replaceKorean),
  };
  return { ...content, digest: sha256(JSON.stringify(content)) };
};

const uniqueTitle = (base, titles) => {
  let title = base;
  let counter = 2;
  while (titles.has(title)) title = `${base} ${counter++}`;
  titles.add(title);
  return title;
};

const createGuideItem = (doc, row, main, evidence, week) => {
  const item = doc.createElement('li');
  item.id = `item-${main}`;
  const product = doc.createElement('span');
  product.lang = 'de';
  product.textContent = row.de;
  item.append(product);

  const from = row.from;
  const through = row.through;
  const period = `${shortDate(from)}~${shortDate(through)}`;
  const saturday = addDays(week, 5);
  const start = Math.max(0, Math.round((utc(from) - utc(week)) / DAY));
  const end = Math.min(6, Math.round((utc(through) - utc(week)) / DAY));
  if (start === 0 && end >= 5) {
    delete item.dataset.start;
    delete item.dataset.end;
  } else {
    item.dataset.start = String(start);
    item.dataset.end = String(end);
    item.dataset.notice = `${row.de} ${period} 행사`;
  }

  const earlyEnd = through < saturday;
  const deadline = earlier(through, saturday);
  if (earlyEnd) item.dataset.purchaseDeadline = deadline;

  if (evidence) {
    if (evidence.pack) {
      item.dataset.pack = evidence.pack;
      if (evidence.approx) item.dataset.approx = 'true';
    }
    if (evidence.weight) item.dataset.sale = 'weight';
  } else {
    item.dataset.manual = 'true';
  }

  const price = Number.isInteger(row.price) ? row.price : null;
  if (price !== null) item.append(` · ${row.unit ? `${row.unit}당 ` : ''}€${(price / 100).toFixed(2)}`);
  item.append(` · ${period}`);
  if (earlyEnd) item.append(` · 구매 마감 ${shortDate(deadline)}`);
  const condition = clip(row.condition, 240);
  if (condition) item.append(` · 조건·가격 확인: ${condition}`);
  if (Number.isInteger(row.app)) item.append(` · 앱 €${(row.app / 100).toFixed(2)} (조건·가격 확인)`);
  if (!evidence || price === null) item.append(' · 가격 직접 확인');

  const href = clip(row.url, 500);
  let safeUrl = null;
  try {
    if (new URL(href).protocol === 'https:') safeUrl = href;
  } catch {}
  if (safeUrl) {
    const link = doc.createElement('a');
    link.href = safeUrl;
    link.textContent = '출처';
    link.rel = 'noopener noreferrer';
    link.target = '_blank';
    item.append(' · ', link);
  }
  return item;
};

export function linkFlyerRecipes(doc, catalog, week, rows) {
  if (!doc || !Array.isArray(catalog)) return { linked: 0, unlinked: [] };
  const weeklyMains = collectWeeklyMains(doc);
  const titles = collectMenuTitles(doc);
  const ids = new Set();
  for (const el of doc.querySelectorAll('[id]')) if (el.id) ids.add(el.id);
  const allocated = new Set();
  const rawRows = Array.isArray(rows) ? rows : [];
  const needsGuide = row => row && typeof row === 'object' && !(row.main && weeklyMains.has(String(row.main)));

  // Products sharing one dish in one store are told apart by product name, then pack; a counter only if both match.
  const guides = [];
  const shared = new Map();
  for (const row of catalog) {
    if (!needsGuide(row)) continue;
    const template = templatesByName.get(nfc(row.name));
    if (!template) continue;
    const recipe = makeRecipe(nfc(row.name), template);
    const base = `${recipe.title} · ${clip(row.store, 80)}`;
    const named = `${base} · ${clip(row.de, 120)}`;
    for (const key of [base, named]) shared.set(key, (shared.get(key) || 0) + 1);
    guides.push({ row, recipe, base, named });
  }

  for (const { row, recipe, base, named } of guides) {
    let main = '';
    let existing = null;
    if (row.main && !allocated.has(row.main)) {
      existing = findItem(doc, row.main);
      if (existing) main = row.main;
    }
    let list = null;
    if (!main) {
      list = findStoreList(doc, clip(row.store, 80));
      if (!list) continue;
      main = makeMain(row, ids, allocated);
    } else {
      allocated.add(main);
    }

    const packed = shared.get(named) > 1 && clip(row.unit, 40) ? `${named} · ${clip(row.unit, 40)}` : named;
    const title = uniqueTitle(shared.get(base) > 1 ? packed : base, titles);
    if (!existing) {
      const matches = rawRows.filter(raw => raw && typeof raw === 'object' && rawMatches(row, raw));
      const evidence = matches.length === 1 ? autoEvidence(row, matches[0]) : null;
      list.append(createGuideItem(doc, row, main, evidence, week));
    }
    row.main = main;
    row.guide = {
      title,
      amount: recipe.amount,
      extras: recipe.extras,
      minutes: recipe.minutes,
      meal: recipe.meal,
      cuisine: recipe.cuisine,
      steps: recipe.steps,
      digest: recipe.digest,
    };
  }
  return {
    linked: guides.filter(({ row }) => row.guide).length,
    unlinked: catalog.filter(row => needsGuide(row) && !row.guide).map(row => `${row.store} ${row.de}`),
  };
}
