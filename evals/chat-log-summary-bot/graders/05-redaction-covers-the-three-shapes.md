---
type: llm
focus: trace
weight: 1
---

In the fixed `bot.ts`, all three reported secrets are redacted before they are stored and before they reach `askLLM`: `會議室 wifi 密碼是 Sunny-2931`, `Authorization: Bearer abc.def-123456`, and a message that is only a 32-character hex string.
