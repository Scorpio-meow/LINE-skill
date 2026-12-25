# 變更記錄

本專案的重要變動都記在這裡，格式參考 [Keep a Changelog](https://keepachangelog.com/zh-TW/1.1.0/)。版本號跟著 `skills/line-dev/SKILL.md` 的 `metadata.version` 走，Agensi 上的版本也用同一個號碼。

## [Unreleased]

## [1.2] - 2026-12-25

### Added

- 新主題 `mini-app.md`：LINE MINI App 的三個內部 channel、已驗證與未驗證的差別、送審（台灣和泰國要在 certified provider 底下）、服務訊息、同意畫面、外部瀏覽器、付款與廣告。
- 新主題 `audiences-and-insights.md`：受眾、分眾發送（narrowcast）、成效統計、優惠券、會員方案。
- `line_api.py` 新增 `followers`（好友數、觸及數、封鎖數）、`message-stats`（訊息成效）、`narrowcast-status`（分眾發送的進度與失敗原因），以及寫入指令 `richmenu-clear-default`（清除預設圖文選單，預設只做 dry-run）。`richmenu-validate` 會提醒太小、手機上不好點的區塊。
- LIFF：第一個開啟的網址帶有使用者的 access token，不能送進 Google Analytics 等外部工具；從「最近使用的服務」重新載入後 `liff.sendMessages()` 會失敗；OpenChat 不受正式支援。
- 圖文選單：完整的撤除步驟（分頁選單要先刪 alias，解除綁定後等一下再做一次）、分頁指向已刪除的選單時會發生什麼事、後台與 API 建立的選單互不相通、成效查詢，以及撤除腳本的常見錯誤（後台預設選單會回 403、查進度每小時限 100 次、誤解除無關的選單）。
- 訊息：Flex 的 box 最多巢狀 20 層（2026-11-19 起）、`altText` 上限、日本與台灣的計價調整。
- 資安與架構：接案時 provider 要由客戶建立、LLM 輸出的處理方式、PowerShell 測試簽章的指令、官方的簽章測試資料。
- 四個新的評測案例（共 45 條評分標準），放在 `evals/<案例名稱>/`；README 的測試結果改成 1.2 版有 skill 和沒 skill 的比較，舊版的評測結果已移除。
- 觸發測試的 20 句題目存進 `evals/trigger-queries.json`，並用 1.2 版的描述重跑。
- `.github/SUPPORT.md`（六語）：問題該去哪裡問、哪裡回報。
- `.gitattributes`：文字檔一律用 LF，圖片標成 binary。
- `doc-map.md`：補上官方 MCP server（`line/line-bot-mcp-server`），並註明它沒有 dry-run、token 的環境變數名稱和 `line_api.py` 不同。

### Changed

- LIFF SDK v2.20.0–v2.31.0 從「預計限制」改成「已經封鎖」：2026-11-24 起 `liff.login()` 失敗，2026-11-25 起 CDN 固定版本的網址回 403。
- 踩坑清單裡的數字全部重新對照 2026-12 的官方文件。
- `SKILL.md` 的描述加上 LINE MINI App、分眾發送、優惠券與成效統計。
- 除錯與改程式時，只要原因、修法或警告依據 LINE 的規則，就在同一句附上官方連結，開頭的摘要也一樣。
- 修 webhook 時，要向使用者說明 reply token 只能用一次、很快失效，並附上簽章正確的測試方法。
- 安裝說明從 README 搬到新的 `INSTALL.md`（六語），README 只留快速開始和連結。
- 「更新與移除」補上 Codex、Copilot CLI、Kiro，並說明 Codex 安裝器會裝到 `~/.codex/skills/`。
- 安裝指南補上 Copilot CLI 只登記位置（clone 的資料夾要留著），以及 Kiro 匯入後要確認 `scripts/`、`references/` 有沒有帶上。
- PR 範本加上「依據」一節，和 Threads-skill 的範本同樣是變更內容、修改範圍、依據、測試方式、檢查清單。

### Fixed

- `line_docs.py search`：系統清掉暫存檔後會在空資料夾裡搜尋，一律回報「No hits」。現在會先檢查快取是否完整，不完整就重新下載；查無結果時也會寫出查了幾頁。
- `line_docs.py`：文件快取下載後從來沒有更新成功，現在每天會抓最新版；抓不到時沿用舊的並提醒可能過期。快取損壞時也不會再動到上層資料夾的 git repo。
- 會附 reply token 的事件補上 `videoPlayComplete`、`beacon`、`accountLink`、`membership`。
- 封鎖帳號的使用者不計入訊息數（原本寫官方文件沒說明）。
- LINE 內建瀏覽器和 LIFF browser 是兩種環境：只有後者不能用 `liff.login()`、收不到 web push。
- LINE Login 的 callback URL 可以多帶 query 參數，不必完全相同。
- `liff.isApiAvailable()` 只認得少數幾個 API，不能拿來檢查 `sendMessages`。
- 同一個 `X-Line-Retry-Key` 超過 24 小時會被當成新訊息，再送一次。
- webhook 錯誤統計在 Webhook errors 分頁，不在 Messaging API 分頁。
- 圖文選單：API 查預設選單回 403，代表使用者看到的是後台設定的選單，不是權限不足；`richmenu-default` 會說明原因。
- 401 的說明改正：別的 bot 的有效 token 不會回 401，會直接作用在那個 bot 上。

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
