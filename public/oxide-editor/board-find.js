/* Board search is a view operation: it never writes to elements or schedules a save. */
(() => {
  const wrap = document.getElementById('canvasWrap');
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'board-find-open';
  button.setAttribute('aria-label', '캔버스에서 찾기');
  button.title = '캔버스에서 찾기 (Ctrl/⌘+F)';
  button.textContent = '⌕';
  const panel = document.createElement('section');
  panel.className = 'board-find';
  panel.hidden = true;
  panel.setAttribute('role', 'search');
  panel.setAttribute('aria-label', '캔버스 검색');
  panel.innerHTML = '<label class="sr-only" for="boardFindInput">캔버스 검색어</label><input id="boardFindInput" type="search" autocomplete="off" placeholder="캔버스에서 찾기"><span class="board-find-count" role="status" aria-live="polite"></span><button type="button" data-find="prev" aria-label="이전 결과">↑</button><button type="button" data-find="next" aria-label="다음 결과">↓</button><button type="button" data-find="close" aria-label="검색 닫기">×</button>';
  wrap.append(button, panel);
  const input = panel.querySelector('input');
  const count = panel.querySelector('.board-find-count');
  let results = [], current = -1, composing = false;
  const normalize = value => String(value ?? '').normalize('NFC').toLocaleLowerCase();
  function blockText(blocks) {
    if (!Array.isArray(blocks)) return '';
    return blocks.map(block => [block.text, block.title, block.source, blockText(block.children), ...(Array.isArray(block.rows) ? block.rows.flat().filter(value => typeof value === 'string') : []), ...(Array.isArray(block.columns) ? block.columns.map(column => typeof column === 'string' ? column : column?.name || column?.title || '') : [])].filter(Boolean).join(' ')).join(' ');
  }
  function searchable(el) {
    const liveBlocks = typeof noteEdit !== 'undefined' && noteEdit && el.id != null && noteEdit.cardId === el.id ? noteEdit.blocks : el.localBlocks;
    return [el.text, el.title, el.label, el.excerpt, el.source, el._mermaidSource, blockText(liveBlocks)].filter(value => typeof value === 'string').join('\n');
  }
  function refresh(preserve = false) {
    const previous = preserve && results[current]?.el;
    const query = normalize(input.value.trim());
    results = query ? elements.map((el, index) => ({el, index})).filter(({el}) => normalize(searchable(el)).includes(query)) : [];
    current = results.length ? Math.max(0, results.findIndex(result => result.el === previous)) : -1;
    show();
  }
  function show() {
    count.textContent = input.value.trim() ? (results.length ? `${current + 1} / ${results.length}` : '결과 없음') : '';
    panel.querySelectorAll('[data-find="prev"], [data-find="next"]').forEach(control => { control.disabled = !results.length; });
    if (current < 0) return;
    const result = results[current];
    // Re-resolve by object identity in case an edit changed the array while search was open.
    const index = elements.indexOf(result.el);
    if (index < 0) { refresh(); return; }
    const box = elBBox(JSON.parse(JSON.stringify(result.el)));
    if (Number.isFinite(box.x) && Number.isFinite(box.y)) {
      cam.x = box.x + (box.w || 0) / 2 - board.clientWidth / (2 * cam.zoom);
      cam.y = box.y + (box.h || 0) / 2 - board.clientHeight / (2 * cam.zoom);
    }
    selection = [index];
    drawCanvas();
  }
  function step(delta) {
    const old = results[current]?.el;
    const query = normalize(input.value.trim());
    results = query ? elements.map((el, index) => ({el, index})).filter(({el}) => normalize(searchable(el)).includes(query)) : [];
    if (!results.length) { current = -1; show(); return; }
    const oldIndex = results.findIndex(result => result.el === old);
    if (oldIndex < 0) { current = 0; show(); return; }
    current = (oldIndex + delta + results.length) % results.length;
    show();
  }
  function open() { panel.hidden = false; input.focus(); input.select(); refresh(); }
  function close() { panel.hidden = true; button.focus(); }
  button.addEventListener('click', open);
  panel.addEventListener('click', event => {
    const action = event.target.closest('[data-find]')?.dataset.find;
    if (action === 'close') close();
    else if (action === 'prev') step(-1);
    else if (action === 'next') step(1);
  });
  input.addEventListener('compositionstart', () => { composing = true; });
  input.addEventListener('compositionend', () => { composing = false; refresh(); });
  input.addEventListener('input', event => { if (!composing && !event.isComposing) refresh(); });
  panel.addEventListener('keydown', event => {
    event.stopPropagation();
    if (event.isComposing || composing || event.keyCode === 229) return;
    if (event.key === 'Escape') { event.preventDefault(); close(); }
    else if (event.key === 'Enter') { event.preventDefault(); step(event.shiftKey ? -1 : 1); }
  });
  function shortcut(event) {
    if (!document.getElementById('canvas').classList.contains('active') || event.isComposing || event.keyCode === 229) return;
    if (event.target?.closest?.('dialog[open], [role=dialog], [role=alertdialog]')) return;
    if ((event.ctrlKey || event.metaKey) && !event.altKey && !event.shiftKey && (event.code === 'KeyF' || event.key.toLowerCase() === 'f')) {
      event.preventDefault(); event.stopImmediatePropagation(); open();
    }
  }
  window.addEventListener('keydown', shortcut, true);
  // Clear stale matches immediately when a new hosted board replaces the old one.
  if (window.__oxideRenderer?.load) {
    const load = window.__oxideRenderer.load;
    window.__oxideRenderer.load = function (...args) {
      const result = load.apply(this, args);
      results = []; current = -1; count.textContent = '';
      panel.querySelectorAll('[data-find=prev], [data-find=next]').forEach(control => { control.disabled = true; });
      return result;
    };
  }
  // Same-origin hosts have focus outside the iframe when their toolbar is used.
  // Avoid stealing shortcuts from host inputs or modal dialogs.
  try {
    if (window.parent !== window && window.frameElement) {
      const host = window.parent;
      const hostShortcut = event => {
        const frame = window.frameElement;
        if (!frame || !frame.isConnected || frame.hidden || !frame.getClientRects().length) return;
        if (event.target?.closest?.('input, textarea, select, [contenteditable]:not([contenteditable=false]), dialog[open], [role=dialog], [role=alertdialog]')) return;
        if (host.document.querySelector('dialog[open], [role=dialog], [role=alertdialog]')) return;
        shortcut(event);
      };
      host.addEventListener('keydown', hostShortcut, true);
      window.addEventListener('pagehide', () => host.removeEventListener('keydown', hostShortcut), {once:true});
    }
  } catch (_) { /* Cross-origin embedding cannot access its host. */ }
})();
