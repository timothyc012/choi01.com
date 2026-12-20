import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import vm from 'node:vm';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { parseCsv, generateCatalog, cents } from '../scripts/generate-meal-offers.mjs';

const header = ['수집시각','체인','지점','우편번호','행사기간','상품명','상품정보','행사가격','앱가격','출처','도시','가격적용단위','할인조건'];
const row = (overrides = {}) => ({ 수집시각:'2026-09-13T09:00:00+02:00', 체인:'Lidl', 지점:'Teststr. 1, 10115 Berlin', 우편번호:'10115', 행사기간:'14.09.2026-19.09.2026', 상품명:'Combino Spaghetti', 상품정보:'500 g', 행사가격:'0.99', 앱가격:'0.79', 출처:'https://www.lidl.de/', 도시:'Berlin', ...overrides });
const csv = (records) => '\uFEFF' + [header, ...records.map((r) => header.map((k) => r[k] || ''))].map((values) => values.map((v) => '"' + v.replaceAll('"', '""') + '"').join(',')).join('\r\n');

test('BOM and quoted commas preserve timestamp and branch text', () => {
  const parsed = parseCsv(csv([row()]));
  assert.equal(parsed[0]['수집시각'], row()['수집시각']);
  assert.equal(parsed[0]['지점'], row()['지점']);
  assert.throws(() => parseCsv(csv([row()]) + ',extra'), /field count/);
  assert.throws(() => parseCsv(csv([row()]).slice(0, -1)), /unterminated/);
  assert.throws(() => parseCsv(csv([row()]).replace('"Combino Spaghetti"','"Past"a')), /Malformed/);
});

test('next-week new postcode and missing historical default store work without source edits', () => {
  const {packageCatalog, meta} = generateCatalog([row(), row({우편번호:'44369', 지점:'Dortmund branch'})], '/offers/next.csv');
  assert.deepEqual(Object.keys(meta.areas), ['10115', '44369']);
  assert.equal(meta.areas['10115'].label, '10115 · Berlin');
  assert.equal(meta.areas['44369'].chain, 'Lidl');
  assert.equal(meta.areas['44369'].path, '44369DONETTO');
  assert.equal(packageCatalog['10115'].Lidl['파스타'].priceCents, 99);
  assert.equal(meta.collectedAt, row()['수집시각']);
});

test('unconditional price never falls back to an app-only price or malformed prefix', () => {
  for (const invalid of ['', '1.99 EUR', '1.2.3', '1e3', '-1', '1.234']) assert.equal(cents(invalid), null);
  const {packageCatalog} = generateCatalog([row({행사가격:''}), row({상품명:'Hähnchenbrustfilet',행사가격:'2.99',할인조건:'앱 쿠폰'})], '/offers/next.csv');
  assert.deepEqual(packageCatalog['10115'].Lidl, {});
  const minimum = generateCatalog([row({최소구매수량:'5',할인조건:'5개 이상 구매'})],'/offers/next.csv');
  assert.deepEqual(minimum.packageCatalog['10115'].Lidl,{});
});

test('same-chain branches cannot silently borrow one another’s prices', () => {
  assert.throws(() => generateCatalog([row(),row({지점:'Different branch'})], '/offers/next.csv'), /Multiple branches/);
});

test('explicit selling basis overrides descriptive marketing text', () => {
  const {packageCatalog} = generateCatalog([row({상품정보:'Klasse I | 500 g | 1.98/kg',가격적용단위:'500 g'})], '/offers/next.csv');
  assert.equal(packageCatalog['10115'].Lidl['파스타'].pack, '500 g');
  assert.equal(packageCatalog['10115'].Lidl['파스타'].evidenceUrl, 'https://www.lidl.de/');
});

test('mince recipes distinguish pure pork, verified equal pork/beef blends and prepared products', () => {
  const catalog = (product) => generateCatalog([row(product)], '/offers/next.csv').packageCatalog['10115'].Lidl;
  assert.ok(catalog({상품명:'METZGERFRISCH Frisches Schweine-Hackfleisch'})['돼지다짐육']);
  assert.equal(catalog({상품명:'METZGERFRISCH Frisches Schweine-Hackfleisch'})['다진고기'],undefined);
  assert.ok(catalog({상품명:'Hackfleisch gemischt',상품정보:'500 g | 50% Schwein, 50% Rind'})['다진고기']);
  assert.equal(catalog({상품명:'Hackfleisch gemischt',상품정보:'500 g | 70% Schwein, 30% Rind'})['다진고기'],undefined);
  assert.equal(catalog({상품명:'Schweine-Hackfleisch',상품상태:'가열완료'})['돼지다짐육'],undefined);
  assert.equal(catalog({상품명:'Schweine-Hackfleisch Röllchen'})['돼지다짐육'],undefined);
});

test('raw meat and processed cheese offers keep their exact recipe ingredient identity', () => {
  const rows = [
    row({상품명:'Hähnchenbrustfilet'}),
    row({상품명:'Hähnchen-Brustfilet'}),
    row({상품명:'METZGERFRISCH Frische Hähnchenflügel'}),
    row({상품명:'Schweinefilet lang'}),
    row({상품명:'Schweine-Nackensteaks'}),
    row({상품명:'Frischer Schweinenackenbraten'}),
    row({상품명:'Schweine-Rücken'}),
    row({상품명:'Schweine-Schnitzel',상품정보:'500 g | aus der Oberschale'}),
    row({상품명:'Rib-Eye-Steak'}),
    row({상품명:'Schmelzkäsescheiben'}),
  ];
  const catalog = generateCatalog(rows,'/offers/next.csv').packageCatalog['10115'].Lidl;
  assert.ok(catalog['닭가슴살']);
  assert.ok(catalog['닭날개']);
  assert.ok(catalog['돼지안심']);
  assert.ok(catalog['돼지목살']);
  assert.ok(catalog['돼지등심']);
  assert.ok(catalog['돼지뒷다리살']);
  assert.ok(catalog['소고기등심']);
  assert.ok(catalog['슬라이스치즈']);
  const neckOffers=generateCatalog(rows,'/offers/next.csv').offersByIdentity.filter((offer)=>offer.ingredient==='돼지목살');
  assert.deepEqual(neckOffers.map((offer)=>offer.identity.form),['steak','whole-cut']);
  for (const broad of ['닭고기','돼지고기','소고기','치즈']) assert.equal(catalog[broad],undefined);
});

test('current flyer whole foods map to exact identities without broad aliases',()=>{
  const catalog=generateCatalog([
    row({상품명:'Deutsche Speisekartoffeln'}),
    row({상품명:'Deutsche gelbe Zwiebeln'}),
    row({상품명:'Bio Gurken'}),
    row({상품명:'Rote Paprika'}),
    row({상품명:'Süßkartoffeln'}),
    row({상품명:'Graf-Schafter Pfundsschnitten Roggenmischbrot'}),
    row({상품명:'Bio Fairtrade Bananen, lose'}),
    row({상품명:'Schweine-Nacken'}),
  ],'/offers/next.csv').packageCatalog['10115'].Lidl;
  assert.ok(catalog['감자']);
  assert.ok(catalog['양파']);
  assert.ok(catalog['오이']);
  assert.ok(catalog['파프리카']);
  assert.ok(catalog['고구마']);
  assert.ok(catalog['호밀빵']);
  assert.ok(catalog['바나나']);
  assert.ok(catalog['돼지목살']);
});

test('latest weekly source retains priority branches and does not promote unreviewed prices',()=>{
  const latest=fs.readdirSync(new URL('../public/offers/',import.meta.url)).map((name)=>{
    const match=name.match(/^supermarket_food_offers_(\d{4}-\d{2}-\d{2})(?:-reviewed(?:-v(\d+))?)?\.csv$/);
    return match?{name,date:match[1],version:Number(match[2]||1)}:null;
  }).filter(Boolean).sort((left,right)=>left.date.localeCompare(right.date)||left.version-right.version).at(-1)?.name;
  assert.ok(latest);
  const rows=parseCsv(fs.readFileSync(new URL('../public/offers/'+latest,import.meta.url),'utf8'));
  const catalog=generateCatalog(rows,'/offers/'+latest).packageCatalog;
  const priorities=latest>='supermarket_food_offers_2026-12-14'
    ? [['44369','Netto'],['44369','EDEKA'],['44369','Lidl']]
    : [['44369','Netto Marken-Discount'],['40474','EDEKA'],['40489','Lidl']];
  for(const [postcode,store] of priorities) {
    const source=rows.filter(row=>row['우편번호']===postcode&&row['체인']===store);
    assert.ok(source.length>0,`${postcode} ${store} source coverage is missing`);
    assert.ok(catalog[postcode]&&Object.hasOwn(catalog[postcode],store));
    if(source.every(row=>row['검토상태']==='미검토'))assert.equal(Object.keys(catalog[postcode][store]).length,0,'Unreviewed source cannot become a verified offer');
    else assert.ok(Object.keys(catalog[postcode][store]).length>0,`${postcode} ${store} lost reviewed offers`);
  }
});

test('keeps all identity-resolved offers while retaining one preferred pricing offer for legacy totals', () => {
  const generated = generateCatalog([
    row({ 상품명: 'Schweinefilet lang', 상품정보: '500 g' }),
    row({ 상품명: 'Schweinefilet lang', 상품정보: '750 g', 가격적용단위: '750 g', 행사가격: '6.99' })
  ], '/offers/next.csv');

  assert.equal(generated.offersByIdentity.length, 2);
  assert.notEqual(generated.offersByIdentity[0].offerId, generated.offersByIdentity[1].offerId);
  assert.equal(generated.packageCatalog['10115'].Lidl['돼지안심'].preferredPricingOfferId, generated.offersByIdentity[0].offerId);
});

test('generator output publishes all identity-resolved offers', () => {
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'meal-offers-'));
  const input = path.join(directory, 'offers.csv');
  const output = path.join(directory, 'meal-package-prices.js');
  fs.writeFileSync(input, csv([
    row({ 상품명: 'Schweinefilet lang', 상품정보: '500 g' }),
    row({ 상품명: 'Schweinefilet lang', 상품정보: '750 g', 가격적용단위: '750 g', 행사가격: '6.99' })
  ]));
  try {
    execFileSync(process.execPath, [fileURLToPath(new URL('../scripts/generate-meal-offers.mjs', import.meta.url)), input, output]);
    const context = { window: {} };
    vm.runInNewContext(fs.readFileSync(output, 'utf8'), context);
    assert.equal(context.window.mealOffersByIdentity.length, 2);
  } finally {
    fs.rmSync(directory, { recursive: true, force: true });
  }
});

test('rejects misleading food names in the December holiday flyers', () => {
  const negatives = [
    ['Leberwurst nach Probsteier Art', '달걀'],
    ['Champignon Käseplatte Lust auf Käse', '버섯'],
    ['Gegrilltes Hähnchenbrustfilet', '닭가슴살'],
    ['Silberzwiebeln/Mixed Pickles', '양파'],
    ['Parmesan Dressing', '파마산치즈'],
    ['Meggle Kräuter-Butter', '버터'],
    ['Fertigteig Sonntags-Brötchen', '빵'],
    ['Costa Lachsfilets', '연어']
  ];
  const {offersByIdentity}=generateCatalog([...negatives.map(([상품명])=>row({상품명})),row({상품명:'Champignons weiß'})],'/offers/fixture.csv');
  for(const [name,id] of negatives)assert.ok(!offersByIdentity.some(o=>o.productDe===name && o.identity.ingredientId===id),name);
  assert.ok(offersByIdentity.some(o=>o.productDe==='Champignons weiß' && o.identity.ingredientId==='버섯'));
});
