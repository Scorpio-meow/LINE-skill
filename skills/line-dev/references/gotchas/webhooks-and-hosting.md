# Gotchas: webhooks, signatures, slow work, hosting

Field-tested failure modes from production LINE bots, checked against the official docs. Each entry:
**symptom or rule -> cause -> fix**, plus the page to re-check (paths relative to
`https://developers.line.biz/en/`). Numbers marked "(at the time of writing)" were checked in 2026-12.

## Contents
1. Receiving and signatures
2. Idempotency, ordering and slow work
3. Hosting and deployment traps

## 1. Receiving and signatures

**Signature never matches.** The body was parsed and re-serialized before hashing (`req.json()` then
`JSON.stringify`, `express.json()` before the check, framework body parsers). Any change - key order,
spacing, `\u` escapes for CJK/emoji, `\/` - breaks the HMAC. Simple bodies like the Verify ping may happen
to match, so it "works" until a real message with Chinese text or emoji arrives. Hash the exact raw bytes,
then parse:
```ts
// Any runtime with Web Crypto and Request/Response handlers: Deno, Bun, Node >= 20, edge runtimes
export async function verifyLineSignature(raw: string, sig: string | null, secret?: string) {
  if (!sig || !secret) return false;                                    // fail closed
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey("raw", enc.encode(secret),
    { name: "HMAC", hash: "SHA-256" }, false, ["verify"]);
  let mac: Uint8Array;
  try { mac = Uint8Array.from(atob(sig), (c) => c.charCodeAt(0)); } catch { return false; }
  return crypto.subtle.verify("HMAC", key, mac, enc.encode(raw));      // constant-time
}
// handler: if (!SECRET) return new Response("channel secret is not set", { status: 500 });
//          const raw = await req.text();
//          if (!(await verifyLineSignature(raw, req.headers.get("x-line-signature"), SECRET)))
//            return new Response("invalid signature", { status: 403 });
//          const body = JSON.parse(raw);
```
Node/Express: `express.raw({ type: "*/*" })` on the webhook route and `crypto.timingSafeEqual` on
equal-length buffers, or the official SDK's middleware. Python: `await request.body()` (FastAPI/Starlette),
`request.get_data()` (Flask), then `hmac.compare_digest`. Re-check: `docs/messaging-api/verify-webhook-signature/`.

**Signature mismatches although the code is right.** Wrong channel's secret - a project with a Messaging
API channel *and* a LINE Login/LIFF channel has two different secrets; the webhook uses the Messaging API
one. Also: the secret was reissued, the env var has a trailing newline/space (`.trim()` it), or a proxy
rewrote the body.

**Fail closed.** If the secret is missing, refuse (500) - don't log a warning and accept. Don't ship "test
mode" bypasses keyed on env vars; sign test fixtures instead. Reject a missing or wrong signature *before*
any work, or anyone can forge postbacks and make you spend quota. Compare in constant time, never `===`.
Answering your own signature failures with a distinct status/body (e.g. 403 "invalid signature") makes it
obvious later whether a 401 came from your code or from a gateway in front of it.

**Console "Verify" fails but real messages work (or the reverse).** Verify (and connectivity checks) send
`{"destination": "...", "events": []}`. Code like `body.events[0].replyToken` crashes -> 500. Loop over
`events ?? []` and return 200. Re-check: `docs/messaging-api/verify-webhook-url/`.

**Route by `event.type`, then `source.type` (user/group/room).** Events with a reply token: message,
`messageEdited`, postback, follow, join, memberJoined, videoPlayComplete, beacon, accountLink, membership (none
while the channel is in `standby`). Without: unsend, unfollow, leave, memberLeft - anything you send for those
is a push that counts toward the monthly quota. Which events arrive in 1:1 vs
group vs multi-person chats is tabled in `docs/messaging-api/receiving-messages/` (e.g. follow/unfollow are
1:1 only - unfollow means the user blocked you; join/leave/memberJoined/memberLeft are group/room only; edit
events are group-only at the time of writing).

**New event types and fields appear without notice** (`messageEdited` is newer than most tutorials).
Ignore unknown `type`s and extra fields; don't use strict schemas that reject them.

**`source.userId` is missing.** Only present on some events, and absent for users who never consented to
profile access (e.g. accounts only ever used on LINE for PC). Handle `undefined`. For group chats the reference
promises it only in message events; button taps (postbacks) in groups carried it in production, but a permission check
must refuse when it's missing.
Re-check: `docs/messaging-api/user-consent/`, `reference/messaging-api/#common-properties`.

**`mode: "standby"` events** have no reply token: another module is handling the chat - don't send.

**Don't IP-allowlist or IP-rate-limit the webhook.** LINE doesn't publish its source IPs and they change; a
429 from you is a failed delivery. `X-Forwarded-For` is client-controlled anyway. The signature is the gate.
Re-check: `docs/messaging-api/development-guidelines/#prohibiting-ip-address-restrictions`.

**Flex/template messages a user sends via `liff.sendMessages()`** produce no webhook; other types do.

## 2. Idempotency, ordering and slow work

**`request_timeout` in the webhook error statistics, duplicates, or replies minutes late.** The handler
awaits slow work (LLM, DB, downloads, chains of LINE API calls - even per-message profile lookups) before
responding. LINE counts a response slower than about 2 s (at the time of writing) as a failure and, if
redelivery is enabled, sends the events again. Verify -> persist/enqueue -> return 200 -> process in the
background. The error statistics are off by default: turn on Error statistics aggregation on the console's
Messaging API tab first, and errors from before that aren't shown.
Re-check: `docs/messaging-api/check-webhook-error-statistics/`.

**Fire-and-forget isn't durable.** `handle(events).catch(...)` without storage responds fast but loses
events on crash/redeploy and nothing retries. For production, store first (DB row/queue), then process.

**Dedupe with a unique INSERT, never an upsert.** Key on `webhookEventId` (every event type has it; it's
unchanged on redelivery, `deliveryContext.isRedelivery` is true) - `message.id` only covers message events.
An upsert "succeeds" on the redelivered copy, so the pipeline runs twice (duplicate cards). An in-memory Set
is lost on restart and not shared across instances.
```sql
create table line_events (webhook_event_id text primary key, payload jsonb not null, received_at timestamptz default now());
insert into line_events (webhook_event_id, payload) values ($1, $2) on conflict do nothing returning webhook_event_id; -- no row = duplicate
```
`payload` holds whatever users typed, passwords included: redact it and give it an expiry
(`security-and-architecture.md`, section 3).

When the dedupe itself is what's broken or under review, fix it properly - keyed on `webhookEventId`, for
every event type (a `message.id`-only fix leaves postbacks, joins and unsends unprotected). When you're
fixing an unrelated bug, suggest dedupe rather than bolting new tables onto that fix.

**Returning 500 "so LINE sends it again" loses events.** Redelivery is off until you turn on "Webhook redelivery"
(console > Messaging API tab). Even then it happens only without a 2xx, on an undisclosed schedule, and isn't
guaranteed. So retry a failed insert yourself first, and when you do rely on redelivery:
- Delete the dedupe row *this* request inserted before you return the 5xx, or the second copy is dropped as a
  duplicate. Keep the rows of events in the same body that succeeded: the whole request is sent again. If the
  database is what failed, that delete fails too. A `done_at` column is sturdier: a row means "received", `done_at`
  means "finished", and a scheduled job picks up rows that never finished (next entry).
- Ask for it only while nothing visible has happened (no reply sent, nothing created).
- A late `leave` or `memberLeft` can undo a newer re-join, and with it start your data purge. Compare the event's
  `timestamp` with the last change you applied before acting on it.
- Skip an event only on a real duplicate. If the dedupe insert fails for another reason (table missing, timeout),
  process the event without dedupe and log it: treating that as "already seen" silently stops the whole bot.
Re-check: `docs/messaging-api/receiving-messages/#enable-webhook-redelivery`.

**Claim before slow work** when more than one path can process a stored message (realtime path + periodic
flush, retries, several instances): `update ... set claimed_at = now() where id = $1 and claimed_at is null
returning id`; release with an attempts counter and give up after N. Without it, a 13-second LLM call was
enough for a cron flush to build a second identical card.

**A message stays "processing" forever.** The platform stopped the worker after you had returned 200: LINE won't
resend, and your `catch` never ran to release the claim. Let a scheduled job release claims older than your longest
normal run, but first check that the run left no result, which means storing the source message ID with everything it
writes. By then the reply token has expired, so the answer costs a push, and "tomorrow" in the text counts from the
event's `timestamp`, not from now.

**Order matters per chat.** Redeliveries can arrive out of order (use `timestamp`), and with slow LLM calls a
follow-up message ("add this too") can be processed before its parent exists. Serialize processing per chat
(lock table + owner token; session advisory locks don't work through an HTTP database API or a
transaction-mode pooler).

**An image and the text explaining it are separate events,** sometimes seconds apart or from different
people. Bind them by sender + short time window, or (authoritatively) by the user quoting the image. If you store files
in the background, the text can be processed before the file is saved: note "file on its way" as soon as its event
arrives, and let that sender's next text wait for it a few seconds (up to 15 s worked in production and still left
time to reply).

## 3. Hosting and deployment traps

**401/403 before your code runs** (Verify fails, function logs empty). A platform auth layer rejects LINE,
which sends no `Authorization` header:
- **Some serverless platforms verify a JWT by default** -> turn that off for the webhook function, not for the whole
  project, and do it in the platform's config file if it has one (a flag on the deploy command is lost the next time
  someone deploys without it). Do the same for LIFF API functions that verify the LINE ID token themselves; every route
  must then authenticate itself. Look up the exact setting in the docs of the platform the user is on.
- Login walls on preview deployments, zero-trust access proxies, API-gateway authorizers, basic auth on staging:
  exempt the webhook path.
- Tell them apart: the gateway's 401 has the gateway's error body and leaves no log line from your function;
  your own failures carry your body/status. A one-line curl with a correctly signed body shows which layer
  answered.

**Background work dies after the response.** A bare un-awaited promise can be killed as soon as you return. Hand it to
the platform's "keep running after the response" call (often named `waitUntil`; where it lives differs per platform, so
check its docs) - or use a queue/job table for anything longer than the platform allows.

**Cold starts eat the timeout.** Keep the webhook entry small; acknowledge before loading heavy modules.

**Secrets.** Set them from a file, a prompt or the dashboard, not as values typed on a command line (shell history).
A local `.env` is usually not deployed - and not ignored by git unless a rule covers it: a `.gitignore` generated by a
platform's CLI may list `.env.local` but not `.env`, so check with `git check-ignore -v <file>` and tell the user to add
the secrets file before committing. `KEY=` sets an empty string (so `?? default` doesn't apply, `Number("")` is 0) -
comment unused keys out. A secret stored in two places (function env + DB vault used by cron) silently 403s when they
drift - set both from one generated value and compare digests. A missing LIFF URL silently produces cards without
buttons - fail loudly at startup when required settings are missing.

**Local development** needs a public HTTPS URL with a valid certificate: a tunnel tool +
`line_api.py webhook-set` / `webhook-test`, and switch back afterwards (URL changes can take up to a minute
to apply, at the time of writing). Re-check: `docs/messaging-api/ssl-tls-spec-of-the-webhook-source/`,
`reference/messaging-api/#set-webhook-endpoint-url`.

**Serverless function surprises** (each seen in production; not every platform does this, so verify on yours): HTML
responses are rewritten to `text/plain` with a sandbox CSP, so redirect (302) to your LIFF app instead of serving pages;
an uncaught async error kills the instance and the browser shows a **CORS error** (a 503 without CORS headers) - check
function logs before touching CORS; outbound SMTP on ports 25/587 is blocked.

**LIFF hosting.** Point the LIFF endpoint URL at the stable production address, never a per-deploy preview
URL (it freezes on that build). Some hosts treat a CLI upload as a preview unless you name the production branch, so
check which URL the deploy changed. Disable HTML caching. `VITE_*`/`NEXT_PUBLIC_*` variables are public and baked in at
build time - LIFF ID and API base URL only, never secrets; rebuild after changing them. A build made with your local
`.env` puts the *test* LIFF ID and API on production: before uploading, search the built files for both.

**Windows PowerShell scripting.** `curl` is an alias of `Invoke-WebRequest`; send bodies as UTF-8 bytes and
strip CRLF, or Chinese/Japanese text in rich menu/Flex JSON gets mangled (use `curl.exe` or the bundled
Python scripts).
