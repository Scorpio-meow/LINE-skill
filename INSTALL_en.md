# Installation guide

[繁體中文](INSTALL.md) | **English** | [日本語](INSTALL_ja.md) | [ไทย](INSTALL_th.md) | [Bahasa Indonesia](INSTALL_id.md) | [한국어](INSTALL_ko.md)

Requires **Python 3.8 or later** (the scripts use only the standard library; no packages to install). Looking up the official docs needs access to `raw.githubusercontent.com` or `github.com`; operating the LINE API directly needs access to `api.line.me`.

## Skill folders by tool

Manual installation means copying the `line-dev` folder into the skill folder the tool reads, so that `SKILL.md` ends up at `<skill folder>/line-dev/SKILL.md`. The personal folder serves every project on this machine; the project folder sits under the project root and can be committed to share with your team.

| Tool | `-a` value | Personal folder | Project folder | Invoke manually |
|---|---|---|---|---|
| Claude Code | `claude-code` | `~/.claude/skills/` | `.claude/skills/` | `/line-dev` |
| OpenAI Codex (CLI, IDE extension, ChatGPT desktop app) | `codex` | `~/.agents/skills/` | `.agents/skills/` | `/skills` or `$line-dev` |
| GitHub Copilot (VS Code, Copilot CLI, JetBrains) | `github-copilot` | `~/.copilot/skills/` | `.github/skills/` | `/line-dev` |
| Cursor | `cursor` | `~/.cursor/skills/` | `.cursor/skills/` | Type `/` in Agent chat and pick it |
| Gemini CLI | `gemini-cli` | `~/.gemini/skills/` | `.gemini/skills/` | `/skills list` shows whether it loaded |
| Google Antigravity | `antigravity` | `~/.gemini/config/skills/` | `.agents/skills/` | — |
| Devin Desktop (formerly Windsurf) | `devin` | `~/.config/devin/skills/` | `.devin/skills/` | `@line-dev` |
| OpenCode | `opencode` | `~/.config/opencode/skills/` | `.opencode/skills/` | — |
| Cline | `cline` | `~/.cline/skills/` | `.cline/skills/` | `/line-dev` |
| Kiro | `kiro-cli` | `~/.kiro/skills/` | `.kiro/skills/` | Type `/` and pick it |
| JetBrains Junie | `junie` | `~/.junie/skills/` | `.junie/skills/` | `/line-dev` or `$line-dev` |
| Roo Code | `roo` | `~/.roo/skills/` | `.roo/skills/` | — |

On Windows, `~` is your user folder (`%USERPROFILE%`). Every tool uses the skill automatically when the conversation calls for it; the "Invoke manually" column only shows how to ask for it explicitly.

- Codex, Copilot, Cursor, Gemini CLI, OpenCode, Devin Desktop, Junie and Roo Code also read `~/.agents/skills/`, so if you use several of them, one copy there is shared by all. Claude Code only reads `~/.claude/skills/`.
- `bunx skills` puts the skill in the shared `.agents/skills/` (`~/.agents/skills/` with `-g`) and creates links for the other tools. If a tool doesn't pick it up afterwards, install it manually into the folder from the table instead.
- Tools not in the table (Amp, Goose, Kilo Code, Trae, Qwen Code, etc.) can also be installed with `bunx skills`; see the [skills README](https://github.com/vercel-labs/skills) for their `-a` values.
- Devin Desktop still reads the Windsurf-era `~/.codeium/windsurf/skills/` and `.windsurf/skills/` as well.

## Manual install

The example below copies to `~/.agents/skills/`; for other tools, set `TARGET` to the path from the table.

macOS/Linux:

```bash
git clone --depth 1 https://github.com/Scorpio-meow/LINE-skill.git
TARGET=~/.agents/skills
mkdir -p "$TARGET"
cp -r LINE-skill/skills/line-dev "$TARGET/"
```

Windows PowerShell:

```powershell
git clone --depth 1 https://github.com/Scorpio-meow/LINE-skill.git
$TARGET = "$HOME\.agents\skills"
New-Item -ItemType Directory -Force $TARGET | Out-Null
Copy-Item -Recurse -Force LINE-skill\skills\line-dev "$TARGET\"
```

If the tool doesn't detect the new skill, restart it once.

## Other install methods

- **GitHub CLI** (2.90 or later; `gh skill` is currently in public preview): `--agent` takes the same values as `-a` in the table.

  ```bash
  gh skill install Scorpio-meow/LINE-skill line-dev --agent claude-code --scope user
  ```

- **OpenAI Codex**: in Codex, type

  ```text
  $skill-installer install https://github.com/Scorpio-meow/LINE-skill/tree/main/skills/line-dev
  ```

  The installer puts it in `~/.codex/skills/line-dev` (`$CODEX_HOME/skills/` if you set `CODEX_HOME`), not in `~/.agents/skills/` from the table. Codex reads both, but `~/.codex/skills/` is a legacy location kept for compatibility; to use `~/.agents/skills/`, install with `bunx skills` or copy by hand instead. Don't keep a copy in both, or two skills with the same name show up in the menu.

  By default Codex runs commands in a sandbox without network access, so it asks for your approval when the scripts look up docs or call the LINE API. To always allow it, add this to `~/.codex/config.toml`:

  ```toml
  [sandbox_workspace_write]
  network_access = true
  ```

- **GitHub Copilot CLI**: after cloning, run `copilot skill add LINE-skill/skills/line-dev`; if you add it mid-session, load it with `/skills reload`. Adding a folder registers its location rather than copying it, so keep the cloned folder. If you put it in the repo's `.github/skills/` and commit it, the Copilot cloud agent uses it too.
- **Gemini CLI**: installs to user scope by default; add `--scope workspace` to install into the current project only.

  ```bash
  gemini skills install https://github.com/Scorpio-meow/LINE-skill.git --path skills/line-dev
  ```

- **Kiro**: in the Kiro panel, go to **Agent Steering & Skills** → **+** → **Import a skill** → **GitHub**; the URL must point to the subfolder that holds the skill: `https://github.com/Scorpio-meow/LINE-skill/tree/main/skills/line-dev`. Kiro's docs don't say whether importing brings along subfolders, so after importing, check that the skill folder contains `scripts/` and `references/`; if it doesn't, copy the whole `line-dev` folder by hand instead.
- **Devin Desktop**: manage skills from **⋯** → **Skills** at the top right of the Cascade panel.
- **Cline**: new skills are enabled by default; toggle them in the **Skills** tab at the bottom of the Cline panel.

## Claude apps (web/desktop)

1. Turn on code execution: on Pro and Max plans, go to **Settings > Capabilities** and turn on "Code execution and file creation"; on Team and Enterprise plans, an organization owner turns on "Code execution and file creation" and "Skills" in the organization settings.
2. Package `line-dev.zip` yourself. The top level of the ZIP must be the `line-dev/` folder; GitHub's "Download ZIP" gives you the whole repo (top level `LINE-skill-main/`), which can't be uploaded as is, so extract it or clone the repo first, then zip only the `line-dev` folder.
   - macOS/Linux: in the `LINE-skill/skills` folder, run `zip -r ../../line-dev.zip line-dev -x '*.DS_Store'`.
   - Windows: in File Explorer, right-click the `skills\line-dev` folder → "Compress to ZIP file" (on Windows 10, "Send to → Compressed (zipped) folder").
3. Go to **Customize > Skills**, click **+** → **Create skill** → **Upload a skill**, and upload the ZIP. If your interface shows **Settings > Capabilities** instead, click **Upload skill** in the Skills section.

An uploaded skill is available only to your account; making it available to the whole organization requires an organization owner to provision it. The apps' code execution environment usually allows only package managers, `github.com` and a few other domains: when `line_docs.py` can't reach `raw.githubusercontent.com`, it automatically fetches the same docs from `github.com`; `api.line.me`, which `line_api.py` needs, is blocked by default, and on Team and Enterprise plans an organization owner can add allowed domains under Capabilities in the organization settings. To operate the LINE API directly, we recommend Claude Code or a similar tool on your own machine. If the interface changes, follow the [official guide](https://support.claude.com/en/articles/12512180-using-skills-in-claude).

## ChatGPT

According to the [official help article](https://help.openai.com/en/articles/20001066-skills-in-chatgpt), skills in ChatGPT are currently available to eligible users on Business, Enterprise, Healthcare and Edu plans, and workspace settings decide whether uploads are allowed.

1. Get `line-dev.zip` as described in the previous section.
2. In the sidebar, go to **Plugins** → the **Skills** tab, click **Create** → **Upload from your computer**, and upload the ZIP.
3. In a chat, type `@` and pick `line-dev`, or let ChatGPT decide on its own.

ChatGPT and Codex skills don't sync for now, so install it separately if you use Codex. To operate the LINE API directly, we recommend Codex or a similar tool on your own machine.

## Agensi

The skill is also listed for free on [Agensi](https://agensi.io/skills/line-dev). On the skill page, click "Copy prompt to install" and paste the copied prompt into your AI assistant; it connects to Agensi and installs the skill. Assistants already connected to the Agensi connector load the latest version from Agensi each time they use it.

Agensi doesn't store the skill on your computer, and its [terms](https://agensi.io/terms) don't allow saving any part of it, so the scripts in `scripts/` that look up docs, operate the API and test webhooks aren't on your machine. In that case the skill tells the AI assistant to fetch the script from Agensi and pass it to Python on standard input (stdin) instead of saving it; in this mode JSON can't be piped in with `-`, so pass a file or inline JSON. If you often operate the LINE API directly, install with one of the methods above instead.

Updates to this repository reach Agensi only after Agensi approves them, so this repository always has the latest content.

## Updating and removing

| Install method | Update | Remove |
|---|---|---|
| `bunx skills` | `bunx skills update line-dev` | `bunx skills remove line-dev` |
| `gh skill` | `gh skill update` | Delete the `line-dev` folder |
| Codex (`$skill-installer`) | Delete the `~/.codex/skills/line-dev` folder, then install again (the installer stops if the folder already exists) | Delete the `~/.codex/skills/line-dev` folder |
| Copilot CLI (`copilot skill add`) | Run `git pull` in the `LINE-skill` folder; in a running session, also run `/skills reload` | `copilot skill remove` with the path of the `line-dev` folder (this only unregisters it; the files stay) |
| Gemini CLI | Remove and reinstall | `gemini skills uninstall line-dev` |
| Kiro | Delete `line-dev` from the skills folder, then import again | Delete `line-dev` from the skills folder |
| Manual copy | Run `git pull` in the `LINE-skill` folder, then copy again | Delete the `line-dev` folder |
| Claude apps, ChatGPT | Delete the old one and upload the new ZIP | Delete it on the Skills page |
| Agensi | Nothing to do: it loads the latest version from Agensi each time | Nothing is stored on your computer, so there's nothing to remove |

Kiro's docs don't cover updating or removing; imported skills are copied into the skills folder (`~/.kiro/skills/` or `.kiro/skills/`), so the table deletes that folder.

## Official docs for each tool

If a path or interface changes, the official docs take precedence: [Claude Code](https://code.claude.com/docs/en/skills) · [Claude apps](https://support.claude.com/en/articles/12512180-using-skills-in-claude) · [ChatGPT](https://help.openai.com/en/articles/20001066-skills-in-chatgpt) · [OpenAI Codex](https://learn.chatgpt.com/docs/build-skills) · [GitHub Copilot](https://docs.github.com/en/copilot/how-tos/copilot-cli/customize-copilot/add-skills) · [VS Code](https://code.visualstudio.com/docs/agent-customization/agent-skills) · [Cursor](https://cursor.com/docs/skills) · [Gemini CLI](https://geminicli.com/docs/cli/skills/) · [Google Antigravity](https://antigravity.google/docs/skills) · [Devin Desktop](https://docs.devin.ai/desktop/cascade/skills) · [OpenCode](https://opencode.ai/docs/skills) · [Cline](https://docs.cline.bot/customization/skills) · [Kiro](https://kiro.dev/docs/skills/) · [JetBrains Junie](https://junie.jetbrains.com/docs/agent-skills.html) · [Roo Code](https://roocodeinc.github.io/Roo-Code/features/skills/) · [skills](https://github.com/vercel-labs/skills) · [gh skill](https://cli.github.com/manual/gh_skill_install)
