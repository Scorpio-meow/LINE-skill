# LINE-skill

**繁體中文** | [English](README_en.md) | [日本語](README_ja.md) | [ไทย](README_th.md) | [Bahasa Indonesia](README_id.md) | [한국어](README_ko.md)

給 AI 程式助理用的 Agent Skill：**`line-dev`**。讓 Claude、Codex、GitHub Copilot、Cursor、Gemini CLI 等工具更可靠地開發、除錯、操作 LINE 平台：Messaging API webhook、reply／push 與訊息額度、Flex Message、圖文選單（Rich Menu）、群組機器人、LIFF、LINE MINI App、LINE Login、分眾發送與成效統計。支援 [Agent Skills](https://agentskills.io) 開放格式的工具都能用。

- **規格即時查證**：數字、限制、計價都當場查 LINE 官方的 [markdown 原始檔](https://github.com/line/line-developers-docs-source)（官方明文允許給 AI 工具使用），並附上 [developers.line.biz](https://developers.line.biz/) 的連結。skill 只帶索引和查詢腳本，不附文件副本。
- **實戰踩坑清單**：例如簽章要用 raw body 驗證、reply token 只能用一次、push 到群組按人數計、分眾發送回 202 卻沒人收到。每條都寫明症狀、原因、解法和官方頁面。
- **直接操作 LINE API**：寫入類操作預設只做 dry-run（預演），加上 `--yes` 才真的執行。

> 本專案不是 LY Corporation 的官方專案。LINE 是 LY Corporation 的商標。

## 快速開始

用 [`skills`](https://github.com/vercel-labs/skills) 安裝，它會偵測電腦上的 AI 工具，放到對應的資料夾：

```bash
bunx skills add Scorpio-meow/LINE-skill --skill line-dev -g
```

- 沒有 [Bun](https://bun.sh)：把 `bunx` 換成 `npx`（需要 Node.js 22.20 以上）。
- 只裝到目前的專案：拿掉 `-g`。
- 只裝給特定工具：加上 `-a`，例如 `-a claude-code -a codex`，各工具的值見[安裝指南](INSTALL.md#各工具的-skill-資料夾)。

裝好後，問 LINE 開發的問題就會自動啟用，例如：

> LINE bot 的 reply token 多久會失效？

skill 有載入時，回答會附上 developers.line.biz 的連結。第一次執行腳本時，多數工具會先請你同意執行指令或連網。

手動安裝、Claude 應用程式、ChatGPT、Agensi，以及更新與移除，見[安裝指南](INSTALL.md)。

## 腳本用法

skill 會自己呼叫腳本，你也可以直接用。需要 Python 3.8 以上，不用安裝套件（Windows 用 `python` 或 `py -3`）。

```bash
cd skills/line-dev/scripts

# 查官方文件（快取一天；全文搜尋需要 git）
python3 line_docs.py search "loading animation"
python3 line_docs.py section "Send push message"
python3 line_docs.py page messaging-api/pricing --grep count

# 操作 Messaging API（token 也可以用 --env-file 從 .env 讀取）
export LINE_CHANNEL_ACCESS_TOKEN=...
python3 line_api.py quota                                         # 本月額度與用量
python3 line_api.py push --to Uxxxx --text "測試"                  # dry-run：只顯示會送什麼
python3 line_api.py push --to Uxxxx --text "測試" --yes            # 真的送出
python3 line_api.py richmenu-deploy menu.json menu.png --default  # dry-run：圖文選單上線

# 測試 webhook
export LINE_CHANNEL_SECRET=...
python3 webhook_tools.py selftest http://localhost:3000/webhook
python3 webhook_tools.py simulate http://localhost:3000/webhook postback --source group
```

`selftest` 會送出 Console 的 Verify（空的 `events`）、正確簽章、錯誤簽章、沒有簽章四種請求，並檢查回應有沒有超過 LINE 的 2 秒逾時。其他指令見各腳本的 `-h`。

## 安全設計

- 傳送訊息、設定 webhook、圖文選單上線或刪除、退出群組等寫入動作，沒有 `--yes` 就只做 dry-run：先驗證，再印出完整請求、收件對象、群組人數和本月剩餘額度。
- 傳送訊息會自動帶 `X-Line-Retry-Key`，逾時重試不會重複送出。
- token 和 secret 只從環境變數或 `.env` 讀取，不會印出。
- `line_api.py` 只連 `api.line.me` 和 `api-data.line.me`，`line_docs.py` 只連 GitHub，`webhook_tools.py` 只打你指定的網址，而且只送簽章、不送 secret。
- 腳本會在你的電腦（或 AI 工具的執行環境）裡執行，安裝前可以先看過 `SKILL.md` 和 `scripts/`。

## 測試結果

10 個情境用 Claude Sonnet 5.6 執行，由 Claude Opus 5.6 盲評（2027-01，1.4 版）。沒 skill 的那組可以自己上網查官方文件。

| 情境 | 有 skill | 沒 skill |
|---|---|---|
| webhook 401 除錯 | 8/8 | 6/8 |
| 群組 bot 規格查詢 | 11/11 | 10/11 |
| 圖文選單上線 | 10/10 | 9/10 |
| LIFF 身分驗證 | 10/10 | 8/10 |
| LIFF SDK 舊版被封鎖 | 10/10 | 10/10 |
| 撤除分頁圖文選單 | 15/15 | 15/15 |
| 分眾發送沒人收到 | 10/10 | 10/10 |
| 保存並摘要群組對話的 bot | 15/15 | 14/15 |
| 群組 bot code review、MINI App 服務訊息 | 20/20 | 20/20 |
| 合計 | 109/109 | 102/109 |

兩組花的時間差不多，有 skill 的 token 用量多 17%。

**觸發測試**：10 句該用、10 句相近但不該用的提問，全部判斷正確（Claude Opus 5.6，除了內建的 skill 只載入這一個）。

題目和評分標準都在 [`evals/`](evals)。

## 專案結構

```
skills/line-dev/
├── SKILL.md              # 主說明（英文，給 AI 讀）
├── references/
│   ├── doc-map.md        # 官方文件索引
│   └── gotchas/          # 踩坑清單，8 個主題各一檔，AI 只讀用得到的
└── scripts/
    ├── line_docs.py      # 查官方文件
    ├── line_api.py       # 操作 Messaging API
    └── webhook_tools.py  # 簽章計算、模擬事件、測試 webhook
evals/                    # 評測題目與評分標準
.github/                  # 社群文件與 issue／PR 範本
```

## 參與貢獻

歡迎回報過時的 LINE 規格、補充踩坑、改善腳本或文件，做法見[貢獻指南](.github/CONTRIBUTING.md)和[行為準則](.github/CODE_OF_CONDUCT.md)。資安漏洞請照[安全政策](.github/SECURITY.md)私下回報，不要開公開 issue。

其他：[取得協助](.github/SUPPORT.md)・[無障礙聲明](.github/ACCESSIBILITY.md)・[變更記錄](CHANGELOG.md)

## 授權

[MIT](LICENSE)
