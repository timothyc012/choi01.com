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
  if (location.hash.startsWith('#item-') || ['#offers','#weekly'].includes(location.hash) || location.hash.startsWith('#day-')) go('browse');
  else navigate('week');
  showPlan();
})();
