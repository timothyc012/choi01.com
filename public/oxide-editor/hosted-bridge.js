/*
 * Hosted Canvas bridge.  The reused Edgeless renderer remains entirely local:
 * this file deliberately contains no fetch, persistence endpoint, or file
 * path API.  The embedding application is the only persistence authority.
 */
(function () {
  'use strict';

  const MAX_ELEMENTS = 10000;
  const MAX_TEXT = 100000;
  // Browser-only guest boards can retain larger local attachments. Hosted D1
  // persistence applies its own smaller request limit and reports that error
  // to the host; this surface must not discard a valid guest board first.
  const MAX_IMAGE_URL_LENGTH = 32 * 1024 * 1024;
  const MAX_SNAPSHOT_BYTES = 48 * 1024 * 1024;
  const DATA_IMAGE = /^data:image\/(?:png|jpeg|webp);base64,[A-Za-z0-9+/]+={0,2}$/;
  const kinds = new Set(['stroke', 'highlight', 'shape', 'connector', 'text', 'note', 'image', 'frame', 'mermaid']);
  const shapes = new Set(['rect', 'roundedRect', 'ellipse', 'diamond', 'triangle', 'hexagon', 'star']);
  const listeners = new Set();
  let silent = false;
  let notifyQueued = false;
  let toastTimer = 0;

  // Compatibility state used by the renderer's proven interaction paths.
  window.activeWorkspaceId = 'hosted';
  window.docsCache = [];
  window.esc = value => String(value ?? '').replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
  window.oxToast = message => {
    const toast = document.getElementById('oxideToast');
    if (!toast) return;
    toast.textContent = String(message);
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
  };
  window.oxPrompt = async (label, initial = '') => window.prompt(label, initial);
  window.oxConfirm = async (label, detail = '') => window.confirm(detail ? `${label}\n${detail}` : label);
  // These Hub-only routes are intentionally unavailable in a hosted iframe.
  window.api = async () => { throw new Error('This hosted canvas cannot call local-document or Hub APIs.'); };
  window.openDocEmbedPicker = () => oxToast('Hosted canvases support local notes only; document cards are unavailable.');
  window.activateTab = () => oxToast('Navigation is managed by the host application.');
  window.hideSlash = () => {};
  // Kept structurally identical to chois-canvas/core's DOM sanitizer so a
  // snapshot accepted in the iframe is also accepted by the host schema.
  window.sanitizeHtml = value => {
    const template = document.createElement('template'); template.innerHTML = String(value ?? '');
    const allowed = new Set(['b','strong','i','em','u','br','div','p','ul','ol','li']);
    const escape = text => String(text).replace(/[&<>\"]/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[char]));
    const walk = (node, parentTag, depth) => {
      if (depth > 64) throw new TypeError('HTML nesting is too deep'); let output = '';
      node.childNodes.forEach(child => {
        if (child.nodeType === Node.TEXT_NODE) { output += escape(child.textContent || ''); return; }
        if (child.nodeType !== Node.ELEMENT_NODE) return;
        const tag = child.tagName.toLowerCase(); if (!allowed.has(tag)) { output += walk(child, undefined, depth + 1); return; }
        if (tag === 'br') { output += '<br>'; return; }
        const wraps = (parentTag === 'ul' || parentTag === 'ol') && (tag === 'ul' || tag === 'ol');
        if (wraps) output += '<li>';
        output += `<${tag}${tag === 'ul' && child.dataset.listStyle === 'dash' ? ' data-list-style="dash"' : ''}>${walk(child, tag, depth + 1)}</${tag}>`;
        if (wraps) output += '</li>';
      }); return output;
    };
    return walk(template.content, undefined, 0);
  };

  function clone(value) { return JSON.parse(JSON.stringify(value)); }
  function bad(message) { throw new TypeError(`Invalid Oxide canvas snapshot: ${message}`); }
  function finite(value, label) {
    if (typeof value !== 'number' || !Number.isFinite(value) || Math.abs(value) > 1_000_000_000) bad(`${label} must be a bounded finite number`);
  }
  function string(value, label, fallback = '', max = MAX_TEXT) {
    if (value == null) return fallback;
    if (typeof value !== 'string') bad(`${label} must be a string`);
    if (value.length > max) bad(`${label} is too large`);
    return value;
  }
  function validateBlocks(blocks) {
    if (!Array.isArray(blocks)) bad('note localBlocks must be an array');
    if (blocks.length > 1000) bad('note localBlocks has too many blocks');
    const types = new Set(['paragraph','heading','todo','quote','code','bullet','numbered','callout','table','database','image','file','embed','bookmark','divider']);
    blocks.forEach((block, index) => {
      if (!block || typeof block !== 'object' || Array.isArray(block)) bad(`note block ${index} must be an object`);
      const allowed = new Set(['type','text','html','checked','indent','rows','cols']);
      Object.keys(block).forEach(key => { if (!allowed.has(key)) bad(`note block ${index}.${key} is not supported`); });
      if (!types.has(block.type)) bad(`note block ${index}.type is unsupported`);
      string(block.text, `note block ${index}.text`);
      if (block.html != null) {
        string(block.html, `note block ${index}.html`);
        if (window.sanitizeHtml(block.html) !== block.html) bad(`note block ${index}.html must be safe canonical canvas HTML`);
      }
      if (block.checked != null && (block.type !== 'todo' || typeof block.checked !== 'boolean')) bad(`note block ${index}.checked is only valid on todo blocks`);
      if (block.indent != null && (!Number.isInteger(block.indent) || block.indent < 0 || block.indent > 8)) bad(`note block ${index}.indent must be an integer between 0 and 8`);
      const needsRows = block.type === 'table' || block.type === 'database';
      if (needsRows && !Array.isArray(block.rows)) bad(`note block ${index}.rows is required`);
      if (block.rows != null) {
        if (!Array.isArray(block.rows) || block.rows.length > 1000) bad(`note block ${index}.rows must be a bounded array`);
        block.rows.forEach((row, rowIndex) => {
          if (!Array.isArray(row) || row.length > 100) bad(`note block ${index}.rows.${rowIndex} must be a bounded array`);
          row.forEach((cell, cellIndex) => { if (typeof cell !== 'boolean') string(cell, `note block ${index}.rows.${rowIndex}.${cellIndex}`); });
        });
      }
      if (block.type === 'database' && !Array.isArray(block.cols)) bad(`note block ${index}.cols is required`);
      if (block.cols != null) {
        if (!Array.isArray(block.cols) || block.cols.length > 100) bad(`note block ${index}.cols must be a bounded array`);
        block.cols.forEach((column, columnIndex) => {
          if (!column || typeof column !== 'object' || Array.isArray(column) || Object.keys(column).some(key => !['name','type'].includes(key))) bad(`note block ${index}.cols.${columnIndex} must be a name/type object`);
          string(column.name, `note block ${index}.cols.${columnIndex}.name`, '', 512);
          if (!['text','checkbox'].includes(column.type)) bad(`note block ${index}.cols.${columnIndex}.type is invalid`);
        });
      }
    });
  }
  function validateElement(raw, index) {
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) bad(`element ${index} must be an object`);
    const el = clone(raw);
    if (!kinds.has(el.kind)) bad(`element ${index} has unsupported kind ${JSON.stringify(el.kind)}`);
    string(el.id, `element ${index}.id`, '');
    if (!el.id.trim()) bad(`element ${index}.id cannot be empty`);
    if (el.id && el.id.length > 512) bad(`element ${index}.id is too large`);
    if (el.gid != null) string(el.gid, `element ${index}.gid`);
    if (el.legacyGeometry != null && typeof el.legacyGeometry !== 'boolean') bad(`element ${index}.legacyGeometry must be a boolean`);
    if (el.locked != null && typeof el.locked !== 'boolean') bad(`element ${index}.locked must be a boolean`);
    ['x','y','w','h'].forEach(key => finite(el[key], `element ${index}.${key}`));
    if (['stroke', 'highlight'].includes(el.kind)) {
      if (!Array.isArray(el.points) || el.points.length > 50000) bad(`element ${index}.points must be a bounded array`);
      el.points.forEach((point, pointIndex) => {
        if (!point || typeof point !== 'object') bad(`element ${index}.points.${pointIndex} must be an object`);
        finite(point.x, `element ${index}.points.${pointIndex}.x`);
        finite(point.y, `element ${index}.points.${pointIndex}.y`);
        if (point.pressure !== undefined && (typeof point.pressure !== 'number' || !Number.isFinite(point.pressure) || point.pressure < 0 || point.pressure > 1)) bad(`element ${index}.points.${pointIndex}.pressure must be between 0 and 1`);
      });
    }
    if (el.kind === 'shape') {
      if (!shapes.has(el.shape)) bad(`element ${index}.shape is unsupported`);
      ['x','y','w','h'].forEach(key => finite(el[key], `element ${index}.${key}`));
    }
    if (el.kind === 'connector') ['x1','y1','x2','y2'].forEach(key => finite(el[key], `element ${index}.${key}`));
    ['width','size','fontSize','rotation','labelOffset','bend','inkScale'].forEach(key => { if (el[key] != null) finite(el[key], `element ${index}.${key}`); });
    ['text','html','title','fileName','color','fill','stroke','textColor','label','connStyle','lineStyle','startId','endId','startDecoration','endDecoration','groupId','parentId','noteKind','category','cardStyle','fontFamily','textAlign','inkStyle','orthogonalVariant'].forEach(key => {
      if (el[key] != null) string(el[key], `element ${index}.${key}`);
    });
    if (el.kind === 'mermaid') string(el.source, `element ${index}.source`);
    if (el.kind === 'image') {
      if (!DATA_IMAGE.test(string(el.url, `element ${index}.url`, '', MAX_IMAGE_URL_LENGTH))) bad(`element ${index}.url must be an embedded PNG, JPEG, or WebP data URL`);
    }
    if (el.kind === 'note') {
      if (el.noteKind != null && !['note','card'].includes(el.noteKind)) bad(`element ${index}.noteKind must be note or card`);
      if (el.cardStyle != null && !['solid','glass'].includes(el.cardStyle)) bad(`element ${index}.cardStyle is invalid`);
      if (el.blocks != null) validateBlocks(el.blocks);
    }
    if (el.kind === 'connector' && el.lineStyle != null && !['solid','dashed'].includes(el.lineStyle)) bad(`element ${index}.lineStyle is unsupported`);
    if (el.inkStyle != null && !['raw','smoothed'].includes(el.inkStyle)) bad(`element ${index}.inkStyle is unsupported`);
    if (el.inkScale != null && !(el.inkScale >= 0.01 && el.inkScale <= 100)) bad(`element ${index}.inkScale must be within [0.01, 100]`);
    if (el.orthogonalVariant != null && !['elbow','reverse','u','zigzag'].includes(el.orthogonalVariant)) bad(`element ${index}.orthogonalVariant is unsupported`);
    if (el.orthogonalWaypoints != null) { if (!Array.isArray(el.orthogonalWaypoints) || el.orthogonalWaypoints.length > 1000) bad(`element ${index}.orthogonalWaypoints must be a bounded array`); el.orthogonalWaypoints.forEach((p,i) => { if (!p || typeof p !== 'object') bad(`element ${index}.orthogonalWaypoints.${i} must be a point`); finite(p.x, 'waypoint.x'); finite(p.y, 'waypoint.y'); }); }
    for (const key of ['startAnchor','endAnchor']) if (el[key] != null) {
      if (!el[key] || typeof el[key] !== 'object' || Array.isArray(el[key])) bad(`element ${index}.${key} must be an object`);
      finite(el[key].x, `element ${index}.${key}.x`); finite(el[key].y, `element ${index}.${key}.y`);
      if (Math.abs(el[key].x) > 1 || Math.abs(el[key].y) > 1) bad(`element ${index}.${key} must use normalized values between -1 and 1`);
    }
    if (el.labelOffset != null && (el.labelOffset < 0 || el.labelOffset > 1)) bad(`element ${index}.labelOffset must be between 0 and 1`);
    for (const key of ['html']) if (el[key] != null && window.sanitizeHtml(el[key]) !== el[key]) bad(`element ${index}.${key} must be safe canonical canvas HTML`);
    return el;
  }
  function validateSnapshot(snapshot) {
    if (snapshot == null) return { version: 'oxide-canvas-v1', elements: [], camera: {x:0, y:0, zoom:1} };
    if (!snapshot || typeof snapshot !== 'object' || Array.isArray(snapshot)) bad('snapshot must be an object');
    if (snapshot.version != null && snapshot.version !== 'oxide-canvas-v1') bad('version must be oxide-canvas-v1');
    let snapshotBytes; try { snapshotBytes = new TextEncoder().encode(JSON.stringify(snapshot)).byteLength; } catch { bad('snapshot must be JSON serializable'); }
    if (snapshotBytes > MAX_SNAPSHOT_BYTES) bad('snapshot exceeds the 48 MiB local-board limit');
    if (!Array.isArray(snapshot.elements)) bad('elements must be an array');
    if (snapshot.elements.length > MAX_ELEMENTS) bad(`elements may contain at most ${MAX_ELEMENTS} entries`);
    const camera = snapshot.camera ?? {x:0, y:0, zoom:1};
    if (!camera || typeof camera !== 'object') bad('camera must be an object');
    finite(camera.x, 'camera.x'); finite(camera.y, 'camera.y'); finite(camera.zoom, 'camera.zoom');
    if (camera.zoom < .1 || camera.zoom > 5) bad('camera.zoom must be between 0.1 and 5');
    const elements = snapshot.elements.map(validateElement), ids = new Set(elements.map(element => element.id));
    if (ids.size !== elements.length) bad('element ids must be unique');
    elements.forEach((element, index) => {
      if (element.parentId != null && (element.parentId === element.id || !ids.has(element.parentId))) bad(`element ${index}.parentId must reference another element`);
      for (const key of ['startId','endId']) if (element[key] != null && (element[key] === element.id || !ids.has(element[key]))) bad(`element ${index}.${key} must reference another element`);
    });
    return { version:'oxide-canvas-v1', elements, camera:{x:camera.x,y:camera.y,zoom:camera.zoom} };
  }
  function toRendererElement(nativeElement) {
    const element = clone(nativeElement);
    if (element.rotation != null) { element.rot = element.rotation; delete element.rotation; }
    if (element.groupId != null) { element.gid = element.groupId; delete element.groupId; }
    if (element.kind === 'note') {
      element._oxideTextFallback = element.text;
      element._oxideHtmlFallback = element.html;
      element.kind = 'doc';
      element.title = element.title || (element.noteKind === 'card' ? '카드' : '노트');
      element.localBlocks = Array.isArray(element.blocks) ? clone(element.blocks) : [{type:'paragraph',text:element.text || '',html:window.sanitizeHtml(element.html || ''),checked:false,indent:0}];
      delete element.blocks;
      element.excerpt = element.localBlocks.map(block => (block.text || '').trim()).filter(Boolean).slice(0, 4).join('\n');
    }
    if (element.kind === 'mermaid') { element.kind = 'image'; element._mermaidSource = element.source; delete element.source; element.url = element._preview; delete element._preview; }
    if (element.kind === 'image') { element.name = element.fileName || ''; delete element.fileName; }
    return element;
  }
  function boundsOfPoints(points) {
    if (!points?.length) return {x:0,y:0,w:0,h:0};
    const xs=points.map(point=>point.x),ys=points.map(point=>point.y),x=Math.min(...xs),y=Math.min(...ys);
    return {x,y,w:Math.max(...xs)-x,h:Math.max(...ys)-y};
  }
  function publicNoteBlocks(blocks) {
    return blocks.map(block => {
      const out = {type:block.type};
      for (const key of ['text','html','indent']) if (block[key] !== undefined) out[key] = block[key];
      if (block.type === 'todo' && block.checked !== undefined) out.checked = block.checked;
      if (block.type === 'table' || block.type === 'database') out.rows = block.rows;
      if (block.type === 'database') out.cols = block.cols;
      return out;
    });
  }
  function toNativeElement(rendererElement) {
    const element = clone(rendererElement);
    if (element.rot != null) { element.rotation = element.rot; delete element.rot; }
    if (element.gid != null) { element.groupId = element.gid; delete element.gid; }
    if (element.kind === 'doc') {
      element.kind = 'note';
      element.noteKind = element.noteKind === 'card' ? 'card' : 'note';
      const first = element.localBlocks?.[0];
      if (first) { element.text = first.text || ''; if (first.html != null) element.html = first.html; }
    }
    if (element.kind === 'stroke' || element.kind === 'highlight') Object.assign(element,boundsOfPoints(element.points));
    if (element.kind === 'connector') Object.assign(element,{x:Math.min(element.x1,element.x2),y:Math.min(element.y1,element.y2),w:Math.abs(element.x2-element.x1),h:Math.abs(element.y2-element.y1)});
    if (element.kind === 'text') { element.w = Math.max(1, String(element.text || '').length * (element.size || 20) * .6); element.h = Math.max(1, (element.size || 20) * 1.3); }
    const compact = source => Object.fromEntries(Object.entries(source).filter(([, value]) => value !== undefined));
    const common={id:element.id,x:element.x,y:element.y,w:element.w,h:element.h};
    for(const key of ['rotation','locked','groupId','parentId'])if(element[key] != null)common[key]=element[key];
    if(element.kind==='shape')return compact({...common,kind:'shape',shape:element.shape,color:element.color,fill:element.fill,stroke:element.stroke,textColor:element.textColor,width:element.width,lineStyle:element.lineStyle,text:element.text,html:element.html,fontSize:element.fontSize,fontFamily:element.fontFamily,textAlign:element.textAlign});
    if(element.kind==='text')return compact({...common,kind:'text',text:element.text||'',size:element.size||20,color:element.color,fontFamily:element.fontFamily,textAlign:element.textAlign});
    if(element.kind==='note'){
      const blocks=publicNoteBlocks(clone(element.localBlocks||[]));validateBlocks(blocks);
      const first=blocks[0];
      const hasFallback=Object.prototype.hasOwnProperty.call(element,'_oxideTextFallback')||Object.prototype.hasOwnProperty.call(element,'_oxideHtmlFallback');
      return compact({...common,kind:'note',noteKind:element.noteKind,text:hasFallback?element._oxideTextFallback:(blocks.length?undefined:(first?.text||element.text||'')),html:hasFallback?element._oxideHtmlFallback:(blocks.length?undefined:window.sanitizeHtml(first?.html||element.html||'')),blocks,category:element.category,cardStyle:element.cardStyle,color:element.color,fill:element.fill,textColor:element.textColor,fontSize:element.fontSize,fontFamily:element.fontFamily,textAlign:element.textAlign});
    }
    if(element.kind==='frame')return compact({...common,kind:'frame',title:element.title||'',color:element.color,fill:element.fill,stroke:element.stroke,textColor:element.textColor,width:element.width,lineStyle:element.lineStyle,fontSize:element.fontSize,fontFamily:element.fontFamily,textAlign:element.textAlign});
    if(element.kind==='image' && element._mermaidSource!==undefined)return compact({...common,kind:'mermaid',source:element._mermaidSource,color:element.color,fill:element.fill,textColor:element.textColor,cardStyle:element.cardStyle});
    if(element.kind==='image')return compact({...common,kind:'image',url:element.url,fileName:element.name||''});
    if(element.kind==='stroke'||element.kind==='highlight')return compact({...common,kind:element.kind,points:element.points||[],color:element.color,fill:element.fill,stroke:element.stroke,textColor:element.textColor,width:element.width,lineStyle:element.lineStyle,inkStyle:element.inkStyle,inkScale:element.inkScale>=0.01&&element.inkScale<=100?element.inkScale:undefined});
    if(element.kind==='connector')return compact({...common,kind:'connector',x1:element.x1,y1:element.y1,x2:element.x2,y2:element.y2,startId:element.startId,endId:element.endId,startAnchor:element.startAnchor,endAnchor:element.endAnchor,connStyle:element.connStyle,startDecoration:element.startDecoration,endDecoration:element.endDecoration,labelOffset:element.labelOffset,legacyGeometry:element.legacyGeometry,bend:element.bend,orthogonalVariant:element.orthogonalVariant,orthogonalWaypoints:element.orthogonalWaypoints,label:element.label,color:element.color,fill:element.fill,stroke:element.stroke,textColor:element.textColor,width:element.width,lineStyle:element.lineStyle});
    throw new TypeError(`Unsupported renderer element ${element.kind}`);
  }
  function snapshotData() {
    const rendererSnapshot = window.__oxideRenderer.read();
    return {version:'oxide-canvas-v1',elements:rendererSnapshot.elements.map(toNativeElement),camera:rendererSnapshot.camera};
  }
  function notify() {
    if (silent || notifyQueued) return;
    notifyQueued = true;
    queueMicrotask(() => {
      notifyQueued = false;
      if (silent) return;
      const data = snapshotData();
      listeners.forEach(listener => { try { listener(data); } catch (error) { console.error('OxideHostedCanvas onChange listener failed', error); } });
      window.dispatchEvent(new CustomEvent('oxide-editor-change', {detail:data}));
    });
  }

  // The renderer invokes this after every mutation; storage remains the host's job.
  window.__oxideHostNotify = notify;

  async function addImages(images, position) {
    if (!Array.isArray(images)) throw new TypeError('addImages(images) requires an array');
    const center = window.__oxideRenderer.viewportCenter();
    const additions = images.map((entry, index) => {
      if (!entry || typeof entry !== 'object') throw new TypeError(`Image ${index} must be an object`);
      const url = string(entry.dataUrl, `images[${index}].dataUrl`, '', MAX_IMAGE_URL_LENGTH);
      if (!DATA_IMAGE.test(url)) throw new TypeError(`이미지 ${index + 1}에는 내장된 PNG, JPEG 또는 WebP 데이터가 필요합니다.`);
      const ratio = Number(entry.aspectRatio);
      if (!Number.isFinite(ratio) || ratio <= 0 || ratio > 100) throw new TypeError(`Image ${index}.aspectRatio must be a positive finite number`);
      const width = Math.min(420, Math.max(100, 250 * ratio));
      const height = width / ratio;
      return {kind:'image', id:`hosted-image-${Date.now().toString(36)}-${index}-${Math.random().toString(36).slice(2,8)}`, x:(position ? position.x : center.x - width/2) + index*18, y:(position ? position.y : center.y - height/2) + index*18, w:width, h:height, url, name:string(entry.name, `images[${index}].name`, 'image')};
    });
    if (!additions.length) return;
    // Fail before mutating the renderer if this import would exceed the same
    // bounded native snapshot contract used by load().
    const current = snapshotData();
    validateSnapshot({
      version: current.version,
      camera: current.camera,
      elements: [...current.elements, ...additions.map(({name, ...item}) => ({...item, fileName:name}))]
    });
    window.__oxideRenderer.addImages(additions);
  }
  let imagePickOrigin = null;
  window.__oxideBeginImagePick = origin => { imagePickOrigin = {...origin, loadGeneration}; };
  window.__oxidePickedImages = async files => {
    const origin = imagePickOrigin; imagePickOrigin = null;
    if (!origin || origin.loadGeneration !== loadGeneration || origin.generation !== window.__oxideRenderer.generation()) return;
    try {
      const rows = await Promise.all(files.map(file => new Promise((resolve, reject) => {
        if (!/^image\/(png|jpeg|webp)$/.test(file.type)) return reject(new TypeError(`${file.name || '선택한 파일'}은(는) 지원하는 이미지가 아닙니다.`));
        const reader = new FileReader();
        reader.onerror = () => reject(reader.error || new Error('Could not read image'));
        reader.onload = () => {
          const image = new Image();
          image.onerror = () => reject(new Error(`Could not decode ${file.name || 'image'}`));
          image.onload = () => resolve({name:file.name, dataUrl:reader.result, aspectRatio:image.width / image.height});
          image.src = reader.result;
        };
        reader.readAsDataURL(file);
      })));
      if (origin.loadGeneration !== loadGeneration || origin.generation !== window.__oxideRenderer.generation()) return;
      await addImages(rows, origin);
    } catch (error) { if (origin.loadGeneration === loadGeneration && origin.generation === window.__oxideRenderer.generation()) oxToast(error.message); }
  };

  let renderMermaid = null, editMermaid = null, loadGeneration = 0;
  const mermaidJobs = new Map();
  function scheduleMermaidPreview(id, source) {
    let job = mermaidJobs.get(id);
    if (!job) { job = {source, timer: null, running: false, generation: loadGeneration}; mermaidJobs.set(id, job); }
    job.source = source;
    if (job.running) return;
    clearTimeout(job.timer);
    job.timer = setTimeout(async () => {
      job.timer = null; job.running = true;
      const renderedSource = job.source;
      try { const url = await renderMermaid(renderedSource); if (job.generation === loadGeneration) window.__oxideRenderer.updateMermaid(id, renderedSource, url); }
      catch (error) { console.error('Mermaid preview failed', error); }
      finally {
        job.running = false;
        if (mermaidJobs.get(id) !== job) return;
        if (job.source !== renderedSource) scheduleMermaidPreview(id, job.source);
        else mermaidJobs.delete(id);
      }
    }, 250);
  }
  window.__oxideEditMermaid = (id, source) => editMermaid?.(id, source);
  window.OxideHostedCanvas = Object.freeze({
    setMermaidHooks(render, edit) { renderMermaid = render; editMermaid = edit; },
    async addMermaid(source) {
      if (!renderMermaid) throw new Error('Mermaid renderer unavailable');
      const generation = loadGeneration, url = await renderMermaid(source);
      if (generation !== loadGeneration) return;
      const center = window.__oxideRenderer.viewportCenter();
      const el = {kind:'image', id:`mermaid-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,8)}`, x:center.x-200,y:center.y-150,w:400,h:300,url,_mermaidSource:source};
      validateSnapshot({...snapshotData(),elements:[...snapshotData().elements,toNativeElement(el)]});
      window.__oxideRenderer.addImages([el]);
    },
    async updateMermaid(id, source) {
      if (!renderMermaid) throw new Error('Mermaid renderer unavailable');
      if (!window.__oxideRenderer.setMermaidSource(id, source)) return;
      scheduleMermaidPreview(id, source);
    },
    async load(snapshot) {
      const generation = ++loadGeneration;
      mermaidJobs.forEach(job => clearTimeout(job.timer)); mermaidJobs.clear();
      const next = validateSnapshot(snapshot);
      await Promise.all(next.elements.filter(el => el.kind === 'mermaid').map(async el => { if (!renderMermaid) throw new Error('Mermaid renderer unavailable'); el._preview = await renderMermaid(el.source); }));
      if (generation !== loadGeneration) return;
      silent = true;
      try {
        window.__oxideRenderer.load({
          version: next.version,
          elements: next.elements.map(toRendererElement),
          camera: next.camera
        });
      } finally { silent = false; }
    },
    read() { return snapshotData(); },
    onChange(listener) {
      if (typeof listener !== 'function') throw new TypeError('onChange(listener) requires a function');
      listeners.add(listener); return () => listeners.delete(listener);
    },
    addImages
  });

  document.getElementById('zoomOut').onclick = () => zoomCanvas(.8);
  document.getElementById('zoomIn').onclick = () => zoomCanvas(1.25);
  document.getElementById('zoomReset').onclick = resetZoom;
  window.setupCanvas();
  window.drawCanvas();
  window.dispatchEvent(new Event('oxide-editor-ready'));
  if (window.parent !== window) window.parent.postMessage({type:'oxide-editor-ready'}, window.location.origin);
}());
