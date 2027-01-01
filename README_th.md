# LINE-skill

[繁體中文](README.md) | [English](README_en.md) | [日本語](README_ja.md) | **ไทย** | [Bahasa Indonesia](README_id.md) | [한국어](README_ko.md)

Agent Skill สำหรับผู้ช่วยเขียนโค้ด AI: **`line-dev`** ช่วยให้ Claude, Codex, GitHub Copilot, Cursor, Gemini CLI และเครื่องมือลักษณะเดียวกันพัฒนา ดีบัก และใช้งานแพลตฟอร์ม LINE ได้แม่นยำขึ้น ครอบคลุม webhook ของ Messaging API, ข้อความ reply/push และโควตาข้อความ, Flex Message, ริชเมนู (Rich Menu), บอทในแชทกลุ่ม, LIFF, LINE MINI App, LINE Login, การส่งแบบเจาะกลุ่มเป้าหมาย และสถิติข้อความ ใช้ได้กับทุกเครื่องมือที่รองรับรูปแบบเปิด [Agent Skills](https://agentskills.io)

- **ตรวจสเปกแบบเรียลไทม์**: ตัวเลข ข้อจำกัด และราคา จะค้นจาก[ไฟล์ markdown ต้นฉบับ](https://github.com/line/line-developers-docs-source)ทางการของ LINE ในตอนนั้นเลย (ซึ่งอนุญาตให้เครื่องมือ AI ใช้งานไว้อย่างชัดเจน) พร้อมลิงก์ไปยัง [developers.line.biz](https://developers.line.biz/) skill มีแค่ดัชนีและสคริปต์ค้นหา ไม่แนบสำเนาเอกสาร
- **กับดักจากการใช้งานจริง**: เช่น ต้องตรวจลายเซ็นด้วย raw body, reply token ใช้ได้ครั้งเดียว, การ push เข้ากลุ่มนับตามจำนวนสมาชิก และ narrowcast อาจตอบ 202 แต่ไม่มีใครได้รับ แต่ละข้อบอกอาการ สาเหตุ วิธีแก้ และหน้าเอกสารทางการ
- **เรียกใช้ LINE API ได้โดยตรง**: คำสั่งที่เขียนข้อมูลจะทำแค่ dry-run เป็นค่าเริ่มต้น และทำงานจริงเมื่อเติม `--yes` เท่านั้น

> โปรเจกต์นี้ไม่ใช่โปรเจกต์อย่างเป็นทางการของ LY Corporation และ LINE เป็นเครื่องหมายการค้าของ LY Corporation

## เริ่มต้นอย่างรวดเร็ว

ติดตั้งด้วย [`skills`](https://github.com/vercel-labs/skills) ซึ่งจะตรวจหาเครื่องมือ AI ในเครื่องของคุณ แล้ววาง skill ไว้ในโฟลเดอร์ที่ตรงกัน:

```bash
bunx skills add Scorpio-meow/LINE-skill --skill line-dev -g
```

- ถ้าไม่มี [Bun](https://bun.sh): เปลี่ยน `bunx` เป็น `npx` (ต้องใช้ Node.js 22.20 ขึ้นไป)
- ติดตั้งเฉพาะโปรเจกต์ปัจจุบัน: ตัด `-g` ออก
- ติดตั้งให้เฉพาะบางเครื่องมือ: เพิ่ม `-a` เช่น `-a claude-code -a codex` ดูค่าของแต่ละเครื่องมือได้ใน[คู่มือการติดตั้ง](INSTALL_th.md#โฟลเดอร์-skill-ของแต่ละเครื่องมือ)

หลังติดตั้งแล้ว skill จะทำงานเองเมื่อคุณถามเรื่องการพัฒนาบน LINE เช่น:

> reply token ของ LINE bot หมดอายุภายในเวลาเท่าไร?

ถ้าโหลด skill แล้ว คำตอบจะแนบลิงก์ developers.line.biz ครั้งแรกที่รันสคริปต์ เครื่องมือส่วนใหญ่จะขออนุญาตรันคำสั่งหรือเชื่อมต่อเครือข่ายก่อน

การติดตั้งแบบแมนนวล แอป Claude, ChatGPT, Agensi รวมถึงการอัปเดตและการลบ ดูได้ที่[คู่มือการติดตั้ง](INSTALL_th.md)

## การใช้สคริปต์

skill จะรันสคริปต์เหล่านี้เอง แต่คุณก็ใช้เองได้ ต้องใช้ Python 3.8 ขึ้นไป ไม่ต้องติดตั้งแพ็กเกจ (บน Windows ใช้ `python` หรือ `py -3`)

```bash
cd skills/line-dev/scripts

# ค้นเอกสารทางการ (แคชไว้ 1 วัน ค้นแบบเต็มข้อความต้องมี git)
python3 line_docs.py search "loading animation"
python3 line_docs.py section "Send push message"
python3 line_docs.py page messaging-api/pricing --grep count

# เรียกใช้ Messaging API (อ่าน token จาก .env ด้วย --env-file ก็ได้)
export LINE_CHANNEL_ACCESS_TOKEN=...
python3 line_api.py quota                                         # โควตาและการใช้งานเดือนนี้
python3 line_api.py push --to Uxxxx --text "ทดสอบ"                  # dry-run: แค่แสดงว่าจะส่งอะไร
python3 line_api.py push --to Uxxxx --text "ทดสอบ" --yes            # ส่งจริง
python3 line_api.py richmenu-deploy menu.json menu.png --default  # dry-run: เผยแพร่ริชเมนู

# ทดสอบ webhook
export LINE_CHANNEL_SECRET=...
python3 webhook_tools.py selftest http://localhost:3000/webhook
python3 webhook_tools.py simulate http://localhost:3000/webhook postback --source group
```

`selftest` จะส่งคำขอ 4 แบบ (Verify ของ Console ที่ `events` ว่าง, ลายเซ็นถูกต้อง, ลายเซ็นผิด และไม่มีลายเซ็น) และตรวจว่ามีการตอบกลับใดเกินเวลาหมดอายุ 2 วินาทีของ LINE หรือไม่ คำสั่งอื่นดูได้จาก `-h` ของแต่ละสคริปต์

## การออกแบบด้านความปลอดภัย

- การเขียนข้อมูล เช่น ส่งข้อความ ตั้งค่า webhook เผยแพร่หรือลบริชเมนู และให้บอทออกจากกลุ่ม ถ้าไม่มี `--yes` จะทำแค่ dry-run: ตรวจสอบก่อน แล้วพิมพ์คำขอทั้งหมด ผู้รับ จำนวนสมาชิกในกลุ่ม และโควตาที่เหลือของเดือนนี้
- ข้อความที่ส่งจะแนบ `X-Line-Retry-Key` การลองใหม่หลังหมดเวลาจึงไม่ส่งซ้ำ
- token และ secret อ่านจากตัวแปรสภาพแวดล้อมหรือ `.env` เท่านั้น และจะไม่ถูกพิมพ์ออกมา
- `line_api.py` เชื่อมต่อแค่ `api.line.me` และ `api-data.line.me`, `line_docs.py` เชื่อมต่อแค่ GitHub และ `webhook_tools.py` เชื่อมต่อแค่ URL ที่คุณระบุ โดยส่งลายเซ็น ไม่ส่ง secret
- สคริปต์รันบนเครื่องของคุณ (หรือในสภาพแวดล้อมรันโค้ดของเครื่องมือ AI) ก่อนติดตั้งอ่าน `SKILL.md` และ `scripts/` ดูก่อนได้

## ผลการทดสอบ

สถานการณ์ทดสอบ 10 ข้อ รันด้วย Claude Sonnet 5.6 แล้วให้ Claude Opus 5.6 ให้คะแนนแบบ blind (2027-01 เวอร์ชัน 1.4) ฝั่งที่ไม่มี skill ค้นเอกสารทางการออนไลน์เองได้

| สถานการณ์ | มี skill | ไม่มี skill |
|---|---|---|
| ดีบัก webhook 401 | 8/8 | 6/8 |
| ค้นสเปกของบอทกลุ่ม | 11/11 | 10/11 |
| เผยแพร่ริชเมนู | 10/10 | 9/10 |
| การยืนยันตัวตนผู้ใช้ใน LIFF | 10/10 | 8/10 |
| LIFF SDK เวอร์ชันเก่าถูกบล็อก | 10/10 | 10/10 |
| การถอดริชเมนูแบบแท็บ | 15/15 | 15/15 |
| narrowcast ที่ไม่มีใครได้รับ | 10/10 | 10/10 |
| บอทที่เก็บและสรุปบทสนทนาในกลุ่ม | 15/15 | 14/15 |
| code review ของบอทกลุ่ม, ข้อความบริการของ MINI App | 20/20 | 20/20 |
| รวม | 109/109 | 102/109 |

ทั้งสองฝั่งใช้เวลาใกล้เคียงกัน ฝั่งที่มี skill ใช้โทเค็นมากกว่า 17%

**การทดสอบการเรียกใช้ skill**: ประโยคที่ควรโหลด skill 10 ประโยค และประโยคคล้ายกันที่ไม่ควรโหลด 10 ประโยค ตัดสินถูกครบทุกประโยค (Claude Opus 5.6 โดยไม่ได้โหลด skill อื่นนอกจากที่มากับระบบ)

โจทย์และเกณฑ์ให้คะแนนอยู่ใน [`evals/`](evals)

## โครงสร้างโปรเจกต์

```
skills/line-dev/
├── SKILL.md              # คำอธิบายหลัก (ภาษาอังกฤษ สำหรับ AI)
├── references/
│   ├── doc-map.md        # ดัชนีเอกสารทางการ
│   └── gotchas/          # กับดัก 8 หัวข้อ หัวข้อละไฟล์ AI อ่านเฉพาะที่ต้องใช้
└── scripts/
    ├── line_docs.py      # ค้นเอกสารทางการ
    ├── line_api.py       # เรียกใช้ Messaging API
    └── webhook_tools.py  # คำนวณลายเซ็น จำลองอีเวนต์ ทดสอบ webhook
evals/                    # โจทย์ทดสอบและเกณฑ์ให้คะแนน
.github/                  # เอกสารชุมชนและเทมเพลต issue/PR
```

## การมีส่วนร่วม

ยินดีรับการแจ้งสเปก LINE ที่ล้าสมัย กับดักใหม่ และการปรับปรุงสคริปต์หรือเอกสาร ดู[แนวทางการมีส่วนร่วม](.github/CONTRIBUTING_th.md)และ[จรรยาบรรณ](.github/i18n/CODE_OF_CONDUCT_th.md) ช่องโหว่ด้านความปลอดภัยให้แจ้งแบบส่วนตัวตาม[นโยบายความปลอดภัย](.github/SECURITY_th.md) อย่าเปิด issue สาธารณะ

อื่น ๆ: [การขอความช่วยเหลือ](.github/SUPPORT_th.md) · [คำแถลงด้านการเข้าถึง](.github/ACCESSIBILITY_th.md) · [บันทึกการเปลี่ยนแปลง](CHANGELOG.md) (ภาษาจีนตัวเต็ม)

## สัญญาอนุญาต

[MIT](LICENSE)
