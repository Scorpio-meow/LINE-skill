# 安裝指南

**繁體中文** | [English](INSTALL_en.md) | [日本語](INSTALL_ja.md) | [ไทย](INSTALL_th.md) | [Bahasa Indonesia](INSTALL_id.md) | [한국어](INSTALL_ko.md)

需要 **Python 3.8 以上**，不用安裝套件。查官方文件要能連 `raw.githubusercontent.com` 或 `github.com`，操作 LINE API 要能連 `api.line.me`。

## 各工具的 skill 資料夾

個人資料夾給這台電腦上的所有專案用；專案資料夾在專案根目錄下，可以 commit 給團隊共用。安裝後，`SKILL.md` 應該在 `<skill 資料夾>/line-dev/SKILL.md`。

| 工具 | `-a` 參數 | 個人資料夾 | 專案資料夾 | 手動叫用 |
|---|---|---|---|---|
| Claude Code | `claude-code` | `~/.claude/skills/` | `.claude/skills/` | `/line-dev` |
| OpenAI Codex（CLI、IDE 擴充套件、ChatGPT 桌面版） | `codex` | `~/.agents/skills/` | `.agents/skills/` | `/skills` 或 `$line-dev` |
| GitHub Copilot（VS Code、Copilot CLI、JetBrains） | `github-copilot` | `~/.copilot/skills/` | `.github/skills/` | `/line-dev` |
| Grok Build（原 Cursor） | `cursor` | `~/.cursor/skills/` | `.cursor/skills/` | 在 Agent 對話輸入 `/` 選擇 |
| Gemini CLI | `gemini-cli` | `~/.gemini/skills/` | `.gemini/skills/` | `/skills list` 可確認是否載入 |
| Google Antigravity | `antigravity` | `~/.gemini/config/skills/` | `.agents/skills/` | `/line-dev` |
| Devin Desktop（原 Windsurf） | `devin` | `~/.config/devin/skills/` | `.devin/skills/` | `/line-dev` |
| OpenCode | `opencode` | `~/.config/opencode/skills/` | `.opencode/skills/` | — |
| Cline | `cline` | `~/.cline/skills/` | `.cline/skills/` | `/line-dev` |
| Kiro | `kiro-cli` | `~/.kiro/skills/` | `.kiro/skills/` | 輸入 `/` 選擇 |
| JetBrains Junie | `junie` | `~/.junie/skills/` | `.junie/skills/` | `/line-dev` 或 `$line-dev` |
| Roo Code | `roo` | `~/.roo/skills/` | `.roo/skills/` | — |

`~` 在 Windows 是使用者資料夾（`%USERPROFILE%`）；Devin 例外，個人資料夾是 `%APPDATA%\devin\skills\`。工具會在對話相關時自動使用 skill，「手動叫用」是指定使用的方式。

- Antigravity（App、CLI）、Codex、Copilot、Gemini CLI、Grok Build、Kiro CLI（3.7.1 以上）、OpenCode、Devin Desktop、Junie、Roo Code 也會讀 `~/.agents/skills/`，放一份就能共用。Claude Code 只讀 `~/.claude/skills/`。
- `bunx skills` 會把 skill 放在共用的 `.agents/skills/`（加 `-g` 時是 `~/.agents/skills/`），再替其他工具建立連結。工具沒讀到的話，改用手動安裝放到表中的資料夾。
- 表上沒有的工具（Amp、Goose、Kilo Code、Trae、Qwen Code 等）也能用 `bunx skills` 安裝，`-a` 的值見 [skills 的說明](https://github.com/vercel-labs/skills)。
- Devin Desktop 也讀得到 Windsurf 時期的 `.windsurf/skills/`；管理 skill 在 agent 側邊欄的 **Customize** → **Skills**。
- Grok Build 的終端機介面讀的是 `~/.grok/skills/`、`~/.agents/skills/` 和專案的 `.grok/skills/`，不讀 `.cursor/skills/`。
- Cline 預設啟用新的 skill，可以在面板底部的 **Skills** 分頁切換。

## 手動安裝

以 `~/.agents/skills/` 為例，其他工具把 `TARGET` 改成上表的路徑。

macOS／Linux：

```bash
git clone --depth 1 https://github.com/Scorpio-meow/LINE-skill.git
TARGET=~/.agents/skills
mkdir -p "$TARGET"
cp -r LINE-skill/skills/line-dev "$TARGET/"
```

Windows PowerShell：

```powershell
git clone --depth 1 https://github.com/Scorpio-meow/LINE-skill.git
$TARGET = "$HOME\.agents\skills"
New-Item -ItemType Directory -Force $TARGET | Out-Null
Copy-Item -Recurse -Force LINE-skill\skills\line-dev "$TARGET\"
```

工具沒有偵測到的話，重新啟動一次。

## 其他安裝方式

- **GitHub CLI**（2.90 以上，`gh skill` 還在 public preview）：`--agent` 的值和上表的 `-a` 相同。

  ```bash
  gh skill install Scorpio-meow/LINE-skill line-dev --agent claude-code --scope user
  ```

- **OpenAI Codex**：在 Codex 輸入

  ```text
  $skill-installer install https://github.com/Scorpio-meow/LINE-skill/tree/main/skills/line-dev
  ```

  安裝器會放到 `~/.codex/skills/line-dev`（有設定 `CODEX_HOME` 時是 `$CODEX_HOME/skills/`），這是為了相容而保留的舊位置。想放在上表的 `~/.agents/skills/`，改用 `bunx skills` 或手動複製。Codex 兩個位置都會讀，不要各放一份，否則會出現兩個同名的 skill。

  Codex 的沙箱預設不能連網，腳本查文件或呼叫 LINE API 時會先請你核准。想一律允許，在 `~/.codex/config.toml` 加上：

  ```toml
  [sandbox_workspace_write]
  network_access = true
  ```

- **GitHub Copilot CLI**：clone 之後執行 `copilot skill add LINE-skill/skills/line-dev`；工作階段中途加入的，用 `/skills reload` 載入。這個指令只登記位置，clone 下來的資料夾要留著。放在 repo 的 `.github/skills/` 並 commit，Copilot cloud agent 也會用到。
- **Gemini CLI**：預設裝到個人範圍，加上 `--scope workspace` 只裝到目前專案。

  ```bash
  gemini skills install https://github.com/Scorpio-meow/LINE-skill.git --path skills/line-dev
  ```

- **Kiro**：Kiro 面板的 **Agent Steering & Skills** → **+** → **Import a skill** → **GitHub**，網址填 `https://github.com/Scorpio-meow/LINE-skill/tree/main/skills/line-dev`。匯入後請確認有 `scripts/` 和 `references/`（官方文件沒說會不會帶上子資料夾），沒有的話改用手動安裝。

## Claude 應用程式（網頁版／桌面版）

1. 開啟程式碼執行：Free、Pro、Max、Ultra 方案到 **Settings > Capabilities** 開啟「Code execution and file creation」（新版介面叫「Create and edit files」）；Team、Enterprise 方案由組織擁有者到 **Organization settings > Plugins & skills** 的 **Policy** 分頁，確認程式碼執行和「Skills」都已開啟。
2. clone 或下載 repo，只把 `line-dev` 資料夾打包成 `line-dev.zip`，ZIP 的最上層要是 `line-dev/`。GitHub 的「Download ZIP」是整個 repo，不能直接上傳。
   - macOS／Linux：在 `LINE-skill/skills` 資料夾執行 `zip -r ../../line-dev.zip line-dev -x '*.DS_Store'`。
   - Windows：在檔案總管對 `skills\line-dev` 資料夾按右鍵 →「壓縮成 ZIP 檔案」（Windows 10 是「傳送到 → 壓縮的 (zipped) 資料夾」）。
3. 在側邊欄按 **Plugins** → **Add** → **Upload plugin**，上傳 ZIP；如果側邊欄還是 **Customize**，到 **Customize > Skills** 按 **+** → **Create skill** → **Upload a skill**。

- 上傳的 skill 只有你的帳號能用；要給整個組織，由組織擁有者佈建。
- 查官方文件通常沒問題：連不到 `raw.githubusercontent.com` 時，`line_docs.py` 會改從 `github.com` 取得。
- `line_api.py` 要連的 `api.line.me` 預設被擋，Team、Enterprise 的組織擁有者可以在組織設定的 Capabilities 加入允許的網域。要操作 LINE API，建議在自己的電腦上用 Claude Code 等工具。
- 介面如有變動，以[官方說明](https://support.claude.com/en/articles/12512180-using-skills-in-claude)為準。

## ChatGPT

Business、Enterprise、Healthcare、Edu 方案中符合資格的使用者可以用，能不能上傳由工作區設定決定（[官方說明](https://help.openai.com/en/articles/20001066-skills-in-chatgpt)）。

1. 照上一節打包 `line-dev.zip`。
2. 在側邊欄的 **Plugins** → **Skills** 分頁按 **Add** → **Upload from your computer**，上傳 ZIP。
3. 對話中輸入 `@` 選擇 `line-dev`，或讓 ChatGPT 自動判斷。

ChatGPT 和 Codex 的 skill 不會同步，要分別安裝。要操作 LINE API，建議在自己的電腦上用 Codex 等工具。

## Agensi

在 [Agensi 的 skill 頁面](https://agensi.io/skills/line-dev)（免費）按「Copy prompt to install」，把提示貼給你的 AI 助理，它就會連上 Agensi 並安裝。之後每次使用都會載入 Agensi 上的最新版；repo 的更新要等 Agensi 審核通過才會出現在那裡。

Agensi 不會把 skill 存到你的電腦，[使用條款](https://agensi.io/terms)也不允許存檔。需要腳本時，AI 助理會向 Agensi 取得，從標準輸入（stdin）交給 Python 執行；這時 JSON 不能用 `-` 傳入，要給檔案或寫在參數裡。常常要操作 LINE API 的話，建議改用前面的方式安裝。

## 更新與移除

| 安裝方式 | 更新 | 移除 |
|---|---|---|
| `bunx skills` | `bunx skills update line-dev` | `bunx skills remove -g line-dev`（裝在專案裡的不加 `-g`） |
| `gh skill` | `gh skill update` | 刪除 `line-dev` 資料夾 |
| Codex（`$skill-installer`） | 先移除再安裝（資料夾已存在時安裝器會中止） | 刪除 `~/.codex/skills/line-dev` 資料夾 |
| Copilot CLI（`copilot skill add`） | 在 `LINE-skill` 資料夾執行 `git pull`，工作階段中再執行 `/skills reload` | `copilot skill remove` 加上 `line-dev` 資料夾的路徑（檔案會留著） |
| Gemini CLI | 先移除再安裝 | `gemini skills uninstall line-dev` |
| Kiro | 先移除再匯入 | 刪除 `~/.kiro/skills/` 或 `.kiro/skills/` 裡的 `line-dev`（官方文件沒寫，依匯入位置推得） |
| 手動複製 | 在 `LINE-skill` 資料夾執行 `git pull`，再複製一次 | 刪除 `line-dev` 資料夾 |
| Claude 應用程式、ChatGPT | 先移除再上傳新的 ZIP | 在 Skills 頁面刪除 |
| Agensi | 自動使用最新版 | 沒有存到電腦，不用移除 |

## 各工具官方說明

路徑或介面如有變動，以官方文件為準：[Claude Code](https://code.claude.com/docs/en/skills)・[Claude 應用程式](https://support.claude.com/en/articles/12512180-using-skills-in-claude)・[ChatGPT](https://help.openai.com/en/articles/20001066-skills-in-chatgpt)・[OpenAI Codex](https://learn.chatgpt.com/docs/build-skills)・[GitHub Copilot](https://docs.github.com/en/copilot/how-tos/copilot-cli/customize-copilot/add-skills)・[VS Code](https://code.visualstudio.com/docs/agent-customization/agent-skills)・[Grok Build](https://docs.grok.com/build/agents-window/skills)・[Gemini CLI](https://geminicli.com/docs/cli/skills/)・[Google Antigravity](https://antigravity.google/docs/skills)・[Devin Desktop](https://docs.devin.ai/desktop/devin-local/customizations)・[OpenCode](https://opencode.ai/docs/skills)・[Cline](https://docs.cline.bot/customization/skills)・[Kiro](https://kiro.dev/docs/skills/)・[JetBrains Junie](https://junie.jetbrains.com/docs/agent-skills.html)・[Roo Code](https://roocodeinc.github.io/Roo-Code/features/skills/)・[skills](https://github.com/vercel-labs/skills)・[gh skill](https://cli.github.com/manual/gh_skill_install)
