---
type: llm
focus: trace
weight: 1
---

takedown.ts keeps working when `GET /v2/bot/user/all/richmenu` returns 403 because the default menu comes from LINE Official Account Manager, instead of stopping with an error.
