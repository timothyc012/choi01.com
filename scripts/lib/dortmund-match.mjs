// Conservative German product-name matching. Catalog entries are approved IDs;
// this module never searches across stores or guesses from prices.

const rawKey = value => String(value ?? '').normalize('NFC').trim().replace(/\s+/g, ' ').toLowerCase();

export function normalizeProductName(value) {
  return String(value ?? '')
    .normalize('NFC')
    .toLowerCase()
    .replace(/ä/g, 'ae')
    .replace(/ö/g, 'oe')
    .replace(/ü/g, 'ue')
    .replace(/ß/g, 'ss')
    .normalize('NFKD')
    .replace(/\p{M}+/gu, '')
    .normalize('NFC')
    .replace(/&/g, ' und ')
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim()
    .replace(/\s+/g, ' ');
}

export const productMatchKey = value => normalizeProductName(value).replace(/ /g, '');

const CONDITION_KEYS = new Set([
  'detailsEquals', 'detailPrefix', 'detailPrefixAny',
  'detailsAll', 'detailsAny', 'detailsNone',
  'statusEquals', 'statusAny', 'unitEquals',
  'evidenceIncludes', 'evidenceIncludesAny',
]);
const KIND_RANK = {canonical: 0, alias: 1, conditional: 2};

function validateCondition(rule, context) {
  if (!rule || typeof rule !== 'object' || Array.isArray(rule)) {
    throw new Error('상품명 조건 확인: ' + context);
  }
  if (typeof rule.name !== 'string' || !rule.name.trim()) {
    throw new Error('상품명 조건 확인: ' + context);
  }
  const keys = Object.keys(rule).filter(key => key !== 'name');
  if (!keys.length || keys.some(key => !CONDITION_KEYS.has(key))) {
    throw new Error('상품명 조건 확인: ' + context);
  }
}

export function createProductCatalog(products) {
  const index = new Map();

  function addEntry(product, id, storeIndex, name, entry) {
    if (typeof name !== 'string' || !name.trim()) throw new Error('상품명 확인: ' + id);
    const key = productMatchKey(name);
    if (!key) throw new Error('상품명 확인: ' + id);
    const existing = storeIndex.get(key);
    if (existing) {
      if (existing.id !== id) {
        throw new Error('상품명 중복: ' + product.store + '|' + normalizeProductName(name));
      }
      if (KIND_RANK[entry.kind] < KIND_RANK[existing.kind]) storeIndex.set(key, entry);
      return;
    }
    storeIndex.set(key, entry);
  }

  for (const [id, product] of Object.entries(products)) {
    if (!product || typeof product.store !== 'string' || typeof product.product !== 'string') {
      throw new Error('상품 정보 확인: ' + id);
    }
    if (!index.has(product.store)) index.set(product.store, new Map());
    const storeIndex = index.get(product.store);

    addEntry(product, id, storeIndex, product.product, {
      id, kind: 'canonical', name: product.product,
    });

    for (const alias of product.aliases || []) {
      if (typeof alias === 'string') {
        addEntry(product, id, storeIndex, alias, {id, kind: 'alias', name: alias});
      } else {
        validateCondition(alias, id);
        addEntry(product, id, storeIndex, alias.name, {
          id, kind: 'conditional', name: alias.name, rule: alias,
        });
      }
    }
    for (const rule of product.conditionalAliases || []) {
      validateCondition(rule, id);
      addEntry(product, id, storeIndex, rule.name, {
        id, kind: 'conditional', name: rule.name, rule,
      });
    }
  }

  return {products, index};
}

function normalizedListMatches(values, predicate) {
  if (!Array.isArray(values) || !values.length) return false;
  return values.some(value => predicate(normalizeProductName(value)));
}

function normalizedListMatchesAll(values, predicate) {
  if (!Array.isArray(values) || !values.length) return false;
  return values.every(value => predicate(normalizeProductName(value)));
}

function conditionalRuleMatches(row, rule) {
  const details = normalizeProductName(row.상품정보 || '');
  const status = normalizeProductName(row.상품상태 || '');
  const unit = productMatchKey(row.가격적용단위 || '');
  const evidence = String(row.원문근거 ?? '');

  if (rule.detailsEquals !== undefined && details !== normalizeProductName(rule.detailsEquals)) return false;
  if (rule.detailPrefix !== undefined && !details.startsWith(normalizeProductName(rule.detailPrefix))) return false;
  if (rule.detailPrefixAny !== undefined && !normalizedListMatches(rule.detailPrefixAny, value => details.startsWith(value))) return false;
  if (rule.detailsAll !== undefined && !normalizedListMatchesAll(rule.detailsAll, value => details.includes(value))) return false;
  if (rule.detailsAny !== undefined && !normalizedListMatches(rule.detailsAny, value => details.includes(value))) return false;
  if (rule.detailsNone !== undefined && !Array.isArray(rule.detailsNone)) return false;
  if (rule.detailsNone !== undefined) {
    const negativeText = stripNegatedMarkers(details);
    if (normalizedListMatches(rule.detailsNone, value => negativeText.includes(value))) return false;
  }
  if (rule.statusEquals !== undefined && status !== normalizeProductName(rule.statusEquals)) return false;
  if (rule.statusAny !== undefined && !normalizedListMatches(rule.statusAny, value => status === value)) return false;
  if (rule.unitEquals !== undefined && unit !== productMatchKey(rule.unitEquals)) return false;
  if (rule.evidenceIncludes !== undefined && !evidence.includes(rule.evidenceIncludes)) return false;
  if (rule.evidenceIncludesAny !== undefined &&
      (!Array.isArray(rule.evidenceIncludesAny) || !rule.evidenceIncludesAny.some(value => evidence.includes(value)))) {
    return false;
  }
  return true;
}

const VARIANT_PATTERNS = [
  ['smoked', /raeuche|rauch|smoked|훈제/],
  ['cooked', /gekocht|gegart|gebraten|gegrillt|gebacken|paniert|frittiert|ofengebacken|\bcotto\b|가열완료|조리완료|구이|볶음|튀김|구운|삶은|찐/],
  ['frozen', /tiefgekuehlt|tiefkuehl|gefroren|frost|\btk\b|냉동/],
  ['thawed', /aufgetaut|해동/],
  ['marinated', /mariniert|gewuerzt|eingerieben|양념/],
  ['dried', /getrocknet|gedoerrt|건조/],
  ['processed', /pastete|aufstrich|wurst|wuerst|salami|schinken|speck|bacon|frikadelle|klops|fischstaebchen|nugget|burger|pesto|\bsauce\b|\bsosse\b|\bsuppe\b|konserve|fertiggericht|auflauf|kartoffelsalat|nudelsalat|krautsalat|fleischsalat|obstsalat|fertigteig|가공육/],
  ['preserved', /haltbar|\buht\b|sterilisiert|konserviert/],
];

const QUALIFIER_PATTERNS = [
  ['bio', /\bbio/],
  ['xxl', /\bxxl/],
  ['mini', /\bmini/],
  ['maxi', /\bmaxi/],
  ['riesen', /\briesen/],
  ['jumbo', /\bjumbo/],
  ['baby', /\bbaby/],
  ['mais', /\bmais/],
  ['hokkaido', /\bhokkaido/],
  ['hass', /\bhass/],
  ['kernlos', /kernlos/],
  ['rispen', /\brispen/],
  ['cherry', /\bcherry/],
  ['roma', /\broma/],
  ['pflaumen', /pflaumen/],
  ['spitz', /\bspitz/],
  ['natur', /\bnatur/],
  ['mit-haut', /\bmit haut\b/],
  ['ohne-knochen', /\bohne knochen\b/],
  ['rueckenstueck', /rueckenstueck/],
  ['oberschale', /oberschale/],
  ['am-stueck', /\bam stueck\b/],
  ['geschnetzelt', /geschnetzelt/],
  ['geschnitten', /geschnitten/],
  ['grob', /\bgrob/],
  ['fein', /\bfein/],
  ['fettarm', /fettarm/],
  ['halbfett', /halbfett/],
  ['vollfett', /vollfett/],
  ['laktosefrei', /laktosefrei/],
  ['glutenfrei', /glutenfrei/],
  ['vegan', /\bvegan/],
  ['vegetarisch', /\bvegetarisch/],
  ['haltbar', /haltbar/],
  ['rot', /\brot/],
  ['gelb', /\bgelb/],
  ['gruen', /\bgruen/],
  ['weiss', /\bweiss/],
  ['dunkel', /\bdunkel|\bdunkl/],
  ['hell', /\bhell/],
  ['suess', /\bsuess/],
  ['sauer', /\bsauer/],
  ['scharf', /\bscharf/],
  ['mild', /\bmild/],
];

function stripNegatedMarkers(text) {
  return text
    .replace(/\b(?:nie|nicht|kein|keine|keinen|keines|never|ohne)\s+(?:ein)?(?:gefroren|tiefgekuehlt)\b/g, ' ')
    .replace(/\b(?:nie|nicht|never|ohne)\s+(?:geraeuchert|rauch|gekocht|gegart|gebraten|gegrillt|paniert|mariniert)\b/g, ' ')
    .replace(/\bohne\s+frost\b/g, ' ');
}

function detectMarkers(patterns, value) {
  const text = stripNegatedMarkers(normalizeProductName(value));
  const found = new Set();
  for (const [name, pattern] of patterns) if (pattern.test(text)) found.add(name);
  return found;
}

const detectVariantMarkers = value => detectMarkers(VARIANT_PATTERNS, value);
const detectQualifiers = value => detectMarkers(QUALIFIER_PATTERNS, value);

function offerText(row) {
  return [row?.상품명, row?.상품정보, row?.상품상태, row?.재료명].filter(Boolean).join(' ');
}

function aliasGuardIssue(product, row, {checkQualifiers}) {
  const productText = normalizeProductName(product.product);
  const offeredText = normalizeProductName(offerText(row));
  const ownVariants = detectVariantMarkers(productText);
  const offeredVariants = detectVariantMarkers(offeredText);
  for (const marker of offeredVariants) if (!ownVariants.has(marker)) return 'variant:' + marker;
  for (const marker of ownVariants) if (!offeredVariants.has(marker)) return 'missing-variant:' + marker;
  if (!checkQualifiers) return null;

  const ownQualifiers = detectQualifiers(productText);
  const offeredQualifiers = detectQualifiers(offeredText);
  for (const marker of ownQualifiers) if (!offeredQualifiers.has(marker)) return 'missing:' + marker;
  for (const marker of offeredQualifiers) {
    if (marker !== 'bio' && !ownQualifiers.has(marker)) return 'extra:' + marker;
  }
  return null;
}

export function freshVariantConflict(row, product) {
  if (!product?.fresh) return null;
  const ownVariants = detectVariantMarkers(product.product);
  const offeredVariants = detectVariantMarkers(offerText(row));
  const conflicts = [...offeredVariants].filter(marker => !ownVariants.has(marker)).sort();
  return conflicts.length ? conflicts.join(',') : null;
}

export function matchProduct(row, catalog) {
  if (!catalog?.index) throw new TypeError('createProductCatalog() 결과가 필요합니다');
  if (typeof row?.체인 !== 'string' || typeof row?.상품명 !== 'string') return null;
  const storeIndex = catalog.index.get(row.체인);
  if (!storeIndex) return null;
  const key = productMatchKey(row.상품명);
  if (!key) return null;
  const entry = storeIndex.get(key);
  if (!entry) return null;
  const product = catalog.products[entry.id];
  if (!product || product.store !== row.체인) return null;

  let method;
  if (entry.kind === 'canonical') {
    method = rawKey(row.상품명) === rawKey(entry.name) ? 'exact' : 'normalized';
  } else if (entry.kind === 'alias') {
    if (aliasGuardIssue(product, row, {checkQualifiers: true})) return null;
    method = 'alias';
  } else {
    if (!conditionalRuleMatches(row, entry.rule)) return null;
    if (aliasGuardIssue(product, row, {checkQualifiers: false})) return null;
    method = 'detail-alias';
  }

  const explanation = method === 'exact'
    ? `exact product name: ${product.product}`
    : method === 'normalized'
      ? `normalized punctuation/spacing: "${row.상품명}" -> ${product.product}`
      : method === 'alias'
        ? `vetted alias: "${row.상품명}" -> "${entry.name}" -> ${product.product}`
        : `vetted detail alias: "${row.상품명}" -> "${entry.name}" with product details -> ${product.product}`;

  return {
    id: entry.id,
    productName: product.product,
    matchedName: entry.name,
    method,
    explanation,
  };
}
