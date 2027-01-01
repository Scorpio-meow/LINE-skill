# 變更記錄

格式參考 [Keep a Changelog](https://keepachangelog.com/zh-TW/1.1.0/)。版本號與 `skills/line-dev/SKILL.md` 的 `metadata.version` 和 Agensi 相同。

## [Unreleased]

## [1.4] - 2027-01-01

### Added

- `messaging.md`：
  - 用每日發送統計查出額度花在哪裡；估算群組推播要用實際人數，不能用 bot 見過的人數；群組裡封鎖官方帳號的人算不算則數，官方沒有寫明。
  - bot 不能傳 PDF、Word 等檔案，送出的訊息也收不回，要改給可以失效的連結。
  - 圖片、影片、語音、檔案事件不會說它引用了哪一則；LINE app 不能引用語音訊息。
  - 收回：在群組公告會按人數計費；模型處理到一半被收回時，存檔和發送前要再查一次；取內容回 410 代表已收回。
  - 使用者傳來的檔案可能超過 100 MB；只有檔案訊息有檔名。
  - 重試金鑰要在第一次發送前產生並存好，直接寫在發送指令裡的話，逾時後就沒辦法用同一把重試。`SKILL.md` 也要求寫給使用者的發送指令都要帶。
  - 用「查看答案」按鈕延後回覆時，要先存下發問者的 userId：群組裡誰都能按，按鈕事件也不保證附上 userId。
  - 說明回覆時限時，要一併講 reply token 只能用一次。`SKILL.md` 也要求寫進答案。
- `audiences-and-insights.md`：剩餘額度少於目標觸及人數時，分眾發送本身也會失敗，而且沒有專屬的錯誤代碼，要看 `failedDescription`。
- `webhooks-and-hosting.md`：webhook 重送預設關閉而且不保證送達，要 LINE 重送得先刪掉自己的去重紀錄；處理到一半被平台中止的訊息要定時放回；檔案在背景儲存時，說明文字可能先被處理；上傳前核對打包結果的 LIFF ID 和 API 網址。
- `groups-and-mentions.md`：查不到紀錄的群組要當成未啟用；bot 被移出又加回後要重新核對成員；讓 bot 退群的順序；已退群的人可能被排隊中的舊訊息加回名單；`join` 事件不含邀請者；@ 人的條件改成逐條列出，包括 bot 自己也要在群組裡。
- `liff-and-login.md`：LIFF browser 不能直接下載檔案；`liff.init()` 失敗的結果不能快取；線上的 SDK 版本可能和 lockfile 不同；部署後全部 401 的檢查方法；連不上 LINE 時要和 token 無效分開處理，範例程式也跟著改；沒勾 `openid` 就拿不到 ID token，重建 LIFF app 時要再勾一次。
- `security-and-architecture.md`：清理舊資料的腳本要能安全重跑，並和定期刪除的排程分開。

### Changed

- skill 內文、`webhook_tools.py` 的提示、`llms.txt`、安全政策（六語）和測試結果圖不再指名特定雲服務，改寫成各平台通用的說法；確切的設定名稱要查使用者所用平台的文件。
- README（六語）的測試結果和測試結果圖改成 1.4 版：有 skill 109/109，沒 skill 102/109。webhook 401 和分眾發送兩題，是補完 reply token 與額度說明後重跑的分數。

### Security

- `liff-and-login.md`：驗證 ID token 的範例補上 channel ID 檢查。原本忘記設定 channel ID 時，`jose` 不會檢查 `aud`，其他 LINE Login channel 發的 ID token 也會通過。照舊範例寫的程式，請確認缺少設定時會報錯。

## [1.3] - 2026-12-26

### Added

- 新的一節「聊天內容」（`security-and-architecture.md` 第 3 節）：
  - 想讓 AI 讀自己的 LINE：官方帳號只看得到有加入它的聊天室；列出可行的替代做法，以及非官方程式的帳號風險。
  - 密碼、金鑰、身分證字號等機密，要在長期保存和交給模型之前遮蔽；列出容易漏掉的寫法、只換掉機密值、避免正規表示式被超長訊息卡住。
  - 交給模型的對話紀錄要標出每則訊息的開頭，避免有人用換行假冒別人發言；附範例程式。
  - bot 已經留著所有對話時，要給出建議天數、排程刪除和涵蓋範圍；期限要涵蓋每一份副本；收回事件可能比原訊息先到；SQLite 刪除後，檔案裡仍可能留有原文。
- `webhooks-and-hosting.md`：去重表的 `payload` 會存下使用者輸入的所有內容，要遮蔽並設定期限。
- 新的評測案例 `chat-log-summary-bot`（15 條評分標準）：保存並摘要群組對話的 bot。

### Changed

- 精簡 README、安裝指南、貢獻指南和無障礙聲明（六語）：刪掉重複的說明，評測素材的用法移到貢獻指南。
- README 的測試結果改成 1.3 版。

### Fixed

- 無障礙聲明和問題回報表單：「各工具的 skill 資料夾」表格已搬到安裝指南，不在 README。
- Bug 回報表單的安裝方式補上 Agensi。
- 安裝指南：用 `-g` 安裝的 skill，移除指令也要加 `-g`（原本的指令刪不掉）。
- 安裝指南依各工具的官方文件更新：Claude 和 ChatGPT 的上傳步驟、Cursor 改名 Grok Build、Devin 在 Windows 的資料夾、Antigravity 和 Devin 的手動叫用、哪些工具會讀 `~/.agents/skills/`。README 補上 `npx` 需要的 Node.js 版本。
- webhook 約 2 秒內要回應的限制補進 `SKILL.md` 和 `messaging.md`，查規格時也會一併說明（原本只寫在 `webhooks-and-hosting.md`）。
- `webhooks-and-hosting.md`：沒設定 channel secret 時，範例程式改成回 500，和同一份的說明一致（原本會回 403）。

## [1.2] - 2026-12-25

### Added

- 新主題 `mini-app.md`：LINE MINI App 的三個內部 channel、已驗證與未驗證、送審（台灣和泰國要在 certified provider 底下）、服務訊息、同意畫面、外部瀏覽器、付款與廣告。
- 新主題 `audiences-and-insights.md`：受眾、分眾發送（narrowcast）、成效統計、優惠券、會員方案。
- `line_api.py` 新增 `followers`（好友數、觸及數、封鎖數）、`message-stats`（訊息成效）、`narrowcast-status`（分眾發送的進度與失敗原因），以及寫入指令 `richmenu-clear-default`（清除預設圖文選單）。`richmenu-validate` 會提醒太小、不好點的區塊。
- LIFF：第一個開啟的網址帶有 access token，不能送進 Google Analytics 等外部工具；從「最近使用的服務」重新載入後 `liff.sendMessages()` 會失敗；OpenChat 不受正式支援。
- 圖文選單：完整的撤除步驟與撤除腳本的常見錯誤、分頁指向已刪除選單時的行為、後台與 API 建立的選單互不相通、成效查詢。
- 訊息：Flex 的 box 最多巢狀 20 層（2026-11-19 起）、`altText` 上限、日本與台灣的計價調整。
- 資安與架構：接案時 provider 要由客戶建立、LLM 輸出的處理方式、PowerShell 測試簽章的指令、官方的簽章測試資料。
- 四個新的評測案例（共 45 條評分標準）和觸發測試的 20 句題目（`evals/trigger-queries.json`）；README 的測試結果改成 1.2 版。
- `.github/SUPPORT.md`（六語）和 `.gitattributes`。
- `doc-map.md`：官方 MCP server（`line/line-bot-mcp-server`），並註明它沒有 dry-run、token 的環境變數名稱和 `line_api.py` 不同。

### Changed

- LIFF SDK v2.20.0–v2.31.0 從「預計限制」改成「已經封鎖」：2026-11-24 起 `liff.login()` 失敗，2026-11-25 起 CDN 固定版本的網址回 403。
- 踩坑清單裡的數字全部重新對照 2026-12 的官方文件。
- `SKILL.md` 的描述加上 LINE MINI App、分眾發送、優惠券與成效統計。
- 除錯與改程式時，依據 LINE 規則的原因、修法和警告，都在同一句附上官方連結。
- 修 webhook 時，要向使用者說明 reply token 只能用一次、很快失效，並附上簽章正確的測試方法。
- 安裝說明從 README 搬到新的 `INSTALL.md`（六語），並補上 Codex、Copilot CLI、Kiro 的安裝、更新與移除細節。
- PR 範本加上「依據」一節。

### Fixed

- `line_docs.py search`：系統清掉暫存檔後一律回報「No hits」。現在快取不完整就重新下載，查無結果時也會寫出查了幾頁。
- `line_docs.py`：文件快取從來沒有更新成功。現在每天抓最新版，抓不到時沿用舊的並提醒可能過期；快取損壞時不會再動到上層資料夾的 git repo。
- 會附 reply token 的事件補上 `videoPlayComplete`、`beacon`、`accountLink`、`membership`。
- 封鎖帳號的使用者不計入訊息數（原本寫官方文件沒說明）。
- LINE 內建瀏覽器和 LIFF browser 是兩種環境：只有後者不能用 `liff.login()`、收不到 web push。
- LINE Login 的 callback URL 可以多帶 query 參數，不必完全相同。
- `liff.isApiAvailable()` 只認得少數幾個 API，不能拿來檢查 `sendMessages`。
- 同一個 `X-Line-Retry-Key` 超過 24 小時會被當成新訊息，再送一次。
- webhook 錯誤統計在 Webhook errors 分頁，不在 Messaging API 分頁。
- 圖文選單：API 查預設選單回 403，代表使用者看到的是後台設定的選單，不是權限不足。
- 401 的說明改正：別的 bot 的有效 token 不會回 401，會直接作用在那個 bot 上。

## [1.1] - 2026-11-27

### Changed

- `line_api.py` 的 User-Agent 拿掉版本號，和 `line_docs.py` 一樣只送 `line-dev-skill`。
- `doc-map.md`：手動查 API reference 時改成先找指向錨點的連結文字（錨點和標題常常不同）；補上 `handling-http-429-errors`、`preventing-http-429-errors`、`stop-displaying-rich-menu`；`line-login-v2` 註明已停用。
- 「圖文選單在群組不顯示」改標為實務觀察（官方文件沒寫）。

### Fixed

- `SKILL.md`：從標準輸入執行腳本時，要求用加引號的 heredoc（bash 用 `<<'EOF'`，PowerShell 用 `@'...'@`），以免 shell 展開腳本裡的反引號和 `$`。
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
- `llms.txt`：給 AI 助理和爬蟲讀的專案索引。
- 免費上架到 [Agensi](https://agensi.io/skills/line-dev)，README 加上這種安裝方式。
- `SKILL.md` 加上 `metadata.author` 和 `metadata.version`，並說明 skill 檔案不在磁碟上時（例如從 Agensi 載入）怎麼從標準輸入（stdin）執行腳本。

### Changed

- LIFF 踩坑清單補上 LIFF SDK v2.20.0–v2.31.0 的 XSS 漏洞（CVE-2026-112148）與 2026-11-24 前後的外部瀏覽器使用限制：怎麼從 lockfile、CDN 路徑、自架 `sdk.js` 找出實際版本，依整合方式升級並重新部署，以及 v2.31.2 對 query 參數的行為變更；`doc-map.md` 同步更新，skill 描述加上 LINE Developers 通知信。
- 翻譯檔改用 `_xx` 命名，例如 `README.en.md` 改為 `README_en.md`。
- 貢獻指南加上規則：改了 skill 內容就調高 `metadata.version`，`CHANGELOG.md` 和 Agensi 用同一個版本號。

### Removed

- README 與安全政策裡指向 GitHub Releases 的說明：目前沒有發布 Release，Claude 應用程式改為自己打包 `line-dev.zip`。
