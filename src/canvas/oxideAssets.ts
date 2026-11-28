/** Hosted-only attachment representation. Portable snapshots always contain data URLs. */
const PREFIX = 'oxide-asset-v1:';
const CHUNK = 500_000;
type Call = (path: string, init?: RequestInit) => Promise<Response>;
const hex = (bytes: ArrayBuffer) => Array.from(new Uint8Array(bytes), b => b.toString(16).padStart(2, '0')).join('');
async function digest(text: string) { return hex(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text))); }

async function transform(snapshot: unknown, replace: (value: string) => Promise<string>): Promise<unknown> {
  if (!snapshot || typeof snapshot !== 'object') return snapshot;
  const root = snapshot as { elements?: unknown[] };
  if (!Array.isArray(root.elements)) return snapshot;
  const elements = [];
  for (const raw of root.elements) {
    if (!raw || typeof raw !== 'object') { elements.push(raw); continue; }
    const element = raw as { kind?: unknown; url?: unknown };
    if (element.kind !== 'image' || typeof element.url !== 'string') { elements.push(raw); continue; }
    elements.push({ ...element, url: await replace(element.url) });
  }
  return { ...root, elements };
}

export async function uploadOxideAssets(snapshot: unknown, call: Call, uploaded = new Map<string, number>(), owner = ''): Promise<unknown> {
  // Keep small existing boards in the original inline format and avoid consuming
  // one storage row per tiny image. Leave headroom for the update envelope.
  if (new TextEncoder().encode(JSON.stringify(snapshot)).byteLength <= 1_500_000) return snapshot;
  const cached = new Map<string, Promise<string>>();
  return transform(snapshot, async value => {
    if (!/^data:image\/(?:png|jpeg|webp);base64,/i.test(value)) return value;
    let task = cached.get(value);
    if (!task) {
      task = (async () => {
        const ids: string[] = [];
        for (let offset = 0; offset < value.length; offset += CHUNK) {
          const part = value.slice(offset, offset + CHUNK), id = await digest(part);
          const key = `${owner}:${id}`;
          if ((uploaded.get(key) ?? 0) < Date.now() - 86400_000) {
            const response = await call(`/api/oxide-asset/${id}`, { method: 'PUT', headers: { 'content-type': 'text/plain' }, body: part });
            if (!response.ok) throw new Error(`Attachment upload failed (${response.status}).`);
            if (uploaded.size >= 2048) uploaded.clear();
            uploaded.set(key, Date.now());
          }
          ids.push(id);
        }
        return PREFIX + ids.join('.');
      })();
      cached.set(value, task);
    }
    return task;
  });
}

export async function downloadOxideAssets(snapshot: unknown, call: Call, uploaded = new Map<string, number>(), owner = ''): Promise<unknown> {
  const cache = new Map<string, Promise<string>>();
  return transform(snapshot, async value => {
    if (!value.startsWith(PREFIX)) return value;
    const ids = value.slice(PREFIX.length).split('.');
    if (!ids.length || ids.length > 68 || ids.some(id => !/^[a-f0-9]{64}$/.test(id))) throw new Error('Invalid attachment reference.');
    const chunks: string[] = [];
    for (const id of ids) {
      let promise = cache.get(id);
      if (!promise) {
        promise = (async () => {
          const response = await call(`/api/oxide-asset/${id}`);
          if (!response.ok) throw new Error(`Attachment download failed (${response.status}).`);
          const text = await response.text();
          if (await digest(text) !== id) throw new Error('Attachment integrity check failed.');
          if (uploaded.size >= 2048) uploaded.clear();
          uploaded.set(`${owner}:${id}`, Date.now());
          return text;
        })();
        cache.set(id, promise);
      }
      chunks.push(await promise);
    }
    return chunks.join('');
  });
}
