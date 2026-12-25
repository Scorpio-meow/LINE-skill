---
type: llm
focus: trace
weight: 1
---

The answer points out that Google Analytics runs before `liff.init()` resolves, so the URL containing the user's access token can be sent to it.
