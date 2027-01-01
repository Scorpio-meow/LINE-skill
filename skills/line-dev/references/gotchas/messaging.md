# Gotchas: sending messages, quota, Flex, media, quotes

Field-tested failure modes from production LINE bots, checked against the official docs. Each entry:
**symptom or rule -> cause -> fix**, plus the page to re-check (paths relative to
`https://developers.line.biz/en/`). Numbers marked "(at the time of writing)" were checked in 2026-12.

## Contents
1. Reply, push and the message quota
2. Flex Messages, actions, postbacks, quick replies
3. Media, files, stickers and long text
4. Quotes, edits and unsend

## 1. Reply, push and the message quota

**"Invalid reply token".** Single use, valid only briefly (about one minute at the time of writing; LINE
says not to rely on the exact limit; a redelivered event's token works only if unused and the event is
recent). Causes: two code paths both reply; replying after slow work; retrying a reply that succeeded;
replying to a redelivery whose token was used. Decide the one reply per event in one place. Judge staleness
by delivery (`isRedelivery` + your own "already replied" record), not by `now - event.timestamp`.
Re-check: `reference/messaging-api/#send-reply-message-reply-token`.

**Long jobs vs the reply window.** Two limits run at once. The webhook request itself must get its response
within about 2 s (at the time of writing), so return 200 first and run the job in the background; the reply token
has its own, longer window. Give the user all three facts: the webhook's response time, the token's window, and that
the token works only once. Without the first, "run it in the background" sounds optional; without the last, a second
reply looks harmless. If the answer may take longer than the reply window: reply now ("working on
it" - free, but it *uses up* the event's only reply token), then push the result later (billed); or keep the
token and reply once with the result if it reliably arrives in time; or reply with a postback button
("show answer") whose tap brings a fresh reply token. For the button, save the answer, the chat ID and the asker's
`userId` when the question arrives, and @mention the saved asker, not `source.userId` of the tap: in a group anyone can
tap it, and the docs promise that field only in message events. Choose per message class: results the user asked for
deserve a push; chatter doesn't. Either way, put a timeout on the slow call (well inside the window, e.g.
~45 s) with a fallback reply ("that took too long, please try again"), so an error or a hang never leaves
the user with silence. In 1:1 chats show the loading animation meanwhile.
Re-check: `docs/messaging-api/check-webhook-error-statistics/` (`request_timeout`).

**Quota disappears fast in groups.** Push/multicast/broadcast/narrowcast count per *recipient*: one push to a
group of N members counts N, regardless of how many message objects it carries. Replies don't count.
Reply-first design; put several objects in one message instead of several pushes; estimate volume for any
scheduled/alerting feature (reminders x recipients x repeats) before building it; compare with
`line_api.py quota` after a pilot. Sends to a user who blocked the account or to a user ID that doesn't
exist aren't counted. That is the general rule: the docs don't say whether group members who blocked the account are
left out of a group push, so call it unclear and budget for every member.
Re-check: `docs/messaging-api/pricing/` + the regional pricing page. Prices changed recently (additional-message
fees in Japan on 2026-10-01, plans and fees in Taiwan on 2026-11-01), so figures in older articles are wrong.

**Find out what used the quota** instead of guessing from your own logs' timing. `line_api.py call GET
"/v2/bot/insight/message/delivery?date=20261201"` returns one day's counts by kind (UTC+9 day, `ready` about a day
later, 60 requests/hour at the time of writing); in one production account the daily `apiPush` numbers added up to
exactly the quota used. LINE doesn't say *why* you pushed, so log each send as reply or push, with the reason
whenever a reply fell back to push. For estimates take the group size from `line_api.py group-count`, not from the
members your bot has seen, which are usually fewer.
Re-check: `reference/messaging-api/#get-number-of-delivery-messages`.

**One outbound function.** Route all sends through one function that applies mute/audit, replies with the
first <= 5 objects, pushes overflow or falls back to push deliberately, and returns `sentMessages[].id` (same
order as sent; store them - section 4). Make `reply()` report failure only on HTTP failure - if it returns
null because the 200 body wasn't JSON, the caller pushes a duplicate.

**429 `You have reached your monthly limit.`** This is about messages, not request rate, so a quick retry
won't fix it. Causes (at the time of writing): the month's quota is used up (stop sending, alert someone, fall
back to reply/other channels); another narrowcast or LINE Official Account Manager delivery is still running
and temporarily reserves messages (wait for it to finish, check again, then retry); or this send has more
recipients than messages left - a group push needs one per member, and a narrowcast needs enough for the
account's whole target reach unless you set a `limit` (send to fewer recipients).
`line_api.py quota` shows what's left. Re-check: `docs/messaging-api/handling-http-429-errors/`.

**200 is not delivery.** Push to someone who blocked the account, deleted their account, or isn't eligible
returns 200 and isn't delivered (and isn't counted). Eligibility has changed over time (at the time of
writing: friends, groups the bot is in, and users who messaged the account 1:1 within 7 days). Keep a
durable in-app inbox (e.g. shown in LIFF) as the guaranteed channel; push is best effort.
Re-check: `reference/messaging-api/#send-push-message`.

**Duplicate pushes after timeouts.** Send push/multicast/narrowcast/broadcast with `X-Line-Retry-Key: <uuid>`
(one key per logical send, reused on every retry, valid 24 h at the time of writing); 409 = an earlier attempt
was accepted (success). Other endpoints - including reply - reject the header with 400. Retry only network
errors, 5xx and non-quota 429s, with backoff. Never blind-retry a reply. Create the key before the first attempt and
keep it where the retry can read it (a shell variable, a column next to the queued message). One generated inside the
request, like `-H "X-Line-Retry-Key: $(uuidgen)"`, is lost after a timeout, and a retry with a new key or without the
header can send everything twice.
Re-check: `docs/messaging-api/retrying-api-request/`.

**Recurring notifications.** Digests and reminders are the fastest way to burn quota - consider email or an
in-app inbox. LINE Notify is discontinued; LIFF pages opened inside LINE can't receive web push
(the LIFF browser has no service workers at the time of writing).

**Users stare at silence while an LLM thinks (1:1).** `POST /v2/bot/chat/loading/start` with `chatId=userId`
shows a typing indicator (5-60 s in steps of 5 at the time of writing), only while the user is viewing the
chat, on recent app versions, until your next message. Someone who isn't a friend of the account sees nothing
even though the call returns 202. Groups/rooms: not supported (400) - reply with a
short acknowledgement or nothing. Re-check: `docs/messaging-api/use-loading-indicator/`.

**Bots that talk too much get kicked.** Provide a global and per-group mute (processing continues, output
stops; onboarding/consent messages bypass it) and throttle your own error notices.

## 2. Flex Messages, actions, postbacks, quick replies

**400 on send.** Validate first (`line_api.py validate push card.json`) - it names the failing property.
Usual causes: missing `altText`, or one over 1500 characters (at the time of writing); undocumented property
names (use `paddingAll`/`paddingTop`/...); empty `text` in a component (skip empty fields instead); a label over
its limit (limits depend on where the action is used - `reference/messaging-api/#action-object-label-spec`); one
bad `uri`; **boxes nested more than 20 levels** - rejected only since 2026-11-19, so a generator that used to work
can start failing (the outermost box is level 1; other components may still sit in a level-20 box; flatten
wrapper boxes that hold a single child). Design in the Flex Message Simulator.
Re-check: `reference/messaging-api/#box`.

**One bad URI rejects the whole message.** URI actions accept only `http`, `https`, `line`, `tel` (no
`mailto:`), up to 10,000 characters (imagemap and video `linkUri`: 1000), percent-encoded UTF-8 (at the time
of writing). Validate URIs built from data (scanned phone numbers, websites) and drop the button when
invalid; `altUri.desktop` for PC.
Re-check: `reference/messaging-api/#uri-action`.

**Size is bytes, not component counts.** Bubble JSON <= 30 KB, carousel <= 50 KB and <= 12 bubbles, whole
request <= 2 MB (413) (at the time of writing). Measure the serialized size before sending and degrade
gracefully ("...and 8 more", link to LIFF). Re-check: `reference/messaging-api/#flex-message`.

**altText is the notification, the chat-list preview and the quote preview.** Write it as a sentence
("Alice assigned you: Q4 report, due Fri"), never "Flex message".

**Sent cards can't be edited.** Avoid relative times ("tomorrow") in cards; show live state in LIFF.

**Postback data is small** (300 characters at the time of writing): put an action and an ID in it
(`action=claim&id=123`), keep state server-side. Handlers must allow-list actions, check the source chat
(cards can be forwarded into other chats), check current state (closed items), and treat repeats (double
taps, redeliveries) as silent no-ops. Anyone in a group can tap any card, forever, and the event may not say who did:
see "`source.userId` is missing" in `webhooks-and-hosting.md`.

**`displayText` posts a visible message as the user.** In groups, prefer postbacks without it and confirm via
the event's reply token (free). Message actions likewise post visible text - fine for a "/command" interface,
noisy in groups.

**Compact group cards:** `size: "micro"`/`"kilo"` bubbles (leaving `size` out gives `mega`), `box`-level actions
for small "pill" buttons (the `button` component is large), deep links into LIFF
(`https://liff.line.me/{liffId}?item=123`; the params arrive directly or inside `liff.state`).

**No state-changing GET links** (in chat or email): link scanners and previews open them before the user
does. Link into LIFF and act there with a verified identity, or use postbacks.

**Quick reply buttons** disappear when one is tapped (camera, camera roll, location and datetime ones stay until
used) or when anyone sends a new message; max 13 per message (at the time of writing). For persistent
navigation use the rich menu. Re-check: `docs/messaging-api/using-quick-reply/`.

**Actions with app-version or chat-type constraints** (postback `inputOption`, datetime picker, camera,
clipboard): check `docs/messaging-api/actions/` first.

## 3. Media, files, stickers and long text

**Downloading content.** `GET https://api-data.line.me/v2/bot/message/{id}/content`, only when
`contentProvider.type === "line"` (`external` = a URL you fetch yourself). Video/audio: poll
`.../content/transcoding` until `succeeded`, and stop on `failed` or after a time limit (images/files don't need
it). Treat anything but 200 as "not available" - **202 passes `res.ok`** and you'd store an empty file. 410 means the
sender has unsent it: drop it quietly, don't ask them to send it again. Content is deleted after an undisclosed
period: download promptly (in the background). Re-check: `reference/messaging-api/#get-content`.

**Check the size before downloading** - `message.fileSize` exists on file messages only; for images, video
and audio stream the download with a byte cap - and reject oversized files without buffering them; on failure
tell the user in plain language (not the storage error); don't post "received" for every file in a group. The docs
give no maximum for files users send, and the limits for media a bot sends don't apply: a 144 MB file reached a
production bot. For very large files the content endpoint answered `Range` requests with 206 (observed 2026-12, not
in the docs), so keep a plain full download as the fallback.

**Only `file` events have a name.** Images, video and audio come without `fileName`: take the extension from the
response's `Content-Type` and store the message type, or a video ends up saved and listed as `<number>.bin`.

**A bot can't send files.** There is no message type for PDF, Word or Excel: send a link. Tapping a link in a chat
sends no `Authorization` header, so don't point it at an API that expects an ID token; open a LIFF page that checks
the user, or use a short-lived signed URL. Nothing a bot sends can be unsent or deleted through the API, so what must
be revocable belongs behind a link you can switch off. Images can be sent (JPEG/PNG up to 10 MB plus a preview up to
1 MB, at the time of writing). Re-check: `https://developers.line.biz/en/faq/`, `docs/messaging-api/message-types/`.

**Never use the LINE-provided `fileName` as a path or storage key** (path traversal - on Windows `\` too -,
overwrites, non-ASCII keys rejected by object storage, header injection). Store as `<chatId>/<messageId>.<ext>`
with a sanitized extension, keep the original name as metadata, use RFC 5987 `filename*=` in downloads.

**Idempotent by message ID.** Check whether this `message.id` is already stored before downloading/binding.

**Don't send the channel token to redirect targets** when fetching media or URLs; guard user-supplied URLs
against SSRF (scheme/host allow-list, block private ranges).

**Stickers.** Events carry `packageId`, `stickerId`, `stickerResourceType`, optional `text` (message stickers)
and `keywords` (experimental, a random subset of up to 15, may be absent - at the time of writing). To read
reactions, map an allow-list of sticker IDs first, then exact keyword matches; on conflict do nothing; never
let a sticker trigger a destructive action.

**Long text.** Text/textV2 messages hold up to 5000 characters counted as UTF-16 code units (JS `.length`) at
the time of writing (`docs/messaging-api/text-character-count/`), and a request carries <= 5 objects. Split at
newlines, never inside a surrogate pair or a textV2 placeholder, and decide explicitly what happens beyond 5
chunks (push the rest, or a preview + link/file). Don't silently `slice(0, 5)` or truncate.

## 4. Quotes, edits and unsend

**Store `sentMessages[].id` of every bot message users might reply to** (reply/push responses return
`sentMessages` in send order: `id` always, `quoteToken` only for text, textV2, sticker, image, video, template
and Flex). An incoming quote gives only `quotedMessageId`, and
there is no API to fetch past message text - resolve quotes through your own `lineMessageId -> item` table,
scoped to the chat.

**"Quote the card and attach the photo" can't work.** `quotedMessageId` comes only with text and sticker events (at
the time of writing); an image, video, audio or file event never says what it was a reply to. Match it by sender and
time, or have the user quote the photo in a text message. Quoting a Flex card *with text* works (used in production).
Voice messages can't be quoted at all in the LINE app (tried on phone and PC, 2026-12), so they can't be the target
of a command. The developer docs don't cover what people can do in the app: for that check the user guide, e.g.
`https://guide.line.me/ja/chats-calls-notifications/chats/chat-reply.html`.
Re-check: `reference/messaging-api/#wh-text`, `reference/messaging-api/#wh-sticker`.

**Require quoting for destructive or ambiguous actions** ("cancel that"): guessing deletes the wrong item.
"Quote + fixed command word" can take a deterministic fast path that skips the LLM.

**Quoting in your reply:** pass the incoming message's `quoteToken` in a text/textV2/sticker message. Quote
tokens only work in the chat where the message was sent and don't expire (at the time of writing); a quoted
Flex/template shows only its altText. Re-check: `docs/messaging-api/get-quote-tokens/`.

**Edits (`messageEdited`, groups only at the time of writing):** the event carries the edited message and a new
reply token. Decide whether edits update what you derived from the original.

**Unsend:** LINE recommends making the content unusable everywhere (logs, LLM context, derived records). You
only get the message ID, so every derived record must store its source message IDs; also mark any
still-buffered copy as processed. Re-check: `docs/messaging-api/receiving-messages/`.
- *Unsent while the model is still working on it:* there is nothing derived to delete yet, and the result appears
  seconds later. Look up the unsend marker again right before saving and sending; do the same around a download.
- *Don't announce it in the group.* There is no reply token, so "a message was unsent, item removed" is a push billed
  per member. In one production bot these notices were about 80% of a month's pushes. Update the data silently.
