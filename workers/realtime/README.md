# choi01-realtime

A separate Cloudflare Worker that relays WebSocket messages between the
devices of a single board owner, so a write on the iPad appears on the PC in
real time. Persistence stays in D1 through the existing save API; this Worker
stores nothing durable.

## What it does

- `BoardRoom` is a **SQLite-backed** Durable Object. Each board maps to one
  room via `BOARD_ROOM.idFromName(boardId)`.
- Sockets hibernate; every accepted socket carries a small attachment with a
  random `clientId` and a display colour.
- It forwards two kinds of JSON text frames (at most 256 KB, malformed or
  oversize frames are dropped):
  - `{ type: 'presence', x, y, name? }` — rebroadcast to the other sockets as
    `{ type: 'presence', clientId, color, x, y, name? }`.
  - `{ type: 'changes', upserts, removes, baseRevision? }` — rebroadcast to the
    other sockets as-is plus `clientId`. `upserts` and `removes` are each capped
    at 2000 items.
- On connect it sends `{ type: 'welcome', clientId, color, peers }`; on close it
  broadcasts `{ type: 'leave', clientId }`.
- The default `fetch` returns 404: the Worker is only ever reached through the
  Pages binding, never directly.

## Free plan

The key-value Durable Object backend is not available on the Workers Free plan,
so `BoardRoom` is registered with `new_sqlite_classes` (SQLite backend) in
`wrangler.toml`. No paid product is used.

## Deploy order

The Pages site reaches this Worker through a Durable Object binding that names
it (`script_name = "choi01-realtime"`). A binding to a Worker that was never
deployed can make the Pages deploy fail, so the binding in the root
`wrangler.toml` stays commented out until the Worker exists:

1. `npx wrangler login` (once per machine)
2. `npm run deploy:realtime` (runs `wrangler deploy --config workers/realtime/wrangler.toml`)
3. Uncomment the `[[durable_objects.bindings]]` block in the root `wrangler.toml` and push.

Until then, `functions/api/realtime/[id].ts` answers 503
`{ error: 'realtime not available' }`, clients stay offline quietly, and the
rest of the site keeps working.