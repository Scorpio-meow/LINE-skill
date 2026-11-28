# LINE-skill

[繁體中文](README.md) | [English](README_en.md) | [日本語](README_ja.md) | **ไทย** | [Bahasa Indonesia](README_id.md) | [한국어](README_ko.md)

Agent Skill สำหรับผู้ช่วยเขียนโค้ด AI: **`line-dev`** ช่วยให้ Claude, Codex, GitHub Copilot, Cursor, Gemini CLI และเครื่องมืออื่น ๆ ทำงานกับแพลตฟอร์ม LINE ได้แม่นยำขึ้น ทั้งการพัฒนา การดีบัก และการใช้งานจริง ครอบคลุม webhook ของ Messaging API, ข้อความ reply/push และโควตาข้อความ, Flex Message, ริชเมนู (Rich Menu), บอทในแชทกลุ่ม, LIFF และ LINE Login ใช้รูปแบบเปิด [Agent Skills](https://agentskills.io) (โฟลเดอร์หนึ่งโฟลเดอร์พร้อมไฟล์ `SKILL.md`) เครื่องมือใดที่รองรับรูปแบบนี้ก็ใช้ได้

- **ตรวจสเปกกับเอกสารทางการแบบเรียลไทม์เสมอ**: skill นี้ไม่ได้แนบสำเนาเอกสารมาด้วย มีเพียงดัชนี "หัวข้อ → URL ทางการ" และสคริปต์สำหรับค้นหา เมื่อต้องใช้ตัวเลข ข้อจำกัด หรือราคา AI จะค้นจากไฟล์ markdown ต้นฉบับทางการบน GitHub (แหล่งที่ developers.line.biz ซิงก์มา) ทันที และแนบแหล่งอ้างอิงจาก developers.line.biz
- **รายการกับดักจากการใช้งานจริง**: ต้องตรวจลายเซ็นด้วย raw body, ต้องตอบ webhook ภายในประมาณ 2 วินาที, reply token ใช้ได้ครั้งเดียวและหมดอายุเร็ว, การ push เข้ากลุ่มนับตามจำนวนสมาชิก, บัญชีที่ยังไม่ผ่านการยืนยันดึงรายชื่อสมาชิกกลุ่มไม่ได้, วิธีเขียนและ escape การ mention ใน textV2, ข้อจำกัดขนาดและ URI ของ Flex, ข้อจำกัดรูปภาพและลำดับความสำคัญของริชเมนู, การหมดอายุของ ID token ใน LIFF และการตรวจสอบฝั่งเซิร์ฟเวอร์, userId ไม่ตรงกันเมื่อต่าง provider… ทุกข้อเขียนในรูปแบบ "อาการ → สาเหตุ → วิธีแก้ → หน้าเอกสารทางการ"
- **เรียกใช้ LINE API ได้โดยตรง**: มีสคริปต์ที่ใช้เพียงไลบรารีมาตรฐานของ Python คำสั่งที่เขียนข้อมูลจะทำแค่ dry-run เป็นค่าเริ่มต้น และจะทำงานจริงเมื่อยืนยันแล้วเติม `--yes` เท่านั้น token/secret อ่านจากตัวแปรสภาพแวดล้อมหรือ `.env` เท่านั้น และจะไม่ถูกพิมพ์ออกมา

> โปรเจกต์นี้ไม่ใช่โปรเจกต์อย่างเป็นทางการของ LY Corporation และ LINE เป็นเครื่องหมายการค้าของ LY Corporation

## เริ่มต้นอย่างรวดเร็ว

ติดตั้งได้ด้วยคำสั่ง [`skills`](https://github.com/vercel-labs/skills) เพียงบรรทัดเดียว คำสั่งนี้จะตรวจหาเครื่องมือ AI ในเครื่องของคุณแล้ววาง skill ไว้ในโฟลเดอร์ที่ตรงกัน:

```bash
bunx skills add Scorpio-meow/LINE-skill --skill line-dev -g
```

- `-g` ติดตั้งไว้ในโฮมไดเรกทอรี (ใช้ได้ทุกโปรเจกต์) ถ้าไม่ใส่ `-g` จะติดตั้งเฉพาะโปรเจกต์ปัจจุบัน
- ถ้าต้องการติดตั้งให้เฉพาะบางเครื่องมือ ให้เพิ่ม `-a` เช่น `-a claude-code -a codex` ดูค่าของแต่ละเครื่องมือได้จาก[ตารางในคู่มือการติดตั้ง](INSTALL_th.md#โฟลเดอร์-skill-ของแต่ละเครื่องมือ)
- ถ้าไม่มี [Bun](https://bun.sh) ให้เปลี่ยน `bunx` เป็น `npx` ได้

หลังติดตั้งแล้ว skill จะทำงานโดยอัตโนมัติเมื่อถามเรื่องการพัฒนาบน LINE เช่น:

> reply token ของ LINE bot หมดอายุภายในเวลาเท่าไร?

ถ้าโหลด skill แล้ว คำตอบจะตรวจสอบกับเอกสารทางการก่อนและแนบลิงก์ developers.line.biz มาด้วย ครั้งแรกที่รันสคริปต์ เครื่องมือส่วนใหญ่จะขออนุญาตรันคำสั่งหรือเชื่อมต่อเครือข่ายก่อน

## การติดตั้ง

วิธีติดตั้งกับเครื่องมืออื่น การติดตั้งเอง แอป Claude, ChatGPT, Agensi รวมถึงการอัปเดตและการลบ ดูได้ที่[คู่มือการติดตั้ง](INSTALL_th.md)

## การใช้สคริปต์

skill จะเรียกสคริปต์เหล่านี้เอง แต่คุณก็รันเองได้ ต้องใช้ Python 3.8 ขึ้นไป ไม่ต้องติดตั้งแพ็กเกจใด ๆ (บน Windows ใช้ `python` หรือ `py -3`)

```bash
# ค้นเอกสารทางการ (ดึงแบบเรียลไทม์ แคชไว้ 1 วัน ค้นแบบเต็มข้อความได้เมื่อมี git)
python3 skills/line-dev/scripts/line_docs.py search "loading animation"
python3 skills/line-dev/scripts/line_docs.py section "Send push message"
python3 skills/line-dev/scripts/line_docs.py page messaging-api/pricing --grep count

# Messaging API: ใส่ token ในตัวแปรสภาพแวดล้อม หรือใช้ --env-file ชี้ไปที่ .env ของโปรเจกต์
export LINE_CHANNEL_ACCESS_TOKEN=...
python3 skills/line-dev/scripts/line_api.py info                     # ข้อมูลบอท
python3 skills/line-dev/scripts/line_api.py quota                    # โควตาและการใช้งานเดือนนี้
python3 skills/line-dev/scripts/line_api.py validate push card.json  # ตรวจรูปแบบข้อความโดยไม่ส่งจริง
python3 skills/line-dev/scripts/line_api.py push --to Uxxxx --text "ทดสอบ"        # dry-run: แค่แสดงว่าจะส่งอะไร
python3 skills/line-dev/scripts/line_api.py push --to Uxxxx --text "ทดสอบ" --yes  # ส่งจริง
python3 skills/line-dev/scripts/line_api.py richmenu-validate menu.json --image menu.png
python3 skills/line-dev/scripts/line_api.py richmenu-deploy menu.json menu.png --default        # dry-run
python3 skills/line-dev/scripts/line_api.py webhook-test

# ดีบัก webhook: ใส่ secret ในตัวแปรสภาพแวดล้อม
export LINE_CHANNEL_SECRET=...
python3 skills/line-dev/scripts/webhook_tools.py selftest http://localhost:3000/webhook
python3 skills/line-dev/scripts/webhook_tools.py simulate http://localhost:3000/webhook postback --source group
python3 skills/line-dev/scripts/webhook_tools.py sample memberJoined
```

`selftest` จะส่งคำขอ 4 ครั้งตามลำดับ ได้แก่ Verify ของ Console (`events` ว่าง), อีเวนต์ที่ลายเซ็นถูกต้อง, ลายเซ็นผิด และไม่มีลายเซ็น พร้อมตรวจว่าการตอบกลับเกินเวลาหมดอายุ 2 วินาทีของ LINE หรือไม่

## โครงสร้างโปรเจกต์

```
skills/line-dev/
├── SKILL.md                      # คำอธิบายหลัก (สำหรับ AI อ่าน, ภาษาอังกฤษ)
├── references/
│   ├── doc-map.md                # ดัชนีเอกสารทางการ: กฎของ URL, รายการหน้า, anchor ของ API reference, OpenAPI, หน้าสถานะ, ประกาศยุติการให้บริการ
│   └── gotchas/                  # กับดักจากการใช้งานจริงและแพตเทิร์นการออกแบบ แยกไฟล์ตามหัวข้อ AI อ่านเฉพาะที่ต้องใช้
│       ├── webhooks-and-hosting.md
│       ├── messaging.md
│       ├── groups-and-mentions.md
│       ├── rich-menus.md
│       ├── liff-and-login.md
│       └── security-and-architecture.md
└── scripts/
    ├── line_docs.py              # ค้นเอกสารทางการแบบเรียลไทม์: ค้นแบบเต็มข้อความ, ดึงส่วนของ API reference, ดึงหน้าคู่มือ (พร้อม URL ที่อ้างอิงได้)
    ├── line_api.py               # CLI สำหรับ Messaging API (dry-run ก่อนเสมอ)
    └── webhook_tools.py          # คำนวณ/ตรวจลายเซ็น, จำลอง LINE ยิง webhook, selftest ในคำสั่งเดียว
evals/                            # สถานการณ์ทดสอบที่ใช้พัฒนา skill นี้
.github/                          # เอกสารชุมชน (แนวทางการมีส่วนร่วม, จรรยาบรรณ, นโยบายความปลอดภัย, คำแถลงด้านการเข้าถึง, การขอความช่วยเหลือ) และเทมเพลต issue/PR
```

## การออกแบบด้านความปลอดภัย

- คำสั่งที่เขียนข้อมูล เช่น push/multicast/broadcast, ตั้งค่า webhook, เผยแพร่/ตั้งเป็นค่าเริ่มต้น/ลบริชเมนู, ให้บอทออกจากกลุ่ม ถ้าไม่มี `--yes` จะทำแค่ dry-run: ตรวจสอบก่อน แล้วพิมพ์คำขอทั้งหมด พร้อมประเภทผู้รับ จำนวนสมาชิกในกลุ่ม (การ push เข้ากลุ่มนับตามจำนวนคน) และโควตาที่เหลือของเดือนนี้
- การส่งข้อความจะแนบ `X-Line-Retry-Key` ให้อัตโนมัติ การลองใหม่หลังหมดเวลาจึงไม่ส่งซ้ำ
- `line_api.py` เชื่อมต่อแค่ `api.line.me` และ `api-data.line.me`, `line_docs.py` เชื่อมต่อแค่ GitHub เพื่อดึงเอกสาร และ `webhook_tools.py` ยิงไปที่ URL ที่คุณระบุเท่านั้น (ส่งลายเซ็น ไม่ส่ง secret) token/secret จะไม่ปรากฏในผลลัพธ์
- skill จะรันสคริปต์บนเครื่องของคุณ (หรือในสภาพแวดล้อมรันโค้ดของเครื่องมือ AI) ก่อนติดตั้งสามารถอ่าน `SKILL.md` และ `scripts/` ดูก่อนได้

## แหล่งเอกสารทางการ

แหล่งเอกสารทางการที่ skill นี้อ้างอิง: [LINE Developers](https://developers.line.biz/) และไฟล์ markdown ต้นฉบับ [line/line-developers-docs-source](https://github.com/line/line-developers-docs-source) (README ของ repo นั้นอนุญาตให้เครื่องมือ AI ใช้งานไว้อย่างชัดเจน) เอกสารทางการมีการอัปเดตอยู่เสมอ skill จึงเก็บไว้แค่ดัชนี ไม่แนบสำเนา

## ผลการทดสอบ

`evals/evals.json` คือสถานการณ์ทดสอบ 5 ข้อที่ใช้พัฒนา skill นี้ ได้แก่ ดีบัก webhook 401, ค้นสเปกของบอทกลุ่ม, เผยแพร่ริชเมนู, การยืนยันตัวตนผู้ใช้ใน LIFF และ code review ของบอทกลุ่ม รวมเกณฑ์ให้คะแนน 49 ข้อ `evals/files/richmenu/` คือไฟล์ริชเมนูที่จงใจใส่ข้อผิดพลาดไว้ ส่วน `fake-env.txt` คือ token ปลอมที่สร้างแบบสุ่ม เมื่อรันข้อ 3 ให้คัดลอกไปไว้ในโฟลเดอร์ทำงานแล้วเปลี่ยนชื่อเป็น `.env` (โจทย์ระบุว่า token อยู่ใน `.env`)

การเปรียบเทียบครั้งล่าสุดใช้ Claude Opus 5.5 รันแต่ละสถานการณ์แบบมีและไม่มี skill อย่างละครั้ง ให้คะแนนแบบ blind:

| การทดสอบ | มี skill | ไม่มี skill |
|---|---|---|
| 5 สถานการณ์ เกณฑ์ให้คะแนน 49 ข้อ | 47/49 | 44/49 |
| แก้ skill ตาม 2 เกณฑ์ที่ไม่ผ่านแล้วรันข้อ 1 และ 5 ใหม่ (รวม 5 ข้อ) | 49/49 | — |
| การทดสอบการเรียกใช้ skill (10 ประโยคที่ควรใช้ และ 10 ประโยคคล้ายกันที่ไม่ควรใช้ ประโยคละ 3 ครั้ง) | ตัดสินถูกทั้งหมด | — |

- แบบมี skill เร็วกว่าเฉลี่ย 16%
- จุดที่ต่างกันมากที่สุดคือ LIFF (คำเตือนด้านความปลอดภัยเรื่อง LIFF SDK เวอร์ชันที่เลิกใช้แล้ว และล็อกอินใหม่เฉพาะเมื่อ token หมดอายุ) กับการเผยแพร่ริชเมนู (ไม่ใส่ token ในบรรทัดคำสั่ง และยืนยันก่อนเผยแพร่)

## การมีส่วนร่วม

ยินดีรับการแจ้งสเปก LINE ที่ล้าสมัย การเพิ่มกับดัก และการปรับปรุงสคริปต์หรือเอกสาร

- ขั้นตอน หลักการของ skill และวิธีตรวจการเปลี่ยนแปลง: [แนวทางการมีส่วนร่วม](.github/CONTRIBUTING_th.md)
- [จรรยาบรรณ](.github/i18n/CODE_OF_CONDUCT_th.md)
- ช่องโหว่ด้านความปลอดภัยให้แจ้งแบบส่วนตัวตาม[นโยบายความปลอดภัย](.github/SECURITY_th.md) อย่าเปิด issue สาธารณะ
- สถานะด้านการเข้าถึงและข้อจำกัดที่ทราบ: [คำแถลงด้านการเข้าถึง](.github/ACCESSIBILITY_th.md)

## สัญญาอนุญาต

[MIT](LICENSE)
