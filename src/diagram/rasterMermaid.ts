/** Render untrusted Mermaid as a local raster, never as live SVG in the canvas. */
let serial = 0;
let queue: Promise<unknown> = Promise.resolve();
export function rasterMermaid(source: string): Promise<string> {
  const task = queue.then(() => render(source));
  queue = task.catch(() => {});
  return task;
}
export function hasUnsupportedMermaidContent(source: string): boolean {
  return /%%\s*\{|^\s*---\s*$|<\s*\/?\s*[a-z][^>]*>|(?:https?:|\/\/|data:|javascript:)|!\[[^\]]*\]\s*\(|\burl\s*\(|^\s*click\s+\S+|@\s*\{[^}]*\b(?:img|icon)\s*:/im.test(source);
}
async function render(source: string): Promise<string> {
  let unsupported = false;
  let container: HTMLDivElement | undefined;
  try {
    if (!source.trim()) throw new Error('Diagram source is empty');
    unsupported = hasUnsupportedMermaidContent(source);
    if (unsupported) throw new Error('Unsupported active content');
    const mermaid = (await import('mermaid')).default;
    mermaid.initialize({startOnLoad:false, securityLevel:'strict', suppressErrorRendering:true, htmlLabels:false, flowchart:{htmlLabels:false}, sequence:{useMaxWidth:false}});
    const id = `oxide-mermaid-${++serial}`;
    container = document.createElement('div');
    container.style.cssText = 'position:fixed;left:-10000px;top:0;visibility:hidden';
    document.body.appendChild(container);
    const {svg} = await mermaid.render(id, source, container);
    const doc = new DOMParser().parseFromString(svg, 'image/svg+xml');
    const root = doc.documentElement;
    if (root.localName !== 'svg' || doc.querySelector('parsererror')) throw new Error('Invalid diagram output');
    root.querySelectorAll('script,foreignObject,image,a,iframe,object,embed').forEach(node => node.remove());
    root.querySelectorAll('*').forEach(node => {
      for (const attr of Array.from(node.attributes)) {
        if (/^on/i.test(attr.name) || (/^(?:href|xlink:href)$/i.test(attr.name) && !attr.value.startsWith('#')) || /(?:https?:|\/\/|data:|javascript:|@import|url\(\s*['"]?(?!#))/i.test(attr.value)) node.removeAttribute(attr.name);
      }
    });
    root.querySelectorAll('style').forEach(style => { if (/(?:https?:|\/\/|data:|javascript:|@import|url\(\s*['"]?(?!#))/i.test(style.textContent || '')) style.remove(); });
    const view = (root.getAttribute('viewBox') || '').split(/[ ,]+/).map(Number);
    const width = Math.max(1, Math.min(2048, view[2] || parseFloat(root.getAttribute('width') || '') || 600));
    const height = Math.max(1, Math.min(2048, view[3] || parseFloat(root.getAttribute('height') || '') || 400));
    root.setAttribute('width', String(width)); root.setAttribute('height', String(height));
    const url = URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(root)], {type:'image/svg+xml'}));
    try {
      const image = new Image();
      await new Promise<void>((resolve, reject) => { image.onload = () => resolve(); image.onerror = () => reject(new Error('Diagram preview could not be drawn')); image.src = url; });
      const canvas = document.createElement('canvas'); canvas.width = Math.ceil(width); canvas.height = Math.ceil(height);
      const context = canvas.getContext('2d'); if (!context) throw new Error('Canvas unavailable');
      context.fillStyle = '#fff'; context.fillRect(0, 0, canvas.width, canvas.height); context.drawImage(image, 0, 0, canvas.width, canvas.height);
      return canvas.toDataURL('image/png');
    } finally { URL.revokeObjectURL(url); }
  } catch {
    const canvas = document.createElement('canvas'); canvas.width = 600; canvas.height = 200;
    const context = canvas.getContext('2d');
    if (!context) throw new Error('Canvas unavailable');
    context.fillStyle = '#fff5f5'; context.fillRect(0, 0, 600, 200); context.fillStyle = '#a32424'; context.font = '20px sans-serif';
    context.fillText(unsupported ? '지원하지 않는 외부 콘텐츠가 있습니다' : 'Mermaid 문법을 확인해 주세요', 24, 72); context.font = '16px sans-serif'; context.fillText('더블클릭하여 소스를 수정하세요.', 24, 108);
    return canvas.toDataURL('image/png');
  } finally { container?.remove(); }
}
