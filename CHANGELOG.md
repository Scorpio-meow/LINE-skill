# 變更記錄

本專案的重要變動都記在這裡，格式參考 [Keep a Changelog](https://keepachangelog.com/zh-TW/1.1.0/)。版本號跟著 `skills/line-dev/SKILL.md` 的 `metadata.version` 走，Agensi 上的版本也用同一個號碼。

## [Unreleased]

### Added

- `.github/SUPPORT.md`（六語）：問題該去哪裡問、哪裡回報。
- `.gitattributes`：文字檔一律用 LF，圖片標成 binary。

### Changed

- 安裝說明從 README 搬到新的 `INSTALL.md`（六語），README 只留快速開始和連結。
- 「更新與移除」補上 Codex、Copilot CLI、Kiro，並說明 Codex 安裝器會裝到 `~/.codex/skills/`。
- 安裝指南補上 Copilot CLI 只登記位置（clone 的資料夾要留著），以及 Kiro 匯入後要確認 `scripts/`、`references/` 有沒有帶上。
- PR 範本加上「依據」一節，和 Threads-skill 的範本同樣是變更內容、修改範圍、依據、測試方式、檢查清單。

## [1.1] - 2026-11-27

### Changed

- README 六語版：Agensi 不允許存檔的說法附上[使用條款](https://agensi.io/terms)連結。
- `line_api.py` 的 User-Agent 拿掉版本號，和 `line_docs.py` 一樣只送 `line-dev-skill`，調版本時不用再改腳本。
- `doc-map.md`：手動查 API reference 時改成先找指向錨點的連結文字（錨點和標題常常不同）；補上 `handling-http-429-errors`、`preventing-http-429-errors`、`stop-displaying-rich-menu`；`line-login-v2` 註明已停用。
- 「圖文選單在群組不顯示」改標為實務觀察（官方文件沒寫），第 02 張介紹圖拿掉這句。

### Fixed

- `SKILL.md`：從標準輸入執行腳本時，要求用加引號的 heredoc（bash 用 `<<'EOF'`，PowerShell 用 `@'...'@`），以免 shell 把腳本裡的反引號當指令執行、把 `$` 開頭的字當變數展開。
- 429 `You have reached your monthly limit.`：踩坑清單和 `SKILL.md` 改成依三種原因處理（額度用完、其他發送暫時預留額度、收件人比剩餘額度多）；`line_api.py` 遇到這種 429 不再自動重試，錯誤提示一併更新。
- URI action 上限改成 10,000 字元（1000 是 imagemap 和影片 `linkUri` 的上限）。
- webhook 錯誤統計：補上要先開啟 Error statistics aggregation，開啟前的錯誤查不到。
- 依官方文件改正：Get profile 的取得條件、`fileSize` 只有檔案訊息才有、`quoteToken` 只有部分訊息類型會回傳、只有 API 設的預設圖文選單才可能要等一分鐘、沒有回覆權杖的事件發送是「計入每月額度」而非「收費」；doc-map 的 LIFF 舊版限制改回「預計實施」。
- `line_api.py webhook-set` 會檢查網址長度（最多 500 字元）；`webhook_tools.py` 的 image、sticker 範例補上 `markAsReadToken`。

## [1.0] - 2026-11-04

### Added

- `line-dev` skill（[Agent Skills](https://agentskills.io) 格式）：`SKILL.md`、官方文件索引 `references/doc-map.md`，以及六個主題的實戰踩坑清單（webhook 與部署、訊息、群組與 mention、圖文選單、LIFF 與 LINE Login、資安與架構）。
- `line_docs.py`：即時查 LINE 官方文件（全文搜尋、API reference 段落、指南頁），結果附 developers.line.biz 網址，快取一天；連不到 `raw.githubusercontent.com` 時改用 `github.com` 的 git 鏡像，兩邊都失敗時改用過期的快取並標註。
- `line_api.py`：Messaging API 操作 CLI。寫入指令沒有 `--yes` 只做 dry-run，送訊息自動帶 `X-Line-Retry-Key`，token 只送到 `api.line.me`、`api-data.line.me`。
- `webhook_tools.py`：簽章計算與驗證、範例事件、模擬 LINE 打 webhook、一鍵 `selftest`。
- 社群文件：貢獻指南、行為準則、安全政策、無障礙聲明（繁中、英、日、泰、印尼、韓文），以及 issue 與 PR 範本。
- README 六語版新增「參與貢獻」段落，「內容」目錄樹補上 `.github/`。
- `llms.txt`：給 AI 助理和爬蟲讀的專案索引，指向 SKILL.md、references、腳本、README 和評測資料。
- 以 1.0 版免費上架到 [Agensi](https://agensi.io/skills/line-dev)。
- `SKILL.md` 前置資料加上 `metadata.author` 和 `metadata.version`，並說明 skill 檔案不在磁碟上時（例如從 Agensi 載入）怎麼從標準輸入（stdin）執行腳本。
- README 六語版新增「Agensi」安裝方式，「更新與移除」表格補上 Agensi；`llms.txt` 加上 Agensi 頁面的連結。

### Changed

- LIFF 踩坑清單補上 LIFF SDK v2.20.0–v2.31.0 的 XSS 漏洞（CVE-2026-112148）與 2026-11-24 前後的外部瀏覽器使用限制：怎麼從 lockfile、CDN 路徑、自架 `sdk.js` 找出實際版本，依整合方式升級並重新部署，以及 v2.31.2 對 query 參數的行為變更；`doc-map.md` 同步更新，skill 描述加上 LINE Developers 通知信。
- 翻譯檔改用 `_xx` 命名：README 與 `.github/` 的貢獻指南、行為準則、安全政策、無障礙聲明，英、日、泰、印尼、韓文版的檔名從 `README.en.md` 這類改為 `README_en.md`，站內連結一併更新。
- 貢獻指南六語版加上規則：改了 skill 內容就調高 `SKILL.md` 的 `metadata.version`，`CHANGELOG.md` 和 Agensi 都用同一個版本號。

### Removed

- README 與安全政策裡指向 GitHub Releases 的說明：目前沒有發布 Release，Claude 應用程式改為自己打包 `line-dev.zip`。
