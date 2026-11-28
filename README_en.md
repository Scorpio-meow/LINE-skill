# LINE-skill

[繁體中文](README.md) | **English** | [日本語](README_ja.md) | [ไทย](README_th.md) | [Bahasa Indonesia](README_id.md) | [한국어](README_ko.md)

An Agent Skill for AI coding assistants: **`line-dev`**. It makes Claude, Codex, GitHub Copilot, Cursor, Gemini CLI and similar tools more reliable when building, debugging and operating on the LINE platform — Messaging API webhooks, reply/push messages and message quota, Flex Messages, rich menus, group-chat bots, LIFF and LINE Login. It uses the open [Agent Skills](https://agentskills.io) format (a folder plus a `SKILL.md`), so any tool that supports the format can use it.

- **Specs are always checked against the live official docs**: the skill ships no copy of the docs, only a "topic → official URL" index and a lookup script. Whenever a number, limit or price matters, the AI looks it up on the spot in the official raw markdown on GitHub (the source developers.line.biz is synced from) and cites the developers.line.biz page.
- **Field-tested gotchas**: verify signatures against the raw body, respond to webhooks within about 2 seconds, reply tokens are single-use and expire quickly, a push to a group is counted per member, unverified accounts can't list group members, how to write and escape textV2 mentions, Flex size and URI limits, rich menu image limits and precedence, LIFF ID token expiry and server-side verification, userIds that differ across providers… Each one is written as "symptom → cause → fix → official page".
- **Operate the LINE API directly**: scripts that use only the Python standard library are included. Write operations are dry-run by default and only run for real when you add `--yes` after confirming; tokens/secrets are read only from environment variables or `.env` and are never printed.

> This is not an official LY Corporation project. LINE is a trademark of LY Corporation.

## Quick start

Install with a single [`skills`](https://github.com/vercel-labs/skills) command; it detects the AI tools on your machine and puts the skill in the matching folders:

```bash
bunx skills add Scorpio-meow/LINE-skill --skill line-dev -g
```

- `-g` installs to your home directory (available in every project); drop `-g` to install into the current project only.
- To install for specific tools only, add `-a`, e.g. `-a claude-code -a codex`; see the [table in the installation guide](INSTALL_en.md#skill-folders-by-tool) for each tool's value.
- No [Bun](https://bun.sh)? Replace `bunx` with `npx`.

Once installed, it activates automatically when you ask something about LINE development, for example:

> How long until a LINE bot's reply token expires?

If the skill is loaded, the answer checks the official docs first and links to developers.line.biz. The first time a script runs, most tools ask you to allow running commands or network access.

## Installation

For other tools, manual installation, the Claude apps, ChatGPT, Agensi, and updating or removing, see the [installation guide](INSTALL_en.md).

## Script usage

The skill calls these scripts on its own; you can also run them directly. They need Python 3.8 or later and no extra packages (on Windows, use `python` or `py -3`).

```bash
# Look up the official docs (fetched live, cached for a day; full-text search when git is available)
python3 skills/line-dev/scripts/line_docs.py search "loading animation"
python3 skills/line-dev/scripts/line_docs.py section "Send push message"
python3 skills/line-dev/scripts/line_docs.py page messaging-api/pricing --grep count

# Messaging API: put the token in an environment variable, or point --env-file at your project's .env
export LINE_CHANNEL_ACCESS_TOKEN=...
python3 skills/line-dev/scripts/line_api.py info                     # bot info
python3 skills/line-dev/scripts/line_api.py quota                    # this month's quota and usage
python3 skills/line-dev/scripts/line_api.py validate push card.json  # validate the message format without sending
python3 skills/line-dev/scripts/line_api.py push --to Uxxxx --text "test"        # dry-run: only shows what would be sent
python3 skills/line-dev/scripts/line_api.py push --to Uxxxx --text "test" --yes  # actually send it
python3 skills/line-dev/scripts/line_api.py richmenu-validate menu.json --image menu.png
python3 skills/line-dev/scripts/line_api.py richmenu-deploy menu.json menu.png --default        # dry-run
python3 skills/line-dev/scripts/line_api.py webhook-test

# Webhook debugging: put the secret in an environment variable
export LINE_CHANNEL_SECRET=...
python3 skills/line-dev/scripts/webhook_tools.py selftest http://localhost:3000/webhook
python3 skills/line-dev/scripts/webhook_tools.py simulate http://localhost:3000/webhook postback --source group
python3 skills/line-dev/scripts/webhook_tools.py sample memberJoined
```

`selftest` sends four requests in order — the Console's Verify (empty `events`), an event with a valid signature, one with a wrong signature, and one with no signature — and checks whether any response exceeds LINE's 2-second timeout.

## Project structure

```
skills/line-dev/
├── SKILL.md                      # Main instructions (for the AI, in English)
├── references/
│   ├── doc-map.md                # Official docs index: URL rules, page list, API reference anchors, OpenAPI, status page, deprecation notices
│   └── gotchas/                  # Field-tested gotchas and design patterns, one file per topic; the AI reads only what it needs
│       ├── webhooks-and-hosting.md
│       ├── messaging.md
│       ├── groups-and-mentions.md
│       ├── rich-menus.md
│       ├── liff-and-login.md
│       └── security-and-architecture.md
└── scripts/
    ├── line_docs.py              # Live official docs lookup: full-text search, API reference sections, guide pages (with citable URLs)
    ├── line_api.py               # Messaging API CLI (dry-run first)
    └── webhook_tools.py          # Compute/verify signatures, simulate LINE calling your webhook, one-shot selftest
evals/                            # Test scenarios used to develop this skill
.github/                          # Community docs (contributing, code of conduct, security, accessibility, support) and issue/PR templates
```

## Safety

- Write actions — push/multicast/broadcast, setting the webhook, publishing, setting as default or deleting a rich menu, making the bot leave a group — only do a dry run without `--yes`: they validate first, then print the full request along with the recipient type, the group's member count (a push to a group is counted per member) and the quota left this month.
- Sent messages automatically carry `X-Line-Retry-Key`, so retrying after a timeout won't send duplicates.
- `line_api.py` only connects to `api.line.me` and `api-data.line.me`, `line_docs.py` only connects to GitHub to fetch docs, and `webhook_tools.py` only calls the URL you give it (it sends the signature, never the secret); tokens/secrets never appear in the output.
- The skill runs scripts on your machine (or in the AI tool's execution environment); you can read `SKILL.md` and `scripts/` before installing.

## Official docs sources

Official documentation this skill draws on: [LINE Developers](https://developers.line.biz/) and its markdown source [line/line-developers-docs-source](https://github.com/line/line-developers-docs-source) (whose README explicitly allows use by AI tools). The official docs are updated continuously, so the skill ships only an index, not a copy.

## Test results

`evals/evals.json` holds the 5 test scenarios used to develop this skill — debugging a webhook 401, looking up group-bot specs, publishing a rich menu, LIFF user authentication, and a code review of a group bot — with 49 grading criteria in total. `evals/files/richmenu/` is rich menu material with deliberately planted errors; `fake-env.txt` is a randomly generated fake token: when running scenario 3, copy it into the working folder and rename it to `.env` (the prompt says the token is in `.env`).

The most recent comparison used Claude Opus 5.5, with one run per scenario with and without the skill, graded blind:

| Test | With skill | Without skill |
|---|---|---|
| 5 scenarios, 49 grading criteria | 47/49 | 44/49 |
| After revising the skill for the two failed criteria, scenarios 1 and 5 re-run (all five combined) | 49/49 | — |
| Trigger test (10 prompts that should trigger the skill, 10 similar ones that shouldn't, 3 runs each) | All judged correctly | — |

- 16% faster on average with the skill.
- The biggest gaps were LIFF (a security warning about deprecated LIFF SDK versions, and re-logging in only when the token has expired) and publishing a rich menu (keeping the token off the command line, confirming before going live).

## Contributing

Reports of outdated LINE specs, new gotchas, and improvements to the scripts and docs are welcome.

- Workflow, the skill's principles and how to check your changes: [Contributing guide](.github/CONTRIBUTING_en.md)
- [Code of Conduct](.github/i18n/CODE_OF_CONDUCT_en.md)
- Report security vulnerabilities privately as described in the [security policy](.github/SECURITY_en.md); don't open a public issue.
- Accessibility status and known limitations: [Accessibility statement](.github/ACCESSIBILITY_en.md)

## License

[MIT](LICENSE)
