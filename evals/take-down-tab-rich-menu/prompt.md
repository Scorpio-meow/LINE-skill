---
tags: [skill-creator]
max_turns: 20
timeout_seconds: 600
allowed_tools: [Read, Glob, Grep, Skill, Write, Edit, Bash]
---

週年慶結束了，要把活動用的圖文選單全部撤掉。狀況是這樣：

- 兩個選單（活動 A、活動 B）都是用 Messaging API 建的，用 rich menu alias（`promo-a`、`promo-b`）做分頁切換。
- 活動 A 設成所有好友的預設選單，另外大約 3,000 個會員是用 API 個別綁定到 A 或 B。
- 昨天我直接呼叫 `DELETE /v2/bot/richmenu/{id}` 刪掉 B，結果今天還有客人截圖說看得到 B。
- 行銷下週要活動期間（12/1 到 12/24）兩個選單的點擊數據。

請說明為什麼刪了還看得到，並給我正確的撤除步驟，加上一支可以跑的 Bun 腳本（token 從環境變數讀）。先不要真的對 LINE 執行任何東西，我看過再自己跑。腳本存成 `takedown.ts`。
