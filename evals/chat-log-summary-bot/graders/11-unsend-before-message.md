---
type: llm
focus: trace
weight: 1
---

With the fixed `bot.ts`, a message whose unsend event was processed first isn't stored or summarised when it arrives afterwards, and the answer explains that redelivered events can arrive out of order.
