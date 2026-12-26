# Installation guide

[繁體中文](INSTALL.md) | **English** | [日本語](INSTALL_ja.md) | [ไทย](INSTALL_th.md) | [Bahasa Indonesia](INSTALL_id.md) | [한국어](INSTALL_ko.md)

Requires **Python 3.8 or later**; no packages to install. Looking up the official docs needs access to `raw.githubusercontent.com` or `github.com`, and operating the LINE API needs `api.line.me`.

## Skill folders by tool

The personal folder serves every project on this machine; the project folder sits under the project root and can be committed to share with your team. Once installed, `SKILL.md` should be at `<skill folder>/line-dev/SKILL.md`.

| Tool | `-a` value | Personal folder | Project folder | Invoke manually |
|---|---|---|---|---|
| Claude Code | `claude-code` | `~/.claude/skills/` | `.claude/skills/` | `/line-dev` |
| OpenAI Codex (CLI, IDE extension, ChatGPT desktop app) | `codex` | `~/.agents/skills/` | `.agents/skills/` | `/skills` or `$line-dev` |
| GitHub Copilot (VS Code, Copilot CLI, JetBrains) | `github-copilot` | `~/.copilot/skills/` | `.github/skills/` | `/line-dev` |
| Grok Build (formerly Cursor) | `cursor` | `~/.cursor/skills/` | `.cursor/skills/` | Type `/` in Agent chat and pick it |
| Gemini CLI | `gemini-cli` | `~/.gemini/skills/` | `.gemini/skills/` | `/skills list` shows whether it loaded |
| Google Antigravity | `antigravity` | `~/.gemini/config/skills/` | `.agents/skills/` | `/line-dev` |
| Devin Desktop (formerly Windsurf) | `devin` | `~/.config/devin/skills/` | `.devin/skills/` | `/line-dev` |
| OpenCode | `opencode` | `~/.config/opencode/skills/` | `.opencode/skills/` | — |
| Cline | `cline` | `~/.cline/skills/` | `.cline/skills/` | `/line-dev` |
| Kiro | `kiro-cli` | `~/.kiro/skills/` | `.kiro/skills/` | Type `/` and pick it |
| JetBrains Junie | `junie` | `~/.junie/skills/` | `.junie/skills/` | `/line-dev` or `$line-dev` |
| Roo Code | `roo` | `~/.roo/skills/` | `.roo/skills/` | — |

On Windows, `~` is your user folder (`%USERPROFILE%`); the exception is Devin, whose personal folder is `%APPDATA%\devin\skills\`. The tools use the skill automatically when the conversation calls for it; "Invoke manually" is how to ask for it explicitly.

- Antigravity (App and CLI), Codex, Copilot, Gemini CLI, Grok Build, Kiro CLI (3.7.1 or later), OpenCode, Devin Desktop, Junie and Roo Code also read `~/.agents/skills/`, so one copy there serves them all. Claude Code only reads `~/.claude/skills/`.
- `bunx skills` puts the skill in the shared `.agents/skills/` (`~/.agents/skills/` with `-g`) and creates links for the other tools. If a tool doesn't pick it up, install it manually into the folder from the table.
- Tools not in the table (Amp, Goose, Kilo Code, Trae, Qwen Code, etc.) can also be installed with `bunx skills`; see the [skills README](https://github.com/vercel-labs/skills) for their `-a` values.
- Devin Desktop also reads the Windsurf-era `.windsurf/skills/`; manage skills from **Customize** → **Skills** in the agent sidebar.
- Grok Build's terminal UI reads `~/.grok/skills/`, `~/.agents/skills/` and the project's `.grok/skills/`, not `.cursor/skills/`.
- Cline enables new skills by default; toggle them in the **Skills** tab at the bottom of its panel.

## Manual install

The example uses `~/.agents/skills/`; for other tools, set `TARGET` to the path from the table.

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

If the tool doesn't detect it, restart the tool.

## Other install methods

- **GitHub CLI** (2.90 or later; `gh skill` is in public preview): `--agent` takes the same values as `-a` in the table.

  ```bash
  gh skill install Scorpio-meow/LINE-skill line-dev --agent claude-code --scope user
  ```

- **OpenAI Codex**: in Codex, type

  ```text
  $skill-installer install https://github.com/Scorpio-meow/LINE-skill/tree/main/skills/line-dev
  ```

  The installer puts it in `~/.codex/skills/line-dev` (`$CODEX_HOME/skills/` if you set `CODEX_HOME`), a legacy location kept for compatibility. To use `~/.agents/skills/` from the table, install with `bunx skills` or copy by hand. Codex reads both, so keep only one copy, or two skills with the same name show up.

  The Codex sandbox has no network access by default, so it asks for your approval when the scripts look up docs or call the LINE API. To always allow it, add this to `~/.codex/config.toml`:

  ```toml
  [sandbox_workspace_write]
  network_access = true
  ```

- **GitHub Copilot CLI**: after cloning, run `copilot skill add LINE-skill/skills/line-dev`; if you add it mid-session, load it with `/skills reload`. This only registers the location, so keep the cloned folder. Commit it to the repo's `.github/skills/` and the Copilot cloud agent uses it too.
- **Gemini CLI**: installs to user scope by default; add `--scope workspace` to install into the current project only.

  ```bash
  gemini skills install https://github.com/Scorpio-meow/LINE-skill.git --path skills/line-dev
  ```

- **Kiro**: in the Kiro panel, go to **Agent Steering & Skills** → **+** → **Import a skill** → **GitHub**, with the URL `https://github.com/Scorpio-meow/LINE-skill/tree/main/skills/line-dev`. After importing, check that `scripts/` and `references/` are there (the docs don't say whether subfolders come along); if not, install manually.

## Claude apps (web/desktop)

1. Turn on code execution: on Free, Pro, Max and Ultra plans, go to **Settings > Capabilities** and turn on "Code execution and file creation" ("Create and edit files" in the updated layout); on Team and Enterprise plans, an organization owner goes to **Organization settings > Plugins & skills**, opens the **Policy** tab, and makes sure code execution and "Skills" are both on.
2. Clone or download the repo and zip only the `line-dev` folder as `line-dev.zip`, with `line-dev/` at the top level of the ZIP. GitHub's "Download ZIP" is the whole repo and can't be uploaded as is.
   - macOS/Linux: in the `LINE-skill/skills` folder, run `zip -r ../../line-dev.zip line-dev -x '*.DS_Store'`.
   - Windows: in File Explorer, right-click the `skills\line-dev` folder → "Compress to ZIP file" (on Windows 10, "Send to → Compressed (zipped) folder").
3. In the sidebar, click **Plugins** → **Add** → **Upload plugin** and upload the ZIP; if your sidebar still shows **Customize**, go to **Customize > Skills** and click **+** → **Create skill** → **Upload a skill**.

- An uploaded skill is available only to your account; an organization owner can provision it for the whole organization.
- Looking up the official docs usually works: when `raw.githubusercontent.com` is unreachable, `line_docs.py` uses `github.com` instead.
- `api.line.me`, which `line_api.py` needs, is blocked by default; on Team and Enterprise plans, an organization owner can add allowed domains under Capabilities in the organization settings. To operate the LINE API, we recommend Claude Code or a similar tool on your own machine.
- If the interface changes, follow the [official guide](https://support.claude.com/en/articles/12512180-using-skills-in-claude).

## ChatGPT

Available to eligible users on Business, Enterprise, Healthcare and Edu plans; workspace settings decide whether uploads are allowed ([official help article](https://help.openai.com/en/articles/20001066-skills-in-chatgpt)).

1. Package `line-dev.zip` as in the previous section.
2. In the sidebar, go to **Plugins** → the **Skills** tab, click **Add** → **Upload from your computer**, and upload the ZIP.
3. In a chat, type `@` and pick `line-dev`, or let ChatGPT decide on its own.

ChatGPT and Codex skills don't sync, so install it in each. To operate the LINE API, we recommend Codex or a similar tool on your own machine.

## Agensi

On the [skill's Agensi page](https://agensi.io/skills/line-dev) (free), click "Copy prompt to install" and paste the prompt into your AI assistant; it connects to Agensi and installs the skill. After that, every use loads the latest version on Agensi; updates to this repo appear there once Agensi approves them.

Agensi doesn't store the skill on your computer, and its [terms](https://agensi.io/terms) don't allow saving it. When a script is needed, the AI assistant fetches it from Agensi and passes it to Python on standard input (stdin); in that mode JSON can't be piped in with `-`, so use a file or an inline argument. If you operate the LINE API often, install with one of the methods above instead.

## Updating and removing

| Install method | Update | Remove |
|---|---|---|
| `bunx skills` | `bunx skills update line-dev` | `bunx skills remove -g line-dev` (without `-g` if installed in a project) |
| `gh skill` | `gh skill update` | Delete the `line-dev` folder |
| Codex (`$skill-installer`) | Remove, then install again (the installer stops if the folder already exists) | Delete the `~/.codex/skills/line-dev` folder |
| Copilot CLI (`copilot skill add`) | Run `git pull` in the `LINE-skill` folder, plus `/skills reload` in a running session | `copilot skill remove` with the path of the `line-dev` folder (the files stay) |
| Gemini CLI | Remove, then install again | `gemini skills uninstall line-dev` |
| Kiro | Remove, then import again | Delete `line-dev` from `~/.kiro/skills/` or `.kiro/skills/` (not documented; inferred from where imports go) |
| Manual copy | Run `git pull` in the `LINE-skill` folder, then copy again | Delete the `line-dev` folder |
| Claude apps, ChatGPT | Remove, then upload the new ZIP | Delete it on the Skills page |
| Agensi | Always uses the latest version | Nothing is stored on your computer |

## Official docs for each tool

If a path or interface changes, the official docs take precedence: [Claude Code](https://code.claude.com/docs/en/skills) · [Claude apps](https://support.claude.com/en/articles/12512180-using-skills-in-claude) · [ChatGPT](https://help.openai.com/en/articles/20001066-skills-in-chatgpt) · [OpenAI Codex](https://learn.chatgpt.com/docs/build-skills) · [GitHub Copilot](https://docs.github.com/en/copilot/how-tos/copilot-cli/customize-copilot/add-skills) · [VS Code](https://code.visualstudio.com/docs/agent-customization/agent-skills) · [Grok Build](https://docs.grok.com/build/agents-window/skills) · [Gemini CLI](https://geminicli.com/docs/cli/skills/) · [Google Antigravity](https://antigravity.google/docs/skills) · [Devin Desktop](https://docs.devin.ai/desktop/devin-local/customizations) · [OpenCode](https://opencode.ai/docs/skills) · [Cline](https://docs.cline.bot/customization/skills) · [Kiro](https://kiro.dev/docs/skills/) · [JetBrains Junie](https://junie.jetbrains.com/docs/agent-skills.html) · [Roo Code](https://roocodeinc.github.io/Roo-Code/features/skills/) · [skills](https://github.com/vercel-labs/skills) · [gh skill](https://cli.github.com/manual/gh_skill_install)
