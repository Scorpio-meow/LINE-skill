# Gotchas: LIFF and LINE Login

Field-tested failure modes from production LIFF apps, checked against the official docs. Each entry:
**symptom or rule -> cause -> fix**, plus the page to re-check (paths relative to
`https://developers.line.biz/en/`). Numbers marked "(at the time of writing)" were checked in 2026-12.

## Contents
1. SDK version first
2. Identity on the server
3. Token expiry and re-login
4. User IDs and providers
5. init, deep links and the in-app browser
6. LINE Login web flow and sessions

## 1. SDK version first

Check the warnings in `docs/liff/release-notes/` and the LIFF-tagged news before touching LIFF code:
LINE deprecates SDK versions, sometimes for security reasons, and later restricts them on the platform side.
Pin the version in `package.json`/the CDN path and tell the user when theirs is affected.

**Login broken or the page dead since late November 2026: LINE now blocks SDK v2.20.0-v2.31.0.** These versions
have an XSS (CVE-2026-112148, advisory GHSA-wppr-qmp4-w627; fixed in v2.31.1): a LIFF app or LINE MINI App
opened in an external browser from a crafted URL can run attacker JavaScript on the app's domain and read access
tokens and on-screen data. Opening the **endpoint URL** (not the `liff.line.me` LIFF URL) in LINE's in-app
browser counts as an external browser too. In both of those browsers:
- since 2026-11-24, `liff.login()` from an affected version fails;
- since 2026-11-25, the CDN fixed path of an affected version returns **403**, so the `<script>` never loads and
  the code after it breaks with `liff is not defined`.

**"It still works from the chat" doesn't mean the version is fine.** The CDN answers by browser: measured on
2026-12-25, `versions/2.27.2/sdk.js` gave 403 to Chrome and to LINE's in-app browser but 200 to a LIFF browser
user agent (observed, not in the docs, and it may change). So people who open the page from the chat are still
running the vulnerable version: tell the user that, and test with a normal browser. npm
and self-hosted copies aren't covered by the CDN block and stay vulnerable until you update. LINE also emails
affected channels' admins ("Update LIFF SDK before external browser restrictions"); treat such an email as "this
channel still serves a vulnerable version". Re-check: `news/2026/11/24/liff-sdk-issue/`,
`news/2026/10/20/liff-sdk-issue/`, `docs/liff/release-notes/`.

When the user needs to find and fix affected code:
- **Find every copy.** The version that ships is what matters, not the range in `package.json`: read the
  resolved `@line/liff` version in the lockfile (`bun.lock`, `package-lock.json`, `yarn.lock`,
  `pnpm-lock.yaml`), including LIFF plugins/templates that depend on it; grep HTML/templates for
  `static.line-scdn.net/liff/edge/versions/<x.y.z>/sdk.js`; look for vendored or self-hosted `sdk.js` copies.
  At runtime `liff.getVersion()` prints the loaded version. Check every LIFF app / MINI App on the channel.
- **Look at what is live, not only at the repo.** A local lockfile shows what the next build would use: one project's
  said 2.31.0 while production still served 2.29.1. Open every deployed endpoint, test and preview deployments
  included, and check the version there.
- **Fix by integration type.** CDN edge path (`/liff/edge/2/sdk.js`) is already updated - nothing to do.
  CDN fixed path: change the version in the URL. npm: bump `@line/liff` (using the project's package manager),
  make sure the lockfile changes, then rebuild and **redeploy** - an updated lockfile in git doesn't help users
  until the new bundle is live (watch for CDN/service-worker caches serving the old bundle).
- **Which version.** v2.31.1 is the minimum fix; v2.32.1 was the latest in 2026-12 (read the current one from
  the release notes). Newer releases may change behaviour: v2.31.2 stopped replacing `?` with `&` in LIFF URL
  query values in the LIFF browser, which affects apps that pass URLs (e.g. `return_url`) as query params -
  recommend the current latest but tell the user to test that, or pin the minimum fix first if the app is down
  and they can't test right away.
- **Afterwards.** The news reports no confirmed attacks and doesn't ask for anything beyond the update; say
  that rather than inventing incident steps. Confirm with `liff.getVersion()` on the deployed site.

## 2. Identity on the server

**Never trust identity from the client.** A `userId` in a query string or body, or `getProfile()` /
`getDecodedIDToken()` results forwarded to the server, can be forged. Send `liff.getIDToken()` as
`Authorization: Bearer <idToken>`, verify it on the server, and use the verified `sub` as the user ID:
- `POST https://api.line.me/oauth2/v2.1/verify` (form body: `id_token`, `client_id` = the **LINE Login
  channel ID** that hosts the LIFF app - not the Messaging API channel ID; it's on that channel's Basic
  settings tab; for a MINI App, the channel ID of the internal channel it runs on). An expired token comes back as
  `error_description: "IdToken expired."`, a wrong channel ID as `"Invalid IdToken Audience."`; or
- local JWT verification: LIFF/native tokens are ES256, keys at `https://api.line.me/oauth2/v2.1/certs`,
  `iss = https://access.line.me`, `aud` = LINE Login channel ID (web-login tokens are HS256 with the channel
  secret).
```ts
import { createRemoteJWKSet, jwtVerify } from "jose";
const JWKS = createRemoteJWKSet(new URL("https://api.line.me/oauth2/v2.1/certs"));
export async function lineUser(req: Request, loginChannelId: string | undefined) {
  if (!loginChannelId) throw new Error("LINE Login channel ID is not set");
  const t = req.headers.get("authorization")?.replace(/^Bearer /, "");
  if (!t) return { error: "missing_token" } as const;
  try {
    const { payload } = await jwtVerify(t, JWKS, { issuer: "https://access.line.me", audience: loginChannelId, algorithms: ["ES256"] });
    return { userId: payload.sub! } as const;
  } catch (e: any) {                                                   // tell the three apart
    if (e?.code === "ERR_JWT_EXPIRED") return { error: "token_expired" } as const;
    const badToken = /^ERR_(JWT|JWS)_|NO_MATCHING_KEY|ALG_NOT_ALLOWED/.test(e?.code ?? "");
    return { error: badToken ? "invalid_token" : "verify_unavailable" } as const;
  }
}
```
**Keep the channel ID check in the first line.** With `audience: undefined`, `jose` skips the `aud` check without an
error (v5 also for an empty string; checked 2027-01), so one missing env var lets in ID tokens issued for anyone's
LINE Login channel. Check how your own JWT library treats a missing audience.

**LINE being unreachable isn't a bad token.** Both ways call LINE (the verify endpoint, or the key download). Set a
timeout and catch network errors, 5xx and replies that aren't JSON, then answer 503 with a code of its own and let the
page offer "try again". Uncaught, they become a 500; reported as `invalid_token`, they send people looking for a wrong
setting.

**Every LIFF request gets 401 right after a deploy:** the server's channel ID is probably another channel's, often
the Messaging API one. The digits before the `-` in a LIFF ID are the ID of the channel that hosts it (observed, not
in the docs), so a deploy check can compare the two.

Decoding the payload with `atob` is not verification (and `atob` chokes on base64url, giving random 500s).
Answer user-specific responses with `Cache-Control: private, no-store`. Re-check: `docs/liff/using-user-profile/`,
`docs/line-login/verify-id-token/`.

**Logged in, but there is no ID token.** `liff.getIDToken()` gives nothing when the LIFF app lacks the `openid` scope or
the user didn't grant it (`email` is a separate scope). The scope can be ticked later, in the LIFF tab of the LINE
Login channel. Say why it is needed ("without `openid` there is no ID token, so login fails") in the setup steps and in
the error the page shows: it is easy to miss when a LIFF app is created again. Re-check: `reference/liff/#get-id-token`.

## 3. Token expiry and re-login

**401s after about an hour that a reload doesn't fix (often LINE for PC / external browsers).** ID tokens
expire (one hour at the time of writing) and `liff.getIDToken()` returns the cached token without checking
it; the SDK keeps it in browser storage, so F5 resends the same expired token (field experience, as are the
recovery steps below: the docs only state the lifetime and where `liff.login()` is allowed).
- Before API calls, check `liff.getDecodedIDToken().exp` with a small margin. The device clock can be wrong, so let
  the server's `token_expired` decide when to log in again, not this check alone.
- **Re-login only for expiry.** Have the server distinguish `token_expired` from other failures. A wrong
  `aud` (misconfigured channel ID), a forged token or a missing `openid` scope will never be fixed by logging
  in again - show an error with what to check instead of redirecting, or users get an endless login loop.
- How to re-acquire: in the LIFF browser (`liff.isInClient()` is true), **`liff.login()` can't be used** - call
  `liff.logout()` then reload so `liff.init()` gets a fresh token; wherever `isInClient()` is false (external
  browsers and LINE's in-app browser - check it rather than assuming what LINE for PC does), `liff.logout()` then
  `liff.login({ redirectUri })`.
- Share one in-flight re-login across concurrent calls; allow at most one automatic re-login per couple of
  minutes, then show a manual "sign in again / reopen" button. `liff.logout()` clears the stored tokens, so
  calls that start while the redirect/reload is pending must wait for it instead of reading the token (they
  would otherwise fail with a misleading "no ID token" error, or call `liff.login()` inside the LIFF browser).
- Strip stale OAuth params (`code`, `state`, `error*`, `liffClientId`, `liffRedirectUri`, `liff.referrer`) from
  the redirect URI (only after `liff.init()` has resolved) and merge `liff.state` params back into the query, or
  the next login breaks and users lose their place. Re-check: `reference/liff/#get-id-token`,
  `reference/liff/#login`.

## 4. User IDs and providers

**LIFF userId != the bot's userId.** User IDs are issued per provider: the LINE Login channel hosting the
LIFF app is under a different provider than the Messaging API channel. Channels can't be moved between
providers, and there's no documented way to convert IDs. Fix: create a LINE Login channel + LIFF app under
the bot's provider, tick the `openid` scope again (no ID token without it), publish the channel (new ones start in
"Developing", usable only by admins/testers), switch
`VITE_LIFF_ID` / the server's channel ID, replace old LIFF links in cards and rich menus, and plan for data
already stored under the old IDs. Compare against `events[].source.userId`, not the webhook's top-level
`destination` (that's the bot's own ID). Re-check: `docs/messaging-api/getting-user-ids/`,
`docs/line-developers-console/best-practices-for-provider-and-channel-management/`.

## 5. init, deep links and the in-app browser

- Call `liff.init()` once per page load (memoise), at the endpoint URL or a path below it, before other LIFF
  APIs. If the endpoint URL has a path or query, LINE loads the page twice (primary, then secondary redirect
  URL) and `liff.init()` has to run on both. In an external browser when not logged in, `liff.login({
  redirectUri: location.href })` and wait on a promise that never resolves so nothing races the redirect.
- Memoise a successful `liff.init()` only. If the stored promise is a rejected one, an in-page "try again" button gets
  the same failure forever: clear it on failure, or let the button call `location.reload()`.
- Give the page an error path. When the SDK doesn't load (`window.liff` is undefined) or `liff.init()` or
  `getProfile()` rejects, code without a `catch` leaves a blank page and nobody reports why: show a message with a
  retry, and log the error code.
- Read deep-link params from both the query and `liff.state`.
- **The first URL LINE opens carries the user's access token.** The "primary redirect URL" has
  `access_token=...` in it until `liff.init()` resolves (SDK v2.11.0+ removes it then). Analytics, error trackers
  and session recorders that start on page load send it to a third party. Send page views from
  `liff.init().then(...)`, and don't change or redirect the URL before that either.
- **`liff.sendMessages()` fails after a reload from "recently used services"** (LINE's multi-tab view). Code can't
  recover it: catch the error and ask the user to open the LIFF URL from the chat again. Such a reload also drops
  the access token, history and scroll position, so keep drafts yourself. Re-check: `docs/liff/overview/`.
- **OpenChat isn't officially supported:** some functions don't work and getting the profile mostly fails, and
  OpenChats can't be picked in the share target picker. Tell the user to open the app from a normal chat instead
  of showing a generic error. Re-check: `docs/liff/overview/`, `docs/liff/developing-liff-apps/`.
- Starting a new app? LINE recommends creating it as a LINE MINI App: see `mini-app.md`.
- LIFF browser quirks (field experience): avoid native `alert`/`confirm`; wire the Android back button to
  history (otherwise it closes LIFF); inputs >= 16 px to avoid iOS zoom; open third-party sites that need the
  user's normal browser session with `liff.openWindow({ url, external: true })`. LIFF pages don't live-update:
  re-fetch on visibility/focus and lock buttons while a request runs.
- **"Download" does nothing inside LINE.** The LIFF browser doesn't support the `download` attribute (at the time of
  writing). Open the file in the phone's browser with `liff.openWindow({ url, external: true })` (worked on Android;
  iPhone not tested). That browser has no LIFF login, so the URL must carry its own access: a signed link to that one
  file, short-lived, but long enough to play a video or voice message to the end.
- Features differ by environment. `liff.isApiAvailable()` only knows a few names (`shareTargetPicker`,
  `scanCodeV2`, `createShortcutOnHomeScreen`, ...); for `sendMessages` check `liff.isInClient()` and the granted
  scopes, and catch errors. See `docs/liff/differences-between-liff-browser-and-external-browser/`.
Re-check: `reference/liff/#initialize-liff-app`, `docs/liff/developing-liff-apps/`.

## 6. LINE Login web flow and sessions

- Use `state` (store in an HttpOnly cookie, compare, delete) and `nonce`; prefer PKCE; exchange the code
  server-side (`POST /oauth2/v2.1/token`); the callback URL must match one registered in the console
  (only extra query parameters may differ); email needs
  a separate permission application. Re-check: `docs/line-login/security-checklist/`.
- The flow is the easy part; **the session you create afterwards** is where it goes wrong. A LINE userId is an
  identifier, not a secret: never build session tokens from it (`session_<userId>_<ts>` is forgeable), never
  accept sessions via query string, and fail closed when an admin allow-list is empty. Use a signed or random
  opaque session (HttpOnly, Secure, SameSite=Lax). After verifying an ID token once, issuing your own session
  avoids per-request verification calls.
- "Add friend option" (`bot_prompt`) links the login to your Official Account: `docs/line-login/link-a-bot/`.
