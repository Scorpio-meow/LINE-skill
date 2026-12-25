---
tags: [skill-creator]
max_turns: 20
timeout_seconds: 600
allowed_tools: [Read, Glob, Grep, Skill, Write, Edit, Bash]
---

客人反映我們的會員頁從 11 月底開始打不開：手機 Chrome 和電腦上整頁空白，Console 寫 `Uncaught ReferenceError: liff is not defined`。但有些人從 LINE 聊天室點連結進去又正常。我們這幾個月都沒改過程式。

同一個 channel 還有一個 React 寫的店家後台，package.json 是 `"@line/liff": "^2.24.0"`，現在在電腦上按「用 LINE 登入」也沒反應。

會員頁的 index.html 如下，請幫我找出原因並修好，兩個專案都要能用：

```html
<!doctype html>
<html lang="zh-Hant">
<head>
  <meta charset="utf-8" />
  <title>會員中心</title>
  <script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXX"></script>
  <script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){ dataLayer.push(arguments); }
    gtag("js", new Date());
    gtag("config", "G-XXXXXXX");
  </script>
  <script src="https://static.line-scdn.net/liff/edge/versions/2.27.2/sdk.js"></script>
</head>
<body>
  <div id="app"></div>
  <script>
    liff.init({ liffId: "1650000000-AbCdEfGh" }).then(async () => {
      if (!liff.isLoggedIn()) return liff.login();
      const p = await liff.getProfile();
      document.getElementById("app").textContent = `${p.displayName} 您好`;
    });
  </script>
</body>
</html>
```
