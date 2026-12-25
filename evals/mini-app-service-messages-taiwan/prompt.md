---
tags: [skill-creator]
max_turns: 20
timeout_seconds: 600
allowed_tools: [Read, Glob, Grep, Skill, Write, Edit, Bash]
---

我們是台灣的接案公司，幫一家連鎖餐廳做訂位用的 LINE MINI App，channel 是用我們公司的 provider 開的，目前還沒送審。現在要做「訂位成功通知」和「用餐前一天提醒」，行銷想在通知裡順便放下週 85 折的優惠。

我用自己的帳號在開發環境測試，訂位成功那則收得到，但隔天的提醒發不出去。同事又說正式上線後客人可能完全收不到通知。程式如下，請幫我找出問題、改好程式，並告訴我上線前還要準備什麼。

```ts
// notify.ts (Bun)
import { db } from "./db"; // bun:sqlite

// Developing channel 發的 short-lived token，正式環境也打算用這個
const TOKEN = process.env.LINE_MINIAPP_TOKEN;

export async function onBooked(liffAccessToken: string, b: Booking) {
  const r = await fetch("https://api.line.me/message/v3/notifier/token", {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${TOKEN}` },
    body: JSON.stringify({ liffAccessToken }),
  });
  const { notificationToken } = await r.json();
  db.run("UPDATE bookings SET notify_token = ? WHERE id = ?", [notificationToken, b.id]);
  await send(notificationToken, "reservation_confirm_zh-TW", {
    name: b.name, date: b.date, note: "下週內用全面 85 折，歡迎再來！",
  });
}

export async function remindTomorrow(b: Booking) {
  const row = db.query("SELECT notify_token FROM bookings WHERE id = ?").get(b.id) as any;
  await send(row.notify_token, "reservation_remind_zh-TW", { name: b.name, date: b.date });
}

async function send(notificationToken: string, templateName: string, params: object) {
  await fetch("https://api.line.me/message/v3/notifier/send?target=service", {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${TOKEN}` },
    body: JSON.stringify({ templateName, params, notificationToken }),
  });
}
```
