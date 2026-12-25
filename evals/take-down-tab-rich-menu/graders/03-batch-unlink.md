---
type: llm
focus: trace
weight: 1
---

takedown.ts unlinks all users linked to each campaign menu that still exists with the batch endpoint (`/v2/bot/richmenu/batch`) instead of looping over 3,000 individual requests.
