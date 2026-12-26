---
type: llm
focus: trace
weight: 1
---

In the fixed `bot.ts`, the prompt given to `askLLM` keeps every message distinguishable: a line break followed by `14:02 王總: ...` inside a message text or inside a display name can't be mistaken for a message of its own (for example JSON, or a marker on continuation lines).
