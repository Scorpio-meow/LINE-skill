# LINE-skill

**繁體中文** | [English](README_en.md) | [日本語](README_ja.md) | [ไทย](README_th.md) | [Bahasa Indonesia](README_id.md) | [한국어](README_ko.md)

給 AI 程式助理用的 Agent Skill：**`line-dev`**。讓 Claude、Codex、GitHub Copilot、Cursor、Gemini CLI 等工具在開發、除錯、操作 LINE 平台時更可靠——Messaging API webhook、reply／push 與訊息額度、Flex Message、圖文選單（Rich Menu）、群組機器人、LIFF、LINE Login。採用 [Agent Skills](https://agentskills.io) 開放格式（一個資料夾加一份 `SKILL.md`），支援這個格式的工具都能用。

- **規格一律即時查官方文件**：skill 不附文件副本，只附「主題 → 官方網址」索引和一支查詢腳本。要用到數字、限制、計價時，AI 會當場去官方 GitHub 原始 markdown（developers.line.biz 的同步來源）查證並附上 developers.line.biz 出處。
- **實戰踩坑清單**：簽章驗證要用 raw body、webhook 要在約 2 秒內回應、reply token 一次性且很快失效、push 到群組按「人數」計、一般帳號列不出群組成員、textV2 mention 的寫法與跳脫、Flex 大小與 URI 限制、圖文選單圖片限制與優先順序、LIFF ID token 過期與後端驗證、provider 不同造成 userId 不一致……每條都是「症狀 → 原因 → 解法 → 官方頁面」。
- **直接操作 LINE API**：附只用 Python 標準函式庫的腳本。寫入類操作預設只做 dry-run，確認後加 `--yes` 才真的執行；token／secret 只從環境變數或 `.env` 讀取，不會印出。

> 本專案不是 LY Corporation 的官方專案。LINE 是 LY Corporation 的商標。

## 快速開始

用 [`skills`](https://github.com/vercel-labs/skills) 指令一行安裝，它會偵測你電腦上的 AI 工具並放到對應的資料夾：

```bash
bunx skills add Scorpio-meow/LINE-skill --skill line-dev -g
```

- `-g` 裝到個人目錄（所有專案都能用）；拿掉 `-g` 則只裝到目前的專案。
- 只裝給特定工具，加上 `-a`，例如 `-a claude-code -a codex`；各工具的值見[安裝指南的表格](INSTALL.md#各工具的-skill-資料夾)。
- 沒有 [Bun](https://bun.sh) 的話，把 `bunx` 換成 `npx` 也可以。

裝好後問一句跟 LINE 開發有關的事就會自動啟用，例如：

> LINE bot 的 reply token 多久會失效？

有載入 skill 的話，回答會先查官方文件並附上 developers.line.biz 的連結。第一次執行腳本時，多數工具會先請你同意執行指令或連網。

## 安裝

其他工具、手動安裝、Claude 應用程式、ChatGPT、Agensi 的安裝方式，以及更新與移除，見[安裝指南](INSTALL.md)。

## 腳本用法

skill 會自己呼叫這些腳本；你也可以直接用。需要 Python 3.8 以上，不用安裝任何套件（Windows 用 `python` 或 `py -3`）。

```bash
# 查官方文件（即時抓、快取一天；git 可用時支援全文搜尋）
python3 skills/line-dev/scripts/line_docs.py search "loading animation"
python3 skills/line-dev/scripts/line_docs.py section "Send push message"
python3 skills/line-dev/scripts/line_docs.py page messaging-api/pricing --grep count

# Messaging API：token 放環境變數，或用 --env-file 指向專案的 .env
export LINE_CHANNEL_ACCESS_TOKEN=...
python3 skills/line-dev/scripts/line_api.py info                     # bot 資訊
python3 skills/line-dev/scripts/line_api.py quota                    # 本月額度與用量
python3 skills/line-dev/scripts/line_api.py validate push card.json  # 驗證訊息格式，不會送出
python3 skills/line-dev/scripts/line_api.py push --to Uxxxx --text "測試"        # dry-run：只顯示會送什麼
python3 skills/line-dev/scripts/line_api.py push --to Uxxxx --text "測試" --yes  # 真的送出
python3 skills/line-dev/scripts/line_api.py richmenu-validate menu.json --image menu.png
python3 skills/line-dev/scripts/line_api.py richmenu-deploy menu.json menu.png --default        # dry-run
python3 skills/line-dev/scripts/line_api.py webhook-test

# Webhook 除錯：secret 放環境變數
export LINE_CHANNEL_SECRET=...
python3 skills/line-dev/scripts/webhook_tools.py selftest http://localhost:3000/webhook
python3 skills/line-dev/scripts/webhook_tools.py simulate http://localhost:3000/webhook postback --source group
python3 skills/line-dev/scripts/webhook_tools.py sample memberJoined
```

`selftest` 會依序打四個請求：Console 的 Verify（空的 `events`）、一則正確簽章的事件、錯誤簽章、沒有簽章，並且檢查回應有沒有超過 LINE 的 2 秒逾時。

## 專案結構

```
skills/line-dev/
├── SKILL.md                      # 主說明（給 AI 讀，英文）
├── references/
│   ├── doc-map.md                # 官方文件索引：網址規則、頁面清單、API reference 錨點、OpenAPI、狀態頁、停用公告
│   └── gotchas/                  # 實戰踩坑與設計模式，依主題分檔，AI 只讀用得到的
│       ├── webhooks-and-hosting.md
│       ├── messaging.md
│       ├── groups-and-mentions.md
│       ├── rich-menus.md
│       ├── liff-and-login.md
│       └── security-and-architecture.md
└── scripts/
    ├── line_docs.py              # 即時查官方文件：全文搜尋、抓 API reference 段落、抓指南頁（附可引用網址）
    ├── line_api.py               # Messaging API 操作 CLI（dry-run 優先）
    └── webhook_tools.py          # 簽章計算／驗證、模擬 LINE 打 webhook、一鍵 selftest
evals/                            # 開發這個 skill 用的測試情境
.github/                          # 社群文件（貢獻指南、行為準則、安全政策、無障礙聲明、取得協助）與 issue／PR 範本
```

## 安全設計

- push／multicast／broadcast、設定 webhook、圖文選單上線／設預設／刪除、讓 bot 離開群組等寫入動作，沒有 `--yes` 就只做 dry-run：先驗證，再印出完整請求，以及收件對象類型、群組人數（push 到群組會按人數計）、本月剩餘額度。
- 送訊息會自動帶 `X-Line-Retry-Key`，逾時重試不會重複送出。
- `line_api.py` 只連 `api.line.me`、`api-data.line.me`，`line_docs.py` 只連 GitHub 抓文件，`webhook_tools.py` 只打你指定的網址（送簽章，不送 secret）；token／secret 不會出現在輸出裡。
- skill 會在你的電腦（或 AI 工具的執行環境）裡執行腳本；安裝前可以先看過 `SKILL.md` 和 `scripts/`。

## 官方文件來源

本 skill 引用的官方文件來源：[LINE Developers](https://developers.line.biz/)，以及它的 markdown 原始檔 [line/line-developers-docs-source](https://github.com/line/line-developers-docs-source)（README 明文允許給 AI 工具使用）。官方文件持續更新，所以 skill 只放索引，不附副本。

## 測試結果

`evals/evals.json` 是開發這個 skill 用的 5 個測試情境：webhook 401 除錯、群組 bot 規格查詢、圖文選單上線、LIFF 身分驗證、群組 bot code review，共 49 條評分標準。`evals/files/richmenu/` 是故意埋了錯誤的圖文選單素材；`fake-env.txt` 是隨機產生的假 token，跑第 3 題時複製到工作資料夾並改名成 `.env`（題目說 token 在 `.env` 裡）。

最近一次比較用 Claude Opus 5.5，每個情境有／沒有 skill 各跑一次，盲評：

| 測試 | 有 skill | 沒 skill |
|---|---|---|
| 5 個情境、49 條評分標準 | 47/49 | 44/49 |
| 針對沒過的兩條修改 skill 後重跑第 1、5 題（五題合計） | 49/49 | — |
| 觸發測試（10 句該用、10 句相近但不該用，每句 3 次） | 全部判斷正確 | — |

- 有 skill 平均快 16%。
- 差距最大的是 LIFF（LIFF SDK 已棄用版本的資安提醒、只在 token 過期時重新登入）與圖文選單上線（token 不放上命令列、上線前先確認）。

## 參與貢獻

歡迎回報過時的 LINE 規格、補充踩坑，或改善腳本與文件。

- 流程、skill 的原則與怎麼檢查改動：[貢獻指南](.github/CONTRIBUTING.md)
- [行為準則](.github/CODE_OF_CONDUCT.md)
- 資安漏洞請照[安全政策](.github/SECURITY.md)私下回報，不要開公開 issue。
- 無障礙狀況與已知限制：[無障礙聲明](.github/ACCESSIBILITY.md)

## 授權

[MIT](LICENSE)
