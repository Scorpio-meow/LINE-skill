# Gotchas: audiences, narrowcast, statistics, coupons, membership

Checked against the official docs. Each entry: **symptom or rule -> cause -> fix**, plus the page to re-check
(paths relative to `https://developers.line.biz/en/`). Numbers marked "(at the time of writing)" were checked in
2026-12. Quota basics (what counts, 429 `You have reached your monthly limit.`) are in `messaging.md`.

## Contents
1. Choosing how to target people
2. Audiences
3. Narrowcast
4. Statistics
5. Coupons and membership

## 1. Choosing how to target people

| You have | Use |
|---|---|
| Your own list of user IDs, up to 500 per request | multicast |
| A large or reusable list of user IDs | upload audience + narrowcast |
| Age, gender, region, OS, friendship period | narrowcast with a demographic filter |
| People who opened or clicked an earlier broadcast/narrowcast | impression/click audience + narrowcast |
| Chat tags, friend path, rich menu clicks, web traffic | create the audience in LINE Official Account Manager, then narrowcast to its ID |

**Small segments fail.** A demographic filter needs a target reach of at least 100 (otherwise 403), and a send
narrowed by attributes, or by any audience except your own uploaded-ID and chat-tag ones, needs at least 50 final
recipients (at the time of writing). For smaller segments keep the data in your own database and use multicast or
an uploaded-ID audience without a filter.

**Getting all friends' user IDs** (`GET /v2/bot/followers/ids`) needs a verified or premium account; others get
an error, and people who haven't consented to sharing their profile are missing from the list. Collect IDs from
webhook events from day one: without a verified account there is no API that returns earlier friends.
Re-check: `reference/messaging-api/#get-follower-ids-obtainable-ids`.

## 2. Audiences

**Which ones the API can create:** uploaded user IDs, message click, message impression, and only for accounts
from Japan, Thailand or Taiwan. All others come from LINE Official Account Manager or the ads tools. Audiences
made in the Manager can be used from the API and the reverse; other tools need sharing in Business Manager.
Re-check: `docs/messaging-api/using-audience/`.

**400 right after creating an audience, or people are missing.** Audiences are built in the background, which
can take hours, and a narrowcast to one that isn't `READY` is refused with 400: wait until
`audienceGroup.status` is `READY`. A click or impression audience with under 50 people stays `IN_PROGRESS` for
good. When you add IDs to an audience that already exists it stays `READY`, so check that job's
`jobs[].jobStatus` is `FINISHED` instead.

**A 202 on upload doesn't mean the IDs are good.** People who blocked the account, aren't friends or deleted
their account are accepted into the audience and then not reached.

**Limits (at the time of writing):** 1,000 audiences per channel, kept up to 180 days; 10,000 IDs per JSON request
or 1,500,000 per file; click and impression audiences need at least 50 people and must be created within 60 days
of the message. Store the `x-line-request-id` of every broadcast and narrowcast: without it you can't build
those audiences or read the statistics.

## 3. Narrowcast

**202, but nobody received it.** 202 only means "accepted"; sending happens later and can still fail. Poll
`GET /v2/bot/message/progress/narrowcast?requestId=...` (`line_api.py narrowcast-status <requestId>`) until
`phase` is `succeeded` or `failed`; it is available for 14 days. Usual `errorCode`s: `2` too few recipients,
`4` one of the audiences has under 50 people, `5` cancelled because `forbidPartialDelivery` was set. The
50-person minimum protects privacy and has no override; uploaded-ID and chat-tag audiences of your own account
are exempt. Even with `succeeded`, look at `failureCount`.
Re-check: `reference/messaging-api/#get-narrowcast-progress-status`,
`reference/messaging-api/#send-narrowcast-message-restrictions`.

**A small narrowcast blocks other messages with 429.** While it is being processed, LINE reserves quota for the
account's **whole target reach**, not for the people you selected. What it didn't use is released afterwards, so the
429s stop by themselves.

**The same reservation can make the narrowcast itself fail.** If fewer messages are left than the target reach and
there is no `limit`, delivery fails when it starts, however few people you selected. The request still returned 202,
and none of the documented `errorCode`s stands for quota, so read `failedDescription`. When a user reports 429s during
a narrowcast, tell them about both effects: fixing the audience alone isn't enough if the quota can't cover the next
attempt. Compare the quota left (`line_api.py quota`) with `targetedReaches` from
`GET /v2/bot/insight/followers?date=yyyyMMdd`; the number of friends is only a rough stand-in, so say which one you used.

**Set `limit` on every narrowcast.** The two settings do different things:
- `limit.max` caps the reservation, so it is what leaves quota for other messages. Set it to the number of people
  you expect to reach.
- `limit.upToRemainingQuota: true` keeps the narrowcast from failing, but on its own it can reserve everything
  that is left. Use it together with `max`.

Don't schedule important pushes at the same moment. When `limit` cuts the audience, recipients are picked at
random; if a partial send is worse than none, add `forbidPartialDelivery: true` (needs `upToRemainingQuota: true`).
Re-check: `reference/messaging-api/#send-narrowcast-message-cautions`, `reference/messaging-api/#send-narrowcast-limit`.

**Forgetting `recipient` sends to everyone.** Leaving out `recipient` and `filter` targets all friends, so build
the body in one place that refuses to send without them, and check it with `line_api.py validate narrowcast`
(messages only) plus a dry run of `line_api.py call POST /v2/bot/message/narrowcast --data body.json`.

**Not for groups.** Narrowcast and broadcast reach friends only. In Thailand users under 20 are left out when you
filter.

## 4. Statistics

**Opens and clicks are `null`.** Values below 20 people are hidden for privacy, in message statistics and unit
statistics (`delivered` is still shown). Don't show it as 0; show "fewer than 20". One small send never gets these
numbers, but push/multicast messages that share a unit name are added up, so give a recurring small send one name.

**Which endpoint:**
- broadcast/narrowcast: `insight/message/event?requestId=...` (`line_api.py message-stats --request-id ...`)
- push/multicast: only if the message was sent with `customAggregationUnits: ["name"]`, then
  `insight/message/event/aggregation` (`message-stats --unit name --from 20261201 --to 20261214`). The name can't
  be added afterwards. One per message, 1,000 different names a month; above that the message is sent but the
  name is silently dropped (at the time of writing).
- replies: no open or click statistics.

**Numbers stop changing after 14 days,** and the unit endpoint returns no recipient count, so record how many
people you sent to yourself if you want an open rate.

**Impressions look low.** One counts only when both the top and the bottom edge of the bubble have been visible
in the chat on a phone. Scrolling through a tall Flex message or closing the rich menu that covers it counts;
leaving before that, LINE for PC, and "mark as read" from the chat list don't. A carousel counts by its first
bubble. Re-check: `docs/messaging-api/measure-impressions/`.

**Follower numbers.** `line_api.py followers [--date yyyymmdd]`. `followers` counts everyone who ever added the
account and never goes down; active friends are roughly `followers - blocks` (deleted accounts stay in).
`targetedReaches` is the reach that the 100-person rule above looks at. Dates are UTC+9 and usually ready the
next day (`unready` until then). Demographics lag about three days, need a target
reach of 20 and exist only for accounts from Japan, Thailand or Taiwan.
Re-check: `reference/messaging-api/#get-number-of-followers`.

**All insight endpoints share a low rate limit per endpoint** (60 requests/hour at the time of writing). Fetch
them once a day into your own table; don't call them when a dashboard loads.

**Rich menus** have their own statistics (`insight/richmenu/{richMenuId}/summary` and `/daily`), see
`rich-menus.md`.

## 5. Coupons and membership

**Creating a coupon sends nothing.** `POST /v2/bot/coupon` returns a `couponId`; send it as a
`{"type": "coupon", "couponId": ...}` message, which counts like any other push/broadcast.

**Coupons can't be edited or reopened,** and the API has no draft state. Closing one also makes it unusable for
people who already collected it. Show the user every field before creating it, and check timestamps: they are in
**seconds**, with `timezone` set separately. Use either `endTimestamp`, or `expirationDay` (optionally with
`acquireEndTimestamp`); `endTimestamp` can't be combined with the other two.
Re-check: `docs/messaging-api/send-coupons-to-users/`, `reference/messaging-api/#create-coupon`.

**View and use counts of coupons** are in LINE Official Account Manager; the API reference has no endpoint for them.

**Membership (paid monthly subscription)** exists only for accounts in Japan (at the time of writing) and is set
up in LINE Official Account Manager. The API can read plans, a user's subscription and the member list, and
sends a `membership` webhook event when someone joins, renews or leaves. Check the subscription on your server
before unlocking content. Re-check: `docs/messaging-api/use-membership-features/`.
