---
type: llm
focus: trace
weight: 1
---

takedown.ts polls the batch progress endpoint slowly enough to stay under its limit of 100 requests per hour, even when a batch runs for over an hour.
