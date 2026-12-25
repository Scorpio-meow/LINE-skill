# Gotchas: rich menus

Field-tested failure modes, checked against the official docs. Each entry: **symptom or rule -> cause ->
fix**, plus the page to re-check (paths relative to `https://developers.line.biz/en/`). Numbers marked
"(at the time of writing)" were checked in 2026-12.

**Upload fails with 400 ("The image size is not allowed for richmenu").** Image requirements at the time of
writing: JPEG/PNG, width 800-2500 px, height >= 250 px, width/height >= 1.45, <= 1 MB. Exported design PNGs
are often over 1 MB - export JPEG or quantize the palette (keep the pixel size). `line_api.py
richmenu-validate menu.json --image menu.png` checks locally, plus the API validator when a token is set.
Re-check: `reference/messaging-api/#upload-rich-menu-image-requirements`.

**Taps hit the wrong button.** `areas[].bounds` are in `size` coordinates: make the image exactly `size`
pixels and keep every area inside it. (The reference only requires x, y >= 0, so an area that runs past the
edge may not be rejected - but that part can't be tapped and it's almost always a typo.) `chatBarText` has a
short limit (14 characters at the time of writing).

**You can't replace a menu's image.** Create a new menu, upload, switch the default/links, *then* delete the old
one (deleting first leaves users without a menu). Find previous menus by `name` so scripts are re-runnable;
support a dry run. Creation/deletion is rate-limited (100/hour at the time of writing) and an Official Account
holds a limited number of API-made menus (1000), so clean up. Because nothing can be edited after creation,
confirm placeholder URLs/labels before going live.

**Menu doesn't change for some users.** Priority: per-user (API) > default (API) > default set in LINE
Official Account Manager. Default changes apply when the user re-opens the chat (an API default may take up
to a minute); per-user links apply immediately and work only for friends.
Re-check: `docs/messaging-api/rich-menus-overview/#rich-menu-display`.

**Where rich menus don't show:** LINE for PC (macOS/Windows), and - observed, not stated in the docs - group
chats. If desktop users or groups
need an entry point, reply to any 1:1 message with a card that opens your LIFF app (free reply), and turn off
the account's auto-reply so users don't get two answers.

**Tabs:** rich menu aliases + `richmenuswitch` actions (`docs/messaging-api/switch-rich-menus/`).

**Tapping a tab does nothing.** The menu behind the alias was deleted, or the alias itself is gone. The switch
fails and the webhook gets a postback whose `params.status` is `RICHMENU_NOTFOUND` (menu) or
`RICHMENU_ALIAS_ID_NOTFOUND` (alias), without `newRichMenuAliasId`. Point the alias at a menu that exists or
delete it, and log every status other than `SUCCESS`. Re-check: `line_docs.py ref --grep RICHMENU_NOTFOUND`
(section "Postback event").

**The old menu is still there after a campaign.** Deleting a menu doesn't remove it from a chat that is open: it
stays until the user re-enters. Unlinking a per-user menu is what removes it at once, so unlink before you delete.
To take a menu down:
1. Save the `richMenuId` of every menu involved to a file first (`richmenu-list`,
   `GET /v2/bot/richmenu/alias/list`). Statistics stay available after deletion, but the ID can no longer be looked
   up, so a script should stop here when one is missing instead of only warning. An alias may have been pointed at
   another menu since: check that the saved IDs are different and have the names you expect.
2. With tabs, **delete the aliases first**. A user who taps a tab while you unlink ends up linked to the other
   menu. (Tabs stop working from here until you finish.)
3. Unlink. One user (`DELETE /v2/bot/user/{userId}/richmenu`) is immediate. The other two run in the background
   after a 202: `POST /v2/bot/richmenu/bulk/unlink` for a list of user IDs (check a few with
   `GET /v2/bot/user/{userId}/richmenu`), and `POST /v2/bot/richmenu/batch` for everyone linked to a menu (check
   `GET /v2/bot/richmenu/progress/batch?requestId=...`). Three traps:
   - *Slow and rate-limited.* A batch can run for over an hour (95 minutes in the docs' example). At the time of
     writing the batch call allows 3 requests/hour and the progress call 100, so ask about once a minute: a script
     that asks every few seconds dies with 429 halfway. Save a `resumeRequestKey` before the call and reuse it on a
     retry, or the retry can apply the wrong menu.
   - *Unrelated menus.* `bulk/unlink` removes whatever per-user menu those people have now. Read each one's current
     menu first and leave out anyone on a menu you aren't taking down.
   - *Menus already deleted.* The batch call answers 404 for them, so people still linked to one can only be
     unlinked by user ID. Don't take "already deleted" on trust: check `richmenu-list`.
4. With tabs, wait a while and unlink once more to catch users who switched during step 3.
5. Default menu: `line_api.py richmenu-clear-default`. It disappears when the user re-enters the chat, and can
   take about a minute. Reading the default afterwards gives 404 (none) or **403 (a default set in LINE Official
   Account Manager is showing)**: both mean the API default is gone, so don't let a script stop on the 403.
6. Delete the menu last.

Remember the layers: unlinking a per-user menu uncovers the default one, and clearing the default leaves
per-user menus in place. Re-check: `docs/messaging-api/stop-displaying-rich-menu/`,
`reference/messaging-api/#batch-control-rich-menus-of-users`, `reference/messaging-api/#get-default-rich-menu-id`.

**"I can't find the menu" / the API can't remove it.** Menus made in LINE Official Account Manager and menus
made through the API are separate: neither tool can list or edit the other's, the API can't stop a Manager menu,
and each shows statistics only for its own. If `richmenu-list` is empty but users still see a menu after leaving
and re-entering the chat, it was made in the Manager; change it there. Re-check:
`docs/messaging-api/rich-menus-overview/`.

**Statistics** for API menus: `GET /v2/bot/insight/richmenu/{richMenuId}/summary?from=yyyymmdd&to=yyyymmdd` and
`/daily`, usually complete the next day, 60 requests/hour. Only the menu ID comes back, without any numbers, when
fewer than 20 different people tapped the menu in the whole period, so query one long period rather than single
days (at the time of writing).
Re-check: `reference/messaging-api/#get-rich-menu-insight-summary`.

**Tiny buttons.** The docs give no minimum tap size, but a menu is scaled to the phone's width: on a 2500 px
wide menu and a phone about 400 pt wide, 150 px is only about 24 pt. `richmenu-validate` warns below that; aim
for about 280 px (44 pt).

**Deploying for someone:** validate locally and with the API, show the plan (create -> upload to
api-data.line.me -> set default), note the current default (for rollback), get a go-ahead if it replaces
the menu every user sees, then run it and confirm with `richmenu-default`. `line_api.py richmenu-deploy` does
this sequence with a dry run first.
