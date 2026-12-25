# Gotchas: LINE MINI App

A LINE MINI App is a LIFF app on its own channel type, with extra features, extra restrictions and an optional
review. Everything in `liff-and-login.md` (SDK versions, ID tokens, expiry, deep links) applies here too.
Checked against the official docs. Each entry: **symptom or rule -> cause -> fix**, plus the page to re-check
(paths relative to `https://developers.line.biz/en/`). Numbers marked "(at the time of writing)" were checked in
2026-12.

## Contents
1. Choosing it, channels and tokens
2. Verified vs unverified, and the review
3. Service messages
4. Consent, external browsers, re-entry
5. Payments and ads

## 1. Choosing it, channels and tokens

**LIFF app or MINI App?** For a new app LINE recommends creating a LINE MINI App, because the two brands will be
merged. What a MINI App can't do: hide the action button (module mode), hold several LIFF apps on one channel,
or use a size other than `Full`. It is offered per region (Japan, Taiwan, Thailand); serving several regions
means one channel each. Re-check: `docs/line-mini-app/discover/introduction/`.

**It works in development but not in review or production.** One MINI App channel is really three internal
channels (Developing, Review, Published), each with its **own LIFF ID, channel ID, channel secret and endpoint
URL**. Read all of them from per-environment configuration: `liff.init()` with another channel's LIFF ID fails,
an ID token must be verified with the channel ID of the internal channel it came from, and links you share must
use the matching LIFF URL. Only testers with a role on the channel can open the Developing one.
Re-check: `docs/line-mini-app/discover/console-guide/`.

**Choose the provider before creating the channel.** It can't be moved later and user IDs differ per provider,
so put it under the same provider as the bot it works with. When an agency builds it, the provider must be the
company that offers the service, not the agency (see `security-and-architecture.md`).

**The channel access token is refused.** MINI App channels accept only stateless (recommended) or short-lived
tokens; long-lived and v2.1 tokens can't be used. Issue it from the internal channel the app is running on: a
Developing token doesn't work for the Review or Published app. This is also not the bot's Messaging API token.

**Links.** Build permanent links as LIFF URL + (page URL - endpoint URL), e.g.
`https://miniapp.line.me/{liffId}/shop?search=shoes#item10`. Older `https://liff.line.me/{liffId}` links and
printed QR codes still open the app. Re-check: `docs/line-mini-app/develop/permanent-links/`.

## 2. Verified vs unverified, and the review

**An unverified MINI App can be published without a review; several features need a verified one.** Service
messages, custom path, home-screen shortcut, Common Profile Quick-fill, in-app purchase, LINE search and the app
name in the header (unverified ones show the domain) are verified-only. Sharing, the add-friend option and
ordinary payments work in both. Check the table before promising a feature:
`docs/line-mini-app/discover/custom-features/`.

**Taiwan and Thailand: a normal provider can't apply for the review.** Only channels under a *certified
provider* can, and certification is a separate application (Taiwan:
`https://tw.linebiz.com/service/other-solutions/line-mini-app/`). Raise this at the start of a project: it
decides whether service messages are possible at all. Creating the channel is a different matter, and LINE's
pages disagree (all read in 2026-12): the Taiwan page says development is fully open with no prior proposal
review, while the MINI App Policy says channels for Taiwan and Thailand need LINE's approval first. Try it in
the console and ask LINE's local team only if it is refused; keep an existing channel until the new one works.

The policy also limits verified apps to companies (and sole proprietors in Japan): an individual can only publish an
unverified one. Re-check: `https://terms2.line.me/LINE_MINI_App?lang=en`,
`docs/line-mini-app/submit/submission-guide/`.

**Planning the review.** About 1-2 weeks (LINE Taiwan says 5-10 working days), plus a few days after a
rejection, and no date can be requested (at the time of writing). Before submitting: the provider name matches
the service company and the privacy policy, the channel description says what users can actually do (and, when
development is outsourced, names the service company, the development company and every company that receives
user data), the Review endpoint serves the same service as Published, and the reference notes contain test
scenarios and accounts for bookings, payments or orders (and the basic-auth login if you use one). Set up
Published (its own IDs, secret, endpoint and data) before you apply, not after approval: a first approval goes
live by itself. Nothing can be edited once the review starts. Re-check: `docs/line-mini-app/submit/submission-guide/`.

**What happens after approval differs the first time.** First approval: the app becomes verified and live by
itself; only being found in LINE search waits for "Search enable". Later approvals: the changes wait for
"Publish changes". Either one happens automatically on day 31 at 09:00 JST, so don't get approved early and
forget it (at the time of writing).

**Editing a verified app.** Name, icon, description, scopes, add-friend option, linked Official Account, service
message templates and more need another review; code deployed on your own server doesn't. Trap: changing the
**Published endpoint URL takes effect immediately**, before any review. For an unverified app, console changes to
the Developing channel are copied to Published right away, except service message templates and channel consent
simplification, which wait for the review. Re-check: `docs/line-mini-app/service/update-service/`,
`docs/line-mini-app/discover/console-guide/`.

**Rejections developers report (community experience, not from the docs):** provider set to the agency instead
of the service company, vague channel description, icon that breaks the size/logo rules, privacy policy on
another company's domain without an explanation, and reviewer notes without step-by-step instructions.

## 3. Service messages

**What they are.** Notifications that answer something the user did in the MINI App (booking confirmed, reminder
the day before), sent from templates into a shared "LINE MINI App notice" chat, not into your Official
Account's chat. **No promotions**: discounts, coupons, new products and event announcements are prohibited. For
marketing use the Official Account (push, narrowcast) instead. Re-check: `docs/line-mini-app/develop/service-messages/`.

**Works for you, never arrives for customers.** On an unverified app they work only on the Developing channel.
The templates must pass the review as well; up to 20 per channel, and they can't be changed while a review is
running (at the time of writing).

**The second message fails.** Each user action gets one *service notification token*, and the token is
**replaced on every send**:
1. In the app, take `liff.getAccessToken()` and send it to your server while the app is open; closing the app may
   revoke it.
2. Server: `POST https://api.line.me/message/v3/notifier/token` with `{"liffAccessToken": ...}` and the channel
   access token. Store `notificationToken`, `remainingCount` and `expiresIn` with the booking.
3. `POST https://api.line.me/message/v3/notifier/send?target=service` with `templateName` (including its language
   suffix, e.g. `..._zh-TW`), `params` and `notificationToken`.
4. Overwrite the stored token with the one in the response before sending the next message. Only one
   notification token can be issued per LIFF access token, so a second booking made without reopening the app may
   get no notification: don't promise one on screen.

A token allows up to 5 messages within a year (at the time of writing). If `remainingCount` and `expiresIn` come
back as `0`, the message was sent but there is no token for another one. Serialise sends per token, or two jobs
will use the same one.

**Params.** Every required variable must be present. Values beyond the hard limit make the send fail (50
characters in "detailed" templates, 150 in "simple"); from 10/32 on they may be cut with "...", so keep the
important part first. Counted in grapheme clusters, not UTF-16 (at the time of writing). The first button is
required; give it a permanent link (`docs/line-mini-app/develop/permanent-links/`).

**Log each request yourself** (time, method, endpoint, status); LINE doesn't provide these logs.
Re-check: `reference/line-mini-app/#send-service-message`, `docs/line-mini-app/development-guidelines/`.

## 4. Consent, external browsers, re-entry

**Name and picture missing from the ID token (Japan).** With "channel consent simplification" (always on for
Japanese channels created since 2026-01-08; in production for verified apps only, SDK v2.13+) the app opens with
only `openid` granted, so ID tokens carry no profile. Ask when you need it: `liff.permission.query("profile")`,
then `liff.permission.requestAll()`, and read the token afterwards, because granting refreshes the access token
and revokes the old one. Calling `liff.getProfile()` at start-up brings the consent screen straight back. If
`openid` is the only scope, the add-friend option is never shown; use `liff.requestFriendship()`. Re-check:
`docs/line-mini-app/develop/channel-consent-simplification/`.

**Users open it outside LINE.** MINI Apps also run in external browsers. There `liff.init()` doesn't log anyone in
(pass `withLoginOnExternalBrowser: true` or call `liff.login()`), and `sendMessages`, `openWindow`,
`closeWindow` and in-app purchase aren't available. Show "open in LINE" with the LIFF URL for those.
Re-check: `docs/line-mini-app/develop/external-browser/`.

**Old sessions come back.** Users return from history, favourites or the multi-tab view hours later. Don't show
an error-only screen: say what happened and how to continue, keep pages that need no session usable, and leave a
notice page up after a campaign ends instead of a 503.
Re-check: `docs/line-mini-app/develop/design-re-entry-screen/`.

**When a user unregisters,** call the deauthorize endpoint for them and say so in your terms; the guidelines
require it. Re-check: `docs/line-mini-app/development-guidelines/`.

## 5. Payments and ads

**What is available depends on the region** (at the time of writing): LINE Pay in Taiwan and Thailand only (it
ended in Japan on 2025-04-30); in-app purchase for digital content only for verified apps of Japanese companies
serving Japan, and only for users with a Japanese phone number in the LIFF browser; other payment providers
everywhere, as on a normal web page, as long as the user is sent back to the MINI App afterwards. Good practice
whichever you use: confirm the payment on your server, not from the return URL. Re-check:
`docs/line-mini-app/develop/payment/`, `docs/line-mini-app/in-app-purchase/overview/`.

**Ads.** Only for services provided in Japan, and since the policy revision of 2026-10-14 LY Ads Network is in
principle the only ad network allowed. Re-check: `docs/line-mini-app/service/line-mini-app-ads/` and the policy
at `https://terms2.line.me/LINE_MINI_App?lang=en`.
