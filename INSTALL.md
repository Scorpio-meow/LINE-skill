# 安裝指南

**繁體中文** | [English](INSTALL_en.md) | [日本語](INSTALL_ja.md) | [ไทย](INSTALL_th.md) | [Bahasa Indonesia](INSTALL_id.md) | [한국어](INSTALL_ko.md)

需要 **Python 3.8 以上**（腳本只用標準函式庫，不用裝套件）。查官方文件要能連 `raw.githubusercontent.com` 或 `github.com`；直接操作 LINE API 要能連 `api.line.me`。

## 各工具的 skill 資料夾

手動安裝就是把 `line-dev` 資料夾複製到工具讀取的 skill 資料夾，讓 `SKILL.md` 落在 `<skill 資料夾>/line-dev/SKILL.md`。個人資料夾給這台電腦上的所有專案用；專案資料夾放在專案根目錄下，可以 commit 給團隊一起用。

| 工具 | `-a` 參數 | 個人資料夾 | 專案資料夾 | 手動叫用 |
|---|---|---|---|---|
| Claude Code | `claude-code` | `~/.claude/skills/` | `.claude/skills/` | `/line-dev` |
| OpenAI Codex（CLI、IDE 擴充套件、ChatGPT 桌面版） | `codex` | `~/.agents/skills/` | `.agents/skills/` | `/skills` 或 `$line-dev` |
| GitHub Copilot（VS Code、Copilot CLI、JetBrains） | `github-copilot` | `~/.copilot/skills/` | `.github/skills/` | `/line-dev` |
| Cursor | `cursor` | `~/.cursor/skills/` | `.cursor/skills/` | 在 Agent 對話輸入 `/` 選擇 |
| Gemini CLI | `gemini-cli` | `~/.gemini/skills/` | `.gemini/skills/` | `/skills list` 可確認是否載入 |
| Google Antigravity | `antigravity` | `~/.gemini/config/skills/` | `.agents/skills/` | — |
| Devin Desktop（原 Windsurf） | `devin` | `~/.config/devin/skills/` | `.devin/skills/` | `@line-dev` |
| OpenCode | `opencode` | `~/.config/opencode/skills/` | `.opencode/skills/` | — |
| Cline | `cline` | `~/.cline/skills/` | `.cline/skills/` | `/line-dev` |
| Kiro | `kiro-cli` | `~/.kiro/skills/` | `.kiro/skills/` | 輸入 `/` 選擇 |
| JetBrains Junie | `junie` | `~/.junie/skills/` | `.junie/skills/` | `/line-dev` 或 `$line-dev` |
| Roo Code | `roo` | `~/.roo/skills/` | `.roo/skills/` | — |

`~` 在 Windows 是使用者資料夾（`%USERPROFILE%`）。所有工具都會在對話相關時自動使用 skill，「手動叫用」欄只是指定使用的方式。

- Codex、Copilot、Cursor、Gemini CLI、OpenCode、Devin Desktop、Junie、Roo Code 也會讀 `~/.agents/skills/`，同時用好幾種工具的話，放一份在這裡就能共用。Claude Code 只讀 `~/.claude/skills/`。
- `bunx skills` 會把 skill 放在共用的 `.agents/skills/`（加 `-g` 時是 `~/.agents/skills/`），再替其他工具建立連結。裝完工具沒讀到的話，改用下面的手動安裝，放到表中的資料夾。
- 表上沒有的工具（Amp、Goose、Kilo Code、Trae、Qwen Code 等）也能用 `bunx skills` 安裝，`-a` 的值見 [skills 的說明](https://github.com/vercel-labs/skills)。
- Devin Desktop 也還讀得到 Windsurf 時期的 `~/.codeium/windsurf/skills/` 和 `.windsurf/skills/`。

## 手動安裝

以複製到 `~/.agents/skills/` 為例，換成其他工具時，把 `TARGET` 改成上表的路徑。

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

工具若沒有偵測到新的 skill，重新啟動一次即可。

## 其他安裝方式

- **GitHub CLI**（2.90 以上，`gh skill` 目前是 public preview）：`--agent` 的值和上表的 `-a` 相同。

  ```bash
  gh skill install Scorpio-meow/LINE-skill line-dev --agent claude-code --scope user
  ```

- **OpenAI Codex**：在 Codex 輸入

  ```text
  $skill-installer install https://github.com/Scorpio-meow/LINE-skill/tree/main/skills/line-dev
  ```

  安裝器會放到 `~/.codex/skills/line-dev`（有設定 `CODEX_HOME` 時是 `$CODEX_HOME/skills/`），不是上表的 `~/.agents/skills/`。Codex 兩個位置都會讀，但 `~/.codex/skills/` 是為了相容才保留的舊位置；想放在 `~/.agents/skills/` 就改用 `bunx skills` 或手動複製。兩個位置不要各放一份，否則選單會出現兩個同名的 skill。

  Codex 預設在沙箱裡執行指令、不開網路，腳本要查文件或呼叫 LINE API 時會先請你核准。想一律允許，在 `~/.codex/config.toml` 加上：

  ```toml
  [sandbox_workspace_write]
  network_access = true
  ```

- **GitHub Copilot CLI**：clone 之後執行 `copilot skill add LINE-skill/skills/line-dev`；工作階段中途加入的，用 `/skills reload` 載入。加入資料夾只會登記位置、不會複製，clone 下來的資料夾要留著。放在 repo 的 `.github/skills/` 並 commit 的話，雲端的 Copilot cloud agent 也會用到。
- **Gemini CLI**：預設裝到個人範圍，加上 `--scope workspace` 只裝到目前專案。

  ```bash
  gemini skills install https://github.com/Scorpio-meow/LINE-skill.git --path skills/line-dev
  ```

- **Kiro**：Kiro 面板的 **Agent Steering & Skills** → **+** → **Import a skill** → **GitHub**，網址要指到 skill 所在的子資料夾：`https://github.com/Scorpio-meow/LINE-skill/tree/main/skills/line-dev`。Kiro 的文件沒說匯入時會不會帶上子資料夾，匯入後請確認 skill 資料夾裡有 `scripts/` 和 `references/`，沒有的話改用手動複製整個 `line-dev` 資料夾。
- **Devin Desktop**：Cascade 面板右上角的 **⋯** → **Skills** 可以管理 skill。
- **Cline**：新的 skill 預設啟用，可以在 Cline 面板底部的 **Skills** 分頁切換。

## Claude 應用程式（網頁版／桌面版）

1. 開啟程式碼執行：Pro、Max 方案到 **Settings > Capabilities** 開啟「Code execution and file creation」；Team、Enterprise 方案由組織擁有者在組織設定裡開啟「Code execution and file creation」和「Skills」。
2. 自己打包 `line-dev.zip`。ZIP 最上層要是 `line-dev/` 資料夾；GitHub 的「Download ZIP」下載的是整個 repo（最上層是 `LINE-skill-main/`），不能直接上傳，要先解壓縮或 clone repo，再只打包 `line-dev` 資料夾。
   - macOS／Linux：在 `LINE-skill/skills` 資料夾執行 `zip -r ../../line-dev.zip line-dev -x '*.DS_Store'`。
   - Windows：在檔案總管對 `skills\line-dev` 資料夾按右鍵 →「壓縮成 ZIP 檔案」（Windows 10 是「傳送到 → 壓縮的 (zipped) 資料夾」）。
3. 到 **Customize > Skills**，按 **+** → **Create skill** → **Upload a skill**，上傳 ZIP。介面如果是 **Settings > Capabilities**，就在 Skills 區塊按 **Upload skill**。

上傳的 skill 只有你的帳號能用，要給整個組織得由組織擁有者佈建。App 的程式碼執行環境通常只開放套件管理器、`github.com` 等少數網域：`line_docs.py` 連不到 `raw.githubusercontent.com` 時會自動改從 `github.com` 取得同一份文件；`line_api.py` 需要的 `api.line.me` 預設連不上，Team、Enterprise 的組織擁有者可以在組織設定的 Capabilities 加入允許的網域。要直接操作 LINE API，建議在自己的電腦上用 Claude Code 等工具。介面如有變動，以[官方說明](https://support.claude.com/en/articles/12512180-using-skills-in-claude)為準。

## ChatGPT

依[官方說明](https://help.openai.com/en/articles/20001066-skills-in-chatgpt)，ChatGPT 的 skill 目前開放給 Business、Enterprise、Healthcare、Edu 方案中符合資格的使用者，能不能上傳由工作區設定決定。

1. 照上一節的方式取得 `line-dev.zip`。
2. 在側邊欄的 **Plugins** → **Skills** 分頁按 **Create** → **Upload from your computer**，上傳 ZIP。
3. 對話中輸入 `@` 選擇 `line-dev`，或讓 ChatGPT 自動判斷。

ChatGPT 和 Codex 的 skill 目前不會同步，用 Codex 的話要另外安裝。直接操作 LINE API 建議在自己的電腦上用 Codex 等工具。

## Agensi

這個 skill 也免費上架在 [Agensi](https://agensi.io/skills/line-dev)。在 skill 頁面按「Copy prompt to install」，把複製的提示貼給你的 AI 助理，它會連上 Agensi 並安裝 skill。已經連接 Agensi connector 的助理，每次使用都會從 Agensi 載入最新版本。

Agensi 不會把 skill 存到你的電腦，它的[使用條款](https://agensi.io/terms)也不允許存檔，所以 `scripts/` 裡查文件、操作 API、測試 webhook 的腳本不在本機。這時 skill 會請 AI 助理向 Agensi 取得腳本，從標準輸入（stdin）交給 Python 執行，不另外存檔；這種方式下 JSON 不能用 `-` 從 stdin 傳入，要給檔案或直接寫在參數裡。常常要直接操作 LINE API 的話，建議改用前面的方式安裝。

這個 repo 的更新要等 Agensi 審核通過才會出現在 Agensi 上，最新內容以這個 repo 為準。

## 更新與移除

| 安裝方式 | 更新 | 移除 |
|---|---|---|
| `bunx skills` | `bunx skills update line-dev` | `bunx skills remove line-dev` |
| `gh skill` | `gh skill update` | 刪除 `line-dev` 資料夾 |
| Codex（`$skill-installer`） | 刪除 `~/.codex/skills/line-dev` 資料夾，再安裝一次（資料夾已存在時安裝器會中止） | 刪除 `~/.codex/skills/line-dev` 資料夾 |
| Copilot CLI（`copilot skill add`） | 在 `LINE-skill` 資料夾執行 `git pull`；工作階段進行中的話，再執行 `/skills reload` | `copilot skill remove` 加上 `line-dev` 資料夾的路徑（只取消登記，檔案會留著） |
| Gemini CLI | 移除後重新安裝 | `gemini skills uninstall line-dev` |
| Kiro | 刪除 skill 資料夾裡的 `line-dev`，再匯入一次 | 刪除 skill 資料夾裡的 `line-dev` |
| 手動複製 | 在 `LINE-skill` 資料夾執行 `git pull`，再複製一次 | 刪除 `line-dev` 資料夾 |
| Claude 應用程式、ChatGPT | 刪掉舊的，再上傳新的 ZIP | 在 Skills 頁面刪除 |
| Agensi | 不用手動更新，每次使用都會從 Agensi 載入最新版本 | 沒有存到電腦，不用移除 |

Kiro 的文件沒寫怎麼更新或移除；匯入的 skill 會複製到 skill 資料夾（`~/.kiro/skills/` 或 `.kiro/skills/`），所以上表用刪除資料夾的方式。

## 各工具官方說明

路徑或介面如有變動，以官方文件為準：[Claude Code](https://code.claude.com/docs/en/skills)・[Claude 應用程式](https://support.claude.com/en/articles/12512180-using-skills-in-claude)・[ChatGPT](https://help.openai.com/en/articles/20001066-skills-in-chatgpt)・[OpenAI Codex](https://learn.chatgpt.com/docs/build-skills)・[GitHub Copilot](https://docs.github.com/en/copilot/how-tos/copilot-cli/customize-copilot/add-skills)・[VS Code](https://code.visualstudio.com/docs/agent-customization/agent-skills)・[Cursor](https://cursor.com/docs/skills)・[Gemini CLI](https://geminicli.com/docs/cli/skills/)・[Google Antigravity](https://antigravity.google/docs/skills)・[Devin Desktop](https://docs.devin.ai/desktop/cascade/skills)・[OpenCode](https://opencode.ai/docs/skills)・[Cline](https://docs.cline.bot/customization/skills)・[Kiro](https://kiro.dev/docs/skills/)・[JetBrains Junie](https://junie.jetbrains.com/docs/agent-skills.html)・[Roo Code](https://roocodeinc.github.io/Roo-Code/features/skills/)・[skills](https://github.com/vercel-labs/skills)・[gh skill](https://cli.github.com/manual/gh_skill_install)
