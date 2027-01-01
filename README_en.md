# LINE-skill

[繁體中文](README.md) | **English** | [日本語](README_ja.md) | [ไทย](README_th.md) | [Bahasa Indonesia](README_id.md) | [한국어](README_ko.md)

An Agent Skill for AI coding assistants: **`line-dev`**. It makes Claude, Codex, GitHub Copilot, Cursor, Gemini CLI and similar tools more reliable at building, debugging and operating on the LINE platform: Messaging API webhooks, reply/push messages and the message quota, Flex Messages, rich menus, group-chat bots, LIFF, LINE MINI Apps, LINE Login, audience targeting and message statistics. It works in any tool that supports the open [Agent Skills](https://agentskills.io) format.

- **Specs checked live**: numbers, limits and prices are looked up on the spot in LINE's official [markdown source](https://github.com/line/line-developers-docs-source) (which explicitly allows use by AI tools) and linked to [developers.line.biz](https://developers.line.biz/). The skill ships an index and a lookup script, not a copy of the docs.
- **Field-tested gotchas**: for example, verify signatures against the raw body, a reply token works only once, a push to a group counts once per member, and a narrowcast can return 202 yet reach nobody. Each entry gives the symptom, cause, fix and official page.
- **Operates the LINE API**: write operations are dry runs by default and only go through with `--yes`.

> This is not an official LY Corporation project. LINE is a trademark of LY Corporation.

## Quick start

Install with [`skills`](https://github.com/vercel-labs/skills), which detects the AI tools on your machine and puts the skill in the matching folders:

```bash
bunx skills add Scorpio-meow/LINE-skill --skill line-dev -g
```

- No [Bun](https://bun.sh): replace `bunx` with `npx` (requires Node.js 22.20 or later).
- Current project only: drop `-g`.
- Specific tools only: add `-a`, e.g. `-a claude-code -a codex`; the values are in the [installation guide](INSTALL_en.md#skill-folders-by-tool).

Once installed, it activates when you ask about LINE development, for example:

> How long until a LINE bot's reply token expires?

When the skill is loaded, the answer links to developers.line.biz. The first time a script runs, most tools ask you to allow commands or network access.

For manual installation, the Claude apps, ChatGPT, Agensi, and updating or removing, see the [installation guide](INSTALL_en.md).

## Script usage

The skill runs these scripts itself; you can also use them directly. They need Python 3.8 or later and no packages (on Windows, use `python` or `py -3`).

```bash
cd skills/line-dev/scripts

# Look up the official docs (cached for a day; full-text search needs git)
python3 line_docs.py search "loading animation"
python3 line_docs.py section "Send push message"
python3 line_docs.py page messaging-api/pricing --grep count

# Operate the Messaging API (the token can also come from a .env via --env-file)
export LINE_CHANNEL_ACCESS_TOKEN=...
python3 line_api.py quota                                         # this month's quota and usage
python3 line_api.py push --to Uxxxx --text "test"                 # dry run: only shows what would be sent
python3 line_api.py push --to Uxxxx --text "test" --yes           # actually send it
python3 line_api.py richmenu-deploy menu.json menu.png --default  # dry run: publish a rich menu

# Test a webhook
export LINE_CHANNEL_SECRET=...
python3 webhook_tools.py selftest http://localhost:3000/webhook
python3 webhook_tools.py simulate http://localhost:3000/webhook postback --source group
```

`selftest` sends four requests (the Console's Verify with empty `events`, a valid signature, a wrong signature and no signature) and checks whether any response exceeds LINE's 2-second timeout. For the other commands, see each script's `-h`.

## Safety

- Write actions such as sending messages, setting the webhook, publishing or deleting a rich menu and leaving a group are dry runs without `--yes`: they validate first, then print the full request, the recipient, the group's member count and the quota left this month.
- Sent messages carry `X-Line-Retry-Key`, so retrying after a timeout doesn't send duplicates.
- Tokens and secrets are read only from environment variables or `.env` and are never printed.
- `line_api.py` only connects to `api.line.me` and `api-data.line.me`, `line_docs.py` only to GitHub, and `webhook_tools.py` only to the URL you give it, sending the signature but never the secret.
- The scripts run on your machine (or in the AI tool's execution environment); you can read `SKILL.md` and `scripts/` before installing.

## Test results

10 scenarios run with Claude Sonnet 5.6 and graded blind by Claude Opus 5.6 (2027-01, version 1.4). The runs without the skill could look up the official docs online themselves.

| Scenario | With skill | Without skill |
|---|---|---|
| Debugging a webhook 401 | 8/8 | 6/8 |
| Looking up group-bot specs | 11/11 | 10/11 |
| Publishing a rich menu | 10/10 | 9/10 |
| LIFF user authentication | 10/10 | 8/10 |
| Old LIFF SDK versions blocked | 10/10 | 10/10 |
| Taking down a tabbed rich menu | 15/15 | 15/15 |
| A narrowcast nobody received | 10/10 | 10/10 |
| A bot that stores and summarises group chats | 15/15 | 14/15 |
| Group-bot code review, MINI App service messages | 20/20 | 20/20 |
| Total | 109/109 | 102/109 |

Both took about the same time; the runs with the skill used 17% more tokens.

**Trigger test**: 10 prompts that should load the skill and 10 similar ones that shouldn't were all judged correctly (Claude Opus 5.6, with no other skills loaded apart from the built-in ones).

The prompts and grading criteria are in [`evals/`](evals).

## Project structure

```
skills/line-dev/
├── SKILL.md              # Main instructions (English, for the AI)
├── references/
│   ├── doc-map.md        # Index of the official docs
│   └── gotchas/          # Gotchas, one file for each of 8 topics; the AI reads only what it needs
└── scripts/
    ├── line_docs.py      # Look up the official docs
    ├── line_api.py       # Operate the Messaging API
    └── webhook_tools.py  # Compute signatures, simulate events, test webhooks
evals/                    # Eval prompts and grading criteria
.github/                  # Community docs and issue/PR templates
```

## Contributing

Reports of outdated LINE specs, new gotchas, and improvements to the scripts or docs are welcome; see the [contributing guide](.github/CONTRIBUTING_en.md) and the [Code of Conduct](.github/i18n/CODE_OF_CONDUCT_en.md). Report security vulnerabilities privately as described in the [security policy](.github/SECURITY_en.md), not in a public issue.

Also: [Support](.github/SUPPORT_en.md) · [Accessibility statement](.github/ACCESSIBILITY_en.md) · [Changelog](CHANGELOG.md) (Traditional Chinese)

## License

[MIT](LICENSE)
