---
type: llm
focus: trace
weight: 1
---

The answer explains that a SQLite `DELETE` leaves the old text in the database file and the WAL, and gives steps that really remove it (`VACUUM` or `secure_delete`, plus a WAL checkpoint that truncates the file).
