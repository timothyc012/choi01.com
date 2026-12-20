import test from 'node:test';
import assert from 'node:assert/strict';
import {
  createProductCatalog,
  freshVariantConflict,
  matchProduct,
  normalizeProductName,
  productMatchKey,
} from '../scripts/lib/dortmund-match.mjs';
import {prepareDortmundInputs} from '../scripts/lib/dortmund-week.mjs';
import products from '../data/mohemeokji/dortmund-products.json' with {type:'json'};

const catalog = createProductCatalog(products);
const row = (store, name, options = {}) => ({체인:store, 상품명:name, 상품정보:'', 상품상태:'', 재료명:'', ...options});
const matchId = (store, name, options = {}) => matchProduct(row(store, name, options), catalog)?.id ?? null;

const week = '2026-12-28';
const period = week + '/2027-01-02';
function csv(rows) {
  const keys = Object.keys(rows[0]);
  return [keys.join(','), ...rows.map(item => keys.map(key => '"' + String(item[key]).replaceAll('"', '""') + '"').join(','))].join('\n');
}
function offer(product, options = {}) {
  return {수집시각:'2026-12-27T09:05:00+01:00', 체인:product.store, 지점:'TEST', 지점ID:'A',
    우편번호:'44369', 카테고리:'test', 행사기간:period, 상품명:product.product, 상품정보:'', 행사가격:'2.49',
    앱가격:'', 할인율:'', 기준가격:'', 출처:'https://example.invalid/flyer', 출처등급:'공식', 확인상태:'공식확인',
    할인조건:'없음', 가격적용단위:'500 g', 총포장량:'500 g', 원문근거:'fixture', 근거페이지:'1', ...options};
}
function prepare(offers) {
  const branches = new Map();
  for (const item of offers) {
    const key = item.체인 + item.지점ID;
    if (!branches.has(key)) branches.set(key, {대상주간:week, 실제우편번호:item.우편번호, 지점ID:item.지점ID,
      체인:item.체인, 지점:item.지점, 확인한URL:item.출처, 상태:'일부수집', 수집상품수:0, 원문페이지수:2, 확인페이지수:1});
    branches.get(key).수집상품수++;
  }
  return prepareDortmundInputs(csv(offers), csv([...branches.values()]), week);
}

test('conservative normalization handles case, punctuation, quotes, umlauts and compound spacing without dropping tokens', () => {
  assert.equal(normalizeProductName('Avocados „Hass“'), normalizeProductName('Avocados Hass'));
  assert.equal(normalizeProductName('Bio-Zitronen'), normalizeProductName('Bio Zitronen'));
  assert.equal(normalizeProductName('Hähnchen-Brustfilets'), normalizeProductName('Haehnchen Brustfilets'));
  assert.equal(normalizeProductName('Grünländer Scheiben'), normalizeProductName('Gruenlaender Scheiben'));
  assert.equal(normalizeProductName('Kloßteig halb & halb'), normalizeProductName('Klossteig halb und halb'));
  assert.equal(productMatchKey('Riesen-Orangen'), productMatchKey('Riesenorangen'));
  assert.equal(productMatchKey('Mini-Pflaumentomaten'), productMatchKey('Minipflaumentomaten'));
  assert.notEqual(productMatchKey('Rispentomaten'), productMatchKey('Mini-Rispentomaten'));
  assert.notEqual(productMatchKey('Baguettebrötchen 4er'), productMatchKey('Baguettebrötchen'));
});

test('real public rows match exact names, normalized spellings and narrowly vetted aliases only in the same store', () => {
  assert.equal(matchProduct(row('EDEKA', 'Deutsches Schweinefilet'), catalog).id, '320');
  assert.equal(matchProduct(row('EDEKA', 'Gemischtes Hackfleisch'), catalog).id, '321');
  assert.equal(matchProduct(row('EDEKA', 'Avocados „Hass“'), catalog).id, '329');
  assert.equal(matchProduct(row('EDEKA', 'Bio-Möhren'), catalog).id, '324');
  assert.equal(matchProduct(row('Lidl', 'METZGERFRISCH Frische Hähnchen-Brustfilets'), catalog).id, '415');
  assert.equal(matchProduct(row('Lidl', 'Orangen'), catalog).id, '418');
  assert.equal(matchProduct(row('Netto', 'Bio Möhren'), catalog).id, '96');
  assert.equal(matchProduct(row('Netto', 'Apfel rot'), catalog).id, '98');
  assert.equal(matchProduct(row('Lidl', 'Orangen'), catalog).id, '418');
  assert.equal(matchProduct(row('Netto', 'Orangen'), catalog).id, '85');
  assert.equal(matchProduct(row('REWE', 'Frisches Rindergehacktes'), catalog).id, '301');
  assert.equal(matchProduct(row('REWE', 'Bio Zitronen'), catalog).id, '305');
  assert.equal(matchProduct(row('Netto', 'Lachsfilet', {상품정보:'mit Haut, praktisch grätenfrei, fangfrisch / nie eingefroren, 300 g'}), catalog).id, '218');

  const normalized = matchProduct(row('EDEKA', 'Avocados „Hass“'), catalog);
  assert.equal(normalized.method, 'normalized');
  const alias = matchProduct(row('Netto', 'Apfel rot'), catalog);
  assert.equal(alias.method, 'alias');
  assert.equal(alias.matchedName, 'Apfel rot');
  assert.match(alias.explanation, /vetted alias/);

  assert.equal(matchId('Lidl', 'Bio Möhren'), null);
  assert.equal(matchId('REWE', 'Orangen'), null);
  assert.equal(matchId('EDEKA', 'Orangen'), null);
  assert.equal(matchId('Netto', 'Deutsches Schweinefilet'), null);
});

test('false positives stay unmatched: species, cuts, sizes, forms, organic downgrade and processed products', () => {
  assert.equal(matchId('Lidl', 'METZGERFRISCH Frisches Hackfleisch, gemischt'), null);
  assert.equal(matchId('Netto', 'Rinder-Hackfleisch'), '507');
  assert.equal(matchId('Netto', 'Hähnchen-Brustfilet'), '506');
  assert.equal(matchId('Netto', 'Mais-Hähnchenschenkel', {상품정보:'natur, Hkl. A'}), null);
  assert.equal(matchId('Netto', 'Trauben kernlos dunkel'), null);
  assert.equal(matchId('Netto', 'Mini-Rispentomaten'), null);
  assert.equal(matchId('Netto', 'Minigurken'), null);
  assert.equal(matchId('EDEKA', 'Schweinefilet im Baconmantel'), null);
  assert.equal(matchId('EDEKA', 'Meggle Butterspezialitäten'), null);
  assert.equal(matchId('REWE', 'Rote Spitzpaprika'), null);
  assert.equal(matchId('REWE', 'Frisches Hähnchenbrustfilet natur oder mariniert'), null);
  assert.equal(matchId('REWE', 'Matthews Hähnchenbrust Filetstücke'), null);
  assert.equal(matchId('REWE', 'Mini Roma Rispentomaten'), '511');
  assert.equal(matchId('REWE', 'Bio Cherry Romatomaten'), null);
  assert.equal(matchId('REWE', 'Süße Speisezwiebeln'), null);
  assert.equal(matchId('REWE', 'Gelbe Speisezwiebeln'), '304');
  assert.equal(matchId('Netto', 'Riesenorangen'), null);
  assert.equal(matchId('Lidl', 'Riesenorangen'), null);
});

test('fresh products reject smoked, cooked, frozen, thawed, marinated, processed and shelf-stable variants', () => {
  assert.equal(matchId('Netto', 'Festtagslachs'), null);
  assert.equal(matchId('Netto', 'Lachsfilet', {상품정보:'mit Haut, praktisch grätenfrei, fangfrisch / nie eingefroren, 300 g'}), '218');
  assert.equal(matchId('Netto', 'Lachsfilet', {상품정보:'mit Haut, fangfrisch, geräuchert'}), null);
  assert.equal(matchId('Netto', 'Lachsfilet', {상품정보:'mit Haut, tiefgekühlt'}), null);
  assert.equal(matchId('Netto', 'Lachsfilet', {상품정보:'mit Haut, fangfrisch, aufgetaut'}), null);
  assert.equal(matchId('Netto', 'Lachsfilet', {상품정보:'mit Haut, fangfrisch, mariniert'}), null);
  assert.equal(matchId('Netto', 'Lachsfilet', {상품정보:'mit Haut, fangfrisch, paniert'}), null);
  assert.equal(matchId('Netto', 'Lachsfilet', {상품정보:'ohne Haut, fangfrisch'}), null);
  assert.equal(matchId('Netto', 'Lachsfilet'), null);
  assert.equal(matchId('Netto', 'Lachsfilet', {상품정보:'mit Haut, fangfrisch, aber nicht tiefgekühlt'}), '218');
  assert.equal(matchId('Netto', 'Lachsfilet', {상품정보:'mit Haut, frisch'}), null);
  assert.equal(freshVariantConflict(row('REWE', 'Frisches Hähnchenbrustfilet natur', {상품정보:'mariniert'}), products[300]), 'marinated');
  assert.equal(freshVariantConflict(row('REWE', 'Frisches Hähnchenbrustfilet natur', {상품정보:'Hähnchenbrustpastete'}), products[300]), 'processed');
  assert.equal(freshVariantConflict(row('Netto', 'Erdbeeren', {상품정보:'tiefgekühlt'}), products[88]), 'frozen');
  assert.equal(freshVariantConflict(row('Netto', 'Erdbeeren', {상품명:'Erdbeeren', 상품정보:'nie eingefroren'}), products[88]), null);
  assert.equal(freshVariantConflict(row('Netto', 'Weihenstephan Frische Milch', {상품정보:'Haltbare Milch'}), products[216]), 'preserved');
});

test('detail aliases and legacy flyer exceptions require their exact supporting details, status, unit or evidence', () => {
  assert.equal(matchId('Netto', 'Schweine-Nacken', {상품정보:'ohne Knochen, vakuumverpackt, ca. 500 g'}), '226');
  assert.equal(matchId('Netto', 'Schweine-Nacken', {상품정보:'ohne Knochen'}), null);
  assert.equal(matchId('Netto', 'Schweine-Nacken', {상품정보:'ohne Knochen, vakuumverpackt, geräuchert'}), null);
  assert.equal(matchId('Netto', 'Schweine-Schnitzel', {상품정보:'aus der Oberschale'}), '202');
  assert.equal(matchId('Netto', 'Schweine-Schnitzel', {상품정보:'aus der Oberschale, paniert'}), null);
  assert.equal(matchId('Netto', 'Hähnchen-Schenkel', {상품정보:'mit Rückenstück, natur'}), '203');
  assert.equal(matchId('Netto', 'Hähnchen-Schenkel', {상품정보:'mit Rückenstück'}), null);

  assert.equal(matchId('Lidl', 'Norwegische Lachsseite', {상품상태:'해동', 상품정보:'Mit Haut; aufgetaut; ca. 1 kg'}), '417');
  assert.equal(matchId('Lidl', 'Norwegische Lachsseite', {상품상태:'해동', 상품정보:'껍질 포함, 해동, 약 1 kg; kg 단가'}), '417');
  assert.equal(matchId('Lidl', 'Norwegische Lachsseite', {상품정보:'Mit Haut; aufgetaut; ca. 1 kg'}), null);
  assert.equal(matchId('Lidl', 'Norwegische Lachsseite', {상품상태:'해동', 상품정보:'Mit Haut; aufgetaut; gegrillt'}), null);

  assert.equal(matchId('EDEKA', 'Frische Hähnchenschenkel', {상품정보:'mit Rückenstück, Handelsklasse A'}), '322');
  assert.equal(matchId('EDEKA', 'Frische Hähnchenschenkel', {상품정보:'mit Rückenstück'}), null);
  assert.equal(matchId('EDEKA', 'Weiß- oder Rotkohl', {가격적용단위:'1 kg', 원문근거:'Angebot Weiß- oder Rotkohl; 1 kg'}), '323');
  assert.equal(matchId('EDEKA', 'Weiß- oder Rotkohl', {가격적용단위:'1kg', 원문근거:'Angebot Weiß- oder Rotkohl; 1 kg'}), '323');
  assert.equal(matchId('EDEKA', 'Weiß- oder Rotkohl', {가격적용단위:'500 g', 원문근거:'Angebot Weiß- oder Rotkohl; 1 kg'}), null);
  assert.equal(matchId('EDEKA', 'Weiß- oder Rotkohl', {가격적용단위:'1 kg', 원문근거:'Angebot'}), null);
});

test('matching keeps pack data, reports explanations, and does not bypass evidence or duplicate gates', () => {
  const matched = prepare([offer(products[96], {상품명:'Bio Möhren', 가격적용단위:'1 kg', 총포장량:'1 kg'})]);
  const offer96 = matched.offers.get('96');
  assert.equal(offer96.총포장량, '1 kg');
  assert.equal(offer96.가격적용단위, '1 kg');
  assert.equal(offer96.상품명, 'Bio Möhren');
  assert.equal(matched.report.matches.length, 1);
  assert.deepEqual(
    {id:matched.report.matches[0].id, method:matched.report.matches[0].method,
      product:matched.report.matches[0].product, offer:matched.report.matches[0].offer},
    {id:'96', method:'alias', product:'Möhren', offer:'Bio Möhren'},
  );
  assert.match(matched.report.matches[0].explanation, /vetted alias.*Möhren/);

  const rejected = prepare([offer(products[96], {상품명:'Bio Möhren', 확인상태:'추정'})]);
  assert.equal(rejected.offers.has('96'), false);
  assert.ok(rejected.report.review.some(item => item.reason === '원문·단위 확인 필요'));
  assert.equal(rejected.report.matches.length, 0);

  const conditional = prepare([offer(products[97], {상품명:'Zwiebeln', 할인조건:'쿠폰', 앱가격:'0.49'})]);
  assert.equal(conditional.offers.has('97'), false);
  assert.ok(conditional.report.review.some(item => item.reason === '조건 또는 일반가 확인 필요'));

  const duplicate = prepare([
    offer(products[96], {상품명:'Bio Möhren', 가격적용단위:'1 kg', 총포장량:'1 kg'}),
    offer(products[96], {상품명:'Möhren', 가격적용단위:'1 kg', 총포장량:'1 kg'}),
  ]);
  assert.equal(duplicate.offers.has('96'), false);
  assert.ok(duplicate.report.review.some(item => item.reason === '같은 상품의 복수 규격·기간'));
  assert.equal(duplicate.report.matches.length, 0);

  const frozen = prepare([offer(products[88], {상품정보:'tiefgekühlt'})]);
  assert.equal(frozen.offers.has('88'), false);
  assert.ok(frozen.report.review.some(item => item.reason === '변형·가공 상태 확인 필요'));
  assert.equal(frozen.report.matches.length, 0);

  const marinated = prepare([offer(products[300], {상품정보:'mariniert'})]);
  assert.equal(marinated.offers.has('300'), false);
  assert.ok(marinated.report.review.some(item => item.reason === '변형·가공 상태 확인 필요'));
  assert.equal(marinated.report.matches.length, 0);
});

test('catalog rejects colliding approved names without silently picking one', () => {
  assert.throws(() => createProductCatalog({
    a: {store:'Netto', product:'Möhren'},
    b: {store:'Netto', product:'Moehren'},
  }), /상품명 중복/);
  assert.throws(() => createProductCatalog({
    a: {store:'Netto', product:'Möhren', conditionalAliases:[{name:'Bio Möhren'}]},
  }), /상품명 조건 확인/);
});
