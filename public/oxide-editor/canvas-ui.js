/* Canvas controls are created before the drawing engine attaches its handlers. */
// `var` deliberately shares the tool choice with the separately loaded canvas
// renderer script (including browsers that isolate individual classic scripts).
var connectorCreationStyle='straight';
const canvasIcons={
  select:'<path d="M4 3l11 8-5 .7-2.5 4.8z"/>',
  pan:'<path d="M6 10V5a1.4 1.4 0 0 1 2.8 0v4-6a1.4 1.4 0 0 1 2.8 0v6-4a1.4 1.4 0 0 1 2.8 0v5-2a1.4 1.4 0 0 1 2.8 0v4c0 3-2 5-5 5H10c-2 0-3-1-4-3l-2-3a1.5 1.5 0 0 1 2-1z"/>',
  pen:'<path d="M3 15l1-4L12 3a2 2 0 0 1 3 3l-8 8-4 1z" fill="#739ee8" fill-opacity=".28"/><path d="M10.5 4.5l3 3"/>',
  highlighter:'<path d="M4 11l7-7 3 3-7 7H4z" fill="#e9c65c" fill-opacity=".4"/><path d="M3 16h8M10 5l3 3"/>',
  eraser:'<path d="M3 11l7-7a2 2 0 0 1 3 0l2 2a2 2 0 0 1 0 3l-6 6H6z" fill="#db91a3" fill-opacity=".3"/><path d="M6 8l5 5M9 15h7"/>',
  rect:'<rect x="3" y="4" width="12" height="10" fill="#739ee8" fill-opacity=".24"/>',
  roundedRect:'<rect x="3" y="4" width="12" height="10" rx="3" fill="#739ee8" fill-opacity=".24"/>',
  ellipse:'<ellipse cx="9" cy="9" rx="6" ry="5" fill="#71b9a0" fill-opacity=".25"/>',
  diamond:'<path d="M9 2l6 7-6 7-6-7z" fill="#c69bd8" fill-opacity=".25"/>',
  triangle:'<path d="M9 3l6 12H3z" fill="#e9c65c" fill-opacity=".3"/>',
  hexagon:'<path d="M5.5 3h7L16 9l-3.5 6h-7L2 9z" fill="#71b9a0" fill-opacity=".25"/>',
  star:'<path d="M9 2l2.1 4.4 4.9.7-3.5 3.4.8 4.9L9 13.1l-4.3 2.3.8-4.9L2 7.1l4.9-.7z" fill="#e9c65c" fill-opacity=".3"/>',
  shapes:'<rect x="2" y="2.5" width="7" height="7" rx="1" fill="#739ee8" fill-opacity=".4"/><circle cx="12.5" cy="5.5" r="3.25" fill="#71b9a0" fill-opacity=".4"/><path d="M9 9l4.5 6.5h-9z" fill="#e9c65c" fill-opacity=".45"/>',
  connector:'<path d="M3 14C3 7 15 12 15 4M11.5 6.5L15 3.5l1 4.5"/>',
  text:'<path d="M3 4h12M9 4v10M6 14h6"/>',
  frame:'<path d="M6 2L4 16M14 2l-2 14M2 6h14M2 12h14"/>',
  doc:'<path d="M4 2h7l3 3v11H4z" fill="#86a6dc" fill-opacity=".22"/><path d="M11 2v4h3M6 9h6M6 12h6"/>',
  image:'<rect x="2.5" y="3" width="13" height="12" rx="1.5" fill="#75b8a0" fill-opacity=".22"/><circle cx="6.5" cy="6.5" r="1" fill="#e9c65c" stroke="none"/><path d="M3 13l4-4 2.5 2 2-2 3.5 4"/>',
  more:'<circle cx="4" cy="9" r=".7"/><circle cx="9" cy="9" r=".7"/><circle cx="14" cy="9" r=".7"/>',
  undo:'<path d="M7 5L3 9l4 4M3 9h7a5 5 0 0 1 5 5"/>',
  redo:'<path d="M11 5l4 4-4 4M15 9H8a5 5 0 0 0-5 5"/>',
  caret:'<path d="M5 7l4 4 4-4"/>',
  straight:'<path d="M3 14L15 4M11 4h4v4"/>',
  elbow:'<path d="M3 14h6V4h6M12 1l3 3-3 3"/>',
  curved:'<path d="M3 14C3 7 15 12 15 4M11.5 6.5L15 3.5l1 4.5"/>'
};
const canvasIcon=name=>`<svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${canvasIcons[name]}</svg>`;
const canvasToolButton=(name,label)=>`<button type="button" data-tool="${name}" title="${label}" aria-label="${label}" aria-pressed="false">${canvasIcon(name)}</button>`;
const canvasDock=document.getElementById('canvasToolbar');
canvasDock.innerHTML=`
  <div class="canvas-dock-group canvas-split-group">${canvasToolButton('select','선택 (V)')}<button type="button" class="canvas-group-trigger canvas-caret" data-group="navigation" title="선택 및 이동 도구" aria-label="선택 및 이동 도구" aria-expanded="false" aria-controls="canvasNavigationMenu">${canvasIcon('caret')}</button><div class="canvas-popover canvas-tool-popover canvas-navigation-menu" id="canvasNavigationMenu" hidden>${canvasToolButton('select','선택 (V)')}${canvasToolButton('pan','이동 (H)')}</div></div>
  <span class="canvas-dock-separator"></span>
  <div class="canvas-dock-group"><button type="button" class="canvas-group-trigger" data-group="drawing" title="그리기 도구" aria-label="그리기 도구" aria-expanded="false" aria-controls="canvasDrawingMenu">${canvasIcon('pen')}</button><div class="canvas-popover canvas-tool-popover" id="canvasDrawingMenu" hidden>${canvasToolButton('pen','펜 (P)')}${canvasToolButton('highlighter','형광펜')}${canvasToolButton('eraser','지우개 (E)')}</div></div>
  <div class="canvas-dock-group"><button type="button" class="canvas-group-trigger" data-group="shapes" title="도형" aria-label="도형" aria-expanded="false" aria-controls="canvasShapesMenu">${canvasIcon('shapes')}</button><div class="canvas-popover canvas-tool-popover" id="canvasShapesMenu" hidden>${canvasToolButton('rect','사각형')}${canvasToolButton('roundedRect','둥근 사각형')}${canvasToolButton('ellipse','타원')}${canvasToolButton('diamond','다이아몬드')}${canvasToolButton('triangle','삼각형')}<button type="button" class="canvas-shape-labelled" data-tool="hexagon" title="육각형" aria-label="육각형" aria-pressed="false">${canvasIcon('hexagon')}<span>육각형</span></button><button type="button" class="canvas-shape-labelled" data-tool="star" title="별" aria-label="별" aria-pressed="false">${canvasIcon('star')}<span>별</span></button></div></div>
  <div class="canvas-dock-group canvas-split-group">${canvasToolButton('connector','연결선')}<button type="button" class="canvas-group-trigger canvas-caret" data-group="connector" title="연결선 종류" aria-label="연결선 종류" aria-expanded="false" aria-controls="canvasConnectorMenu">${canvasIcon('caret')}</button><div class="canvas-popover canvas-connector-menu" id="canvasConnectorMenu" role="group" aria-label="연결선 종류" hidden><button type="button" data-connector-style="straight" aria-pressed="true">${canvasIcon('straight')}<span>직선</span></button><button type="button" data-connector-style="elbow" aria-pressed="false">${canvasIcon('elbow')}<span>직각</span></button><button type="button" data-connector-style="curved" aria-pressed="false">${canvasIcon('curved')}<span>곡선</span></button></div></div>${canvasToolButton('text','텍스트 (T)')}${canvasToolButton('frame','프레임')}
  ${canvasToolButton('image','이미지')}
  <div class="canvas-dock-group"><button type="button" class="canvas-group-trigger" data-group="more" title="더 보기" aria-label="더 보기" aria-expanded="false" aria-controls="canvasMoreMenu">${canvasIcon('more')}</button><div class="canvas-popover canvas-more-menu" id="canvasMoreMenu" hidden>
    <label for="canvasTemplate">템플릿</label><select id="canvasTemplate" aria-label="템플릿" onchange="applyTemplate(this.value);this.value='' ;closeCanvasMenus()"><option value="">템플릿 선택</option><option value="flowchart">플로우차트</option><option value="weekly">주간 플래너</option><option value="brainstorm">브레인스토밍</option></select>
    <button type="button" onclick="createStandaloneNote();closeCanvasMenus()">노트</button><button type="button" onclick="mindmapLayout();closeCanvasMenus()">마인드맵 정렬</button><button type="button" onclick="startPresentation();closeCanvasMenus()">프레젠테이션</button><button type="button" onclick="exportCanvas();closeCanvasMenus()">PNG 내보내기</button><button type="button" onclick="exportCanvasSVG();closeCanvasMenus()">SVG 내보내기</button><button type="button" class="danger" onclick="clearCanvas();closeCanvasMenus()">캔버스 지우기</button>
  </div></div>
  <span class="canvas-dock-separator"></span><button type="button" title="실행 취소 (Ctrl+Z)" aria-label="실행 취소" onclick="undoCanvasOp()">${canvasIcon('undo')}</button><button type="button" title="다시 실행 (Ctrl+Shift+Z)" aria-label="다시 실행" onclick="redoCanvasOp()">${canvasIcon('redo')}</button>
  <div class="canvas-context-bar" id="canvasContextBar" hidden><label>선 <input id="penColor" type="color" value="#2f2f2f" title="선 색상" aria-label="선 색상"></label><label class="canvas-fill-control">채우기 <input id="fillColor" type="color" value="#dbe7ff" title="채우기 색상" aria-label="채우기 색상"></label><label>굵기 <input id="penWidth" type="range" min="1" max="24" value="3" title="굵기" aria-label="굵기"></label></div>`;

const connectorButton=canvasDock.querySelector('[data-tool="connector"]');
connectorButton.setAttribute('aria-controls','canvasConnectorMenu');
connectorButton.setAttribute('aria-expanded','false');
function closeCanvasMenus(){canvasDock.classList.remove('menu-open');canvasDock.querySelectorAll('.canvas-group-trigger').forEach(button=>{button.setAttribute('aria-expanded','false');document.getElementById(button.getAttribute('aria-controls')).hidden=true});connectorButton.setAttribute('aria-expanded','false')}
function syncCanvasToolUI(current){
  const primaryNavigation=canvasDock.querySelector('.canvas-split-group > [data-tool]');
  if(current==='select'||current==='pan'){
    primaryNavigation.dataset.tool=current;
    primaryNavigation.innerHTML=canvasIcon(current);
    primaryNavigation.title=current==='pan'?'이동 (H)':'선택 (V)';
    primaryNavigation.setAttribute('aria-label',primaryNavigation.title);
  }
  canvasDock.querySelectorAll('[data-tool]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.tool===current)));
  const drawing=['pen','highlighter','eraser'],shapes=['rect','roundedRect','ellipse','diamond','triangle','hexagon','star'];
  for(const [group,tools] of [['drawing',drawing],['shapes',shapes]]){const button=canvasDock.querySelector(`[data-group="${group}"]`);button.classList.toggle('active',tools.includes(current));if(tools.includes(current))button.innerHTML=canvasIcon(current);else if(group==='shapes')button.innerHTML=canvasIcon('shapes')}
  const navigation=canvasDock.querySelector('[data-group="navigation"]');navigation.classList.toggle('active',current==='pan');
  const context=document.getElementById('canvasContextBar');context.hidden=!['pen','highlighter','connector',...shapes].includes(current);context.querySelector('.canvas-fill-control').hidden=!shapes.includes(current);
}
canvasDock.addEventListener('click',event=>{
  const trigger=event.target.closest('.canvas-group-trigger');
  const preset=event.target.closest('[data-connector-style]');
  if(preset){connectorCreationStyle=preset.dataset.connectorStyle;canvasDock.querySelectorAll('[data-connector-style]').forEach(button=>button.setAttribute('aria-pressed',String(button===preset)));closeCanvasMenus();setTool('connector');return}
  const connectorClicked=event.target.closest('[data-tool="connector"]');
  if(trigger||connectorClicked){const control=trigger||canvasDock.querySelector('[data-group="connector"]');const wasOpen=control.getAttribute('aria-expanded')==='true';closeCanvasMenus();if(!wasOpen){canvasDock.classList.add('menu-open');control.setAttribute('aria-expanded','true');if(control.dataset.group==='connector')connectorButton.setAttribute('aria-expanded','true');document.getElementById(control.getAttribute('aria-controls')).hidden=false}return}
  if(event.target.closest('[data-tool]'))closeCanvasMenus();
});
document.addEventListener('pointerdown',event=>{if(!canvasDock.contains(event.target))closeCanvasMenus()});
document.addEventListener('keydown',event=>{if(event.key==='Escape'){const open=canvasDock.querySelector('.canvas-group-trigger[aria-expanded="true"]');if(open){closeCanvasMenus();open.focus();event.stopPropagation()}}});
syncCanvasToolUI('select');
