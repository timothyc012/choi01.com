// The dated page owns meal, price and storage state. This layer only presents it.
(() => {
  const byId = id => document.getElementById(id);
  const el = (tag, cls, text) => {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text) node.textContent = text;
    return node;
  };
  function button(label, cls, action) {
    const node = el('button', cls, label);
    node.type = 'button';
    node.addEventListener('click', action);
    return node;
  }

  const header = document.querySelector('main > header');
  const title = header.querySelector('h1');
  const subtitle = header.querySelector('strong');
  const weekTitle = subtitle.textContent.replace(/^식단 /, '');
  const storeLabel = shopFilter.closest('label');
  const conditionLabel = goal.closest('label');
  const toolbar = el('div', 'studio-tools studio-only');
  const planActions = byId('plan-actions');
  const originalIntro = [...header.querySelectorAll('p')].slice(1);
  const info = el('details', 'fineprint');
  info.append(el('summary', '', '전단 확인일 및 레시피 안내'), ...originalIntro);
  document.querySelector('footer').prepend(info);
  const budget = document.querySelector('.budget-controls');
  const budgetHelp = budget.nextElementSibling;
  const settings = el('details', 'budget-sheet studio-only');
  settings.append(el('summary', '', '예산 설정'), budget, budgetHelp);
  planActions.after(settings);
  toolbar.append(storeLabel, conditionLabel, servingSelect.closest('label'));
  header.after(toolbar);
  const dashboard = el('div','dashboard');
  const boardArea = el('div','board-area');
  const highlight = el('aside','highlight studio-only');
  planActions.before(dashboard);
  dashboard.append(boardArea,highlight);
  boardArea.append(planActions,settings,byId('budget-status'),planner,byId('weekly-summary'));
  const mobileTabs = document.querySelectorAll('.top-tabs [data-view]');
  const names = {week:'이번 주, 뭐 해 먹지?',browse:'할인 메뉴',shop:'주간 장보기',recipes:'레시피 모음'};
  const library = el('section','library studio-only');
  library.hidden = true;
  byId('chooser').before(library);
  const search = el('input');
  search.type = 'search';
  search.placeholder = '메뉴나 재료로 찾기';
  search.setAttribute('aria-label',search.placeholder);
  const cuisine = el('select');
  cuisine.setAttribute('aria-label','요리 종류');
  cuisine.add(new Option('모든 요리',''));
  const cuisineOf = dish => dish.closest('.cuisine').querySelector('h4').textContent;
  for (const kind of new Set(dishes.map(cuisineOf))) cuisine.add(new Option(kind,kind));
  const favorites = button('저장한 메뉴','favorites',()=>{
    favorites.setAttribute('aria-pressed',String(favorites.getAttribute('aria-pressed')!=='true'));
    renderLibrary();
  });
  const resultCount = el('small');
  resultCount.setAttribute('role','status');
  const results = el('div','recipe-results');
  const searchBar = el('div','search-bar');
  searchBar.append(search,cuisine,favorites,resultCount);
  library.append(searchBar,results);
  let view = 'week';
  let featureIndex = 0;
  let saved = new Set();
  const savedKey = 'mohemeokji:44369:saved:v1';
  try {
    const records = JSON.parse(localStorage.getItem(savedKey) || '[]');
    if (Array.isArray(records)) saved = new Set(records);
  } catch { storageWarning = '저장한 메뉴를 불러올 수 없어요'; }

  byId('weekly-budget').addEventListener('input',()=>{
    settings.querySelector('summary').textContent = budgetInput.value ? '주간 예산 €'+budgetInput.value : '예산 설정';
  });
  if (budgetInput.value) settings.querySelector('summary').textContent = '주간 예산 €'+budgetInput.value;

  function showRecipe(dish) {
    const name = dish.dataset.recipe;
    const planned = [...cells.keys()].find(key=>meals[key]===name);
    const day = dayLabels.indexOf(dish.closest('.day').querySelector('h2').textContent);
    const time = moments.indexOf(dish.closest('.slot').querySelector('h3').textContent);
    choose({title:name,from:planned || null},planned || day+'-'+time);
  }

  function bookmark(dish) {
    const name = dish.dataset.recipe;
    const control = button(saved.has(name)?'저장됨':'저장','bookmark',()=>{
      if (saved.has(name)) saved.delete(name);
      else saved.add(name);
      try { localStorage.setItem(savedKey, JSON.stringify([...saved])); }
      catch { storageWarning = '저장한 메뉴는 현재 화면에서만 유지돼요'; }
      for (const other of document.querySelectorAll('.bookmark')) {
        if (other.dataset.name !== name) continue;
        other.textContent = saved.has(name)?'저장됨':'저장';
        other.setAttribute('aria-pressed',String(saved.has(name)));
      }
      if (view === 'recipes' && favorites.getAttribute('aria-pressed')==='true') renderLibrary();
    });
    control.dataset.name = name;
    control.setAttribute('aria-pressed',String(saved.has(name)));
    control.setAttribute('aria-label',name+' 저장');
    return control;
  }

  function metadata(dish) {
    return dish.querySelector('summary small').textContent.split(' · ').slice(0,2).join(' · ')+' · '+cuisineOf(dish);
  }
  function card(dish, featured = false) {
    const article = el('article','studio-card');
    const name = dish.dataset.recipe;
    article.dataset.recipe = name;
    article.draggable = true;
    const photo = dish.querySelector('figure');
    if (photo) {
      const open = button('', 'cover',()=>showRecipe(dish));
      open.setAttribute('aria-label',name+' 레시피 열기');
      open.append(photo.cloneNode(true));
      article.append(open);
    }
    const content = el('div','card-content');
    const row = el('div','card-meta');
    row.append(el('small','',metadata(dish)),bookmark(dish));
    const nameButton = button(name,'card-title',()=>showRecipe(dish));
    const actions = el('div','card-actions');
    const add = button('식단에 담기','primary',()=>dish.querySelector('.place-dish').click());
    actions.append(button('조리법 보기','',()=>showRecipe(dish)),add);
    content.append(row,nameButton);
    const offer = byId('item-'+dish.dataset.main);
    if (featured) {
      const offerInfo = el('div','featured-price');
      const price = offer.textContent.split(' · ');
      offerInfo.append(el('b','',price[0]),el('span','',price[1]));
      content.append(offerInfo);
    }
    const restrictions = [offer.dataset.notice, flyerOnly.has(offerStore(offer))?'지점 적용 미확인':''].filter(Boolean);
    if (restrictions.length) content.append(el('small','note',restrictions.join(' · ')));
    content.append(actions);
    article.append(content);
    return article;
  }
  function renderLibrary() {
    const query = search.value.trim().replaceAll(' ','').toLowerCase();
    const matches = dishes.filter(dish=>{
      if (!fitsGoal(dish) || (cuisine.value && cuisineOf(dish)!==cuisine.value)) return false;
      if (favorites.getAttribute('aria-pressed')==='true' && !saved.has(dish.dataset.recipe)) return false;
      const base = recipeBase.get(dish.dataset.recipe);
      return [dish.dataset.recipe,...base.ingredients,...base.pantry].join('').replaceAll(' ','').toLowerCase().includes(query);
    });
    matches.sort((a,b)=>Number(!!b.querySelector('figure'))-Number(!!a.querySelector('figure')));
    resultCount.textContent = matches.length+'개 메뉴';
    results.replaceChildren();
    if (!matches.length) results.append(el('p','empty-message','일치하는 메뉴가 없어요. 검색어나 마트 조건을 바꿔보세요.'));
    let offset = 0;
    const more = button('메뉴 더 보기','more-results',()=>{
      more.remove();
      appendPage();
    });
    function appendPage() {
      for (const dish of matches.slice(offset,offset+18)) results.append(card(dish));
      offset += 18;
      if (offset < matches.length) results.append(more);
    }
    appendPage();
  }
  search.oninput = cuisine.onchange = renderLibrary;

  function renderHighlight() {
    const pool = dishes.filter(dish=>fitsGoal(dish) && dish.querySelector('[data-preference="avoid"]')?.getAttribute('aria-pressed')!=='true');
    const photos = pool.filter(d=>d.querySelector('figure'));
    const options = photos.length ? photos : pool;
    const featured = options.findIndex(d=>d.dataset.recipe==='목살 김치 두루치기');
    const start = Math.max(0,featured);
    highlight.replaceChildren();
    if (!options.length) {
      highlight.append(el('p','empty-message','이 조건에 맞는 메뉴가 없어요. 마트나 식단 조건을 조정하세요.'));
      return;
    }
    const row = el('div','section-heading');
    row.append(el('h2','','이번 주 추천'));
    for (const [direction, sign] of [[-1,'‹'],[1,'›']]) {
      const arrow = button(sign,'circle',()=>{
        featureIndex += direction;
        renderHighlight();
      });
      arrow.setAttribute('aria-label',direction===1?'다음 추천':'이전 추천');
      arrow.disabled = options.length<2;
      row.append(arrow);
    }
    const index = ((start+featureIndex)%options.length+options.length)%options.length;
    highlight.append(row,card(options[index],true),button('다른 할인 메뉴 보기  →','browse-link',()=>go('browse')));
  }

  function navigate(next) {
    view = next;
    document.body.dataset.screen = next;
    title.textContent = names[next];
    subtitle.textContent = weekTitle;
    for (const tab of mobileTabs) {
      if (tab.dataset.view===view) tab.setAttribute('aria-current','page');
      else tab.removeAttribute('aria-current');
    }
    toolbar.hidden = next==='shop';
    dashboard.hidden = next!=='week';
    library.hidden = next!=='recipes';
    byId('chooser').hidden = next!=='browse';
    if (next==='recipes') renderLibrary();
    if (next==='week') renderHighlight();
    if (next==='browse') showIngredient();
    if (next==='week') planner.open = true;
    document.documentElement.scrollTop = 0;
  }
  function go(next) {
    if (next==='shop') openShopping(true);
    else {
      if (!panel.hidden) openShopping(false);
      navigate(next);
    }
  }
  document.querySelectorAll('[data-view]').forEach(control=>control.onclick=()=>go(control.dataset.view));
  document.addEventListener('meal:shopping',e=>navigate(e.detail?'shop':'week'));
  document.addEventListener('meal:plan',()=>{
    if (view==='week') renderHighlight();
    if (view==='recipes') renderLibrary();
    for (const [key,cell] of cells) {
      const recipe = recipes.get(meals[key]);
      cell.dataset.store = recipe ? offerStore(byId('item-'+recipe.dataset.main)) : '';
    }
  });
  function decorateChoices() {
    for (const copy of choices.querySelectorAll('.dish')) {
      const summary = copy.querySelector('summary');
      if (summary.querySelector('.meal-photo')) continue;
      const photo = copy.querySelector('figure');
      if (photo) summary.prepend(photo);
      summary.querySelector('small').textContent = metadata(recipes.get(copy.dataset.recipe));
    }
  }
  document.addEventListener('meal:choices',decorateChoices);
  document.addEventListener('click',event=>{
    const summary = event.target.closest('.dish > summary');
    if (!summary || event.target.closest('button,a')) return;
    event.preventDefault();
    showRecipe(recipes.get(summary.closest('.dish').dataset.recipe));
  });

  // Only apply pantry choices after placement, against the resulting weekly total.
  let pending = new Map();
  function ingredientRows() {
    const container = byId('recipe-ingredients');
    if (!container) return;
    container.replaceChildren();
    pending = new Map();
    const name = byId('place-name').value;
    const target = dayChoice.value + '-' + timeChoice.value;
    const source = {title:name,from:selected.title===name ? selected.from : null};
    const proposed = weeklyItems(proposedPlacement(source,target));
    const totals = new Map(proposed.map(item=>[item.key,item]));
    for (const part of weeklyItems({[target]:name})) {
      const total = totals.get(part.key);
      const {checked,signature} = itemCheck(total);
      const row = el('label','ingredient-row');
      const box = el('input');
      box.type = 'checkbox';
      box.checked = checked==='home';
      box.disabled = checked==='cart';
      box.setAttribute('aria-label',part.name+' 주간 필요량 보유');
      box.onchange = () => {
        pending.set(total.key,box.checked ? {signature,value:'home'} : null);
      };
      const caption = el('span','ingredient-name',part.name);
      if (checked==='cart') caption.append(el('small','','카트에 담음'));
      else if (total.slots.length>1) caption.append(el('small','','주간 '+quantityLabel(total)));
      row.append(box,caption);
      if (part.offer) row.append(el('span','price-tag',part.store));
      row.append(el('b','',quantityLabel(part)));
      container.append(row);
    }
  }
  for (const field of [dayChoice,timeChoice]) field.addEventListener('change',ingredientRows);
  document.addEventListener('meal:placed',()=>{
    for (const [key,record] of pending) {
      if (record) checks[key] = record;
      else delete checks[key];
    }
    if (pending.size) {
      saveChecks();
      updateWeekSummary();
    }
    pending.clear();
    if (view!=='week') go('week');
  });
  dialog.addEventListener('close',()=>pending.clear());

  // Keep the original day/time form and its keyboard behavior for placement.
  const form = dialog.querySelector('form');
  const placement = el('div','placement');
  for (const id of ['place-day','place-time']) placement.append(byId(id).closest('label'));
  placement.append(byId('place-current'),byId('place-action'),byId('remove-meal'),byId('cancel-meal'));
  form.append(placement);
  byId('dismiss-recipe').onclick = () => dialog.close();
  document.addEventListener('meal:detail',event=>{
    const dish = event.detail;
    const body = byId('selected-recipe').querySelector('div');
    const left = el('div','recipe-main');
    const right = el('div','recipe-side');
    const heading = el('div','section-heading');
    heading.append(el('h3','','필요한 재료'));
    const stepper = el('div','serving-stepper');
    function resize(delta) {
      servingSelect.value = String(portions()+delta);
      servingSelect.dispatchEvent(new Event('change'));
      showSelectedRecipe();
    }
    const less = button('−','',()=>resize(-1));
    const more = button('+','',()=>resize(1));
    less.disabled = portions()<=1;
    more.disabled = portions()>=8;
    less.setAttribute('aria-label','주간 인원 줄이기');
    more.setAttribute('aria-label','주간 인원 늘리기');
    stepper.append(less,el('b','',portions()+'인분'),more);
    heading.append(stepper);
    right.append(heading,el('small','','인원을 바꾸면 주간 식단 전체에 적용돼요.'));
    const photo = body.querySelector('figure');
    if (photo) left.append(photo);
    left.append(el('small','',metadata(dish)));
    const offer = byId('item-'+dish.dataset.main);
    const store = offerStore(offer);
    const qualifier = flyerOnly.has(store) ? ' · 지점 적용 미확인' : '';
    left.append(el('div','deal-line',store+' · '+offer.textContent+qualifier));
    for (const row of body.querySelectorAll(':scope > p')) row.remove();
    const ingredients = el('div');
    ingredients.id = 'recipe-ingredients';
    right.append(el('small','','한 주에 쓸 만큼 집에 있으면 체크하고 아래에서 확정하세요.'), ingredients);
    const cook = body.querySelector('[data-cook]');
    if (cook) right.append(cook);
    right.append(bookmark(dish));
    for (const block of [...body.children]) left.append(block);
    body.replaceChildren(left,right);
    ingredientRows();
    byId('place-heading').textContent = dish.dataset.recipe;
  });

  document.addEventListener('dragstart',event=>{
    const article = event.target.closest('.studio-card');
    if (!article) return;
    dragged = {title:article.dataset.recipe};
    event.dataTransfer.setData('text/plain',dragged.title);
    event.dataTransfer.effectAllowed = 'copy';
    planner.open = true;
  });
  const showBoard = () => {
    if (dragged && view!=='week' && view!=='shop') {
      dashboard.hidden = false;
      document.body.classList.add('dragging-menu');
    }
  };
  document.addEventListener('dragstart',showBoard);
  function hideBoard() {
    document.body.classList.remove('dragging-menu');
    dashboard.hidden = view!=='week';
  }
  document.addEventListener('dragend',hideBoard);
  document.addEventListener('drop',hideBoard);
  document.addEventListener('click',event=>{
    if (event.target.closest('a[href="#offers"],a[href^="#item-"],a[href^="#day-"]') && view!=='browse') go('browse');
  });
  let openDiscounts = false;
  try {
    openDiscounts = sessionStorage.getItem('meal-open-discounts') === '1';
    sessionStorage.removeItem('meal-open-discounts');
  } catch (e) {}
  if (openDiscounts && !location.hash && document.getElementById('flyer-catalog') && Object.keys(meals).length === 0) go('browse');
  else if (location.hash.startsWith('#item-') || ['#offers','#weekly','#discounts'].includes(location.hash) || location.hash.startsWith('#day-')) go('browse');
  else navigate('week');
  showPlan();
})();

/* Flyer recipe sources: standalone, appended to meal-studio.js */
const FLYER_BASE = new Map(), FLYER_CATALOG = new Map(), FLYER_LOCS = new Map();
const FLYER_HEX = /^[0-9a-f]{64}$/, FLYER_NOTE = '참고용 · 장보기 미반영';
const flyerId = v => (typeof v === 'string' && v.length > 0) || (typeof v === 'number' && Number.isFinite(v));
function flyerCached(cache, key, load) {
  if (!cache.has(key)) {
    const p = Promise.resolve().then(load);
    cache.set(key, p);
    p.catch(() => { if (cache.get(key) === p) cache.delete(key); });
  }
  return cache.get(key);
}
async function flyerBytes(url) {
  const res = await window.fetch(url, { cache: 'no-store' });
  if (!res || res.ok === false) throw new Error('fetch');
  return res.arrayBuffer();
}
async function flyerHash(cryptoObj, bytes) {
  const d = await cryptoObj.subtle.digest('SHA-256', bytes);
  return Array.from(new Uint8Array(d), b => b.toString(16).padStart(2, '0')).join('');
}
async function flyerJson(url, cryptoObj, expected) {
  const bytes = await flyerBytes(url);
  if ((await flyerHash(cryptoObj, bytes)) !== expected) throw new Error('hash');
  return JSON.parse(new TextDecoder().decode(bytes));
}
function flyerSafe(path, prefix) {
  return typeof path === 'string' && path.startsWith(prefix) && path.length > prefix.length && /^[A-Za-z0-9._\/-]+$/.test(path) && !path.includes('//') && !path.split('/').some(s => !s || s === '.' || s === '..');
}
function flyerFileHash(manifest, path) {
  const h = manifest.fileHashes;
  return h && typeof h === 'object' && Object.prototype.hasOwnProperty.call(h, path) && typeof h[path] === 'string' && FLYER_HEX.test(h[path]) ? h[path] : null;
}
function flyerBase(cryptoObj, week) { return flyerCached(FLYER_BASE, week, async () => {
  const cur = JSON.parse(new TextDecoder().decode(await flyerBytes('data/current.json')));
  if (!cur || typeof cur.snapshotId !== 'string' || !FLYER_HEX.test(cur.snapshotId) || cur.weekStart !== week || typeof cur.manifestSha256 !== 'string' || !FLYER_HEX.test(cur.manifestSha256)) throw new Error('current');
  const path = `snapshots/${week}/${cur.snapshotId}/manifest.json`;
  if (cur.manifestPath !== path) throw new Error('path');
  const bytes = await flyerBytes('data/' + path);
  if ((await flyerHash(cryptoObj, bytes)) !== cur.manifestSha256) throw new Error('hash');
  const manifest = JSON.parse(new TextDecoder().decode(bytes));
  if (!manifest || manifest.snapshotId !== cur.snapshotId || manifest.weekStart !== week || !Array.isArray(manifest.locations) || !manifest.fileHashes || typeof manifest.fileHashes !== 'object') throw new Error('manifest');
  return { week, snap: cur.snapshotId, manifest };
}); }
function flyerCatalog(cryptoObj, base) { return flyerCached(FLYER_CATALOG, base.snap, async () => {
  const path = base.manifest.discoveryCatalogPath, prefix = `snapshots/${base.week}/${base.snap}/`, expected = flyerFileHash(base.manifest, path);
  if (!flyerSafe(path, prefix) || !expected) throw new Error('path');
  const cat = await flyerJson('data/' + path, cryptoObj, expected);
  if (!cat || cat.snapshotId !== base.snap || cat.weekStart !== base.week || !Array.isArray(cat.recipes)) throw new Error('catalog');
  return cat;
}); }
function flyerLocation(cryptoObj, base, entry) { return flyerCached(FLYER_LOCS, entry.path, async () => {
  const prefix = `snapshots/${base.week}/${base.snap}/`, expected = flyerFileHash(base.manifest, entry.path);
  if (!flyerSafe(entry.path, prefix) || !expected) throw new Error('path');
  const loc = await flyerJson('data/' + entry.path, cryptoObj, expected);
  if (!loc || loc.snapshotId !== base.snap || loc.weekStart !== base.week || loc.store !== entry.store || loc.branch !== entry.branch || !Array.isArray(loc.offers) || (loc.branchId !== undefined && loc.branchId !== entry.branchId)) throw new Error('location');
  return loc;
}); }
async function attachFlyerSources(container, row, hasPlan) { try {
    let searchLink = null;
    if (!hasPlan && container && row && row.name != null) {
      searchLink = document.createElement('a');
      searchLink.className = 'flyer-search-recipe';
      searchLink.target = '_blank';
      searchLink.rel = 'noopener noreferrer';
      searchLink.textContent = '이 재료로 레시피 검색 ↗';
      searchLink.href = 'https://www.10000recipe.com/recipe/list.html?q=' + encodeURIComponent(row.name);
      container.append(searchLink);
    }
    const w = typeof window !== 'undefined' ? window : null;
    if (!w || !w.fetch || !w.crypto || !w.crypto.subtle || !container || !row) return;
    const board = document.querySelector('#meal-board'), week = board && board.dataset ? board.dataset.week : '';
    if (!week) return;
    const base = await flyerBase(w.crypto, week);
    const entries = base.manifest.locations.filter(l => l && l.store === row.store && l.branch === row.branch && flyerId(l.branchId));
    if (!entries.length) return;
    const cat = await flyerCatalog(w.crypto, base), matched = [];
    for (const entry of entries) {
      let loc;
      try { loc = await flyerLocation(w.crypto, base, entry); } catch (_) { continue; }
      for (const offer of loc.offers) {
        if (!offer || offer.productDe !== row.de || offer.validFrom !== row.from || offer.validThrough !== row.through || offer.priceCents !== row.price || offer.evidenceUrl.split(/\s+;\s+/)[0].trim() !== row.url) continue;
        const ing = offer.identity && offer.identity.ingredientId;
        if (flyerId(ing)) matched.push({ entry, ing });
      }
    }
    if (!matched.length) return;
    const seen = new Set(), recipes = [];
    for (const r of cat.recipes) {
      const id = r && r.sourceRecipeId, ingr = r && r.recommendationProfile && r.recommendationProfile.primaryIngredients;
      if (!Array.isArray(r && r.locations) || !Array.isArray(ingr) || typeof id !== 'string' || !/^\d+$/.test(id) || seen.has(id) || r.sourceUrl !== `https://www.10000recipe.com/recipe/${id}`) continue;
      if (matched.some(m => r.locations.some(l => l && l.branchId === m.entry.branchId && l.store === m.entry.store) && ingr.includes(m.ing))) { seen.add(id); recipes.push(r); }
    }
    if (!recipes.length) return;
    const details = document.createElement('details'), summary = document.createElement('summary'), note = document.createElement('p'), list = document.createElement('ul');
    details.className = 'flyer-sources';
    summary.textContent = `원문 레시피 ${recipes.length}개`;
    note.textContent = FLYER_NOTE;
    for (const r of recipes) {
      const li = document.createElement('li'), a = document.createElement('a');
      const title = typeof r.title === 'string' ? r.title : '', author = typeof r.sourceAuthor === 'string' ? r.sourceAuthor : '';
      a.href = r.sourceUrl; a.target = '_blank'; a.rel = 'noopener noreferrer';
      a.textContent = title && author ? `${title} — ${author}` : (title || author || r.sourceUrl);
      li.append(a); list.append(li);
    }
    details.append(summary, note, list);
    container.append(details);
    if (searchLink) searchLink.remove();
  } catch (_) {}
}
function flyerCategory(text) {
  const s = typeof text === 'string' ? text : '';
  if (/냉장|냉동/.test(s)) return '냉장·냉동';
  if (/육류|정육|가공육|축산|육가공|소고기|돼지고기|닭고기|한우|삼겹살|베이컨|소시지|햄/.test(s)) return '육류';
  if (/생선|해산물|수산물|수산|어패류|어류|건어|해조|조개|새우|오징어|낙지|문어|전복|홍합|멸치|미역|다시마|참치|연어|고등어|갈치|조기|명태|대구|광어|우럭|장어|해물/.test(s)) return '생선·해산물';
  if (/채소|야채|과일|청과|버섯|과채|배추|양파|감자|고구마|마늘|생강|당근|토마토|오이|호박|가지|피망|브로콜리|상추|시금치|깻잎|콩나물|숙주|사과|포도|딸기|바나나|오렌지|귤|복숭아|자두|키위|망고|수박|멜론|체리|블루베리|아보카도|레몬|파인애플/.test(s)) return '채소·과일';
  if (/유제품|달걀|계란|우유|치즈|요구르트|요거트|버터|유가공|분유|두유/.test(s)) return '유제품·달걀';
  if (/파스타|면|곡물|곡류|빵|베이커리|쌀|잡곡|밀가루|국수|라면|당면|우동|소면|칼국수|시리얼|오트밀|귀리|현미|보리|찹쌀|떡/.test(s)) return '면·빵·곡물';
  if (/소스|조미료|양념|기름|유지|장류|간장|된장|고추장|쌈장|춘장|식초|설탕|소금|후추|마요네즈|케첩|드레싱|카레|고춧가루|향신료|허브|시즈닝|액젓|젓갈|물엿|올리고당/.test(s)) return '소스·양념';
  return '기타';
}

(() => {
  'use strict';

  const catalogNode = document.getElementById('flyer-catalog');
  if (!catalogNode) return;

  let catalog;
  try {
    catalog = JSON.parse(catalogNode.textContent || '');
  } catch (error) {
    return;
  }
  if (!Array.isArray(catalog) || catalog.length === 0) return;

  const chooser = document.getElementById('chooser');
  if (!chooser || document.getElementById('flyer-market')) return;

  const PAGE_SIZE = 8;
  const ALL_CATEGORY = '전체';
  const euroFormat = new Intl.NumberFormat('de-DE', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  const berlinDay = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Europe/Berlin',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  });

  const asText = value => value == null ? '' : String(value).trim();
  const asCents = value => Number.isInteger(value) && value >= 0 ? value : null;

  function datePart(value) {
    const raw = asText(value);
    const match = /^(\d{4})-(\d{2})-(\d{2})(?:$|T| )/.exec(raw);
    if (!match) return '';
    const year = Number(match[1]);
    const month = Number(match[2]);
    const day = Number(match[3]);
    const check = new Date(Date.UTC(year, month - 1, day));
    if (
      check.getUTCFullYear() !== year ||
      check.getUTCMonth() !== month - 1 ||
      check.getUTCDate() !== day
    ) return '';
    return `${match[1]}-${match[2]}-${match[3]}`;
  }

  function safeHttpUrl(value) {
    const raw = asText(value);
    if (!raw) return '';
    try {
      const url = new URL(raw, window.location.href);
      return url.protocol === 'https:' ? url.href : '';
    } catch (error) {
      return '';
    }
  }

  const rows = catalog.reduce((list, raw, index) => {
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return list;
    list.push({
      index,
      store: asText(raw.store),
      branch: asText(raw.branch),
      name: asText(raw.name),
      de: asText(raw.de),
      category: flyerCategory(asText(raw.category)),
      price: asCents(raw.price),
      app: asCents(raw.app),
      unit: asText(raw.unit),
      discount: asText(raw.discount),
      from: datePart(raw.from),
      through: datePart(raw.through),
      condition: asText(raw.condition),
      url: safeHttpUrl(raw.url),
      main: asText(raw.main),
    });
    return list;
  }, []);

  function node(tag, className, text) {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (text !== undefined) element.textContent = text;
    return element;
  }

  function currentStoreControl() {
    if (typeof shopFilter !== 'undefined' && shopFilter) return shopFilter;
    return document.getElementById('shop-filter');
  }

  function currentGoalControl() {
    if (typeof goal !== 'undefined' && goal) return goal;
    return document.getElementById('goal');
  }

  function currentPicker() {
    if (typeof picker !== 'undefined' && picker) return picker;
    return document.getElementById('picker');
  }

  function currentDishes() {
    return typeof dishes !== 'undefined' && Array.isArray(dishes) ? dishes : [];
  }

  function formatEuro(cents) {
    return cents == null ? '' : `${euroFormat.format(cents / 100)} €`;
  }

  function formatPriceUnit(cents, unit) {
    const amount = formatEuro(cents);
    if (!amount) return unit ? `가격 미제공 / ${unit}` : '가격 미제공';
    return unit ? `${amount} / ${unit}` : amount;
  }

  function fold(value) {
    return asText(value).normalize('NFKC').toLowerCase();
  }

  function berlinToday() {
    try {
      const parts = berlinDay.formatToParts(new Date());
      const part = type => (parts.find(item => item.type === type) || {}).value || '';
      return `${part('year')}-${part('month')}-${part('day')}`;
    } catch (error) {
      const now = new Date();
      return [
        now.getFullYear(),
        String(now.getMonth() + 1).padStart(2, '0'),
        String(now.getDate()).padStart(2, '0'),
      ].join('-');
    }
  }

  function statusOf(row, today) {
    if (row.through && row.through < today) return { key: 'ended', label: '종료', ended: true };
    if (row.from && row.from > today) return { key: 'upcoming', label: '예정', ended: false };
    return { key: 'active', label: '진행 중', ended: false };
  }

  function productKey(row) {
    return row.name ? fold(row.name) : '';
  }

  function otherStoreRows(row) {
    const key = productKey(row);
    if (!key) return [];
    return rows.filter(other => (
      other.index !== row.index &&
      other.store !== row.store &&
      productKey(other) === key
    ));
  }

  // Persistent shell: only the data regions are refreshed, so typing never loses focus.
  const market = node('section', 'flyer-market');
  market.id = 'flyer-market';
  market.setAttribute('aria-labelledby', 'flyer-title');

  const head = node('header', 'flyer-head');
  const heading = node('div', 'flyer-heading');
  const title = node('h2', 'flyer-title', '이번 주 할인상품');
  title.id = 'flyer-title';
  heading.append(
    node('span', 'flyer-kicker', '44369 DORTMUND'),
    title,
    node('p', 'flyer-lead', '상품을 골라 만들 수 있는 요리를 확인하세요.'),
  );

  const storeBox = node('div', 'flyer-storebox');
  const storeName = node('strong', 'flyer-store-name');
  const storeBranch = node('span', 'flyer-store-branch');
  storeBox.append(
    node('span', 'flyer-store-label', '선택한 매장'),
    storeName,
    storeBranch,
  );

  const stats = node('div', 'flyer-stats');
  const collectedStat = node('span', 'flyer-stat flyer-stat--collected');
  const linkedStat = node('span', 'flyer-stat flyer-stat--linked');
  stats.append(collectedStat, linkedStat);
  head.append(heading, storeBox, stats);

  const caveat = node(
    'p',
    'flyer-caveat',
    '전단 가격과 행사 조건은 주차·지점에 따라 달라질 수 있으니 구매 전 매장과 앱에서 확인하세요.',
  );

  const controls = node('div', 'flyer-controls');
  const searchWrap = node('div', 'flyer-search-wrap');
  const searchLabel = node('label', 'flyer-sr-only', '전단 상품 검색');
  searchLabel.htmlFor = 'flyer-search';
  const searchInput = node('input', 'flyer-search');
  searchInput.id = 'flyer-search';
  searchInput.type = 'search';
  searchInput.placeholder = '품목 검색 (한국어 · Deutsch)';
  searchInput.autocomplete = 'off';
  searchInput.spellcheck = false;
  searchWrap.append(searchLabel, searchInput);

  const menuToggle = node('label', 'flyer-toggle');
  const menuOnlyInput = node('input', 'flyer-toggle-input');
  menuOnlyInput.id = 'flyer-menu-only';
  menuOnlyInput.type = 'checkbox';
  menuToggle.append(menuOnlyInput, node('span', 'flyer-toggle-text', '식단에 담을 수 있는 상품만'));
  controls.append(searchWrap, menuToggle);

  const chips = node('div', 'flyer-chips');
  chips.id = 'flyer-chips';
  chips.setAttribute('role', 'group');
  chips.setAttribute('aria-label', '상품 카테고리');

  const resultsBar = node('div', 'flyer-results-bar');
  const summary = node('p', 'flyer-summary');
  summary.id = 'flyer-summary';
  summary.setAttribute('role', 'status');
  summary.setAttribute('aria-live', 'polite');
  resultsBar.append(summary);

  const grid = node('div', 'flyer-grid');
  grid.id = 'flyer-cards';

  const empty = node('div', 'flyer-empty');
  empty.id = 'flyer-empty';
  empty.hidden = true;

  const footer = node('div', 'flyer-footer');
  const moreButton = node('button', 'flyer-more', '더 보기');
  moreButton.id = 'flyer-more';
  moreButton.type = 'button';
  const remaining = node('span', 'flyer-remaining');
  remaining.id = 'flyer-remaining';
  footer.append(moreButton, remaining);

  market.append(head, caveat, controls, chips, resultsBar, grid, empty, footer);
  chooser.prepend(market);

  const selection = document.getElementById('selection');
  if (selection) {
    const backButton = node('button', 'flyer-back', '↑ 할인상품으로 돌아가기');
    backButton.type = 'button';
    backButton.addEventListener('click', () => {
      if (typeof market.scrollIntoView === 'function') {
        market.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      try {
        searchInput.focus({ preventScroll: true });
      } catch (error) {
        searchInput.focus();
      }
    });
    selection.prepend(backButton);
  }

  let pageLimit = PAGE_SIZE;
  let activeCategory = ALL_CATEGORY;
  let query = '';
  let menuOnly = false;

  function buildOthers(others, today) {
    const details = node('details', 'flyer-others');
    details.append(node('summary', 'flyer-others-summary', `다른 매장 가격 ${others.length}건 보기`));
    const list = node('ul', 'flyer-others-list');
    for (const other of others) {
      const otherStatus = statusOf(other, today);
      const item = node('li', 'flyer-other');
      item.append(
        node('span', 'flyer-other-store', other.branch ? `${other.store} · ${other.branch}` : other.store),
        node('span', 'flyer-other-price', formatPriceUnit(other.price, other.unit)),
      );
      if (other.app != null) {
        item.append(node('span', 'flyer-other-app', `앱가 ${formatPriceUnit(other.app, other.unit)}`));
      }
      item.append(
        node('span', `flyer-other-status is-${otherStatus.key}`, otherStatus.label),
      );
      if (other.condition) {
        item.append(node('p', 'flyer-other-condition', `조건: ${other.condition}`));
      }
      list.append(item);
    }
    details.append(list);
    return details;
  }

  function buildCard(row, status, links, today) {
    const card = node('article', 'flyer-card');
    card.dataset.store = row.store;
    card.dataset.main = row.main;
    card.dataset.status = status.key;

    const top = node('div', 'flyer-card-top');
    const badges = node('div', 'flyer-badges');
    badges.append(node('span', `flyer-status is-${status.key}`, status.label));
    if (row.discount) badges.append(node('span', 'flyer-discount', row.discount));
    top.append(badges);

    const name = node('h3', 'flyer-name', row.name || row.de || '품목명 없음');
    const german = node('p', 'flyer-de', row.de || '—');
    german.lang = 'de';
    const storeLine = node('p', 'flyer-store', row.branch ? `${row.store} · ${row.branch}` : row.store);

    const pricing = node('div', 'flyer-pricing');
    const priceBlock = node('div', 'flyer-price-block');
    priceBlock.append(
      node('span', 'flyer-price-label', '전단가'),
      node('strong', 'flyer-price', formatPriceUnit(row.price, row.unit)),
    );
    pricing.append(priceBlock);

    if (row.app != null) {
      const app = node('div', 'flyer-app');
      app.append(
        node('span', 'flyer-app-tag', '앱가'),
        node('span', 'flyer-app-price', formatPriceUnit(row.app, row.unit)),
      );
      pricing.append(app);
    }

    const dateText = row.from && row.through
      ? `${row.from} – ${row.through}`
      : (row.from || row.through || '기간 정보 없음');
    const dates = node('p', 'flyer-dates');
    dates.append(
      node('span', 'flyer-label', '전단 기간'),
      node('span', 'flyer-dates-value', dateText),
    );

    const condition = row.condition ? node('p', 'flyer-condition') : null;
    if (condition) {
      condition.append(
        node('span', 'flyer-label', '조건'),
        node('span', 'flyer-condition-text', row.condition),
      );
    }

    card.append(top, name, german, storeLine, pricing, dates);
    if (condition) card.append(condition);

    const others = otherStoreRows(row);
    if (others.length) card.append(buildOthers(others, today));

    const foot = node('div', 'flyer-card-foot');
    const action = node('div', 'flyer-action');
    if (links.count > 0) {
      const info = links;
      const actionButton = node('button', 'flyer-menu-btn', info.guideOnly ? 'AI 레시피 보기' : `메뉴 ${links.count}개 보기`);
      actionButton.type = 'button';
      actionButton.addEventListener('click', () => openMenus(row.main));
      action.append(actionButton);
    } else {
      action.append(node(
        'span',
        'flyer-no-menu',
        links.excluded > 0 ? '식단 필터로 제외됨' : '식단 연결 전',
      ));
    }

    if (row.url) {
      const source = node('a', 'flyer-source', '전단 원문 보기');
      source.href = row.url;
      source.target = '_blank';
      source.rel = 'noopener noreferrer nofollow';
      foot.append(action, source);
    } else {
      foot.append(action, node('span', 'flyer-source-missing', '원문 링크 없음'));
    }
    card.append(foot);
    attachFlyerSources(card, row, links.count > 0);
    return card;
  }

  function openMenus(mainId) {
    const pickerControl = currentPicker();
    if (!pickerControl) return;
    pickerControl.value = mainId;
    pickerControl.dispatchEvent(new Event('change', { bubbles: true }));

    const selection = document.getElementById('selection');
    if (!selection) return;
    if (!selection.hasAttribute('tabindex')) selection.setAttribute('tabindex', '-1');
    if (typeof selection.scrollIntoView === 'function') {
      selection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    if (typeof selection.focus === 'function') {
      try {
        selection.focus({ preventScroll: true });
      } catch (error) {
        selection.focus();
      }
    }
  }

  function renderChips(categories) {
    const fragment = document.createDocumentFragment();
    for (const category of [ALL_CATEGORY, ...categories]) {
      const chip = node('button', 'flyer-chip', category);
      chip.type = 'button';
      chip.setAttribute('aria-pressed', String(category === activeCategory));
      chip.addEventListener('click', () => {
        if (activeCategory === category) return;
        activeCategory = category;
        pageLimit = PAGE_SIZE;
        refresh();
      });
      fragment.append(chip);
    }
    chips.replaceChildren(fragment);
  }

  function refresh() {
    const today = berlinToday();
    const storeControl = currentStoreControl();
    const activeStore = asText(storeControl ? storeControl.value : '');
    const storeRows = activeStore ? rows.filter(row => row.store === activeStore) : rows;
    const statuses = new Map(rows.map(row => [row.index, statusOf(row, today)]));
    const allDishes = currentDishes();
    const dishesByMain = new Map();
    for (const dish of allDishes) {
      if (!dish || !dish.dataset || typeof dish.dataset.main !== 'string') continue;
      if (!dishesByMain.has(dish.dataset.main)) dishesByMain.set(dish.dataset.main, []);
      dishesByMain.get(dish.dataset.main).push(dish);
    }
    const canCheckGoal = typeof fitsGoal === 'function';
    const linkInfo = new Map();
    let linkedProducts = 0;

    for (const row of storeRows) {
      const info = { count: 0, excluded: 0, guideOnly: false };
      if (row.main) {
        const base = dishesByMain.get(row.main) || [];
        info.guideOnly = base.length > 0 && base.every(dish => dish.dataset.guide === 'true');
        const matchingCount = canCheckGoal ? base.filter(dish => Boolean(fitsGoal(dish))).length : 0;
        info.count = matchingCount;
        info.excluded = base.length - matchingCount;
      }
      linkInfo.set(row.index, info);
      if (info.count > 0) linkedProducts += 1;
    }

    const branches = [...new Set(storeRows.map(row => row.branch).filter(Boolean))];
    storeName.textContent = activeStore || '전체 마트';
    storeBranch.textContent = activeStore && branches.length === 1 ? branches[0] : `지점 ${branches.length}개`;
    collectedStat.textContent = `수집 상품 ${storeRows.length}개`;
    linkedStat.textContent = `식단 연결 ${linkedProducts}개`;

    const categories = [];
    const categorySet = new Set();
    for (const row of storeRows) {
      if (!row.category || categorySet.has(row.category)) continue;
      categorySet.add(row.category);
      categories.push(row.category);
    }
    if (activeCategory !== ALL_CATEGORY && !categorySet.has(activeCategory)) {
      activeCategory = ALL_CATEGORY;
    }
    renderChips(categories);

    const needle = fold(query);
    const filtered = storeRows.filter(row => {
      if (activeCategory !== ALL_CATEGORY && row.category !== activeCategory) return false;
      const links = linkInfo.get(row.index);
      if (menuOnly && (!links || links.count === 0)) return false;
      if (needle && !fold(row.name).includes(needle) && !fold(row.de).includes(needle)) return false;
      return true;
    });

    filtered.sort((a, b) => {
      const endedDiff = Number(statuses.get(a.index).ended) - Number(statuses.get(b.index).ended);
      if (endedDiff !== 0) return endedDiff;
      const aLinked = linkInfo.get(a.index).count > 0 ? 0 : 1;
      const bLinked = linkInfo.get(b.index).count > 0 ? 0 : 1;
      if (aLinked !== bLinked) return aLinked - bLinked;
      const aGuide = linkInfo.get(a.index).guideOnly ? 1 : 0;
      const bGuide = linkInfo.get(b.index).guideOnly ? 1 : 0;
      if (aGuide !== bGuide) return aGuide - bGuide;
      return a.index - b.index;
    });

    const shown = filtered.slice(0, pageLimit);
    const fragment = document.createDocumentFragment();
    for (const row of shown) {
      fragment.append(buildCard(row, statuses.get(row.index), linkInfo.get(row.index), today));
    }
    grid.replaceChildren(fragment);

    summary.textContent = `검색·필터 결과 ${filtered.length}개 · ${shown.length}개 표시`;
    if (filtered.length === 0) {
      empty.hidden = false;
      empty.textContent = storeRows.length
        ? '조건에 맞는 상품이 없습니다. 검색어나 필터를 조정해 보세요.'
        : '선택한 매장에 수집된 전단 상품이 없습니다.';
    } else {
      empty.hidden = true;
      empty.textContent = '';
    }

    const left = filtered.length - shown.length;
    footer.hidden = left <= 0;
    moreButton.hidden = left <= 0;
    remaining.hidden = left <= 0;
    remaining.textContent = left > 0 ? `남은 상품 ${left}개` : '';
  }

  function resetForStore() {
    searchInput.value = '';
    query = '';
    activeCategory = ALL_CATEGORY;
    menuOnly = false;
    menuOnlyInput.checked = false;
    pageLimit = PAGE_SIZE;
    refresh();
  }

  const onSearch = () => {
    query = searchInput.value;
    pageLimit = PAGE_SIZE;
    refresh();
  };

  searchInput.addEventListener('input', onSearch);
  searchInput.addEventListener('search', onSearch);
  menuOnlyInput.addEventListener('change', () => {
    menuOnly = menuOnlyInput.checked;
    pageLimit = PAGE_SIZE;
    refresh();
  });
  moreButton.addEventListener('click', () => {
    pageLimit += PAGE_SIZE;
    refresh();
  });

  const storeControl = currentStoreControl();
  if (storeControl && typeof storeControl.addEventListener === 'function') {
    storeControl.addEventListener('change', resetForStore);
  }

  const goalControl = currentGoalControl();
  if (goalControl && typeof goalControl.addEventListener === 'function') {
    goalControl.addEventListener('change', refresh);
  }

  refresh();
})();
