import { downloadOxideAssets, uploadOxideAssets } from './oxideAssets';

export interface OxideBoardRow {
  readonly id: string;
  readonly revision: number;
  readonly snapshot: unknown;
  /** Present only on the legacy endpoint; native responses intentionally omit it. */
  readonly owner_id?: string;
}

export class OxideBoardConflictError extends Error {
  constructor() {
    super('다른 기기에서 먼저 저장된 내용이 있습니다.');
    this.name = 'OxideBoardConflictError';
  }
}

type FetchLike = (input: string, init?: RequestInit) => Promise<Response>;
type ExpectedOwner = () => string | null;

/** The native Oxide endpoint. The old /api/board endpoint is read-only fallback data. */
export function createOxideBoardClient(fetchImpl: FetchLike = fetch, expectedOwner?: ExpectedOwner) {
  const uploaded = new Map<string, number>();
  const operation = (owner: string | null) => {
    return async (path: string, init?: RequestInit) => {
      if (expectedOwner && expectedOwner() !== owner) throw new Error('Signed-in account changed; reload before accessing this board.');
      const headers = new Headers(init?.headers);
      if (owner) headers.set('X-Oxide-Expected-Owner', owner);
      headers.set('X-Oxide-Asset-Refs', '1');
      const response = await fetchImpl(path, { credentials: 'same-origin', ...init, headers });
      if (expectedOwner && expectedOwner() !== owner) throw new Error('Signed-in account changed; reload before accessing this board.');
      return response;
    };
  };
  return {
    async get(): Promise<OxideBoardRow | null> {
      const owner = expectedOwner?.() ?? null;
      const call = operation(owner);
      const response = await call('/api/oxide-board');
      if (response.status === 404) return null;
      if (!response.ok) throw new Error(await describe(response));
      const row = await response.json() as OxideBoardRow;
      return { ...row, snapshot: await downloadOxideAssets(row.snapshot, call, uploaded, owner ?? '') };
    },
    /** Only used as a migration source; this endpoint is never written by the Oxide host. */
    async getLegacy(): Promise<OxideBoardRow | null> {
      const owner = expectedOwner?.() ?? null;
      const call = operation(owner);
      const response = await call('/api/board');
      if (response.status === 404) return null;
      if (!response.ok) throw new Error(await describe(response));
      return response.json() as Promise<OxideBoardRow>;
    },
    async create(snapshot: unknown, legacyRevision?: number): Promise<OxideBoardRow> {
      const owner = expectedOwner?.() ?? null;
      const call = operation(owner);
      const storedSnapshot = await uploadOxideAssets(snapshot, call, uploaded, owner ?? '');
      const response = await call('/api/oxide-board', {
        method: 'POST', headers: { 'content-type': 'application/json', ...(legacyRevision === undefined ? {} : { 'x-oxide-legacy-revision': String(legacyRevision) }) }, body: JSON.stringify(storedSnapshot),
      });
      if (response.status === 409) throw new OxideBoardConflictError();
      if (!response.ok) throw new Error(await describe(response));
      const row = await response.json() as OxideBoardRow;
      // Both 201 and the idempotent 200 response correspond to our submitted snapshot.
      return { ...row, snapshot };
    },
    async update(id: string, expectedRevision: number, snapshot: unknown): Promise<Pick<OxideBoardRow, 'id' | 'revision'>> {
      const owner = expectedOwner?.() ?? null;
      const call = operation(owner);
      const response = await call(`/api/oxide-board/${encodeURIComponent(id)}`, {
        method: 'PUT', headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ expectedRevision, snapshot: await uploadOxideAssets(snapshot, call, uploaded, owner ?? '') }),
      });
      if (response.status === 409) throw new OxideBoardConflictError();
      if (!response.ok) throw new Error(await describe(response));
      return response.json() as Promise<Pick<OxideBoardRow, 'id' | 'revision'>>;
    },
  };
}

async function describe(response: Response): Promise<string> {
  if (response.status === 401) return '로그인이 만료되었습니다. 다시 로그인해 주세요.';
  try {
    const body = await response.json() as { error?: string };
    if (body.error) return `${response.status} ${body.error}`;
  } catch { /* a plain upstream error still gets an honest status */ }
  return `${response.status} ${response.statusText}`;
}
