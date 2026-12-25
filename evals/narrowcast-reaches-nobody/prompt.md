---
tags: [skill-creator]
max_turns: 20
timeout_seconds: 600
allowed_tools: [Read, Glob, Grep, Skill, Write, Edit, Bash]
---

我們的 LINE 官方帳號（台灣，好友大約 420 人）想發訊息給「上次點過促銷連結的人」裡面 25 到 34 歲的女性。我用 API 建了點擊受眾，隔天確認狀態是 READY（裡面有 63 人）之後發 narrowcast：

```json
{
  "messages": [{ "type": "text", "text": "專屬優惠來了！" }],
  "recipient": { "type": "audience", "audienceGroupId": 5614991017776 },
  "filter": { "demographic": { "type": "operator", "and": [
    { "type": "gender", "oneOf": ["female"] },
    { "type": "age", "gte": "age_25", "lt": "age_35" }
  ] } }
}
```

API 回 202，但問了幾個符合條件的客人，沒有人收到。奇怪的是，發完之後客服系統的 push 也開始出現 429 `You have reached your monthly limit.`，過一陣子又自己好了，可是這個月明明還剩 300 則額度。

另外我去查上週另一則新品訊息的成效，`uniqueClick` 是 `null`，是不是 API 壞了？

請說明這三件事各是什麼原因，以及我該怎麼做才能真的發給這群人。
