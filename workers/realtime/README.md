# choi01-realtime

A separate Cloudflare Worker that relays WebSocket messages between the
devices of a single board owner, so a write on the iPad appears on the PC in
real time. Persistence stays in D1 through the existing save API; this Worker
stores nothing durable.

## What it does

- `BoardRoom` is a **SQLite-backed** Durable Object. Each owner's board maps to
  one room via `BOARD_ROOM.idFromName(ownerEmail + NUL + boardId)`.
- The Pages Function (`functions/api/realtime/[id].ts`) admits a socket only
  after it checks the request's `Origin` (this site only), the Access login and
  that the caller owns the board. It forwards a fresh request with no cookies,
  carrying only `Upgrade` and `X-Realtime-Expires` (12 hours ahead).
- Sockets hibernate. Each carries an attachment: a random `clientId`, a colour
  and the expiry. After expiry the next message closes the socket (4001) and the
  client reconnects through the Function, which re-checks everything.
- Limits, because the free-plan quota is shared by the whole account: at most
  16 sockets per room and 60 messages per second per socket (over that closes
  with 1008); frames over 256 KB are dropped.
- Client frames (JSON text only; anything malformed is dropped):
  - `{ type: 'presence', x, y, name? }`: rebroadcast to the others as
    `{ type: 'presence', clientId, color, x, y, name? }`. `name` is at most 40
    characters.
  - `{ type: 'changes', upserts, removes, baseRevision? }`: rebroadcast to the
    others as-is plus `clientId`; `upserts` and `removes` are each capped at
    2000. Clients must validate upserts before applying them.
- Server frames: `welcome` (to the newcomer, with the current peers), `join`
  (to the others when a device arrives) and `leave` (when one goes; clients
  should treat a repeated `leave` as harmless).
- The default `fetch` returns 404: the Worker is reached only through the
  Pages binding.

## Client

`src/canvas/boardRealtime.ts` (wrapped by `useBoardRealtime`) connects once a
signed-in board is on the canvas. Each attempt starts with one plain GET: the
Function answers 503 while the binding is missing (checked before anything
else) and 426 once it exists, because a browser cannot read the status of a
failed WebSocket handshake. On 426 it opens the socket; on 401/403/404/503 it
stays off; other failures retry after 1, 2, 5, 10 and 30 s, then it waits
until the page is visible again or the network returns. It sends local edits
as diffs (150 ms debounce, frames under 240 KB and 2000 items), cursor
positions (at most every 50 ms), and after each save the saved revision. A
device receiving that announcement fetches the saved board and continues
from that revision only if it already holds the content (or takes it over
when it has nothing unsaved), so alternating edits on two devices do not end
in the save-conflict choice and a dropped frame can never let a save erase
work. The comment at the top of that file has the details.

## Free plan

The key-value Durable Object backend is not available on the Workers Free plan,
so `BoardRoom` is registered with `new_sqlite_classes` (SQLite backend) in
`wrangler.toml`. No paid product is used.

## Deploy order

The Pages site reaches this Worker through a Durable Object binding in the
root `wrangler.toml` (`script_name = "choi01-realtime"`). A binding to a
Worker that does not exist can make the Pages deploy fail, so the Worker must
be deployed first and must stay deployed.

The Worker is deployed by Cloudflare Workers Builds, connected to this GitHub
repository (project `choi01-realtime`, root directory `workers/realtime`, no
build command, deploy command `npx wrangler deploy`). Every push to `main`
redeploys it. This needs no local login, so it can be set up from a tablet.
To deploy by hand instead: `npx wrangler login` once, then
`npm run deploy:realtime`.

If the binding is removed, `functions/api/realtime/[id].ts` answers every
request with 503 `{ error: 'realtime not available' }`, clients stay offline
after one probe, and the rest of the site keeps working.