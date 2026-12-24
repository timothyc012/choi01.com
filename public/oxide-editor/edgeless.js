/* canvas v2: infinite whiteboard */
let canvases=[],elements=[],cam={x:0,y:0,zoom:1},tool='select',drawing=false,draft=null,selection=[],clipboard=[],marquee=null,dragMode=null,dragStart=null,undoStack=[],redoStack=[],imageCache={},canvasSaveTimer=null,textEditIndex=-1,spaceDown=false,textOpen=false;
let canvasImageOrigin=null,connectorLabelEditor=null,textEditId=null,textEditGeneration=0,inkPointer=null,canvasToolChosen=false;
// An ink gesture owns its pointer and its provisional history entry.
function cancelInk(){
  if(!inkPointer)return;
  const state=inkPointer;
  inkPointer=null;drawing=false;draft=null;
  undoStack=state.undo;redoStack=state.redo;
  if(board.hasPointerCapture?.(state.id))board.releasePointerCapture(state.id);
  drawCanvas();
}
function finishInk(){
  if(!inkPointer||!draft)return;
  inkPointer=null;drawing=false;
  elements.push(draft);draft=null;
  drawCanvas();scheduleCanvasSave();
}
function appendInk(e){
  if(!draft||!inkPointer)return;
  let samples=[];
  const ios=/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
  // iOS dispatches the useful samples directly; its coalesced samples can be stale.
  if(!ios&&typeof e.getCoalescedEvents==='function'){
    try{samples=e.getCoalescedEvents()}catch{}
  }
  for(const sample of [...samples,e]){
    if(!Number.isFinite(sample.clientX)||!Number.isFinite(sample.clientY))continue;
    const point=s2w(boardPos(sample)),last=draft.points[draft.points.length-1];
    if(inkPointer.type==='pen'){
      const pressure=sample.pressure>0&&sample.pressure<=1?sample.pressure:last?.pressure;
      if(Number.isFinite(pressure))point.pressure=pressure;
    }
    if(!last||last.x!==point.x||last.y!==point.y){
      // Keep the stroke within the hosted document's point limit.
      if(draft.points.length>=50000)draft.points=draft.points.filter((_,i)=>i===0||i%2===0);
      draft.points.push(point);
    }
  }
}
let canvasDocId='';  // when set, canvas edits persist into this document (edgeless mode)
let canvasSaveDirty=false,canvasSaveInFlight=null,canvasGeneration=0;

/* edgeless dedicated layout */
function applyEdgelessLayout(edgeless){
  cancelInk();cancelQuickConnect();
  if(connectorLabelEditor)connectorLabelEditor.finish(false);
  cancelConnectorDrag();
  document.getElementById('canvas').classList.toggle('edgeless-mode',!!edgeless);
  if(!edgeless)closeNoteEdit();
  resizeBoard();
}
async function exitEdgelessToPage(){
  if(!canvasDocId){activateTab('docs');if(typeof syncShellHeader==='function')syncShellHeader();return}
  if(!await closeNoteEdit()||!await flushCanvasSave())return;
  const title=canvasTitle.value.trim()||'제목 없음';
  try{
    const updated=await api('/api/docs/'+canvasDocId,{method:'PUT',headers:{'content-type':'application/json'},body:JSON.stringify({title,mode:'page',...(canvasDocBase?{base:sparseDocumentBase(canvasDocBase,[])}:{})})});
    canvasDocId='';
    applyEdgelessLayout(false);
    const ci=docsCache.findIndex(d=>d.id===updated.id);
    if(ci>=0)docsCache[ci]={...docsCache[ci],...updated};else docsCache.push(updated);
    editDocumentData(updated);
    if(typeof syncShellHeader==='function')syncShellHeader();
  }catch(e){oxToast('복귀 실패: '+e.message)}
}
function w2s(p){return{x:(p.x-cam.x)*cam.zoom,y:(p.y-cam.y)*cam.zoom}}
function s2w(p){return{x:p.x/cam.zoom+cam.x,y:p.y/cam.zoom+cam.y}}
function boardPos(e){const r=board.getBoundingClientRect();return{x:e.clientX-r.left,y:e.clientY-r.top}}
const uid=()=>Math.random().toString(36).slice(2,10)+Date.now().toString(36).slice(-4);
function normalizeEl(e){if(!e.kind)e.kind='stroke';if(!e.id)e.id=uid();return e}
function snapshot(){undoStack.push(JSON.stringify(elements));if(undoStack.length>80)undoStack.shift();redoStack=[]}
function undoCanvasOp(){if(inkPointer){cancelInk();return}if(!undoStack.length)return;redoStack.push(JSON.stringify(elements));elements=JSON.parse(undoStack.pop());selection=[];drawCanvas();scheduleCanvasSave()}
function redoCanvasOp(){if(inkPointer){cancelInk();return}if(!redoStack.length)return;undoStack.push(JSON.stringify(elements));elements=JSON.parse(redoStack.pop());selection=[];drawCanvas();scheduleCanvasSave()}
function scheduleCanvasSave(){canvasSaveDirty=true;canvasSaveStatus.textContent='Changes ready to save';window.__oxideHostNotify?.()}
function setTool(t,explicit=true){if(explicit)canvasToolChosen=true;cancelInk();cancelQuickConnect();cancelConnectorDrag();if(['move','resize','rotate','erase'].includes(dragMode))scheduleCanvasSave();if(drawing&&draft)undoStack.pop();dragMode=null;dragStart=null;marquee=null;drawing=false;draft=null;tool=t;selection=[];document.querySelectorAll('#canvasToolbar [data-tool]').forEach(b=>b.classList.toggle('active',b.dataset.tool===t));board.style.cursor=t==='pan'?'grab':t==='select'?'default':'crosshair';syncCanvasToolUI(t);drawCanvas()}
document.querySelectorAll('#canvasToolbar [data-tool]').forEach(b=>b.onclick=()=>setTool(b.dataset.tool));
function resizeBoard(){const wrap=canvasWrap;const dpr=window.devicePixelRatio||1;board.width=wrap.clientWidth*dpr;board.height=wrap.clientHeight*dpr;board.getContext('2d').setTransform(dpr,0,0,dpr,0,0);drawCanvas()}
function drawGrid(ctx,w,h){const step=32*cam.zoom;if(step<8)return;ctx.fillStyle=document.body.classList.contains('dark')?'#4b4b4b':'#dcdcd4';const ox=(-cam.x*cam.zoom)%step,oy=(-cam.y*cam.zoom)%step;for(let x=ox;x<w;x+=step)for(let y=oy;y<h;y+=step){ctx.fillRect(x,y,1.4,1.4)}}
function polygonPoints(el){const raw=window.__oxideClassicGeometry.polygonPoints(el.shape,el.w,el.h);return raw?raw.split(' ').map(p=>{const [x,y]=p.split(',').map(Number);return [x+el.x,y+el.y]}):null}
// Every pointer move repaints the board, so finished strokes must not be rebuilt.
// Point arrays are replaced when edited; only the stroke being drawn grows in place.
// Zoom changes the geometry of a single-point dot only, so pinch-zoom reuses the rest.
const inkCache=new WeakMap();
function inkRendering(el){
  const key=[el.points?.length,el.width,el.kind,el.inkStyle,el.inkScale,el.points?.length===1?cam.zoom:0].join('|'),cached=el.points&&inkCache.get(el.points);
  if(cached?.key===key)return cached.ink;
  const ink=window.__oxideClassicGeometry.pressureStrokeRendering(el,cam.zoom);
  if(el.points)inkCache.set(el.points,{key,ink});
  return ink;
}
function shapePath(ctx,el){const{x,y,w,h}=el;ctx.beginPath();const polygon=polygonPoints(el);if(polygon){polygon.forEach(([px,py],i)=>i?ctx.lineTo(px,py):ctx.moveTo(px,py));ctx.closePath()}else if(el.shape==='ellipse')ctx.ellipse(x+w/2,y+h/2,Math.abs(w/2),Math.abs(h/2),0,0,Math.PI*2);else if(el.shape==='diamond'){ctx.moveTo(x+w/2,y);ctx.lineTo(x+w,y+h/2);ctx.lineTo(x+w/2,y+h);ctx.lineTo(x,y+h/2);ctx.closePath()}else if(el.shape==='triangle'){ctx.moveTo(x+w/2,y);ctx.lineTo(x+w,y+h);ctx.lineTo(x,y+h);ctx.closePath()}else if(el.shape==='roundedRect'){if(ctx.roundRect)ctx.roundRect(x,y,w,h,Math.min(14,Math.abs(w/4),Math.abs(h/4)));else ctx.rect(x,y,w,h)}else ctx.rect(x,y,w,h)}
function drawElement(ctx,el,preview=false,exporting=false){
  normalizeEl(el);ctx.save();if(preview)ctx.globalAlpha=.7;
  if(el.rot&&(el.kind==='shape'||el.kind==='image'||el.kind==='doc'||el.kind==='frame')){const w=el.w||(el.kind==='doc'?240:0),h=el.h||(el.kind==='doc'?110:0);ctx.translate(el.x+w/2,el.y+h/2);ctx.rotate(el.rot*Math.PI/180);ctx.translate(-(el.x+w/2),-(el.y+h/2))}
  if(el.kind==='frame'){ctx.fillStyle='rgba(47,111,237,.045)';ctx.strokeStyle='#8ab0f2';ctx.lineWidth=1.5;ctx.beginPath();if(ctx.roundRect)ctx.roundRect(el.x,el.y,el.w,el.h,8);else ctx.rect(el.x,el.y,el.w,el.h);ctx.fill();ctx.stroke();ctx.fillStyle='#2f6fed';ctx.font='bold 12px sans-serif';ctx.textBaseline='bottom';ctx.fillText(el.title||'Frame',el.x+8,el.y-6);ctx.restore();return}
  if(el.kind==='doc'){const w=el.w||240,h=el.h||110;ctx.fillStyle=el.localBlocks?(el.fill||'#ffffff'):'#ffffff';ctx.strokeStyle='#d9d9d4';ctx.lineWidth=1.5;ctx.beginPath();if(ctx.roundRect)ctx.roundRect(el.x,el.y,w,h,10);else ctx.rect(el.x,el.y,w,h);ctx.fill();ctx.stroke();ctx.fillStyle='#2f6fed';ctx.font='bold 13px sans-serif';ctx.textBaseline='top';ctx.fillText('📄 '+(el.title||'문서'),el.x+12,el.y+12);ctx.fillStyle='#55554f';ctx.font='12px sans-serif';(el.excerpt||'').split('\n').slice(0,4).forEach((line,i)=>ctx.fillText(line.slice(0,40),el.x+12,el.y+34+i*16));ctx.fillStyle='#9a9a92';ctx.font='11px sans-serif';if(!exporting)ctx.fillText('더블클릭하여 편집',el.x+12,el.y+h-22);ctx.restore();return}
  if(el.kind==='stroke'||el.kind==='highlight'){const ink=inkRendering(el);if(ink.d){ctx.globalAlpha*=ink.opacity;ctx.fillStyle=ctx.strokeStyle=el.color||'#2f2f2f';ctx.lineWidth=ink.width;ctx.lineCap='round';ctx.lineJoin='round';const path=ink.path||=new Path2D(ink.d);if(ink.filled)ctx.fill(path);else ctx.stroke(path)}}
  else if(el.kind==='shape'){shapePath(ctx,el);if(el.fill){ctx.fillStyle=el.fill;ctx.fill()}ctx.strokeStyle=el.color||'#2f2f2f';ctx.lineWidth=el.width||2;ctx.stroke();
    if(el.text){const fs=el.fontSize||14;ctx.font=fs+'px sans-serif';ctx.fillStyle=el.textColor||el.color||'#2f2f2f';ctx.textAlign='center';ctx.textBaseline='middle';
      const lines=(el.text||'').split('\n');const lh=fs*1.3;const cy=el.y+el.h/2-(lines.length-1)*lh/2;
      lines.forEach((line,li)=>ctx.fillText(line,el.x+el.w/2,cy+li*lh));ctx.textAlign='left';ctx.textBaseline='alphabetic'}}
  else if(el.kind==='text'){ctx.fillStyle=el.color||'#2f2f2f';ctx.font=`${el.size||20}px sans-serif`;ctx.textBaseline='top';for(const[i,line]of(el.text||'').split('\n').entries())ctx.fillText(line,el.x,el.y+i*(el.size||20)*1.3)}
  else if(el.kind==='image'){const img=imageCache[el.url];if(img&&img.complete)ctx.drawImage(img,el.x,el.y,el.w,el.h);else{if(img===undefined){const im=new Image();im.onload=drawCanvas;im.src=el.url;imageCache[el.url]=im}ctx.strokeStyle='#ccc';ctx.strokeRect(el.x,el.y,el.w,el.h)}}
  else if(el.kind==='connector'){const g=connGeometry(el),color=el.color||'#2f2f2f';ctx.strokeStyle=color;ctx.fillStyle=color;ctx.lineWidth=el.width||2;ctx.lineCap='round';ctx.lineJoin='round';ctx.setLineDash(el.lineStyle==='dashed'?[8,6]:[]);ctx.stroke(new Path2D(g.d));ctx.setLineDash([]);
    for(const marker of g.markers){const path=new Path2D(marker.d);if(marker.filled)ctx.fill(path);else ctx.stroke(path)}
    if(el.label){const b=connectorLabelBounds(el,g);ctx.font='12px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='rgba(255,255,255,.85)';ctx.fillRect(b.x,b.y,b.w,b.h);ctx.fillStyle=color;ctx.fillText(el.label,b.x+b.w/2,b.y+b.h/2);ctx.textAlign='left'}}
  ctx.restore()
}
function connectorCenter(el){const b=elBBox(el);return{x:b.x+b.w/2,y:b.y+b.h/2}}
function connectorBoundary(el,toward){
  const center=connectorCenter(el);
  if(!['shape','image','doc','frame'].includes(el.kind))return clipToBox(elBBox(el),center,toward);
  const w=el.w||(el.kind==='doc'?240:0),h=el.h||(el.kind==='doc'?110:0),local=rotPoint(toward.x,toward.y,center.x,center.y,el.rot||0),dx=local.x-center.x,dy=local.y-center.y;
  if(!dx&&!dy||!w||!h)return center;
  let t;
  if(el.kind==='shape'&&el.shape==='ellipse')t=1/Math.hypot(dx/(w/2),dy/(h/2));
  else{
    const points=el.kind==='shape'&&polygonPoints(el)?polygonPoints(el).map(([x,y])=>[x-center.x,y-center.y]):el.kind==='shape'&&el.shape==='diamond'?[[0,-h/2],[w/2,0],[0,h/2],[-w/2,0]]:el.kind==='shape'&&el.shape==='triangle'?[[0,-h/2],[w/2,h/2],[-w/2,h/2]]:[[-w/2,-h/2],[w/2,-h/2],[w/2,h/2],[-w/2,h/2]];
    t=Infinity;for(let i=0;i<points.length;i++){const [ax,ay]=points[i],[bx,by]=points[(i+1)%points.length],ex=bx-ax,ey=by-ay,den=dx*ey-dy*ex;if(Math.abs(den)<1e-12)continue;const ray=(ax*ey-ay*ex)/den,edge=(ax*dy-ay*dx)/den;if(ray>=0&&edge>=0&&edge<=1)t=Math.min(t,ray)}
  }
  if(!Number.isFinite(t))return center;
  return rotPoint(center.x+dx*t,center.y+dy*t,center.x,center.y,-(el.rot||0));
}
// Store attachment direction in the target's local coordinates so it survives transforms.
function connectorAnchorFromPoint(target,point){
  const c=connectorCenter(target),box=elBBox(target),w=box.w||1,h=box.h||1,p=rotPoint(point.x,point.y,c.x,c.y,target.rot||0);
  return {x:(p.x-c.x)/w,y:(p.y-c.y)/h};
}
function connectorAnchorToward(target,anchor,fallback){
  if(!anchor||!Number.isFinite(anchor.x)||!Number.isFinite(anchor.y)||(!anchor.x&&!anchor.y))return fallback;
  const c=connectorCenter(target),box=elBBox(target),w=box.w||1,h=box.h||1;
  return rotPoint(c.x+anchor.x*w,c.y+anchor.y*h,c.x,c.y,-(target.rot||0));
}
function connectorTargetAt(point,excludedId){
  const tol=8/cam.zoom;
  for(let i=elements.length-1;i>=0;i--){const el=elements[i];if(!['shape','image','doc','frame','text'].includes(el.kind))continue;
    const box=elBBox(el),w=box.w,h=box.h,c=connectorCenter(el),p=rotPoint(point.x,point.y,c.x,c.y,el.rot||0);
    if(p.x>=el.x-tol&&p.x<=el.x+w+tol&&p.y>=el.y-tol&&p.y<=el.y+h+tol)return el.id===excludedId?null:el;
  }return null;
}
function connectorHandleAt(sp){
  const el=selection.length===1&&elements[selection[0]];if(!el||el.locked||el.kind!=='connector')return null;
  const ends=connEnds(el),a=w2s({x:ends.x1,y:ends.y1}),b=w2s({x:ends.x2,y:ends.y2});
  if(Math.hypot(sp.x-a.x,sp.y-a.y)<=10)return 'start';if(Math.hypot(sp.x-b.x,sp.y-b.y)<=10)return 'end';return null;
}
function cancelConnectorDrag(){
  if(!['connector-end','connector-label'].includes(dragMode))return false;
  const pointerId=dragStart.pointerId;
  dragMode=null;dragStart=null;board.style.cursor='default';
  if(board.hasPointerCapture(pointerId))board.releasePointerCapture(pointerId);
  drawCanvas();return true;
}
function previewConnectorEndpoint(sp){
  const state=dragStart;
  if(!state.moved&&Math.hypot(sp.x-state.sp.x,sp.y-state.sp.y)<3)return;
  const el=state.preview,which=state.endpoint,other=which==='start'?'end':'start';
  const ends=connEnds(state.original),wp=s2w(sp);
  if(!state.moved&&!el.legacyGeometry&&el[other+'Id']&&!el[other+'Anchor']){
    const target=elements.find(x=>x.id===el[other+'Id']);
    if(target)el[other+'Anchor']=connectorAnchorFromPoint(target,other==='start'?{x:ends.x1,y:ends.y1}:{x:ends.x2,y:ends.y2});
  }
  state.moved=true;
  const target=connectorTargetAt(wp,el[other+'Id']);
  state.target=target;
  const n=which==='start'?'1':'2';el['x'+n]=wp.x;el['y'+n]=wp.y;
  if(target){
    const c=connectorCenter(target);
    let point=wp;
    if(Math.hypot(wp.x-c.x,wp.y-c.y)<1/cam.zoom){
      point=which==='start'?{x:ends.x1,y:ends.y1}:{x:ends.x2,y:ends.y2};
      if(Math.hypot(point.x-c.x,point.y-c.y)<1e-6)point={x:c.x+1,y:c.y};
    }
    el[which+'Id']=target.id;el[which+'Anchor']=connectorAnchorFromPoint(target,point);
  }else{delete el[which+'Id'];delete el[which+'Anchor']}
}
function commitConnectorEndpoint(){
  const state=dragStart,el=elements.find(item=>item.id===state.id&&item.kind==='connector');
  if(!state.moved||!el||state.generation!==canvasGeneration)return false;
  const keys=['x1','y1','x2','y2','startId','endId','startAnchor','endAnchor'];
  // Do not overwrite a connector independently changed while the pointer was held.
  if(keys.some(key=>JSON.stringify(el[key])!==JSON.stringify(state.original[key])))return false;
  const before=connEnds(el),after=connEnds(state.preview),which=state.endpoint,n=which==='start'?'1':'2';
  if(el[which+'Id']===state.preview[which+'Id']&&Math.hypot(before['x'+n]-after['x'+n],before['y'+n]-after['y'+n])<1e-6)return false;
  snapshot();
  for(const key of keys){if(Object.hasOwn(state.preview,key))el[key]=state.preview[key];else delete el[key]}
  scheduleCanvasSave();return true;
}
// Convert renderer elements back to the geometry model used by Classic. Its
// attachment math uses raw shape bounds while its obstacle bounds include rotation.
function classicConnectorGeometry(el){
  const shapes=elements.map(item=>({id:item.id,type:item.kind==='connector'?'arrow':item.kind==='shape'?item.shape:item.kind==='doc'?'note':item.kind,x:item.kind==='connector'?item.x1:(item.x||0),y:item.kind==='connector'?item.y1:(item.y||0),w:item.kind==='connector'?item.x2-item.x1:(item.w||0),h:item.kind==='connector'?item.y2-item.y1:(item.h||0),rotation:(item.rot||0)*Math.PI/180}));
  const arrow={id:el.id,type:'arrow',x:el.x1,y:el.y1,w:el.x2-el.x1,h:el.y2-el.y1,fromId:el.startId,toId:el.endId,routing:el.connStyle==='elbow'?'orthogonal':el.connStyle,bend:el.bend,orthogonalVariant:el.orthogonalVariant,orthogonalWaypoints:el.orthogonalWaypoints};
  return window.__oxideClassicGeometry.arrowGeometry(arrow,new Map(shapes.map(item=>[item.id,item])),shapes);
}
function connEnds(el){
  const t1=el.startId&&elements.find(e=>e.id===el.startId),t2=el.endId&&elements.find(e=>e.id===el.endId);
  const c1=t1?connectorCenter(t1):{x:el.x1,y:el.y1},c2=t2?connectorCenter(t2):{x:el.x2,y:el.y2};
  const legacy=el.legacyGeometry?classicConnectorGeometry(el):null;
  const p1=legacy&&!el.startAnchor?legacy.start:t1?connectorBoundary(t1,connectorAnchorToward(t1,el.startAnchor,c2)):c1;
  const p2=legacy&&!el.endAnchor?legacy.end:t2?connectorBoundary(t2,connectorAnchorToward(t2,el.endAnchor,c1)):c2;
  return{x1:p1.x,y1:p1.y,x2:p2.x,y2:p2.y};
}
function finiteNumber(value,fallback=0){const n=Number(value);return Number.isFinite(n)?n:fallback}
function connectorDecoration(el,end){
  const value=el[end+'Decoration'];
  if(['none','arrow','triangle','circle','diamond'].includes(value))return value;
  return end==='start'?'none':el.arrowHead==='none'?'none':el.arrowHead==='filled'?'triangle':'arrow';
}
function connectorMarker(style,x,y,tx,ty,width){
  if(style==='none')return null;
  const length=Math.hypot(tx,ty)||1,ux=tx/length,uy=ty/length,nx=-uy,ny=ux,L=10+width,half=L*.44;
  const point=(back,side)=>[x-ux*back+nx*side,y-uy*back+ny*side];
  const a=point(L,half),b=point(L,-half),center=point(L/2,0);
  let d;
  if(style==='circle'){const r=L/2;d=`M ${center[0]+r} ${center[1]} A ${r} ${r} 0 1 0 ${center[0]-r} ${center[1]} A ${r} ${r} 0 1 0 ${center[0]+r} ${center[1]} Z`}
  else if(style==='diamond'){const left=point(L/2,half),right=point(L/2,-half),back=point(L,0);d=`M ${x} ${y} L ${left[0]} ${left[1]} L ${back[0]} ${back[1]} L ${right[0]} ${right[1]} Z`}
  else d=`M ${a[0]} ${a[1]} L ${x} ${y} L ${b[0]} ${b[1]}`+(style==='triangle'?' Z':'');
  // A conservative square around each marker covers rotated shapes and their stroke.
  return{d,filled:style!=='arrow',bounds:[x-L,y-L,x+L,y+L]};
}
function connGeometry(el){
  const ends=connEnds(el),x1=finiteNumber(ends.x1),y1=finiteNumber(ends.y1),x2=finiteNumber(ends.x2),y2=finiteNumber(ends.y2),dx=x2-x1,dy=y2-y1,len=Math.hypot(dx,dy);
  let d=`M ${x1} ${y1}`,tx=dx,ty=dy,sx=-dx,sy=-dy;
  let samplePath=()=>[{x:x1,y:y1},{x:x2,y:y2}];
  const xs=[x1,x2],ys=[y1,y2];
  const legacy=el.legacyGeometry?classicConnectorGeometry(el):null,style=legacy?legacy.routing:el.connStyle;
  if(style==='curved'){
    const bend=Number.isFinite(el.bend)?el.bend:el.legacyGeometry?0:Math.min(60,len*.25),nx=len?-dy/len*bend:0,ny=len?dx/len*bend:0;
    const c1x=x1+dx/3+nx*2/3,c1y=y1+dy/3+ny*2/3,c2x=x1+2*dx/3+nx*2/3,c2y=y1+2*dy/3+ny*2/3;
    d+=` C ${c1x} ${c1y} ${c2x} ${c2y} ${x2} ${y2}`;
    samplePath=()=>{const samples=[{x:x1,y:y1}];for(let i=1;i<=80;i++){const t=i/80,u=1-t;samples.push({x:u*u*u*x1+3*u*u*t*c1x+3*u*t*t*c2x+t*t*t*x2,y:u*u*u*y1+3*u*u*t*c1y+3*u*t*t*c2y+t*t*t*y2})}return samples};
    xs.push(c1x,c2x);ys.push(c1y,c2y);tx=x2-c2x;ty=y2-c2y;sx=x1-c1x;sy=y1-c1y;
  }else if((style==='elbow'||style==='orthogonal')&&(dx||dy)){
    const routePoint=(x,y,id)=>{const target=id&&elements.find(item=>item.id===id);if(!target)return{x,y};const b=elBBox(target),dist=[['w',Math.abs(x-b.x)],['e',Math.abs(x-b.x-b.w)],['n',Math.abs(y-b.y)],['s',Math.abs(y-b.y-b.h)]];dist.sort((a,b)=>a[1]-b[1]);return{x,y,side:dist[0][0]}};
    const obstacles=elements.filter(item=>item.id!==el.id&&item.id!==el.startId&&item.id!==el.endId&&!['connector','frame'].includes(item.kind)).map(item=>{const b=elBBox(item);return{minX:b.x-12,minY:b.y-12,maxX:b.x+b.w+12,maxY:b.y+b.h+12}}).filter(b=>b.maxX>b.minX&&b.maxY>b.minY);
    const points=legacy&&!el.startAnchor&&!el.endAnchor?legacy.pathPoints:window.__oxideClassicGeometry.orthogonalPathPoints(routePoint(x1,y1,el.startId),routePoint(x2,y2,el.endId),obstacles,el.orthogonalVariant,el.orthogonalWaypoints);
    for(const p of points.slice(1)){d+=` L ${p.x} ${p.y}`;xs.push(p.x);ys.push(p.y)}
    samplePath=()=>points;const first=points[1]||points[0],last=points[points.length-2]||points[0];sx=x1-first.x;sy=y1-first.y;tx=x2-last.x;ty=y2-last.y;
  }else d+=` L ${x2} ${y2}`;
  if(!tx&&!ty){tx=dx||1;ty=dy}if(!sx&&!sy){sx=-dx||-1;sy=-dy}
  const markers=[connectorMarker(connectorDecoration(el,'start'),x1,y1,sx,sy,el.width||2),connectorMarker(connectorDecoration(el,'end'),x2,y2,tx,ty,el.width||2)].filter(Boolean);
  for(const marker of markers){xs.push(marker.bounds[0],marker.bounds[2]);ys.push(marker.bounds[1],marker.bounds[3])}
  let samples;return{d,markers,xs,ys,get samples(){return samples||(samples=samplePath())}};
}
// The polyline follows the same cubic and rounded quadratic curves as the visible path.
// Arc-length fractions remain stable as the connector is rerouted or its targets move.
function connectorPathLocation(g,offset,point){
  const lengths=[];let total=0;
  for(let i=1;i<g.samples.length;i++){const a=g.samples[i-1],b=g.samples[i],length=Math.hypot(b.x-a.x,b.y-a.y);lengths.push(length);total+=length}
  if(!total)return point?0:g.samples[0];
  if(point){let best=Infinity,along=0,walked=0;
    for(let i=0;i<lengths.length;i++){const a=g.samples[i],b=g.samples[i+1],length=lengths[i],dx=b.x-a.x,dy=b.y-a.y,t=length?Math.max(0,Math.min(1,((point.x-a.x)*dx+(point.y-a.y)*dy)/(length*length))):0,x=a.x+t*dx,y=a.y+t*dy,d=(point.x-x)**2+(point.y-y)**2;if(d<best){best=d;along=walked+t*length}walked+=length}return along/total;
  }
  let remaining=Math.max(0,Math.min(1,Number.isFinite(offset)?offset:.5))*total;
  for(let i=0;i<lengths.length;i++){if(remaining<=lengths[i]||i===lengths.length-1){const a=g.samples[i],b=g.samples[i+1],t=lengths[i]?remaining/lengths[i]:0;return{x:a.x+(b.x-a.x)*t,y:a.y+(b.y-a.y)*t}}remaining-=lengths[i]}
}
function connectorLabelBounds(el,g=connGeometry(el)){
  const p=connectorPathLocation(g,el.labelOffset),ctx=board.getContext('2d');ctx.save();ctx.font='12px sans-serif';const width=ctx.measureText(el.label||'').width+6;ctx.restore();return{x:p.x-width/2,y:p.y-7.5,w:width,h:15};
}
function hitConnectorLabel(el,x,y,tol=0){if(!el.label)return false;const b=connectorLabelBounds(el);return x>=b.x-tol&&x<=b.x+b.w+tol&&y>=b.y-tol&&y<=b.y+b.h+tol}
function connBBox(el){
  const g=connGeometry(el),pad=(el.width||2)/2;let minx=Math.min(...g.xs)-pad,maxx=Math.max(...g.xs)+pad,miny=Math.min(...g.ys)-pad,maxy=Math.max(...g.ys)+pad;
  if(el.label){const b=connectorLabelBounds(el,g);minx=Math.min(minx,b.x);maxx=Math.max(maxx,b.x+b.w);miny=Math.min(miny,b.y);maxy=Math.max(maxy,b.y+b.h)}
  return{x:minx,y:miny,w:maxx-minx,h:maxy-miny};
}
function hitConnector(el,x,y,tol){
  const g=connGeometry(el),ctx=board.getContext('2d');ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.lineWidth=(el.width||2)+2*tol;ctx.lineCap='round';ctx.lineJoin='round';ctx.setLineDash([]);
  const hit=ctx.isPointInStroke(new Path2D(g.d),x,y)||g.markers.some(marker=>ctx.isPointInStroke(new Path2D(marker.d),x,y)||(marker.filled&&ctx.isPointInPath(new Path2D(marker.d),x,y)));
  ctx.restore();if(hit)return true;
  if(el.label)return hitConnectorLabel(el,x,y,tol)
  return false;
}
function clipToBox(b,from,toward){const dx=toward.x-from.x,dy=toward.y-from.y;if(!dx&&!dy)return{x:from.x,y:from.y};
  let t=Infinity;const edges=[[b.x,'x',dx],[b.x+b.w,'x',dx],[b.y,'y',dy],[b.y+b.h,'y',dy]];
  for(const[pos,axis,d]of edges){if(!d)continue;const tt=(pos-(axis==='x'?from.x:from.y))/d;if(tt>0&&tt<t)t=tt}
  if(!isFinite(t))return{x:from.x,y:from.y};
  return{x:from.x+dx*t,y:from.y+dy*t}}
function rotPoint(px,py,cx,cy,deg){const a=-deg*Math.PI/180,c=Math.cos(a),sn=Math.sin(a);const dx=px-cx,dy=py-cy;return{x:cx+dx*c-dy*sn,y:cy+dx*sn+dy*c}}
function elBBox(el){normalizeEl(el);if(el.kind==='stroke'||el.kind==='highlight'){const xs=el.points.map(p=>p.x),ys=el.points.map(p=>p.y);return{x:Math.min(...xs),y:Math.min(...ys),w:Math.max(...xs)-Math.min(...xs),h:Math.max(...ys)-Math.min(...ys)}}if(el.kind==='shape'||el.kind==='image'||el.kind==='doc'||el.kind==='frame'){const w=el.w||(el.kind==='doc'?240:0),h=el.h||(el.kind==='doc'?110:0);if(el.rot){const cx=el.x+w/2,cy=el.y+h/2;const cs=[[el.x,el.y],[el.x+w,el.y],[el.x,el.y+h],[el.x+w,el.y+h]].map(([px,py])=>{const a=el.rot*Math.PI/180,c=Math.cos(a),sn=Math.sin(a);const dx=px-cx,dy=py-cy;return{x:cx+dx*c-dy*sn,y:cy+dx*sn+dy*c}});const xs=cs.map(p=>p.x),ys=cs.map(p=>p.y);return{x:Math.min(...xs),y:Math.min(...ys),w:Math.max(...xs)-Math.min(...xs),h:Math.max(...ys)-Math.min(...ys)}}return{x:el.x,y:el.y,w,h}}
if(el.kind==='connector')return connBBox(el);if(el.kind==='text'){const lines=(el.text||'').split('\n');const w=Math.max(...lines.map(l=>l.length))*(el.size||20)*.62;return{x:el.x,y:el.y,w:Math.max(w,20),h:lines.length*(el.size||20)*1.3}}return{x:0,y:0,w:0,h:0}}
function distSeg(px,py,x1,y1,x2,y2){const dx=x2-x1,dy=y2-y1,L=dx*dx+dy*dy;if(!L)return Math.hypot(px-x1,py-y1);let t=((px-x1)*dx+(py-y1)*dy)/L;t=Math.max(0,Math.min(1,t));return Math.hypot(px-(x1+t*dx),py-(y1+t*dy))}
function hitTestExcept(wx,wy,except){const saved=elements;try{elements=saved.filter(e=>e!==except);const i=hitTest(wx,wy);return i<0?-1:saved.indexOf(elements[i])}finally{elements=saved}}
function hitTest(wx,wy){const order=elements.map((_,i)=>i).reverse();order.sort((a,b)=>(elements[a].kind==='frame')-(elements[b].kind==='frame'));for(const i of order){const el=normalizeEl(elements[i]);const tol=5/cam.zoom;if(el.kind==='stroke'||el.kind==='highlight'){const ink=inkRendering(el),ctx=board.getContext('2d');if(ink.d){ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.lineWidth=(ink.filled?0:ink.width)+2*tol;ctx.lineCap='round';ctx.lineJoin='round';const path=new Path2D(ink.d),hit=(ink.filled&&ctx.isPointInPath(path,wx,wy))||ctx.isPointInStroke(path,wx,wy);ctx.restore();if(hit)return i}}else if(el.kind==='connector'){if(hitConnector(el,wx,wy,tol))return i}else{const b=elBBox(el);let px=wx,py=wy;if(el.rot){const raw={x:el.x,y:el.y,w:el.w||(el.kind==='doc'?240:0),h:el.h||(el.kind==='doc'?110:0)};const rp=rotPoint(wx,wy,raw.x+raw.w/2,raw.y+raw.h/2,el.rot);px=rp.x;py=rp.y;if(el.rot&&el.kind!=='shape'&&['image','doc','frame'].includes(el.kind)){if(px>=raw.x-tol&&px<=raw.x+raw.w+tol&&py>=raw.y-tol&&py<=raw.y+raw.h+tol)return i;continue}}if(el.kind==='shape'){const ctx=board.getContext('2d');ctx.save();ctx.setTransform(1,0,0,1,0,0);shapePath(ctx,el);ctx.lineWidth=(el.width||2)+2*tol;const hit=ctx.isPointInPath(px,py)||ctx.isPointInStroke(px,py);ctx.restore();if(hit)return i}else if(px>=b.x-tol&&px<=b.x+b.w+tol&&py>=b.y-tol&&py<=b.y+b.h+tol)return i}}return -1}
function drawSelection(ctx){ctx.save();const dpr=window.devicePixelRatio||1;ctx.setTransform(dpr,0,0,dpr,0,0);ctx.strokeStyle='#2f6fed';ctx.lineWidth=1.5;
  for(const idx of selection){const current=elements[idx],el=['connector-end','connector-label'].includes(dragMode)&&current?.id===dragStart.id?dragStart.preview:current;if(!el)continue;const b=elBBox(el);const tl=w2s(b);ctx.setLineDash([4,3]);ctx.strokeRect(tl.x-4,tl.y-4,b.w*cam.zoom+8,b.h*cam.zoom+8);ctx.setLineDash([]);
    if(selection.length===1&&el.kind==='connector'){const ends=connEnds(el);for(const p of [{x:ends.x1,y:ends.y1},{x:ends.x2,y:ends.y2}]){const h=w2s(p);ctx.beginPath();ctx.arc(h.x,h.y,6,0,Math.PI*2);ctx.fillStyle='#fff';ctx.fill();ctx.strokeStyle='#2f6fed';ctx.lineWidth=2;ctx.stroke()}}
    if(selection.length===1&&['shape','image','doc','frame'].includes(el.kind)){for(const[cx,cy]of[[tl.x-4,tl.y-4],[tl.x+b.w*cam.zoom+4,tl.y-4],[tl.x-4,tl.y+b.h*cam.zoom+4],[tl.x+b.w*cam.zoom+4,tl.y+b.h*cam.zoom+4]]){ctx.fillStyle='#fff';ctx.fillRect(cx-4,cy-4,8,8);ctx.strokeRect(cx-4,cy-4,8,8)}const rx=tl.x+b.w*cam.zoom/2,ry=tl.y-24;ctx.beginPath();ctx.arc(rx,ry,5,0,7);ctx.fillStyle='#2f6fed';ctx.fill();ctx.strokeRect(rx-1,ry+5,0,10);ctx.beginPath();ctx.moveTo(rx,ry+5);ctx.lineTo(rx,tl.y-4);ctx.stroke()}}
  if(dragMode==='connector-end'&&dragStart?.target){const b=elBBox(dragStart.target),p=w2s(b);ctx.strokeStyle='#2f6fed';ctx.lineWidth=2;ctx.setLineDash([5,3]);ctx.strokeRect(p.x-4,p.y-4,b.w*cam.zoom+8,b.h*cam.zoom+8);ctx.setLineDash([])}
  if(marquee){const a=w2s({x:Math.min(marquee.x1,marquee.x2),y:Math.min(marquee.y1,marquee.y2)});const w=Math.abs(marquee.x2-marquee.x1)*cam.zoom,h=Math.abs(marquee.y2-marquee.y1)*cam.zoom;ctx.fillStyle='rgba(47,111,237,.08)';ctx.fillRect(a.x,a.y,w,h);ctx.strokeStyle='#2f6fed';ctx.setLineDash([]);ctx.strokeRect(a.x,a.y,w,h)}
  ctx.restore()}
function drawCanvas(){const ctx=board.getContext('2d');const w=board.clientWidth,h=board.clientHeight;ctx.save();ctx.setTransform(window.devicePixelRatio||1,0,0,window.devicePixelRatio||1,0,0);ctx.fillStyle=document.body.classList.contains('dark')?'#1e1e1e':'#ffffff';ctx.fillRect(0,0,w,h);drawGrid(ctx,w,h);ctx.translate(-cam.x*cam.zoom,-cam.y*cam.zoom);ctx.scale(cam.zoom,cam.zoom);for(const el of elements.filter(e=>e.kind==='frame'))drawElement(ctx,el);for(const el of elements.filter(e=>e.kind!=='frame'))drawElement(ctx,['connector-end','connector-label'].includes(dragMode)&&el.id===dragStart.id?dragStart.preview:el);if(draft)drawElement(ctx,draft,!inkPointer);drawQuickPreview(ctx);ctx.restore();const ctx2=board.getContext('2d');drawSelection(ctx2);zoomLabel.textContent=Math.round(cam.zoom*100)+'%';positionNoteOverlay();positionConnectorLabelEditor();updatePropBar();positionQuickConnect()}
// Quick-connect stays transient until both endpoints can be committed together.
let quickConnect = null, quickLayer = null;
const quickDirections = { top: [0, -1], right: [1, 0], bottom: [0, 1], left: [-1, 0] };

function cancelQuickConnect() {
  quickConnect = null;
  quickLayer?.querySelector('.quick-chooser')?.remove();
}
function quickValid(state) {
  return state && state.generation === canvasGeneration &&
    state.workspace === activeWorkspaceId && state.doc === canvasDocId &&
    state.canvas === canvasId.value &&
    elements.some(el => el.id === state.source && (el.kind === 'shape' || el.kind === 'doc'));
}
function quickCommit(state, target) {
  if (!quickValid(state) || !target || target.id === state.source) return;
  const source = elements.find(el => el.id === state.source);
  const a = connectorCenter(source), b = connectorCenter(target);
  const [dx, dy] = quickDirections[state.direction];
  const sb = elBBox(source), tb = elBBox(target);
  const startPoint = { x: a.x + dx * sb.w / 2, y: a.y + dy * sb.h / 2 };
  let endPoint = state.drop || a;
  if (Math.hypot(endPoint.x - b.x, endPoint.y - b.y) < 1e-6) {
    endPoint = { x: b.x - dx * tb.w, y: b.y - dy * tb.h };
  }
  const connector = {
    kind: 'connector', id: uid(), x1: a.x, y1: a.y, x2: b.x, y2: b.y,
    startId: source.id, endId: target.id,
    startAnchor: connectorAnchorFromPoint(source, startPoint),
    endAnchor: connectorAnchorFromPoint(target, endPoint),
    color: source.color || '#2f2f2f', width: source.width || 2,
    connStyle: connectorCreationStyle, arrowHead: 'open', lineStyle: 'solid'
  };
  snapshot();
  if (!elements.includes(target)) elements.push(target);
  elements.push(connector);
  selection = [elements.indexOf(target)];
  cancelQuickConnect();
  drawCanvas();
  scheduleCanvasSave();
}
function quickNewShape(state, kind, click) {
  if (!quickValid(state)) return cancelQuickConnect();
  const source = elements.find(el => el.id === state.source);
  const [dx, dy] = quickDirections[state.direction];
  const shape = {
    kind: 'shape', id: uid(), shape: kind, x: source.x, y: source.y,
    w: source.w, h: source.h, color: source.color, fill: source.fill,
    width: source.width, rot: source.rot || 0
  };
  if (click) {
    shape.x += dx * (source.w + 100);
    shape.y += dy * (source.h + 100);
    state.drop = { x: shape.x + shape.w / 2 - dx * shape.w / 2,
      y: shape.y + shape.h / 2 - dy * shape.h / 2 };
  } else {
    shape.x = state.drop.x - shape.w / 2 + dx * shape.w / 2;
    shape.y = state.drop.y - shape.h / 2 + dy * shape.h / 2;
  }
  quickCommit(state, shape);
}
function quickNewObject(state, kind, click=false, same=false) {
  if (!quickValid(state)) return cancelQuickConnect();
  const source = elements.find(el => el.id === state.source);
  const [dx, dy] = quickDirections[state.direction];
  const sizes = {text:[20,26], note:[280,160], frame:[400,260]};
  let [w, h] = sizes[kind];
  if (kind === 'note' && (click || same)) {
    w = source.w || 240;
    h = source.h || 110;
  }
  if (click) {
    const box = elBBox(source);
    state.drop = {x:box.x+box.w/2+dx*(box.w/2+100), y:box.y+box.h/2+dy*(box.h/2+100)};
  }
  const x = state.drop.x-w/2+dx*w/2, y = state.drop.y-h/2+dy*h/2;
  let target;
  if (kind === 'text') {
    target = {kind:'text', id:uid(), x, y, text:'', size:20, color:penColor.value};
  } else if (kind === 'note') {
    target = {kind:'doc', id:uid(), x, y, w, h, title:'노트', excerpt:'',
      fill:source.localBlocks ? source.fill || '#ffffff' : '#ffffff',
      localBlocks:[{type:'paragraph', text:'', html:'', checked:false, indent:0}]};
    if (same && source.rot) target.rot = source.rot;
  } else {
    target = {kind:'frame', id:uid(), x, y, w, h, title:'Frame'};
  }
  quickCommit(state, target);
  if (!elements.includes(target)) return;
  if (kind === 'text') openTextOverlay(w2s({x,y}), {x,y}, elements.indexOf(target));
  else if (kind === 'note') openNoteEdit(elements.indexOf(target));
  else editFrameTitle(target);
}
function quickNewSame(state) {
  if (!quickValid(state)) return cancelQuickConnect();
  const source = elements.find(el => el.id === state.source);
  if (source.kind === 'doc') quickNewObject(state, 'note', false, true);
  else quickNewShape(state, source.shape, false);
}
function quickShowChooser(state) {
  const chooser = document.createElement('div');
  chooser.className = 'quick-chooser';
  chooser.setAttribute('role', 'group');
  chooser.setAttribute('aria-label', '연결할 도형');
  const kinds = [
    ['rect', '사각형', '□'], ['roundedRect', '둥근 사각형', '▢'],
    ['ellipse', '타원', '○'], ['diamond', '다이아몬드', '◇'],
    ['triangle', '삼각형', '△']
  ];
  for (const [kind, label, symbol] of kinds) {
    const button = document.createElement('button');
    button.type = 'button';
    button.dataset.quickShape = kind;
    button.title = label;
    button.setAttribute('aria-label', label);
    button.textContent = symbol;
    button.addEventListener('click', () => quickNewShape(state, kind, false));
    chooser.appendChild(button);
  }
  for (const [kind,label] of [['text','텍스트'],['note','노트'],['frame','프레임']]) {
    const button=document.createElement('button'); button.type='button'; button.dataset.quickObject=kind;
    button.title=label; button.setAttribute('aria-label',label); button.textContent=label;
    button.addEventListener('click',()=>quickNewObject(state,kind)); chooser.appendChild(button);
  }
  const same = document.createElement('button');
  same.type = 'button';
  same.dataset.quickSame = '';
  same.title = '같은 객체 추가';
  same.setAttribute('aria-label', '같은 객체 추가');
  same.textContent = '같은 객체';
  same.addEventListener('click', () => quickNewSame(state));
  chooser.appendChild(same);
  quickLayer.appendChild(chooser);
}
function quickState(source, direction) {
  return { source: source.id, direction, generation: canvasGeneration,
    workspace: activeWorkspaceId, doc: canvasDocId, canvas: canvasId.value };
}
function makeQuickButton(direction, label, symbol) {
  const button = document.createElement('button');
  button.type = 'button';
  button.dataset.quickConnect = direction;
  button.className = 'quick-connect-arrow';
  button.setAttribute('aria-label', label + '에 연결');
  button.title = label + '에 연결';
  button.textContent = symbol;
  button.addEventListener('pointerdown', event => {
    if (event.button !== 0) return;
    event.preventDefault();
    event.stopPropagation();
    cancelQuickConnect();
    const source = selection.length === 1 && elements[selection[0]];
    if (!source || !['shape','doc'].includes(source.kind)) return;
    quickConnect = { ...quickState(source, direction),
      start: { x: event.clientX, y: event.clientY },
      drop: s2w(boardPos(event)), moved: false, pointerId: event.pointerId };
    button.setPointerCapture(event.pointerId);
    drawCanvas();
  });
  button.addEventListener('pointermove', event => {
    const state = quickConnect;
    if (!state || state.pointerId !== event.pointerId || state.pending) return;
    if (Math.hypot(event.clientX - state.start.x, event.clientY - state.start.y) >= 4) state.moved = true;
    if (state.moved) {
      state.drop = s2w(boardPos(event));
      drawCanvas();
    }
  });
  button.addEventListener('pointerup', event => {
    const state = quickConnect;
    if (!state || state.pointerId !== event.pointerId || state.pending) return;
    event.stopPropagation();
    const rect = board.getBoundingClientRect();
    const inside = event.clientX >= rect.left && event.clientX <= rect.right &&
      event.clientY >= rect.top && event.clientY <= rect.bottom;
    if (!quickValid(state) || !inside) {
      cancelQuickConnect();
      drawCanvas();
      return;
    }
    if (!state.moved) {
      const source=elements.find(el=>el.id===state.source);
      if(source.kind==='doc')quickNewObject(state,'note',true);else quickNewShape(state,source.shape,true);
      return;
    }
    state.drop = s2w(boardPos(event));
    const target = connectorTargetAt(state.drop, state.source);
    if (target) {
      quickCommit(state, target);
    } else {
      state.pending = true;
      state.pointerId = null;
      quickShowChooser(state);
      drawCanvas();
    }
  });
  function cancelCaptured(event) {
    if (quickConnect && !quickConnect.pending && quickConnect.pointerId === event.pointerId) {
      cancelQuickConnect();
      drawCanvas();
    }
  }
  button.addEventListener('pointercancel', cancelCaptured);
  button.addEventListener('lostpointercapture', cancelCaptured);
  button.addEventListener('click', event => {
    event.preventDefault();
    event.stopPropagation();
    if (event.detail !== 0) return;
    const source = selection.length === 1 && elements[selection[0]];
    if (source?.kind==='doc') quickNewObject(quickState(source,direction),'note',true);
    else if (source?.kind==='shape') quickNewShape(quickState(source,direction),source.shape,true);
  });
  return button;
}
function positionQuickConnect() {
  if (!quickLayer) {
    quickLayer = document.createElement('div');
    quickLayer.className = 'quick-connect-layer';
    canvasWrap.appendChild(quickLayer);
    for (const [direction, label, symbol] of [
      ['top', '위', '↑'], ['right', '오른쪽', '→'],
      ['bottom', '아래', '↓'], ['left', '왼쪽', '←']
    ]) quickLayer.appendChild(makeQuickButton(direction, label, symbol));
  }
  if (quickConnect && !quickValid(quickConnect)) cancelQuickConnect();
  const chooser = quickLayer.querySelector('.quick-chooser');
  if (chooser && quickConnect?.pending) {
    const point = w2s(quickConnect.drop);
    chooser.style.left = Math.max(4, Math.min(board.clientWidth - chooser.offsetWidth - 4, point.x + 12)) + 'px';
    chooser.style.top = Math.max(4, Math.min(board.clientHeight - chooser.offsetHeight - 4, point.y + 12)) + 'px';
  }
  const el = selection.length === 1 && elements[selection[0]];
  const show = tool === 'select' && ['shape','doc'].includes(el?.kind) && !quickConnect?.pending && !textOpen;
  const bounds = show ? elBBox(el) : null, point = bounds && w2s(bounds);
  for (const button of quickLayer.querySelectorAll('.quick-connect-arrow')) {
    button.hidden = !show;
    if (!show) continue;
    const direction = button.dataset.quickConnect;
    const x = direction === 'left' ? point.x - 20 : direction === 'right' ? point.x + bounds.w * cam.zoom + 20 : point.x + bounds.w * cam.zoom / 2;
    const y = direction === 'top' ? point.y - 44 : direction === 'bottom' ? point.y + bounds.h * cam.zoom + 20 : point.y + bounds.h * cam.zoom / 2;
    button.style.left = x + 'px';
    button.style.top = y + 'px';
  }
}
function drawQuickPreview(ctx) {
  if (!quickConnect?.moved || !quickValid(quickConnect)) return;
  const source = elements.find(el => el.id === quickConnect.source);
  const center = connectorCenter(source), [dx, dy] = quickDirections[quickConnect.direction];
  drawElement(ctx, {
    kind: 'connector', x1: center.x, y1: center.y,
    x2: quickConnect.drop.x, y2: quickConnect.drop.y, startId: source.id,
    startAnchor: connectorAnchorFromPoint(source, { x: center.x + dx * source.w, y: center.y + dy * source.h }),
    color: source.color, width: source.width, connStyle: connectorCreationStyle
  }, true);
}
document.addEventListener('pointerdown', event => {
  if (quickConnect?.pending && !event.target.closest('.quick-chooser')) {
    cancelQuickConnect();
    drawCanvas();
  }
}, true);
window.addEventListener('blur', () => {
  if (quickConnect) { cancelQuickConnect(); drawCanvas(); }
});
window.addEventListener('keydown', event => {
  if (event.key === 'Escape' && quickConnect) {
    event.preventDefault();
    event.stopImmediatePropagation();
    cancelQuickConnect();
    drawCanvas();
  }
}, true);

/* interactions */
function setupCanvas(){
  new ResizeObserver(resizeBoard).observe(canvasWrap);resizeBoard();
  board.addEventListener('contextmenu',e=>e.preventDefault());
  board.addEventListener('dragstart',e=>{if(tool==='pen'||tool==='highlighter')e.preventDefault()});
  board.addEventListener('selectstart',e=>{if(tool==='pen'||tool==='highlighter')e.preventDefault()});
  // iPad Scribble can steal an active Pencil gesture despite touch-action:none.
  board.addEventListener('touchmove',e=>{const ipad=/iPad/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);if(ipad&&inkPointer?.type==='pen'&&e.cancelable)e.preventDefault()},{passive:false});
  window.addEventListener('blur',()=>{cancelInk();cancelConnectorDrag();if(dragMode==='pan'){dragMode=null;dragStart=null;board.style.cursor=tool==='pan'?'grab':'default'}});
  document.addEventListener('visibilitychange',()=>{if(document.hidden){cancelInk();cancelConnectorDrag()}});
  board.addEventListener('wheel',e=>{e.preventDefault();zoomCanvas(e.deltaY<0?1.1:0.9,boardPos(e))},{passive:false});
  board.addEventListener('pointerdown',e=>{
    if(e.pointerType==='pen'&&!canvasToolChosen&&tool==='select'){
      const sp=boardPos(e),wp=s2w(sp),selected=selection.length===1&&elements[selection[0]];
      const connectorControl=selected?.kind==='connector'&&!selected.locked&&(connectorHandleAt(sp)||hitConnectorLabel(selected,wp.x,wp.y));
      const directTouch=/iPad|iPhone|iPod/.test(navigator.userAgent)||navigator.maxTouchPoints>0||window.matchMedia?.('(pointer: coarse)').matches;
      if(directTouch&&!connectorControl)setTool('pen',false);
    }
    if(inkPointer){if(e.pointerType==='pen'&&inkPointer.type==='touch')cancelInk();else if(e.pointerType==='pen'&&inkPointer.type==='pen'&&e.button===0)finishInk();else return}
    if(['connector-end','connector-label'].includes(dragMode))return;
    if(textOpen)commitText();
    board.setPointerCapture(e.pointerId);const sp=boardPos(e),wp=s2w(sp);
    if(e.button===1||spaceDown||tool==='pan'){dragMode='pan';dragStart={sp,cam:{...cam}};board.style.cursor='grabbing';return}
    if(tool==='select'){
      const endpoint=connectorHandleAt(sp);if(endpoint){const original=JSON.parse(JSON.stringify(elements[selection[0]]));dragMode='connector-end';dragStart={id:original.id,endpoint,pointerId:e.pointerId,sp,original,preview:JSON.parse(JSON.stringify(original)),generation:canvasGeneration,moved:false,target:null};board.style.cursor='grabbing';return}
      if(selection.length===1&&!elements[selection[0]]?.locked&&['shape','image','doc','frame'].includes(elements[selection[0]]?.kind)){
        const b=elBBox(elements[selection[0]]);const tl=w2s(b);const rx=tl.x+b.w*cam.zoom/2,ry=tl.y-24;
        if(Math.hypot(sp.x-rx,sp.y-ry)<9){snapshot();dragMode='rotate';dragStart={cx:b.x+b.w/2,cy:b.y+b.h/2};return}
        const corner=cornerAt(sp);if(corner){snapshot();dragMode='resize';dragStart={corner,orig:JSON.parse(JSON.stringify(elements[selection[0]]))};return}}
      const hit=hitTest(wp.x,wp.y);
      if(hit>=0){
        if(!elements[hit].locked&&!e.shiftKey&&!e.altKey&&elements[hit].kind==='connector'&&hitConnectorLabel(elements[hit],wp.x,wp.y)){
          const original=JSON.parse(JSON.stringify(elements[hit]));selection=[hit];dragMode='connector-label';dragStart={id:original.id,pointerId:e.pointerId,sp,original,preview:JSON.parse(JSON.stringify(original)),generation:canvasGeneration,workspace:activeWorkspaceId,doc:canvasDocId,route:connGeometry(original).d,moved:false};board.style.cursor='grabbing';drawCanvas();return;
        }
        if(e.shiftKey){if(selection.includes(hit))selection=selection.filter(i=>i!==hit);else selection=[...selection,hit];dragMode=null;drawCanvas();return}
        if(!selection.includes(hit)){const g=elements[hit].gid;if(g&&!e.shiftKey){const gi=[];elements.forEach((x,xi)=>{if(x.gid===g)gi.push(xi)});selection=gi.length>1?gi:[hit]}else selection=[hit]}
        if(elements[hit].locked){dragMode=null;drawCanvas();return}
        const lazyConnectorMove=selection.length===1&&elements[selection[0]]?.kind==='connector'&&!e.altKey;if(!lazyConnectorMove)snapshot();if(e.altKey){const originals=selectedWithFrameContents(selection).map(i=>elements[i]);const start=elements.length;elements.push(...cloneCanvasElements(originals,0));selection=elements.map((_,i)=>i).slice(start)}dragMode='move';const ids=new Set(selectedWithFrameContents(selection,false));for(const i of selection){if(elements[i]?.kind==='frame'){const fb=elBBox(elements[i]);elements.forEach((e,j)=>{if(ids.has(j)||e.kind==='frame')return;const eb=elBBox(e);if(eb.x>=fb.x&&eb.y>=fb.y&&eb.x+eb.w<=fb.x+fb.w&&eb.y+eb.h<=fb.y+fb.h)ids.add(j)})}}dragStart={wp,sp,lazyConnectorMove,moved:false,origs:[...ids].map(i=>({i,el:JSON.parse(JSON.stringify(elements[i]))}))}
      }else{dragMode='marquee';marquee={x1:wp.x,y1:wp.y,x2:wp.x,y2:wp.y,additive:e.shiftKey};if(!e.shiftKey)selection=[]}
      drawCanvas();return}
    const inkTool=tool==='pen'||tool==='highlighter';
    if(inkTool)inkPointer={id:e.pointerId,type:e.pointerType,undo:undoStack.slice(),redo:redoStack.slice()};
    snapshot();drawing=true;
    if(inkTool)draft={kind:tool==='pen'?'stroke':'highlight',color:penColor.value,width:Number(penWidth.value),...(tool==='pen'?{inkStyle:'raw'}:{}),...(tool==='pen'&&e.pointerType==='pen'?{inkScale:Math.min(100,Math.max(0.01,cam.zoom))}:{}),points:[{...wp,...(e.pointerType==='pen'&&e.pressure>0&&e.pressure<=1?{pressure:e.pressure}:{})}]};
    else if(tool==='eraser'){dragMode='erase';dragStart={wp};eraseAt(wp)}
    else if(['rect','ellipse','diamond','triangle','roundedRect','hexagon','star'].includes(tool))draft={kind:'shape',shape:tool,x:wp.x,y:wp.y,w:0,h:0,ox:wp.x,oy:wp.y,color:penColor.value,fill:fillColor.value,width:Number(penWidth.value)};
    else if(tool==='frame')draft={kind:'frame',x:wp.x,y:wp.y,w:0,h:0,ox:wp.x,oy:wp.y,title:'Frame'};
    else if(tool==='connector')draft={kind:'connector',x1:wp.x,y1:wp.y,x2:wp.x,y2:wp.y,color:penColor.value,width:Number(penWidth.value),connStyle:connectorCreationStyle,arrowHead:'open',lineStyle:'solid'};
    else if(tool==='text'){drawing=false;undoStack.pop();openTextOverlay(sp,wp,null);return}
    else if(tool==='image'){drawing=false;undoStack.pop();canvasImageInput.dataset.x=wp.x;canvasImageInput.dataset.y=wp.y;canvasImageOrigin={workspace:activeWorkspaceId,generation:canvasGeneration,doc:canvasDocId,id:canvasDocId||canvasId.value,x:wp.x,y:wp.y};window.__oxideBeginImagePick?.({x:wp.x,y:wp.y,generation:canvasGeneration});canvasImageInput.click();return}
    drawCanvas()
  });
  board.addEventListener('pointermove',e=>{
    if(inkPointer&&(e.pointerId!==inkPointer.id||(e.pointerType==='pen'&&e.buttons===0)))return;
    const sp=boardPos(e),wp=s2w(sp);
    if(dragMode==='connector-end'){
      if(e.pointerId!==dragStart.pointerId)return;
      previewConnectorEndpoint(sp);drawCanvas();return;
    }
    if(dragMode==='connector-label'){
      if(e.pointerId!==dragStart.pointerId)return;
      if(!dragStart.moved&&Math.hypot(sp.x-dragStart.sp.x,sp.y-dragStart.sp.y)<3)return;
      dragStart.moved=true;dragStart.preview.labelOffset=connectorPathLocation(connGeometry(dragStart.preview),0,wp);drawCanvas();return;
    }
    if(!dragMode&&tool==='select')board.style.cursor=connectorHandleAt(sp)?'grab':'default';
    if(dragMode==='pan'){cam.x=dragStart.cam.x-(sp.x-dragStart.sp.x)/cam.zoom;cam.y=dragStart.cam.y-(sp.y-dragStart.sp.y)/cam.zoom;drawCanvas();return}
    if(dragMode==='rotate'&&selection.length===1){const el=elements[selection[0]];el.rot=Math.round(Math.atan2(wp.y-dragStart.cy,wp.x-dragStart.cx)*180/Math.PI)+90;drawCanvas();return}
    if(dragMode==='resize'&&selection.length===1){const el=elements[selection[0]],o=dragStart.orig,c=dragStart.corner;if(c.includes('w')){el.x=wp.x;el.w=Math.max(10,o.x+o.w-wp.x)}if(c.includes('e'))el.w=Math.max(10,wp.x-o.x);if(c.includes('n')){el.y=wp.y;el.h=Math.max(10,o.y+o.h-wp.y)}if(c.includes('s'))el.h=Math.max(10,wp.y-o.y);drawCanvas();return}
    if(dragMode==='move'&&dragStart.origs){if(dragStart.lazyConnectorMove&&!dragStart.moved){if(Math.hypot(sp.x-dragStart.sp.x,sp.y-dragStart.sp.y)<3)return;snapshot();dragStart.moved=true}const dx=wp.x-dragStart.wp.x,dy=wp.y-dragStart.wp.y;for(const{i,el:o}of dragStart.origs){const el=elements[i];if(!el||el.locked)continue;if(el.kind==='stroke'||el.kind==='highlight')el.points=o.points.map(p=>({...p,x:p.x+dx,y:p.y+dy}));else if(el.kind==='connector'){if(o.orthogonalWaypoints)el.orthogonalWaypoints=o.orthogonalWaypoints.map(p=>({x:p.x+dx,y:p.y+dy}));if(!o.startId){el.x1=o.x1+dx;el.y1=o.y1+dy}if(!o.endId){el.x2=o.x2+dx;el.y2=o.y2+dy}if(o.startId&&o.endId){el.x1=o.x1;el.y1=o.y1;el.x2=o.x2;el.y2=o.y2}}else{el.x=o.x+dx;el.y=o.y+dy}}drawCanvas();return}
    if(dragMode==='marquee'&&marquee){marquee.x2=wp.x;marquee.y2=wp.y;drawCanvas();return}
    if(dragMode==='erase'){eraseSegment(dragStart.wp,wp);dragStart.wp=wp;return}
    if(!drawing||!draft)return;
    if(draft.kind==='stroke'||draft.kind==='highlight')appendInk(e);
    else if(draft.kind==='shape'||draft.kind==='frame'){let dx=wp.x-draft.ox,dy=wp.y-draft.oy;if(e.shiftKey){const side=Math.max(Math.abs(dx),Math.abs(dy));dx=(dx<0?-1:1)*side;dy=(dy<0?-1:1)*side}draft.x=Math.min(draft.ox,draft.ox+dx);draft.y=Math.min(draft.oy,draft.oy+dy);draft.w=Math.abs(dx);draft.h=Math.abs(dy)}
    else if(draft.kind==='connector'){draft.x2=wp.x;draft.y2=wp.y}
    drawCanvas()
  });
  board.addEventListener('pointerup',e=>{
    if(inkPointer){if(e.pointerId!==inkPointer.id)return;appendInk(e);finishInk();return}
    if(dragMode==='connector-end'){
      if(e.pointerId!==dragStart.pointerId)return;
      previewConnectorEndpoint(boardPos(e));commitConnectorEndpoint();
      dragMode=null;dragStart=null;board.style.cursor='default';drawCanvas();return;
    }
    if(dragMode==='connector-label'){
      if(e.pointerId!==dragStart.pointerId)return;
      const state=dragStart,el=elements.find(item=>item.id===state.id&&item.kind==='connector');
      if(state.moved&&el&&state.generation===canvasGeneration&&state.workspace===activeWorkspaceId&&state.doc===canvasDocId&&el.label===state.original.label&&el.labelOffset===state.original.labelOffset&&connGeometry(el).d===state.route){
        const offset=connectorPathLocation(connGeometry(el),0,s2w(boardPos(e))),old=Number.isFinite(el.labelOffset)?el.labelOffset:.5;
        if(Math.abs(offset-old)>1e-6){snapshot();el.labelOffset=offset;scheduleCanvasSave()}
      }
      dragMode=null;dragStart=null;board.style.cursor='default';drawCanvas();return;
    }
    if(dragMode==='pan'){dragMode=null;board.style.cursor=tool==='pan'?'grab':'default';return}
    if(dragMode==='marquee'){if(marquee){const x1=Math.min(marquee.x1,marquee.x2),y1=Math.min(marquee.y1,marquee.y2),x2=Math.max(marquee.x1,marquee.x2),y2=Math.max(marquee.y1,marquee.y2);const tiny=(x2-x1)<3&&(y2-y1)<3;if(!tiny){const inside=elements.map((el,i)=>({el,i})).filter(({el})=>{const b=elBBox(el);return b.x<x2&&b.x+b.w>x1&&b.y<y2&&b.y+b.h>y1}).map(({i})=>i);selection=marquee.additive?[...new Set([...selection,...inside])]:inside}else if(!marquee.additive)selection=[]}marquee=null;dragMode=null;drawCanvas();return}
    if(dragMode==='move'||dragMode==='resize'||dragMode==='rotate'){const changed=dragMode!=='move'||!dragStart.lazyConnectorMove||dragStart.moved;dragMode=null;if(changed)scheduleCanvasSave();return}
    if(dragMode==='erase'){dragMode=null;drawing=false;scheduleCanvasSave();return}
    if(!drawing)return;drawing=false;
    if(draft){const b=elBBox(draft);const trivial=draft.kind==='connector'?Math.abs(draft.x2-draft.x1)<3&&Math.abs(draft.y2-draft.y1)<3:(draft.kind==='shape'||draft.kind==='frame')&&Math.abs(b.w)<3&&Math.abs(b.h)<3;if(!trivial){delete draft.ox;delete draft.oy;if(draft.kind==='connector'){for(const[key,xk,yk]of[['startId','x1','y1'],['endId','x2','y2']]){const t=hitTestExcept(draft[xk],draft[yk],draft);if(t>=0){const tgt=elements[t];if(tgt.kind!=='connector')draft[key]=tgt.id}}normalizeEl(draft)}elements.push(draft)}else undoStack.pop();draft=null}
    drawCanvas();scheduleCanvasSave()
  });
  board.addEventListener('pointercancel',e=>{if(inkPointer&&e.pointerId===inkPointer.id){cancelInk();return}if(['connector-end','connector-label'].includes(dragMode)&&e.pointerId===dragStart.pointerId)cancelConnectorDrag()});
  board.addEventListener('lostpointercapture',e=>{if(inkPointer&&e.pointerId===inkPointer.id){cancelInk();return}if(['connector-end','connector-label'].includes(dragMode)&&e.pointerId===dragStart.pointerId)cancelConnectorDrag()});
  board.addEventListener('dblclick',async e=>{if(tool==='pen'||tool==='highlighter'){e.preventDefault();return}const sp=boardPos(e),wp=s2w(sp);const hit=hitTest(wp.x,wp.y);if(hit>=0&&elements[hit].locked)return;const titleFrame=(hit<0||elements[hit].kind==='frame')&&frameTitleAt(wp);if(titleFrame){await editFrameTitle(titleFrame);return}if(hit>=0&&elements[hit]._mermaidSource!==undefined){window.__oxideEditMermaid?.(elements[hit].id,elements[hit]._mermaidSource);return}if(hit>=0&&elements[hit].kind==='doc'&&(elements[hit].docId||elements[hit].localBlocks)){openNoteEdit(hit);return}if(hit>=0&&elements[hit].kind==='frame'){await editFrameTitle(elements[hit]);return}if(hit>=0&&elements[hit].kind==='text')openTextOverlay(sp,wp,hit);
    if(hit>=0&&elements[hit].kind==='shape'){const el=elements[hit];const c=w2s({x:el.x+el.w/2,y:el.y+el.h/2});openTextOverlay({x:c.x-Math.min(el.w*cam.zoom,150)/2,y:c.y-14},{x:el.x+el.w/2,y:el.y+el.h/2},hit)}
    if(hit>=0&&elements[hit].kind==='connector')openConnectorLabelEditor(elements[hit],wp);});
}
// The frame title is drawn above its bounds, in the frame's rotated coordinates.
function frameTitleAt(point) {
  const ctx=board.getContext('2d');
  ctx.save(); ctx.font='bold 12px sans-serif';
  try {
    for (let i=elements.length-1;i>=0;i--) {
      const frame=elements[i];
      if (frame.kind!=='frame') continue;
      const center={x:frame.x+frame.w/2,y:frame.y+frame.h/2};
      const p=rotPoint(point.x,point.y,center.x,center.y,frame.rot||0);
      const width=ctx.measureText(frame.title||'Frame').width;
      if (p.x>=frame.x+8 && p.x<=frame.x+8+width && p.y>=frame.y-18 && p.y<=frame.y-6) return frame;
    }
    return null;
  } finally { ctx.restore() }
}
function positionConnectorLabelEditor(){
  const state=connectorLabelEditor;if(!state)return;
  const current=elements.find(el=>el.id===state.id&&el.kind==='connector')||state.original,p=w2s(connectorPathLocation(connGeometry(current),state.offset)),r=board.getBoundingClientRect();
  state.input.style.left=(r.left+p.x)+'px';state.input.style.top=(r.top+p.y)+'px';state.input.style.fontSize=(12*cam.zoom)+'px';
}
function openConnectorLabelEditor(original,point){
  if(connectorLabelEditor)connectorLabelEditor.finish(true);
  const id=original.id,generation=canvasGeneration,workspace=activeWorkspaceId,doc=canvasDocId,canvas=canvasId.value,oldLabel=original.label||'',onLabel=hitConnectorLabel(original,point.x,point.y);
  const offset=onLabel?(Number.isFinite(original.labelOffset)?original.labelOffset:.5):connectorPathLocation(connGeometry(original),0,point);
  const input=document.createElement('input');input.className='connector-label-editor';input.setAttribute('aria-label','연결선 라벨');input.value=oldLabel;
  Object.assign(input.style,{position:'fixed',zIndex:'10000',transform:'translate(-50%, -50%)',minWidth:'70px',width:'140px',textAlign:'center',boxSizing:'border-box'});
  const originalOffset=original.labelOffset;
  const state={input,id,original,offset,finish(commit){
    if(connectorLabelEditor!==state)return;connectorLabelEditor=null;input.remove();
    const el=elements.find(item=>item.id===id&&item.kind==='connector'),value=input.value;
    if(commit&&value!==oldLabel&&generation===canvasGeneration&&workspace===activeWorkspaceId&&doc===canvasDocId&&(!canvas||canvas===canvasId.value)&&el&&(el.label||'')===oldLabel){snapshot();el.label=value;if(value&&!onLabel&&el.labelOffset===originalOffset)el.labelOffset=offset;drawCanvas();scheduleCanvasSave()}
  }};
  connectorLabelEditor=state;document.body.appendChild(input);positionConnectorLabelEditor();
  input.addEventListener('keydown',e=>{e.stopPropagation();if(e.isComposing||e.keyCode===229)return;if(e.key==='Enter'){e.preventDefault();state.finish(true)}else if(e.key==='Escape'){e.preventDefault();state.finish(false)}});
  input.addEventListener('blur',()=>state.finish(true));input.focus();input.select();
}
function offsetEl(el,dx,dy=dx){if(el.kind==='stroke'||el.kind==='highlight')el.points=el.points.map(p=>({...p,x:p.x+dx,y:p.y+dy}));else if(el.kind==='connector'){el.x1+=dx;el.y1+=dy;el.x2+=dx;el.y2+=dy;if(el.orthogonalWaypoints)el.orthogonalWaypoints=el.orthogonalWaypoints.map(p=>({x:p.x+dx,y:p.y+dy}))}else if('x'in el){el.x+=dx;el.y+=dy}}
function cornerAt(sp){if(selection.length!==1)return null;const el=elements[selection[0]];if(!el)return null;const b=elBBox(el);const tl=w2s(b);const corners=[[tl.x-4,tl.y-4,'nw'],[tl.x+b.w*cam.zoom+4,tl.y-4,'ne'],[tl.x-4,tl.y+b.h*cam.zoom+4,'sw'],[tl.x+b.w*cam.zoom+4,tl.y+b.h*cam.zoom+4,'se']];for(const[cx,cy,name]of corners)if(Math.hypot(sp.x-cx,sp.y-cy)<9)return name;return null}
function selectedWithFrameContents(indices,includeLocked=true){const ids=new Set(indices.filter(i=>elements[i]&&(includeLocked||!elements[i].locked)));for(const i of ids){const parent=elements[i];if(parent.kind==='doc')elements.forEach((el,j)=>{if(el.parentId===parent.id&&(includeLocked||!el.locked))ids.add(j)})}for(const i of [...ids]){const frame=elements[i];if(frame.kind!=='frame')continue;const b=elBBox(frame);elements.forEach((el,j)=>{if(el.kind==='frame')return;const c=elBBox(el);if(c.x>=b.x&&c.y>=b.y&&c.x+c.w<=b.x+b.w&&c.y+c.h<=b.y+b.h)ids.add(j)})}return [...ids].sort((a,b)=>a-b)}
function cloneCanvasElements(source,dx=24,dy=dx){
  const copies=JSON.parse(JSON.stringify(source)),ids=new Map(),groups=new Map();
  for(const original of source){
    normalizeEl(original);
    ids.set(original.id,uid());
    if(original.gid&&!groups.has(original.gid))groups.set(original.gid,uid());
  }
  for(let i=0;i<copies.length;i++){
    const copy=copies[i],original=source[i];
    copy.id=ids.get(original.id);
    delete copy.selfNote;
    delete copy.locked;
    if(copy.gid)copy.gid=groups.get(copy.gid);
    if(copy.parentId){if(ids.has(copy.parentId))copy.parentId=ids.get(copy.parentId);else delete copy.parentId}
    if(copy.kind==='connector'){
      const ends=connEnds(original);
      for(const [key,x,y] of [['startId','x1','y1'],['endId','x2','y2']]){
        if(original[key]&&ids.has(original[key]))copy[key]=ids.get(original[key]);
        else if(original[key]){delete copy[key];delete copy[key==='startId'?'startAnchor':'endAnchor'];copy[x]=ends[x];copy[y]=ends[y]}
      }
    }
    offsetEl(copy,dx,dy);
  }
  return copies;
}
function removeCanvasElements(indices){
  const removed=new Set(indices.map(i=>elements[i]).filter(el=>el&&!el.locked).map(el=>el.id));
  elements=elements.filter(el=>!removed.has(el.id)&&!removed.has(el.parentId)&&!(el.kind==='connector'&&(removed.has(el.startId)||removed.has(el.endId))));selection=[]
}
function eraseAt(wp){let hit,changed=false;while((hit=hitTest(wp.x,wp.y))>=0){if(elements[hit].locked)break;removeCanvasElements([hit]);changed=true}if(changed)drawCanvas()}
function eraseSegment(a,b){const steps=Math.max(1,Math.ceil(Math.hypot(b.x-a.x,b.y-a.y)*cam.zoom/3));for(let i=1;i<=steps;i++)eraseAt({x:a.x+(b.x-a.x)*i/steps,y:a.y+(b.y-a.y)*i/steps})}
function zoomCanvas(factor,center){const c=center||{x:board.clientWidth/2,y:board.clientHeight/2};const before=s2w(c);cam.zoom=Math.max(.1,Math.min(5,cam.zoom*factor));const after=s2w(c);cam.x+=before.x-after.x;cam.y+=before.y-after.y;drawCanvas()}
function resetZoom(){cancelConnectorDrag();cam={x:0,y:0,zoom:1};drawCanvas()}
function zoomToCanvasBounds(indices){
  const rows=(indices||elements.map((_,index)=>index)).map(index=>elements[index]).filter(Boolean);
  if(!rows.length){oxToast('맞출 요소가 없습니다');return}
  const bounds=rows.map(el=>elBBox(el));
  const left=Math.min(...bounds.map(b=>b.x)),top=Math.min(...bounds.map(b=>b.y));
  const right=Math.max(...bounds.map(b=>b.x+b.w)),bottom=Math.max(...bounds.map(b=>b.y+b.h));
  const padding=72,width=Math.max(1,right-left),height=Math.max(1,bottom-top);
  cam.zoom=Math.max(.1,Math.min(5,Math.min((board.clientWidth-padding)/width,(board.clientHeight-padding)/height)));
  cam.x=(left+right)/2-board.clientWidth/(2*cam.zoom);cam.y=(top+bottom)/2-board.clientHeight/(2*cam.zoom);drawCanvas();
}
function canvasOwner(){return {generation:canvasGeneration,workspace:activeWorkspaceId,doc:canvasDocId,canvas:canvasId.value}}
function canvasOwnerMatches(owner){return owner.generation===canvasGeneration&&owner.workspace===activeWorkspaceId&&owner.doc===canvasDocId&&(!owner.canvas||owner.canvas===canvasId.value)}
async function editFrameTitle(el){const owner=canvasOwner(),id=el.id,original=el.title||'Frame';const t=await oxPrompt('프레임 제목',original);const current=canvasOwnerMatches(owner)&&elements.find(item=>item.id===id&&item.kind==='frame');if(t!==null&&current&&(current.title||'Frame')===original&&t!==original){snapshot();current.title=t;drawCanvas();scheduleCanvasSave()}}
function openTextOverlay(sp,wp,editIdx){textEditIndex=editIdx??-1;textEditId=editIdx!=null?elements[editIdx]?.id:null;textEditGeneration=canvasOwner();textOpen=true;const el=editIdx!=null?elements[editIdx]:null;textOverlay.classList.remove('hidden');textOverlay.style.left=sp.x+'px';textOverlay.style.top=sp.y+'px';textOverlay.style.fontSize=((el?.kind==='shape'?(el?.fontSize||14):el?.size||20))*cam.zoom+'px';textOverlay.style.color=penColor.value;textOverlay.value=el?.text||'';textOverlay.onkeydown=e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing&&e.keyCode!==229){e.preventDefault();commitText()}if(e.key==='Escape'){textOpen=false;textOverlay.classList.add('hidden')}};textOverlay.onblur=()=>{if(textOpen)commitText()};textOverlay.dataset.wx=wp.x;textOverlay.dataset.wy=wp.y;setTimeout(()=>{if(textOpen&&canvasOwnerMatches(textEditGeneration))textOverlay.focus()},50)}
function commitText(){if(!textOpen)return;textOpen=false;const text=textOverlay.value.trim();textOverlay.classList.add('hidden');
  if(!canvasOwnerMatches(textEditGeneration)){textEditIndex=-1;textEditId=null;return}
  const editing=textEditId?elements.find(el=>el.id===textEditId):null;
  if(textEditId&&!editing){textEditIndex=-1;textEditId=null;return}
  if(editing&&editing.kind==='shape'){
    if(text!==(editing.text||'')){snapshot();editing.text=text}
  }else{
    if(!text&&!editing){textEditIndex=-1;return}
    if(editing&&text===(editing.text||'')){textEditIndex=-1;textEditId=null;drawCanvas();return}
    snapshot();
    if(editing){editing.text=text}else{elements.push({kind:'text',x:Number(textOverlay.dataset.wx),y:Number(textOverlay.dataset.wy),text,color:penColor.value,size:20})}
  }
  textEditIndex=-1;textEditId=null;drawCanvas();scheduleCanvasSave()}
canvasImageInput.addEventListener('change',async()=>{
  const f=canvasImageInput.files[0];if(!f)return;
  const origin=canvasImageOrigin;if(!origin){canvasImageInput.value='';return}canvasImageOrigin=null;
  const {workspace,generation,doc,x,y}=origin;
  canvasImageInput.value='';
  try{
    let id=origin.id;if(!id){if(generation!==canvasGeneration||workspace!==activeWorkspaceId||!await saveCanvas()||generation!==canvasGeneration||!canvasId.value)throw new Error('첨부 전에 원래 캔버스를 저장하지 못했습니다');id=canvasId.value}
    const kind=doc?'edgeless':'canvas';
    const fd=new FormData();fd.append('file',f);const up=await api('/api/files',{method:'POST',body:fd});
    const url='/api/files/'+up.id+'?inline=1',img=new Image();
    await new Promise((resolve,reject)=>{img.onload=resolve;img.onerror=()=>reject(new Error('이미지를 읽을 수 없습니다'));img.src=url});
    const scale=Math.min(1,400/img.width),item=normalizeEl({kind:'image',x,y,w:img.width*scale,h:img.height*scale,fileId:up.id,url});
    const active=()=>activeWorkspaceId===workspace&&(doc?canvasDocId===id:!canvasDocId&&canvasId.value===id)&&document.getElementById('canvas').classList.contains('active');
    await api('/api/attachments/'+kind+'/'+encodeURIComponent(id),{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({item,workspace_id:workspace})});
    if(active()&&!elements.some(e=>e.fileId===item.fileId)){
      const base=doc?canvasDocBase?.canvas_elements:canvasBase?.elements;if(base&&!base.some(e=>e.fileId===item.fileId))base.push(JSON.parse(JSON.stringify(item)));
      snapshot();elements.push(item);imageCache[url]=img;drawCanvas();if(canvasSaveInFlight)scheduleCanvasSave();
    }
  }catch(e){oxToast('이미지 업로드 실패: '+e.message)}
});
window.addEventListener('keydown',e=>{
  if(!document.getElementById('canvas').classList.contains('active'))return;
  if(e.target.closest('input,textarea,select,[contenteditable="true"]'))return;
  if(['connector-end','connector-label'].includes(dragMode)){if(e.key==='Escape'){cancelConnectorDrag();e.preventDefault()}return}
  const command=e.ctrlKey||e.metaKey,plain=!e.metaKey&&!e.ctrlKey&&!e.altKey,code=e.code;
  if(plain&&code==='Space'){spaceDown=true;e.preventDefault();return}
  if((e.key==='Delete'||e.key==='Backspace')&&selection.length){snapshot();removeCanvasElements(selection);drawCanvas();scheduleCanvasSave()}
  if(command&&!e.altKey&&code==='KeyZ'&&!e.shiftKey){e.preventDefault();undoCanvasOp();return}
  if(command&&!e.altKey&&(code==='KeyY'||(code==='KeyZ'&&e.shiftKey))){e.preventDefault();redoCanvasOp();return}
  if(command&&!e.altKey&&code==='KeyA'){e.preventDefault();selection=elements.map((_,index)=>index);drawCanvas();return}
  if(command&&e.code==='Equal'){e.preventDefault();zoomCanvas(1.2);return}
  if(command&&e.code==='Minus'){e.preventDefault();zoomCanvas(.8);return}
  if(command&&!e.altKey&&code==='KeyC'&&selection.length){clipboard=selectedWithFrameContents(selection).map(i=>JSON.parse(JSON.stringify(elements[i])));e.preventDefault();return}
  if(command&&!e.altKey&&code==='KeyV'&&clipboard.length){snapshot();const start=elements.length;elements.push(...cloneCanvasElements(clipboard));selection=elements.map((_,i)=>i).slice(start);drawCanvas();scheduleCanvasSave();e.preventDefault();return}
  if(command&&!e.altKey&&code==='KeyD'&&selection.length){e.preventDefault();snapshot();const clones=selectedWithFrameContents(selection).map(i=>elements[i]);const start=elements.length;elements.push(...cloneCanvasElements(clones));selection=elements.map((_,i)=>i).slice(start);drawCanvas();scheduleCanvasSave();return}
  if(selection.length&&['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key)){e.preventDefault();snapshot();const step=e.shiftKey?10:1,dx=e.key==='ArrowLeft'?-step:e.key==='ArrowRight'?step:0,dy=e.key==='ArrowUp'?-step:e.key==='ArrowDown'?step:0;for(const i of selectedWithFrameContents(selection,false)){const el=elements[i];if(el.kind==='connector'){if(!el.startId){el.x1+=dx;el.y1+=dy}if(!el.endId){el.x2+=dx;el.y2+=dy}}else offsetEl(el,dx,dy)}drawCanvas();scheduleCanvasSave();return}
  if(command&&!e.altKey&&code==='KeyG'){
    e.preventDefault();
    if(e.shiftKey){if(selection.length){snapshot();for(const i of selection)if(elements[i]&&!elements[i].locked)delete elements[i].gid;drawCanvas();scheduleCanvasSave()}return}
    if(selection.length>1){snapshot();const gid=uid();for(const i of selection)if(elements[i]&&!elements[i].locked)elements[i].gid=gid;drawCanvas();scheduleCanvasSave()}
    return}
  if(e.altKey&&!command&&/^Digit[0-2]$/.test(e.code)){e.preventDefault();if(e.code==='Digit0')resetZoom();else if(e.code==='Digit1')zoomToCanvasBounds();else zoomToCanvasBounds(selection);return}
  if(!plain)return;
  const toolForKey={KeyV:'select',KeyH:'pan',KeyP:'pen',KeyE:'eraser',KeyT:'text',KeyS:'rect',KeyC:'connector',KeyF:'frame',KeyI:'image'}[code];
  if(toolForKey){e.preventDefault();setTool(toolForKey);return}
  if(code==='KeyN'){e.preventDefault();createStandaloneNote()}
});
window.addEventListener('keyup',e=>{if(e.code==='Space')spaceDown=false});
/* floating property bar */
function propBarTarget(){
  if(!selection.length)return null;
  if(selection.length===1)return elements[selection[0]];
  return 'multi';
}
function propControlColor(value,fallback){const color=String(value??'').trim();return /^#[0-9a-f]{6}$/i.test(color)?color:fallback}
function propControlNumber(value,fallback,min,max){return Math.min(max,Math.max(min,finiteNumber(value,fallback)))}
function updatePropBar(){
  const bar=document.getElementById('propBar');if(!bar)return;
  const t=propBarTarget();
  const canvasActive=document.getElementById('canvas').classList.contains('active');
  if(!t||!canvasActive||textOpen||quickConnect){bar.classList.add('hidden');bar.dataset.sig='';return}
  // re-render content once per selection signature
  const sig=t==='multi'?'multi:'+selection.map(i=>!!elements[i]?.locked).join(','):(t.kind+':'+selection[0]+':'+(t.id||'')+':'+!!t.locked);
  if(bar.dataset.sig!==sig){
    bar.dataset.sig=sig;
    if(t==='multi'){
      bar.innerHTML='<span class="muted" style="font-size:11px">'+selection.length+'개 선택</span><button data-pb="group" title="그룹화 (Cmd+G)">그룹</button><span class="pb-sep"></span><button data-pb="dup" title="복제 (Cmd+D)">복제</button><button data-pb="del" title="삭제">삭제</button>';
    }else{
      const k=t.kind;
      const color=esc(propControlColor(t.color,'#2f2f2f'));
      const fill=esc(propControlColor(t.fill,t.localBlocks?'#ffffff':'#dbe7ff'));
      const shapeWidth=propControlNumber(t.width,2,1,12);
      const strokeWidth=propControlNumber(t.width,3,1,24);
      const fontSize=propControlNumber(t.kind==='text'?t.size:t.fontSize,t.kind==='text'?20:14,10,48);
      let h='';
      if(['shape','stroke','highlight','connector','text'].includes(k)){
        h+='<input type="color" data-pbc="color" value="'+color+'" title="선/글자 색">';
      }
      if(k==='doc'&&t.localBlocks)h+='<input type="color" data-pbc="fill" value="'+fill+'" title="노트 배경색" aria-label="노트 배경색">';
      if(k==='shape'){
        h+='<input type="color" data-pbc="fill" value="'+fill+'" title="채우기 색">';
        h+='<input type="range" data-pbw min="1" max="12" value="'+shapeWidth+'" data-pbc="width" title="선 굵기">';
      }
      if(k==='stroke'||k==='highlight'||k==='connector'){
        h+='<input type="range" data-pbw min="1" max="24" value="'+strokeWidth+'" data-pbc="width" title="선 굵기">';
      }
      if(k==='connector'){
        h+='<select data-pbc="connStyle" title="연결선 모양"><option value="straight"'+(t.connStyle!=='elbow'&&t.connStyle!=='curved'?' selected':'')+'>직선</option><option value="elbow"'+(t.connStyle==='elbow'?' selected':'')+'>직각</option><option value="curved"'+(t.connStyle==='curved'?' selected':'')+'>곡선</option></select>';
        const markerOptions=(end)=>[['none','없음'],['arrow','화살표'],['triangle','삼각형'],['circle','원'],['diamond','마름모']].map(([value,label])=>'<option value="'+value+'"'+(connectorDecoration(t,end)===value?' selected':'')+'>'+label+'</option>').join('');
        h+='<label class="pb-end-label">시작 <select data-pbc="startDecoration" title="시작 장식" aria-label="시작 장식">'+markerOptions('start')+'</select></label><button data-pb="flipDecorations" title="방향 뒤집기" aria-label="방향 뒤집기">⇄</button><label class="pb-end-label">끝 <select data-pbc="endDecoration" title="끝 장식" aria-label="끝 장식">'+markerOptions('end')+'</select></label>';
        h+='<select data-pbc="lineStyle" title="선 스타일"><option value="solid"'+(t.lineStyle!=='dashed'?' selected':'')+'>실선</option><option value="dashed"'+(t.lineStyle==='dashed'?' selected':'')+'>점선</option></select>';
      }
      if(k==='text'||k==='shape'){
        h+='<input type="range" data-pbw min="10" max="48" value="'+fontSize+'" data-pbc="fontSize" title="글자 크기">';
      }
      if(h)h+='<span class="pb-sep"></span>';
      h+='<button data-pb="front" title="맨 앞으로">⤒</button><button data-pb="back" title="맨 뒤로">⤓</button><span class="pb-sep"></span><button data-pb="dup" title="복제 (Cmd+D)">복제</button><button data-pb="del" title="삭제">삭제</button>';
      bar.innerHTML=h;
    }
    bar.insertAdjacentHTML('beforeend','<button data-pb="lock" title="잠금 전환">'+(selection.every(i=>elements[i]?.locked)?'잠금 해제':'잠금')+'</button>');
    bar.querySelectorAll('[data-pbc]').forEach(inp=>{
      const beginGesture=()=>{};
      const endGesture=()=>{delete inp.dataset.undoCaptured};
      const adjustmentKey=e=>['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Home','End','PageUp','PageDown'].includes(e.key);
      inp.addEventListener('pointerdown',beginGesture);
      inp.addEventListener('pointerup',endGesture);
      inp.addEventListener('pointercancel',endGesture);
      inp.addEventListener('blur',endGesture);
      inp.addEventListener('keydown',e=>{if(adjustmentKey(e))beginGesture()});
      inp.addEventListener('keyup',e=>{if(adjustmentKey(e))endGesture()});
      inp.addEventListener('input',()=>{
        const el=propBarTarget();if(!el||el==='multi'||el.locked)return;
        const key=inp.dataset.pbc;
        const current=key==='startDecoration'?connectorDecoration(el,'start'):key==='endDecoration'?connectorDecoration(el,'end'):key==='fontSize'?(el.kind==='text'?el.size:el.fontSize):el[key];
        if(String(current??'')===inp.value)return;
        if(!inp.dataset.undoCaptured){snapshot();inp.dataset.undoCaptured='1'}
        if(key==='connStyle')el.connStyle=inp.value;
        else if(key==='width')el.width=Number(inp.value);
        else if(key==='fontSize'){if(el.kind==='text')el.size=Number(inp.value);else el.fontSize=Number(inp.value)}
        else el[key]=inp.value;
        drawCanvas();scheduleCanvasSave();
      });
    });
  }
  // position above selection bbox
  const idxs=selection;
  let minx=1e9,miny=1e9,maxx=-1e9;
  for(const i of idxs){const el=elements[i];if(!el)continue;const b=elBBox(el);minx=Math.min(minx,b.x);miny=Math.min(miny,b.y);maxx=Math.max(maxx,b.x+b.w)}
  if(minx>1e8){bar.classList.add('hidden');return}
  const tl=w2s({x:(minx+maxx)/2,y:miny});
  bar.classList.remove('hidden');
  bar.style.left=Math.max(4,Math.min(canvasWrap.clientWidth-bar.offsetWidth-4,tl.x-bar.offsetWidth/2))+'px';
  const barGap=t.kind==='shape'?70:40;bar.style.top=(tl.y-bar.offsetHeight-barGap>=4?tl.y-bar.offsetHeight-barGap:tl.y+40)+'px';
}
function barRefreshAfterDecorationFlip(){const bar=document.getElementById('propBar');if(bar)bar.dataset.sig=''}
document.getElementById('propBar')?.addEventListener('pointerdown',e=>e.stopPropagation());
document.getElementById('propBar')?.addEventListener('click',e=>{
  const btn=e.target.closest('[data-pb]');if(!btn)return;
  const act=btn.dataset.pb;
  if(act==='lock'){const selected=selection.map(i=>elements[i]).filter(Boolean),all=selected.every(el=>el.locked);snapshot();selected.forEach(el=>{if(all)delete el.locked;else el.locked=true});barRefreshAfterDecorationFlip();drawCanvas();scheduleCanvasSave();return}
  const idxs=selection.filter(i=>!elements[i]?.locked);if(!idxs.length)return;
  if(act==='flipDecorations'){const el=elements[idxs[0]];if(!el||el.kind!=='connector')return;const start=connectorDecoration(el,'start'),end=connectorDecoration(el,'end');if(start===end)return;snapshot();el.startDecoration=end;el.endDecoration=start;barRefreshAfterDecorationFlip();drawCanvas();scheduleCanvasSave();return}
  snapshot();
  if(act==='del'){
    removeCanvasElements(idxs);
  }else if(act==='dup'){
    const clones=selectedWithFrameContents(idxs).map(i=>elements[i]);const start=elements.length;
    elements.push(...cloneCanvasElements(clones));
    selection=elements.map((_,i)=>i).slice(start);
  }else if(act==='front'||act==='back'){
    const moving=idxs.map(i=>elements[i]).filter(Boolean);
    const movingSet=new Set(moving);
    elements=elements.filter(e=>!movingSet.has(e));
    if(act==='front')elements.push(...moving);else elements.unshift(...moving);
    selection=moving.map(e=>elements.indexOf(e));
  }else if(act==='group'){
    if(idxs.length>1){const gid=uid();for(const i of idxs)if(elements[i]&&!elements[i].locked)elements[i].gid=gid}
  }
  drawCanvas();scheduleCanvasSave();
});

/* canvas persistence */
let canvasDocBase=null,canvasBase=null;
function standaloneCanvasBase(c){return JSON.parse(JSON.stringify({title:c.title,elements:c.elements||[]}))}
function clearCanvasConflict(){document.getElementById('canvasConflictCopy')?.remove()}
function showCanvasConflict(){
  if(document.getElementById('canvasConflictCopy'))return;
  const button=document.createElement('button');button.id='canvasConflictCopy';button.type='button';button.textContent='초안을 복사본으로 저장하고 최신 캔버스 열기';button.onclick=saveCanvasConflictCopy;
  canvasSaveStatus.insertAdjacentElement('afterend',button);
}
async function saveCanvasConflictCopy(){
  const button=document.getElementById('canvasConflictCopy');if(button)button.disabled=true;
  const generation=canvasGeneration,doc=canvasDocId,id=canvasId.value,workspace=activeWorkspaceId;
  const draft=()=>JSON.stringify({title:canvasTitle.value.trim(),elements});const snapshot=draft(),data=JSON.parse(snapshot);
  try{
    const copy=await api(doc?'/api/docs':'/api/canvases',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(doc?{title:data.title+' (충돌 복사본)',blocks:canvasDocBase.blocks,tags:canvasDocBase.tags,collection_id:canvasDocBase.collection_id,workspace_id:workspace,mode:'edgeless',canvas_elements:data.elements}:{title:data.title+' (충돌 복사본)',elements:data.elements})});
    oxToast('초안 복사본을 저장했습니다: '+copy.title);
    const latest=await api(doc?'/api/docs/'+doc:'/api/canvases/'+id);
    if(generation!==canvasGeneration||workspace!==activeWorkspaceId||canvasDocId!==doc||canvasId.value!==id||draft()!==snapshot){oxToast('저장 중 초안이 바뀌어 현재 편집을 유지합니다. 다시 복사해 주세요.');return}
    canvasSaveDirty=false;clearTimeout(canvasSaveTimer);canvasSaveTimer=null;clearCanvasConflict();
    if(doc){editDocumentData(latest)}else await loadCanvas(id);
  }catch(e){oxToast('복사본 저장 또는 최신 캔버스 열기 실패: '+e.message)}finally{if(button)button.disabled=false}
}
async function loadCanvases(){canvases=await api('/api/canvases');if(typeof renderDocsSidebar==='function')renderDocsSidebar()}
async function syncEmbedCards(){const generation=canvasGeneration,cards=elements.filter(e=>e.kind==='doc'&&e.docId);let changed=false;for(const c of cards){try{const d=await api('/api/docs/'+c.docId);if(generation!==canvasGeneration)return;const ex=(d.blocks||[]).map(b=>b.text||'').filter(Boolean).slice(0,4).join('\n');if(ex!==c.excerpt||d.title!==c.title){c.excerpt=ex;c.title=d.title||'제목 없음';changed=true}}catch(e){if(generation!==canvasGeneration)return;c.title='(삭제된 문서)';changed=true}}if(changed&&generation===canvasGeneration){drawCanvas();scheduleCanvasSave()}}
async function loadCanvas(id){const c=await api('/api/canvases/'+id);activateTab('canvas');canvasDocId='';applyEdgelessLayout(false);canvasId.value=c.id;canvasBase=standaloneCanvasBase(c);canvasTitle.value=c.title;elements=(c.elements||[]).map(e=>normalizeEl(JSON.parse(JSON.stringify(e))));selection=[];undoStack=[];redoStack=[];resetZoom();canvasSaveStatus.textContent='저장됨';drawCanvas();syncEmbedCards();if(typeof syncShellHeader==='function')syncShellHeader()}
function newCanvas(){activateTab('canvas');canvasDocId='';applyEdgelessLayout(false);canvasId.value='';canvasBase=null;canvasTitle.value='';elements=[];selection=[];undoStack=[];redoStack=[];resetZoom();canvasSaveStatus.textContent='새 캔버스';if(typeof syncShellHeader==='function')syncShellHeader();document.getElementById('headerDocTitle')?.focus()}
async function saveCanvas(){
  clearTimeout(canvasSaveTimer);canvasSaveTimer=null;
  while(canvasSaveInFlight){if(!await canvasSaveInFlight)return false;if(!canvasSaveDirty)return true}
  const title=canvasTitle.value.trim();
  if(!title){canvasSaveStatus.textContent='제목을 입력하세요';return false}
  const generation=canvasGeneration,doc=canvasDocId,id=canvasId.value;
  const baseElements=doc?canvasDocBase?.canvas_elements:canvasBase?.elements;
  const savedElements=elements.map((e,i)=>{const old=baseElements?.[i];return old&&JSON.stringify(normalizeEl(JSON.parse(JSON.stringify(old))))===JSON.stringify(e)?old:e});
  const payload=doc?{title,mode:'edgeless',canvas_elements:savedElements,...(canvasDocBase?{base:sparseDocumentBase(canvasDocBase,['canvas_elements'])}:{})}:{title,elements:savedElements,...(id&&canvasBase?{base:canvasBase}:{})};
  const body=JSON.stringify(payload);
  canvasSaveDirty=false;
  const pending=(async()=>{
    try{
      const saved=await api(doc?'/api/docs/'+doc:'/api/canvases'+(id?'/'+id:''),{method:doc||id?'PUT':'POST',headers:{'content-type':'application/json'},body});
      if(generation===canvasGeneration){
        if(!doc&&!id)canvasId.value=saved.id;
        if(!doc){canvasBase=canvasSaveDirty?standaloneCanvasBase(JSON.parse(body)):standaloneCanvasBase(saved);if(!canvasSaveDirty){elements=(saved.elements||[]).map(e=>normalizeEl(JSON.parse(JSON.stringify(e))));drawCanvas()}}
        if(doc){if(canvasSaveDirty)canvasDocBase=documentBase({...saved,...JSON.parse(body),blocks:canvasDocBase?.blocks||saved.blocks,tags:canvasDocBase?.tags||saved.tags});else{canvasDocBase=documentBase(saved);elements=(saved.canvas_elements||[]).map(e=>normalizeEl(JSON.parse(JSON.stringify(e))));drawCanvas()}}
        if(!canvasSaveDirty){clearCanvasConflict();canvasSaveStatus.textContent='저장됨 '+new Date().toLocaleTimeString()};
        if(doc)loadDocs(false).catch(console.error);else loadCanvases().catch(console.error);
      }
      return true;
    }catch(e){if(generation===canvasGeneration){canvasSaveDirty=true;canvasSaveStatus.textContent='저장 실패: '+e.message;if(e.status===409)showCanvasConflict()}return false}
  })();
  canvasSaveInFlight=pending;
  try{return await pending}finally{if(canvasSaveInFlight===pending)canvasSaveInFlight=null}
}
async function flushCanvasSave(){
  if(connectorLabelEditor)connectorLabelEditor.finish(true);
  if(textOpen)commitText();
  if(noteEdit&&!await closeNoteEdit())return false;
  clearTimeout(canvasSaveTimer);canvasSaveTimer=null;
  while(canvasSaveInFlight||canvasSaveDirty){
    if(!await saveCanvas()){if(!canvasTitle.value.trim())oxToast('캔버스를 저장하려면 제목을 입력하세요');return false}
  }
  return true;
}
function resetCanvasWorkspace(){
  cancelInk();cancelQuickConnect();cancelConnectorDrag();
  canvasGeneration++;clearTimeout(canvasSaveTimer);canvasSaveTimer=null;canvasSaveDirty=false;
  canvasDocId='';canvasId.value='';canvasBase=null;canvasTitle.value='';elements=[];selection=[];undoStack=[];redoStack=[];
  applyEdgelessLayout(false);resetZoom();canvasSaveStatus.textContent='새 캔버스';
}
canvasTitle?.addEventListener?.('input',()=>scheduleCanvasSave());
async function deleteCanvas(id){if(!await oxConfirm('캔버스를 삭제할까요?','휴지통으로 이동합니다'))return;await api('/api/canvases/'+id,{method:'DELETE'});if(canvasId.value===id)newCanvas();loadCanvases()}
async function clearCanvas(){if(!elements.length)return;if(!await oxConfirm('캔버스를 모두 지울까요?','모든 요소가 삭제됩니다'))return;snapshot();elements=[];selection=[];drawCanvas();scheduleCanvasSave()}
function undoCanvas(){undoCanvasOp()}
function canvasExportBounds(){
  const boxes=elements.filter(el=>!['stroke','highlight'].includes(el.kind)||el.points?.length).map(el=>{
    const b=elBBox(el),pad=Math.max(24,(el.width||0)/2+4);
    return {x:b.x-pad,y:b.y-pad,w:b.w+pad*2,h:b.h+pad*2};
  });
  if(!boxes.length)return null;
  const x=Math.min(...boxes.map(b=>b.x)),y=Math.min(...boxes.map(b=>b.y));
  return {x,y,w:Math.max(1,Math.ceil(Math.max(...boxes.map(b=>b.x+b.w))-x)),h:Math.max(1,Math.ceil(Math.max(...boxes.map(b=>b.y+b.h))-y))};
}
async function canvasExportImages(){
  const images={};
  for(const url of new Set(elements.filter(el=>el.kind==='image'&&el.url).map(el=>el.url))){
    if(!/^data:image\/(?:png|jpeg|gif|webp);base64,[a-z0-9+/=\s]+$/i.test(url))throw new Error('내장된 PNG, JPEG, GIF 또는 WebP 이미지만 내보낼 수 있습니다');
    images[url]=url;
  }
  return images;
}
async function exportCanvas(){
  const bounds=canvasExportBounds();if(!bounds){oxToast('캔버스가 비어 있습니다');return}
  try{
    const images=await canvasExportImages(),loaded={};
    for(const [url,data] of Object.entries(images))loaded[url]=await new Promise((resolve,reject)=>{const img=new Image();img.onload=()=>resolve(img);img.onerror=()=>reject(new Error('이미지를 불러올 수 없습니다'));img.src=data});
    const scale=Math.min(1,8192/bounds.w,8192/bounds.h,Math.sqrt(32000000/(bounds.w*bounds.h)));
    const out=document.createElement('canvas');out.width=Math.max(1,Math.ceil(bounds.w*scale));out.height=Math.max(1,Math.ceil(bounds.h*scale));
    const ctx=out.getContext('2d');ctx.fillStyle='#ffffff';ctx.fillRect(0,0,out.width,out.height);ctx.scale(scale,scale);ctx.translate(-bounds.x,-bounds.y);
    const oldCache=imageCache;try{imageCache={...imageCache,...loaded};for(const el of elements.filter(e=>e.kind==='frame'))drawElement(ctx,el,false,true);for(const el of elements.filter(e=>e.kind!=='frame'))drawElement(ctx,el,false,true)}finally{imageCache=oldCache}
    const a=document.createElement('a');a.download=(canvasTitle.value||'canvas')+'.png';a.href=out.toDataURL('image/png');a.click();
  }catch(err){oxToast('PNG 내보내기 실패: '+err.message)}
}

/* SVG export */
function safeSvgPaint(value,fallback){
  const paint=String(value??'').trim();
  return /^(?:none|transparent|#[0-9a-f]{3,8}|(?:rgb|rgba|hsl|hsla)\([0-9.%\s,+-]+\))$/i.test(paint)?paint:fallback;
}
function sanitizeSvgElement(source){
  const el={...source};
  for(const key of ['x','y','x1','y1','x2','y2','w','h','width','size','fontSize','rot'])el[key]=finiteNumber(el[key]);
  if(['shape','image','doc','frame'].includes(el.kind)){
    if(el.w<0){el.x+=el.w;el.w=Math.abs(el.w)}
    if(el.h<0){el.y+=el.h;el.h=Math.abs(el.h)}
  }
  el.width=Math.max(0,el.width);
  el.size=Math.max(0,el.size);
  el.fontSize=Math.max(0,el.fontSize);
  el.color=svgEscape(safeSvgPaint(el.color,'#2f2f2f'));
  el.fill=svgEscape(safeSvgPaint(el.fill,'none'));
  el.textColor=svgEscape(safeSvgPaint(el.textColor,el.color));
  if(Array.isArray(el.points))el.points=el.points.map(point=>({x:finiteNumber(point?.x),y:finiteNumber(point?.y),...(Number.isFinite(point?.pressure)&&point.pressure>=0&&point.pressure<=1?{pressure:point.pressure}:{})}));
  return el;
}
function svgEscape(t){return String(t??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]))}
async function exportCanvasSVG(){
  if(!elements.length){oxToast('캔버스가 비어 있습니다');return}
  const bounds=canvasExportBounds();if(!bounds){oxToast('캔버스가 비어 있습니다');return}
  let images;try{images=await canvasExportImages()}catch(err){oxToast('SVG 내보내기 실패: '+err.message);return}
  const minx=finiteNumber(bounds.x),miny=finiteNumber(bounds.y),W=Math.max(0,finiteNumber(bounds.w)),H=Math.max(0,finiteNumber(bounds.h));
  const parts=[`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="${minx} ${miny} ${W} ${H}">`];
  parts.push(`<rect x="${minx}" y="${miny}" width="${W}" height="${H}" fill="#fafaf8"/>`);
  for(const raw of [...elements.filter(e=>e.kind==='frame'),...elements.filter(e=>e.kind!=='frame')]){
    const el=sanitizeSvgElement(raw);
    if(el.kind==='stroke'||el.kind==='highlight'){
      const ink=inkRendering(el),color=el.color||'#2f2f2f';
      if(ink.d)parts.push(`<path d="${ink.d}" fill="${ink.filled?color:'none'}" stroke="${ink.filled?'none':color}" stroke-width="${ink.width}" stroke-linecap="round" stroke-linejoin="round" opacity="${ink.opacity}"/>`);
    }else if(el.kind==='shape'){
      const x=el.x,y=el.y,w=el.w,h=el.h;
      const fill=el.fill||'none',stroke=el.color||'#2f2f2f',sw=el.width||2;
      const rot=el.rot?` transform="rotate(${el.rot} ${x+w/2} ${y+h/2})"`:'';
      let shape='';
      if(el.shape==='ellipse')shape=`<ellipse cx="${x+w/2}" cy="${y+h/2}" rx="${Math.abs(w/2)}" ry="${Math.abs(h/2)}"${rot} fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`;
      else{
        let d='';
        if(polygonPoints(el))d=polygonPoints(el).map(([px,py],i)=>(i?'L ':'M ')+px+' '+py).join(' ')+' Z';
        else if(el.shape==='diamond')d=`M ${x+w/2} ${y} L ${x+w} ${y+h/2} L ${x+w/2} ${y+h} L ${x} ${y+h/2} Z`;
        else if(el.shape==='triangle')d=`M ${x+w/2} ${y} L ${x+w} ${y+h} L ${x} ${y+h} Z`;
        else if(el.shape==='roundedRect')shape=`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${Math.min(14,w/4,h/4)}"${rot} fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`;
        else shape=`<rect x="${x}" y="${y}" width="${w}" height="${h}"${rot} fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`;
        if(d)shape=`<path d="${d}"${rot} fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`;
      }
      parts.push(shape);
      if(el.text){
        const fs=el.fontSize||14;const lines=el.text.split('\n');const lh=fs*1.3;const cy=y+h/2-(lines.length-1)*lh/2;
        lines.forEach((line,li)=>parts.push(`<text x="${x+w/2}" y="${cy+li*lh}" font-size="${fs}" font-family="sans-serif" fill="${el.textColor||el.color||'#2f2f2f'}" text-anchor="middle" dominant-baseline="middle"${rot}>${svgEscape(line)}</text>`));
      }
    }else if(el.kind==='text'){
      const fs=el.size||20;
      (el.text||'').split('\n').forEach((line,li)=>parts.push(`<text x="${el.x}" y="${el.y+(li+1)*fs*1.3-fs*.3}" font-size="${fs}" font-family="sans-serif" fill="${el.color||'#2f2f2f'}">${svgEscape(line)}</text>`));
    }else if(el.kind==='image'&&el.url){
      const rot=el.rot?` transform="rotate(${el.rot} ${el.x+el.w/2} ${el.y+el.h/2})"`:'';
      parts.push(`<image href="${svgEscape(images[el.url])}" x="${el.x}" y="${el.y}" width="${el.w}" height="${el.h}"${rot}/>`);
    }else if(el.kind==='connector'){
      const g=connGeometry(el),color=el.color||'#2f2f2f',sw=el.width||2,dash=el.lineStyle==='dashed'?' stroke-dasharray="8 6"':'';
      parts.push(`<path d="${g.d}" fill="none" stroke="${color}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"${dash}/>`);
      for(const marker of g.markers)parts.push(`<path d="${marker.d}" fill="${marker.filled?color:'none'}"${marker.filled?'':` stroke="${color}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"`}/>`);
      if(el.label){
        const b=connectorLabelBounds(el,g);
        parts.push(`<rect x="${b.x}" y="${b.y}" width="${b.w}" height="${b.h}" fill="rgba(255,255,255,.85)"/>`);
        parts.push(`<text x="${b.x+b.w/2}" y="${b.y+b.h/2}" font-size="12" font-family="sans-serif" fill="${color}" text-anchor="middle" dominant-baseline="central">${svgEscape(el.label)}</text>`);
      }
    }else if(el.kind==='frame'){
      if(el.rot)parts.push(`<g transform="rotate(${el.rot} ${el.x+el.w/2} ${el.y+el.h/2})">`);
      parts.push(`<rect x="${el.x}" y="${el.y}" width="${el.w}" height="${el.h}" rx="8" fill="rgba(47,111,237,.045)" stroke="#8ab0f2" stroke-width="1.5"/>`);
      parts.push(`<text x="${el.x+8}" y="${el.y-6}" font-size="12" font-weight="bold" font-family="sans-serif" fill="#2f6fed">${svgEscape(el.title||'Frame')}</text>`);
      if(el.rot)parts.push('</g>');
    }else if(el.kind==='doc'){
      const w=el.w||240,h=el.h||110;
      if(el.rot)parts.push(`<g transform="rotate(${el.rot} ${el.x+w/2} ${el.y+h/2})">`);
      parts.push(`<rect x="${el.x}" y="${el.y}" width="${w}" height="${h}" rx="10" fill="${el.localBlocks?svgEscape(safeSvgPaint(el.fill,'#ffffff')):'#ffffff'}" stroke="#d9d9d4" stroke-width="1.5"/>`);
      parts.push(`<text x="${el.x+12}" y="${el.y+26}" font-size="13" font-weight="bold" font-family="sans-serif" fill="#2f6fed">${svgEscape('📄 '+(el.title||'문서'))}</text>`);
      (el.excerpt||'').split('\n').slice(0,4).forEach((line,i)=>parts.push(`<text x="${el.x+12}" y="${el.y+46+i*16}" font-size="12" font-family="sans-serif" fill="#55554f">${svgEscape(line.slice(0,40))}</text>`));
      if(el.rot)parts.push('</g>');
    }
  }
  parts.push('</svg>');
  const blob=new Blob([parts.join('\n')],{type:'image/svg+xml'});
  const a=document.createElement('a');
  a.download=(canvasTitle.value||'canvas')+'.svg';
  a.href=URL.createObjectURL(blob);a.click();
  setTimeout(()=>URL.revokeObjectURL(a.href),2000);
  oxToast('SVG로 내보냈습니다');
}

/* mindmap radial layout */
function mindmapLayout(){
  const conns=elements.filter(e=>e.kind==='connector');
  if(!conns.length){oxToast('연결선이 없습니다');return}
  const degree={};for(const c of conns){if(c.startId)degree[c.startId]=(degree[c.startId]||0)+1;if(c.endId)degree[c.endId]=(degree[c.endId]||0)+1}
  const centerId=Object.keys(degree).sort((a,b)=>degree[b]-degree[a])[0];
  const center=elements.find(e=>e.id===centerId);
  if(!center){oxToast('중심 노드를 찾지 못했습니다');return}
  snapshot();
  const cb=elBBox(center);const cx=cb.x+cb.w/2,cy=cb.y+cb.h/2;
  const direct=new Set();for(const c of conns){if(c.startId===centerId&&c.endId)direct.add(c.endId);if(c.endId===centerId&&c.startId)direct.add(c.startId)}
  const nodes=[...direct].map(id=>elements.find(e=>e.id===id)).filter(Boolean);
  const R=Math.max(200,nodes.length*46);
  nodes.forEach((el,i)=>{const a=(i/nodes.length)*Math.PI*2-Math.PI/2;const b=elBBox(el);el.x=cx+Math.cos(a)*R-b.w/2;el.y=cy+Math.sin(a)*R-b.h/2});
  drawCanvas();scheduleCanvasSave()}

/* presentation mode */
let presState=null;
function startPresentation(){
  const frames=elements.map((e,i)=>({e,i})).filter(({e})=>e.kind==='frame').sort((a,b)=>a.e.y-b.e.y||a.e.x-b.e.x);
  if(!frames.length){oxToast('프레임이 없습니다. 프레임 도구로 슬라이드를 만드세요');return}
  presState={frames,idx:0};
  let ov=document.getElementById('presOverlay');
  if(!ov){ov=document.createElement('div');ov.id='presOverlay';ov.innerHTML='<canvas></canvas><div class="pres-hint">← → 이동 · ESC 종료</div><div class="pres-count"></div>';document.body.appendChild(ov);
    ov.addEventListener('click',e=>{if(e.target===ov)endPresentation()});
    presKeyHandler=e=>{if(!presState)return;if(e.key==='Escape')endPresentation();else if(e.key==='ArrowRight'||e.key===' '){presState.idx=Math.min(presState.frames.length-1,presState.idx+1);drawPresSlide()}else if(e.key==='ArrowLeft'){presState.idx=Math.max(0,presState.idx-1);drawPresSlide()}};
}
  document.removeEventListener('keydown',presKeyHandler);
  document.addEventListener('keydown',presKeyHandler);
  ov.style.display='flex';drawPresSlide()}
let presKeyHandler=null;
function endPresentation(){const ov=document.getElementById('presOverlay');if(ov)ov.style.display='none';if(presKeyHandler)document.removeEventListener('keydown',presKeyHandler);presState=null}
function drawPresSlide(){const ov=document.getElementById('presOverlay');if(!ov||!presState)return;
  const cv=ov.querySelector('canvas');const f=presState.frames[presState.idx].e;
  const mw=innerWidth*.86,mh=innerHeight*.82;const scale=Math.min(mw/f.w,mh/f.h);
  cv.width=f.w*scale*2;cv.height=f.h*scale*2;cv.style.width=f.w*scale+'px';cv.style.height=f.h*scale+'px';
  const ctx=cv.getContext('2d');ctx.scale(2*scale,2*scale);ctx.translate(-f.x,-f.y);
  ctx.fillStyle='#fafaf8';ctx.fillRect(f.x,f.y,f.w,f.h);
  const pad=60;const area={x:f.x-pad,y:f.y-pad,w:f.w+pad*2,h:f.h+pad*2};
  for(const el of elements.filter(e=>e.kind==='frame'))drawElement(ctx,el);
  for(const el of elements.filter(e=>e.kind!=='frame')){const b=elBBox(el);if(b.x<area.x+area.w&&b.x+b.w>area.x&&b.y<area.y+area.h&&b.y+b.h>area.y)drawElement(ctx,el)}
  ov.querySelector('.pres-count').textContent=(presState.idx+1)+' / '+presState.frames.length+(f.title?' · '+f.title:'')}

/* canvas templates */
function applyTemplate(name){if(!name)return;const c=s2w({x:board.clientWidth/2,y:board.clientHeight/2});snapshot();
  const mk=(kind,props)=>{const el={kind,id:uid(),...props};elements.push(el);return el};
  if(name==='flowchart'){
    const b1=mk('shape',{shape:'roundedRect',x:c.x-60,y:c.y-130,w:120,h:56,color:'#2f2f2f',fill:'#dbeafe',width:2});
    const b2=mk('shape',{shape:'diamond',x:c.x-60,y:c.y-30,w:120,h:70,color:'#2f2f2f',fill:'#fef3c7',width:2});
    const b3=mk('shape',{shape:'roundedRect',x:c.x-60,y:c.y+80,w:120,h:56,color:'#2f2f2f',fill:'#dcfce7',width:2});
    mk('connector',{x1:c.x,y1:c.y-74,x2:c.x,y2:c.y-30,color:'#2f2f2f',width:2,startId:b1.id,endId:b2.id});
    mk('connector',{x1:c.x,y1:c.y+40,x2:c.x,y2:c.y+80,color:'#2f2f2f',width:2,startId:b2.id,endId:b3.id});
    mk('text',{x:c.x-30,y:c.y-114,text:'시작',color:'#2f2f2f',size:16});
    mk('text',{x:c.x-24,y:c.y+96,text:'완료',color:'#2f2f2f',size:16});
  }else if(name==='weekly'){
    const days=['월','화','수','목','금','토','일'];
    days.forEach((d,i)=>{const x=c.x-364+i*104;mk('shape',{shape:'roundedRect',x,y:c.y-140,w:96,h:260,color:'#c9c9c2',fill:'#ffffff',width:1.5});mk('text',{x:x+30,y:c.y-128,text:d,color:'#2f6fed',size:15})});
  }else if(name==='brainstorm'){
    const center=mk('shape',{shape:'ellipse',x:c.x-70,y:c.y-40,w:140,h:80,color:'#2f2f2f',fill:'#dbeafe',width:2});
    mk('text',{x:c.x-30,y:c.y-12,text:'주제',color:'#2f2f2f',size:17});
    [[-190,-110],[190,-110],[-190,110],[190,110]].forEach(([dx,dy],i)=>{
      const sat=mk('shape',{shape:'ellipse',x:c.x+dx-60,y:c.y+dy-30,w:120,h:60,color:'#2f2f2f',fill:'#fef3c7',width:2});
      mk('connector',{x1:c.x,y1:c.y,x2:c.x+dx,y2:c.y+dy,color:'#9a9a92',width:1.5,startId:center.id,endId:sat.id});
      mk('text',{x:c.x+dx-24,y:c.y+dy-8,text:'아이디어'+(i+1),color:'#2f2f2f',size:13});
    });
  }
  drawCanvas();scheduleCanvasSave()}

/* canvas doc embed */
function createStandaloneNote(){
  if(noteEdit){oxToast('열려 있는 노트를 먼저 저장하고 닫으세요');return}
  const center=s2w({x:board.clientWidth/2,y:board.clientHeight/2});
  const note=normalizeEl({kind:'doc',x:center.x-140,y:center.y-80,w:280,h:160,title:'노트',excerpt:'',fill:'#ffffff',localBlocks:[{type:'paragraph',text:'',html:'',indent:0}]});
  snapshot();elements.push(note);selection=[elements.length-1];drawCanvas();scheduleCanvasSave();openNoteEdit(selection[0]);
}
function openDocEmbedPicker(){if(!docsCache.length){oxToast('문서가 없습니다');return}
  slashMenu.innerHTML=docsCache.slice(0,12).map(d=>`<button data-docpick="${esc(d.id)}"><strong>${esc(d.title||'제목 없음')}</strong><br><span>캔버스에 문서 카드 삽입</span></button>`).join('');
  slashMenu.classList.remove('hidden');const r=canvasToolbar.getBoundingClientRect();slashMenu.style.left=(r.left+10)+'px';slashMenu.style.top=(r.top-slashMenu.offsetHeight-8)+'px'}
slashMenu.addEventListener('click',async e=>{const btn=e.target.closest('[data-docpick]');if(!btn)return;hideSlash();try{const full=await api('/api/docs/'+btn.dataset.docpick);const excerpt=(full.blocks||[]).map(b=>b.text||'').filter(Boolean).slice(0,4).join('\n');const c=s2w({x:board.clientWidth/2,y:board.clientHeight/2});snapshot();elements.push({kind:'doc',x:c.x-120,y:c.y-55,w:240,h:110,docId:String(full.id),title:full.title||'제목 없음',excerpt});selection=[elements.length-1];drawCanvas();scheduleCanvasSave()}catch(err){oxToast('문서를 불러오지 못했습니다: '+err.message)}});
async function openDocEdgeless(doc){
  cancelQuickConnect();cancelConnectorDrag();
  activateTab('canvas');
  canvasDocId=doc.id;
  canvasDocBase=documentBase(doc);
  canvasId.value='';
  canvasTitle.value=doc.title||'제목 없음';
  let els=[];
  try{els=typeof doc.canvas_elements==='string'?JSON.parse(doc.canvas_elements||'[]'):(doc.canvas_elements||[])}catch(e){els=[]}
  elements=(els||[]).map(e=>normalizeEl(JSON.parse(JSON.stringify(e))));
  // ensure the page-content note card exists
  if(!elements.some(e=>e.kind==='doc'&&e.docId===String(doc.id)&&e.selfNote)){
    const c=s2w({x:board.clientWidth/2,y:board.clientHeight/2});
    const excerpt=(doc.blocks||[]).map(b=>b.text||'').filter(Boolean).slice(0,4).join('\n');
    elements.unshift({kind:'doc',x:c.x-140,y:c.y-100,w:280,h:160,docId:String(doc.id),title:doc.title||'제목 없음',excerpt,selfNote:true});
  }
  selection=[];undoStack=[];redoStack=[];resetZoom();
  applyEdgelessLayout(true);
  canvasSaveStatus.textContent='문서 연동 모드';
  if(typeof syncShellHeader==='function')syncShellHeader();
  drawCanvas();syncEmbedCards();
}

/* note card inline editing */
let noteEdit=null;
const NOTE_EDITABLE_TYPES=new Set(['paragraph','heading','todo','quote','code','bullet','numbered','callout']);
// This iframe owns note editing and cannot rely on the Page editor's helpers.
function setCaretEnd(el){
  el.focus();const range=document.createRange();range.selectNodeContents(el);range.collapse(false);
  const selection=getSelection();selection.removeAllRanges();selection.addRange(range);
}
function splitEditableAtCaret(el){
  const selection=getSelection();if(!selection.rangeCount)return null;
  const range=selection.getRangeAt(0);if(!el.contains(range.endContainer))return null;
  const beforeRange=range.cloneRange();beforeRange.selectNodeContents(el);beforeRange.setEnd(range.startContainer,range.startOffset);
  const afterRange=range.cloneRange();afterRange.selectNodeContents(el);afterRange.setStart(range.endContainer,range.endOffset);
  const before=document.createElement('div');before.appendChild(beforeRange.cloneContents());
  const after=document.createElement('div');after.appendChild(afterRange.cloneContents());
  return {beforeHtml:before.innerHTML,afterHtml:after.innerHTML,beforeText:before.textContent||'',afterText:after.textContent||''};
}
async function openNoteEdit(idx){
  if(noteEdit&&!await closeNoteEdit())return;
  const el=elements[idx];
  if(!el||el.kind!=='doc'||(!el.docId&&!el.localBlocks))return;
  if(el.localBlocks){noteEdit={card:el,local:true,title:el.title||'노트',blocks:JSON.parse(JSON.stringify(el.localBlocks)),dirty:false,saveTimer:null,owner:canvasOwner(),cardId:el.id,historyTaken:false};renderNoteEdit(0);return}
  const owner=canvasOwner(),cardId=el.id,docIdAtOpen=el.docId;
  let doc;
  try{doc=await api('/api/docs/'+docIdAtOpen)}catch(err){oxToast('문서를 불러올 수 없습니다: '+err.message);return}
  const card=canvasOwnerMatches(owner)&&elements.find(item=>item.id===cardId&&item.docId===docIdAtOpen);
  if(!card){oxToast('카드가 캔버스에서 삭제되었습니다');return}
  noteEdit={card,owner,cardId,docId:String(doc.id),title:doc.title||'제목 없음',base:documentBase(doc),blocks:(Array.isArray(doc.blocks)?doc.blocks:[]).map(b=>JSON.parse(JSON.stringify(b))),dirty:false,saveTimer:null};
  renderNoteEdit(0);
}
function noteNumbering(){let n=0;return noteEdit.blocks.map(b=>b.type==='numbered'?++n:(n=0,0))}
function noteRow(b,i,num){
  if(b.type==='table'||b.type==='database'){
    const wrap=document.createElement('div');wrap.className='note-structured';
    const table=document.createElement('table');table.className=b.type==='table'?'doc-table':'db-table';
    if(b.type==='database'&&Array.isArray(b.cols)){
      const head=table.createTHead().insertRow();
      for(const col of b.cols){const th=document.createElement('th');th.textContent=col.name||'';head.appendChild(th)}
    }
    const rows=Array.isArray(b.rows)?b.rows:[];
    for(const [ri,values] of rows.entries()){
      const row=table.insertRow();
      const count=b.type==='database'?Math.max(values.length,(b.cols||[]).length):values.length;
      for(let ci=0;ci<count;ci++){
        const cell=row.insertCell(),checkbox=b.type==='database'&&b.cols?.[ci]?.type==='checkbox';
        const input=checkbox?document.createElement('input'):cell;
        if(checkbox){input.type='checkbox';input.checked=!!values[ci];cell.appendChild(input)}
        else{input.contentEditable='true';input.textContent=String(values[ci]??'')}
        input.dataset.noteCell=[i,ri,ci].join(',');
      }
    }
    wrap.appendChild(table);return wrap;
  }
  if(!NOTE_EDITABLE_TYPES.has(b.type)){
    const chip=document.createElement('div');chip.className='note-static';
    chip.textContent='['+({'table':'표','database':'데이터베이스','image':'이미지','file':'파일','embed':'임베드','bookmark':'북마크','divider':'구분선'}[b.type]||b.type)+'] · Page 에디터에서 편집';
    return chip}
  const row=document.createElement('div');row.className='note-block type-'+b.type;
  if(b.type==='todo'){const chk=document.createElement('input');chk.type='checkbox';chk.className='note-todo todo-check';chk.dataset.nb=i;chk.checked=!!b.checked;row.appendChild(chk)}
  const ed=document.createElement('div');ed.className='editable';ed.contentEditable='true';ed.dataset.nb=i;
  if(b.type==='numbered')ed.dataset.number=num||'';
  ed.innerHTML=b.html?sanitizeHtml(b.html):esc(b.text||'');
  ed.style.marginLeft=(b.indent||0)*16+'px';
  row.appendChild(ed);
  return row}
function renderNoteEdit(focusIdx=-1){
  if(!noteEdit)return;
  const ov=noteEditOverlay;
  ov.innerHTML='';ov.classList.remove('hidden');
  const head=document.createElement('div');head.className='note-edit-head';
  head.innerHTML=`<span class="ne-title">📄 ${esc(noteEdit.title)}</span>`;
  const addBtn=document.createElement('button');addBtn.textContent='+ 블록';addBtn.title='블록 추가';
  const pageBtn=document.createElement('button');pageBtn.textContent='↗ 페이지';pageBtn.title='Page 에디터에서 열기';
  const closeBtn=document.createElement('button');closeBtn.textContent='✕';closeBtn.title='저장하고 닫기';
  head.append(addBtn);if(!noteEdit.local)head.append(pageBtn);head.append(closeBtn);
  const body=document.createElement('div');body.className='note-edit-body';
  const nums=noteNumbering();
  noteEdit.blocks.forEach((b,i)=>body.appendChild(noteRow(b,i,nums[i])));
  if(!noteEdit.blocks.length){const empty=document.createElement('div');empty.className='note-empty';empty.textContent='비어 있습니다 — + 블록으로 추가하세요';body.appendChild(empty)}
  addBtn.onclick=()=>{noteEdit.blocks.push({type:'paragraph',text:'',html:'',checked:false,indent:0});noteEdit.dirty=true;renderNoteEdit(noteEdit.blocks.length-1);scheduleNoteSave()};
  pageBtn.onclick=async()=>{const id=noteEdit.docId;if(await closeNoteEdit())openDocumentById(id)};
  closeBtn.onclick=()=>closeNoteEdit(false);
  body.addEventListener('input',e=>{
    const cell=e.target.closest?.('[data-note-cell]');if(cell&&noteEdit){const [i,r,c]=cell.dataset.noteCell.split(',').map(Number),b=noteEdit.blocks[i];if(b?.rows?.[r]){b.rows[r][c]=cell.type==='checkbox'?cell.checked:cell.innerText;noteEdit.dirty=true;scheduleNoteSave()}return}
    const el=e.target.closest?.('.editable');if(!el||!noteEdit)return;
    const b=noteEdit.blocks[Number(el.dataset.nb)];if(!b)return;
    b.html=sanitizeHtml(el.innerHTML);b.text=el.innerText.replace(/\n+$/,'');
    noteEdit.dirty=true;scheduleNoteSave();updateCardExcerptLive();
  });
  body.addEventListener('change',e=>{
    const cell=e.target.closest?.('input[data-note-cell]');if(cell&&noteEdit){const [i,r,c]=cell.dataset.noteCell.split(',').map(Number),b=noteEdit.blocks[i];if(b?.rows?.[r]){b.rows[r][c]=cell.checked;noteEdit.dirty=true;scheduleNoteSave()}return}
    const chk=e.target.closest?.('.note-todo');if(!chk||!noteEdit)return;
    const b=noteEdit.blocks[Number(chk.dataset.nb)];if(!b)return;
    b.checked=chk.checked;noteEdit.dirty=true;scheduleNoteSave();updateCardExcerptLive();
  });
  body.addEventListener('keydown',e=>{
    if(e.target.closest?.('[data-note-cell]')){e.stopPropagation();return}
    const el=e.target.closest?.('.editable');if(!el||!noteEdit)return;
    e.stopPropagation();
    const i=Number(el.dataset.nb);const b=noteEdit.blocks[i];if(!b)return;
    if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing&&e.keyCode!==229){
      e.preventDefault();
      const split=splitEditableAtCaret(el);
      if(split){b.html=sanitizeHtml(split.beforeHtml);b.text=split.beforeText}
      const nb={type:b.type==='heading'?'paragraph':b.type,text:split?split.afterText:'',html:split?sanitizeHtml(split.afterHtml):'',checked:false,indent:b.indent||0};
      noteEdit.blocks.splice(i+1,0,nb);
      noteEdit.dirty=true;renderNoteEdit(i+1);scheduleNoteSave();return}
    if(e.key==='Tab'){e.preventDefault();b.indent=Math.max(0,Math.min(8,(b.indent||0)+(e.shiftKey?-1:1)));noteEdit.dirty=true;renderNoteEdit(i);scheduleNoteSave();return}
    if(e.key==='Backspace'&&!el.innerText.trim()&&noteEdit.blocks.length>1){e.preventDefault();noteEdit.blocks.splice(i,1);noteEdit.dirty=true;renderNoteEdit(Math.max(0,i-1));scheduleNoteSave();return}
    if(e.key==='Escape'){e.preventDefault();closeNoteEdit(false)}
  });
  ov.append(head,body);
  positionNoteOverlay();
  if(focusIdx>=0){const editing=noteEdit;setTimeout(()=>{if(noteEdit!==editing)return;const ed=ov.querySelector(`.editable[data-nb="${focusIdx}"]`);if(ed)setCaretEnd(ed)},0)}
}
function currentNoteCard(ne){
  if(ne.local){if(!canvasOwnerMatches(ne.owner))return null;const card=elements.find(el=>el.id===ne.cardId&&el.kind==='doc'&&Array.isArray(el.localBlocks));if(card)ne.card=card;return card||null}
  if(!canvasOwnerMatches(ne.owner))return null;const card=elements.find(el=>el.id===ne.cardId&&el.docId===ne.docId);if(card)ne.card=card;return card||null;
}
function positionNoteOverlay(){
  if(!noteEdit)return;
  const card=currentNoteCard(noteEdit);
  if(!card){if(!noteEdit.dirty)closeNoteEdit(false);return}
  const sp=w2s({x:card.x,y:card.y});
  const ov=noteEditOverlay;
  ov.style.left=sp.x+'px';ov.style.top=sp.y+'px';
  if(noteEdit.local)ov.style.background=card.fill||'#ffffff';else ov.style.background='';
  ov.style.width=(card.w||240)*cam.zoom+'px';
  ov.style.height=Math.max((card.h||110)*cam.zoom,120)+'px';
}
function updateCardExcerptLive(){
  if(!noteEdit||!currentNoteCard(noteEdit))return;
  noteEdit.card.excerpt=noteEdit.blocks.map(b=>(b.text||'').trim()).filter(Boolean).slice(0,4).join('\n');
  drawCanvas();
}
function scheduleNoteSave(){
  if(!noteEdit)return;
  if(noteEdit.local&&!noteEdit.historyTaken&&currentNoteCard(noteEdit)){snapshot();noteEdit.historyTaken=true}
  clearTimeout(noteEdit.saveTimer);
  noteEdit.saveTimer=setTimeout(()=>persistNoteEdit(),800);
}
function showNoteConflict(ne){
  if(noteEdit!==ne||document.getElementById('noteConflictCopy'))return;
  const button=document.createElement('button');button.id='noteConflictCopy';button.type='button';button.textContent='초안을 복사본으로 저장하고 노트 닫기';
  button.onclick=async()=>{
    button.disabled=true;const snapshot=JSON.stringify(ne.blocks);
    try{
      const copy=await api('/api/docs',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({title:ne.title+' (충돌 복사본)',blocks:JSON.parse(snapshot),tags:ne.base.tags,collection_id:ne.base.collection_id,workspace_id:activeWorkspaceId,mode:ne.base.mode,canvas_elements:ne.base.canvas_elements})});
      oxToast('초안 복사본을 저장했습니다: '+copy.title);
      const latest=await api('/api/docs/'+ne.docId);
      if(noteEdit!==ne||JSON.stringify(ne.blocks)!==snapshot){oxToast('저장 중 초안이 바뀌어 편집을 유지합니다. 다시 복사해 주세요.');return}
      clearTimeout(ne.saveTimer);ne.dirty=false;ne.blocks=latest.blocks||[];ne.base=documentBase(latest);updateCardExcerptLive();
      if(docId.value===ne.docId){docBase=documentBase(latest);docState=(latest.blocks||[]).map(normalizeBlock)}
      await closeNoteEdit();loadDocs(false).catch(console.error);
    }catch(e){oxToast('복사본 저장 또는 최신 노트 열기 실패: '+e.message)}finally{button.disabled=false}
  };
  noteEditOverlay.appendChild(button);
}
async function persistNoteEdit(){
  const ne=noteEdit;
  if(!ne)return true;
  while(ne.saveInFlight){if(!await ne.saveInFlight)return false;if(!ne.dirty)return true}
  if(!ne.dirty)return true;
  if(ne.local){
    if(!currentNoteCard(ne)){
      oxToast('노트가 현재 캔버스에 없어 편집을 저장할 수 없습니다');
      return false;
    }
    ne.card.localBlocks=JSON.parse(JSON.stringify(ne.blocks));
    ne.card.excerpt=ne.blocks.map(b=>(b.text||'').trim()).filter(Boolean).slice(0,4).join('\n');
    ne.dirty=false;
    scheduleCanvasSave();
    drawCanvas();
    return true;
  }
  ne.dirty=false;
  const sent=JSON.parse(JSON.stringify({title:ne.title,blocks:ne.blocks}));
  const body=JSON.stringify({...sent,base:sparseDocumentBase(ne.base,['blocks'])});
  const pending=(async()=>{
    try{
      const res=await api('/api/docs/'+ne.docId,{method:'PUT',headers:{'content-type':'application/json'},body});
      ne.base=ne.dirty?documentBase({...ne.base,...sent}):documentBase(res);
      if(!ne.dirty)ne.blocks=JSON.parse(JSON.stringify(res.blocks||[]));
      const ci=docsCache.findIndex(d=>d.id===ne.docId);
      if(ci>=0)docsCache[ci]={...docsCache[ci],...res};
      if(!ne.dirty&&typeof docId!=='undefined'&&docId.value===ne.docId){
        docBase=documentBase(res);
        docState=(Array.isArray(res.blocks)?res.blocks:[]).map(normalizeBlock);
        if(!docState.length)docState=[newBlock()];
        if(document.getElementById('docs').classList.contains('active'))renderDocBlocks();
      }
      if(elements.includes(ne.card))scheduleCanvasSave();
      return true;
    }catch(err){ne.dirty=true;oxToast('노트 저장 실패: '+err.message);if(err.status===409)showNoteConflict(ne);return false}
  })();
  ne.saveInFlight=pending;
  try{return await pending}finally{if(ne.saveInFlight===pending)ne.saveInFlight=null}
}
async function closeNoteEdit(){
  const ne=noteEdit;
  if(!ne)return true;
  clearTimeout(ne.saveTimer);
  while(ne.dirty||ne.saveInFlight)if(!await persistNoteEdit())return false;
  if(noteEdit===ne){noteEdit=null;noteEditOverlay.classList.add('hidden');noteEditOverlay.innerHTML=''}
  return true;
}

// The standalone host only uses this narrow, in-memory renderer seam.  It is
// intentionally defined in this file so it can access the renderer's private
// state without publishing Hub persistence or local-document operations.
window.__oxideRenderer={
  load(next){
    cancelInk();cancelQuickConnect();cancelConnectorDrag();
    if(connectorLabelEditor)connectorLabelEditor.finish(false);
    if(noteEdit){noteEdit=null;noteEditOverlay.classList.add('hidden');noteEditOverlay.innerHTML=''}
    canvasGeneration++;elements=next.elements;cam={...next.camera};selection=[];undoStack=[];redoStack=[];draft=null;imageCache={};canvasSaveDirty=false;clearTimeout(canvasSaveTimer);canvasSaveTimer=null;
    for(const el of elements)if(el.kind==='image'){const image=new Image();image.onload=drawCanvas;image.src=el.url;imageCache[el.url]=image}
    drawCanvas();
  },
  read(){
    const out=JSON.parse(JSON.stringify(elements));
    if(textOpen){
      const value=textOverlay.value.trim(),existing=textEditId?out.find(el=>el.id===textEditId):null;
      if(existing)existing.text=value;
      else if(value)out.push({kind:'text',id:'pending-text-'+canvasGeneration,x:Number(textOverlay.dataset.wx),y:Number(textOverlay.dataset.wy),text:value,color:penColor.value,size:20});
    }
    if(connectorLabelEditor){const connector=out.find(el=>el.id===connectorLabelEditor.id);if(connector)connector.label=connectorLabelEditor.input.value}
    if(noteEdit?.local){const note=out.find(el=>el.id===noteEdit.cardId);if(note){note.localBlocks=JSON.parse(JSON.stringify(noteEdit.blocks));note.excerpt=noteEdit.blocks.map(block=>(block.text||'').trim()).filter(Boolean).slice(0,4).join('\n')}}
    return {version:'oxide-canvas-v1',elements:out,camera:{...cam}};
  },
  addImages(additions){
    snapshot();elements.push(...additions);selection=additions.map(item=>elements.indexOf(item));
    for(const el of additions){const image=new Image();image.onload=drawCanvas;image.src=el.url;imageCache[el.url]=image}
    drawCanvas();scheduleCanvasSave();
  },
  setMermaidSource(id,source){const el=elements.find(item=>item.id===id&&item._mermaidSource!==undefined);if(!el)return false;snapshot();el._mermaidSource=source;scheduleCanvasSave();return true},
  updateMermaid(id,source,url){const el=elements.find(item=>item.id===id&&item._mermaidSource===source);if(!el)return false;el.url=url;const image=new Image();image.onload=drawCanvas;image.src=url;imageCache[url]=image;drawCanvas();return true},
  viewportCenter(){return s2w({x:board.clientWidth/2,y:board.clientHeight/2})},
  generation(){return canvasGeneration}
};
