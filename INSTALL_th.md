# คู่มือการติดตั้ง

[繁體中文](INSTALL.md) | [English](INSTALL_en.md) | [日本語](INSTALL_ja.md) | **ไทย** | [Bahasa Indonesia](INSTALL_id.md) | [한국어](INSTALL_ko.md)

ต้องใช้ **Python 3.8 ขึ้นไป** (สคริปต์ใช้แค่ไลบรารีมาตรฐาน ไม่ต้องติดตั้งแพ็กเกจเพิ่ม) การค้นเอกสารทางการต้องเชื่อมต่อ `raw.githubusercontent.com` หรือ `github.com` ได้ ส่วนการเรียก LINE API โดยตรงต้องเชื่อมต่อ `api.line.me` ได้

## โฟลเดอร์ skill ของแต่ละเครื่องมือ

การติดตั้งแบบแมนนวลคือการคัดลอกโฟลเดอร์ `line-dev` ไปไว้ในโฟลเดอร์ skill ที่เครื่องมืออ่าน ให้ `SKILL.md` อยู่ที่ `<โฟลเดอร์ skill>/line-dev/SKILL.md` โฟลเดอร์ส่วนตัวใช้ได้กับทุกโปรเจกต์ในเครื่องนี้ ส่วนโฟลเดอร์โปรเจกต์อยู่ใต้รูทของโปรเจกต์ และ commit เพื่อแชร์ให้ทีมใช้ร่วมกันได้

| เครื่องมือ | ค่า `-a` | โฟลเดอร์ส่วนตัว | โฟลเดอร์โปรเจกต์ | เรียกใช้เอง |
|---|---|---|---|---|
| Claude Code | `claude-code` | `~/.claude/skills/` | `.claude/skills/` | `/line-dev` |
| OpenAI Codex (CLI, ส่วนขยาย IDE, แอป ChatGPT บนเดสก์ท็อป) | `codex` | `~/.agents/skills/` | `.agents/skills/` | `/skills` หรือ `$line-dev` |
| GitHub Copilot (VS Code, Copilot CLI, JetBrains) | `github-copilot` | `~/.copilot/skills/` | `.github/skills/` | `/line-dev` |
| Cursor | `cursor` | `~/.cursor/skills/` | `.cursor/skills/` | พิมพ์ `/` ในแชท Agent แล้วเลือก |
| Gemini CLI | `gemini-cli` | `~/.gemini/skills/` | `.gemini/skills/` | ใช้ `/skills list` ตรวจว่าโหลดแล้วหรือยัง |
| Google Antigravity | `antigravity` | `~/.gemini/config/skills/` | `.agents/skills/` | — |
| Devin Desktop (เดิมคือ Windsurf) | `devin` | `~/.config/devin/skills/` | `.devin/skills/` | `@line-dev` |
| OpenCode | `opencode` | `~/.config/opencode/skills/` | `.opencode/skills/` | — |
| Cline | `cline` | `~/.cline/skills/` | `.cline/skills/` | `/line-dev` |
| Kiro | `kiro-cli` | `~/.kiro/skills/` | `.kiro/skills/` | พิมพ์ `/` แล้วเลือก |
| JetBrains Junie | `junie` | `~/.junie/skills/` | `.junie/skills/` | `/line-dev` หรือ `$line-dev` |
| Roo Code | `roo` | `~/.roo/skills/` | `.roo/skills/` | — |

บน Windows `~` คือโฟลเดอร์ผู้ใช้ (`%USERPROFILE%`) ทุกเครื่องมือจะใช้ skill โดยอัตโนมัติเมื่อบทสนทนาเกี่ยวข้อง คอลัมน์ "เรียกใช้เอง" เป็นเพียงวิธีระบุให้ใช้อย่างชัดเจน

- Codex, Copilot, Cursor, Gemini CLI, OpenCode, Devin Desktop, Junie และ Roo Code อ่าน `~/.agents/skills/` ด้วย ถ้าใช้หลายเครื่องมือ วางไว้ที่นี่ชุดเดียวก็ใช้ร่วมกันได้ ส่วน Claude Code อ่านแค่ `~/.claude/skills/`
- `bunx skills` จะวาง skill ไว้ที่ `.agents/skills/` ซึ่งใช้ร่วมกัน (ถ้าใส่ `-g` คือ `~/.agents/skills/`) แล้วสร้างลิงก์ให้เครื่องมืออื่น ถ้าติดตั้งแล้วเครื่องมือยังไม่เห็น ให้ติดตั้งแบบแมนนวลตามด้านล่างไปยังโฟลเดอร์ในตาราง
- เครื่องมือที่ไม่อยู่ในตาราง (Amp, Goose, Kilo Code, Trae, Qwen Code ฯลฯ) ก็ติดตั้งด้วย `bunx skills` ได้ ดูค่า `-a` ได้ที่ [README ของ skills](https://github.com/vercel-labs/skills)
- Devin Desktop ยังอ่าน `~/.codeium/windsurf/skills/` และ `.windsurf/skills/` จากยุค Windsurf ได้อยู่

## การติดตั้งแบบแมนนวล

ตัวอย่างด้านล่างคัดลอกไปที่ `~/.agents/skills/` ถ้าใช้เครื่องมืออื่น ให้เปลี่ยน `TARGET` เป็นพาธในตาราง

macOS/Linux:

```bash
git clone --depth 1 https://github.com/Scorpio-meow/LINE-skill.git
TARGET=~/.agents/skills
mkdir -p "$TARGET"
cp -r LINE-skill/skills/line-dev "$TARGET/"
```

Windows PowerShell:

```powershell
git clone --depth 1 https://github.com/Scorpio-meow/LINE-skill.git
$TARGET = "$HOME\.agents\skills"
New-Item -ItemType Directory -Force $TARGET | Out-Null
Copy-Item -Recurse -Force LINE-skill\skills\line-dev "$TARGET\"
```

ถ้าเครื่องมือไม่เห็น skill ใหม่ ให้รีสตาร์ตหนึ่งครั้ง

## วิธีติดตั้งอื่น ๆ

- **GitHub CLI** (2.90 ขึ้นไป ขณะนี้ `gh skill` ยังเป็น public preview): ค่าของ `--agent` เหมือนกับ `-a` ในตาราง

  ```bash
  gh skill install Scorpio-meow/LINE-skill line-dev --agent claude-code --scope user
  ```

- **OpenAI Codex**: พิมพ์ใน Codex ว่า

  ```text
  $skill-installer install https://github.com/Scorpio-meow/LINE-skill/tree/main/skills/line-dev
  ```

  ตัวติดตั้งจะวางไว้ที่ `~/.codex/skills/line-dev` (ถ้าตั้งค่า `CODEX_HOME` ไว้ จะเป็น `$CODEX_HOME/skills/`) ไม่ใช่ `~/.agents/skills/` ตามตาราง Codex อ่านได้ทั้งสองที่ แต่ `~/.codex/skills/` เป็นตำแหน่งเก่าที่เก็บไว้เพื่อความเข้ากันได้ ถ้าต้องการวางไว้ที่ `~/.agents/skills/` ให้ติดตั้งด้วย `bunx skills` หรือคัดลอกเอง อย่าวางไว้ทั้งสองที่ ไม่อย่างนั้นเมนูจะแสดง skill ชื่อเดียวกันสองรายการ

  โดยค่าเริ่มต้น Codex รันคำสั่งใน sandbox ที่ไม่มีเครือข่าย จึงจะขออนุมัติเมื่อสคริปต์ค้นเอกสารหรือเรียก LINE API ถ้าต้องการอนุญาตตลอด ให้เพิ่มใน `~/.codex/config.toml`:

  ```toml
  [sandbox_workspace_write]
  network_access = true
  ```

- **GitHub Copilot CLI**: หลัง clone ให้รัน `copilot skill add LINE-skill/skills/line-dev` ถ้าเพิ่มระหว่างเซสชัน ให้โหลดด้วย `/skills reload` การเพิ่มโฟลเดอร์เป็นแค่การลงทะเบียนตำแหน่ง ไม่ได้คัดลอกไฟล์ จึงต้องเก็บโฟลเดอร์ที่ clone ไว้ ถ้าวางไว้ใน `.github/skills/` ของ repo แล้ว commit ตัว Copilot cloud agent บนคลาวด์ก็จะใช้ด้วย
- **Gemini CLI**: ค่าเริ่มต้นติดตั้งในขอบเขตผู้ใช้ เพิ่ม `--scope workspace` เพื่อติดตั้งเฉพาะโปรเจกต์ปัจจุบัน

  ```bash
  gemini skills install https://github.com/Scorpio-meow/LINE-skill.git --path skills/line-dev
  ```

- **Kiro**: ในแผง Kiro ไปที่ **Agent Steering & Skills** → **+** → **Import a skill** → **GitHub** โดย URL ต้องชี้ไปยังโฟลเดอร์ย่อยที่มี skill: `https://github.com/Scorpio-meow/LINE-skill/tree/main/skills/line-dev` เอกสารของ Kiro ไม่ได้บอกว่าการนำเข้าจะรวมโฟลเดอร์ย่อยมาด้วยหรือไม่ หลังนำเข้าแล้วให้ตรวจว่าในโฟลเดอร์ skill มี `scripts/` และ `references/` ถ้าไม่มี ให้คัดลอกทั้งโฟลเดอร์ `line-dev` เอง
- **Devin Desktop**: จัดการ skill ได้จาก **⋯** → **Skills** ที่มุมขวาบนของแผง Cascade
- **Cline**: skill ใหม่เปิดใช้งานเป็นค่าเริ่มต้น สลับเปิด/ปิดได้ในแท็บ **Skills** ด้านล่างของแผง Cline

## แอป Claude (เว็บ/เดสก์ท็อป)

1. เปิดการรันโค้ด: แผน Pro และ Max ไปที่ **Settings > Capabilities** แล้วเปิด "Code execution and file creation" ส่วนแผน Team และ Enterprise เจ้าของ (owner) องค์กรต้องเปิด "Code execution and file creation" และ "Skills" ในการตั้งค่าองค์กร
2. บีบอัด `line-dev.zip` เอง ชั้นบนสุดของ ZIP ต้องเป็นโฟลเดอร์ `line-dev/` ส่วน "Download ZIP" ของ GitHub จะได้ทั้ง repo (ชั้นบนสุดคือ `LINE-skill-main/`) ซึ่งอัปโหลดตรง ๆ ไม่ได้ ให้แตกไฟล์หรือ clone repo ก่อน แล้วบีบอัดเฉพาะโฟลเดอร์ `line-dev`
   - macOS/Linux: ในโฟลเดอร์ `LINE-skill/skills` ให้รัน `zip -r ../../line-dev.zip line-dev -x '*.DS_Store'`
   - Windows: ใน File Explorer คลิกขวาที่โฟลเดอร์ `skills\line-dev` → "Compress to ZIP file" (บีบอัดเป็นไฟล์ ZIP; บน Windows 10 คือ "Send to → Compressed (zipped) folder")
3. ไปที่ **Customize > Skills** กด **+** → **Create skill** → **Upload a skill** แล้วอัปโหลด ZIP ถ้าหน้าจอเป็น **Settings > Capabilities** ให้กด **Upload skill** ในส่วน Skills

skill ที่อัปโหลดใช้ได้เฉพาะบัญชีของคุณ ถ้าจะให้ทั้งองค์กรใช้ เจ้าขององค์กรต้องเป็นผู้จัดสรร (provision) ให้ สภาพแวดล้อมรันโค้ดของแอปปกติอนุญาตแค่ตัวจัดการแพ็กเกจ `github.com` และโดเมนอีกไม่กี่แห่ง: เมื่อ `line_docs.py` เชื่อมต่อ `raw.githubusercontent.com` ไม่ได้ จะดึงเอกสารชุดเดียวกันจาก `github.com` แทนโดยอัตโนมัติ ส่วน `api.line.me` ที่ `line_api.py` ต้องใช้จะเชื่อมต่อไม่ได้โดยค่าเริ่มต้น สำหรับแผน Team และ Enterprise เจ้าขององค์กรเพิ่มโดเมนที่อนุญาตได้ที่ Capabilities ในการตั้งค่าองค์กร ถ้าต้องการเรียก LINE API โดยตรง แนะนำให้ใช้ Claude Code หรือเครื่องมืออื่นบนเครื่องของคุณเอง ถ้าหน้าจอเปลี่ยนไป ให้ยึดตาม[คู่มือทางการ](https://support.claude.com/en/articles/12512180-using-skills-in-claude)

## ChatGPT

ตาม[คู่มือทางการ](https://help.openai.com/en/articles/20001066-skills-in-chatgpt) ตอนนี้ skill ใน ChatGPT เปิดให้ผู้ใช้ที่มีสิทธิ์ในแผน Business, Enterprise, Healthcare และ Edu และจะอัปโหลดได้หรือไม่ขึ้นอยู่กับการตั้งค่าเวิร์กสเปซ

1. เตรียม `line-dev.zip` ตามวิธีในหัวข้อก่อนหน้า
2. ที่แถบด้านข้าง ไปที่ **Plugins** → แท็บ **Skills** กด **Create** → **Upload from your computer** แล้วอัปโหลด ZIP
3. ในแชท พิมพ์ `@` แล้วเลือก `line-dev` หรือปล่อยให้ ChatGPT ตัดสินใจเอง

ตอนนี้ skill ของ ChatGPT และ Codex ยังไม่ซิงก์กัน ถ้าใช้ Codex ต้องติดตั้งแยก ถ้าต้องการเรียก LINE API โดยตรง แนะนำให้ใช้ Codex หรือเครื่องมืออื่นบนเครื่องของคุณเอง

## Agensi

skill นี้เผยแพร่ฟรีบน [Agensi](https://agensi.io/skills/line-dev) ด้วย ในหน้าของ skill ให้กด "Copy prompt to install" แล้ววางพรอมต์ที่คัดลอกไว้ให้ผู้ช่วย AI ของคุณ ผู้ช่วยจะเชื่อมต่อกับ Agensi และติดตั้ง skill ให้ ผู้ช่วยที่เชื่อมต่อ Agensi connector ไว้แล้วจะโหลดเวอร์ชันล่าสุดจาก Agensi ทุกครั้งที่ใช้

Agensi ไม่บันทึก skill ลงในเครื่องของคุณ และ[ข้อกำหนดการใช้งาน](https://agensi.io/terms)ของ Agensi ก็ไม่อนุญาตให้บันทึกไว้ สคริปต์ใน `scripts/` ที่ใช้ค้นเอกสาร เรียก API และทดสอบ webhook จึงไม่อยู่ในเครื่อง ในกรณีนี้ skill จะบอกให้ผู้ช่วย AI ดึงสคริปต์จาก Agensi แล้วส่งให้ Python ทางอินพุตมาตรฐาน (stdin) โดยไม่บันทึกเป็นไฟล์ วิธีนี้ส่ง JSON ทาง stdin ด้วย `-` ไม่ได้ ต้องระบุเป็นไฟล์หรือเขียน JSON ลงในอาร์กิวเมนต์โดยตรง ถ้าต้องเรียก LINE API โดยตรงบ่อย ๆ แนะนำให้ติดตั้งด้วยวิธีก่อนหน้าแทน

การอัปเดตใน repo นี้จะขึ้นบน Agensi หลังจาก Agensi ตรวจสอบผ่านแล้วเท่านั้น เนื้อหาล่าสุดจึงให้ยึดตาม repo นี้

## การอัปเดตและการลบ

| วิธีติดตั้ง | อัปเดต | ลบ |
|---|---|---|
| `bunx skills` | `bunx skills update line-dev` | `bunx skills remove line-dev` |
| `gh skill` | `gh skill update` | ลบโฟลเดอร์ `line-dev` |
| Codex (`$skill-installer`) | ลบโฟลเดอร์ `~/.codex/skills/line-dev` แล้วติดตั้งอีกครั้ง (ถ้ามีโฟลเดอร์อยู่แล้ว ตัวติดตั้งจะหยุดทำงาน) | ลบโฟลเดอร์ `~/.codex/skills/line-dev` |
| Copilot CLI (`copilot skill add`) | รัน `git pull` ในโฟลเดอร์ `LINE-skill` ถ้าอยู่ระหว่างเซสชัน ให้รัน `/skills reload` ด้วย | `copilot skill remove` ตามด้วยพาธของโฟลเดอร์ `line-dev` (แค่ยกเลิกการลงทะเบียน ไฟล์ยังอยู่) |
| Gemini CLI | ลบแล้วติดตั้งใหม่ | `gemini skills uninstall line-dev` |
| Kiro | ลบ `line-dev` ในโฟลเดอร์ skill แล้วนำเข้าอีกครั้ง | ลบ `line-dev` ในโฟลเดอร์ skill |
| คัดลอกเอง | รัน `git pull` ในโฟลเดอร์ `LINE-skill` แล้วคัดลอกอีกครั้ง | ลบโฟลเดอร์ `line-dev` |
| แอป Claude, ChatGPT | ลบอันเก่าแล้วอัปโหลด ZIP ใหม่ | ลบในหน้า Skills |
| Agensi | ไม่ต้องทำอะไร โหลดเวอร์ชันล่าสุดจาก Agensi ทุกครั้งที่ใช้ | ไม่ได้บันทึกไว้ในเครื่อง จึงไม่ต้องลบ |

เอกสารของ Kiro ไม่ได้บอกวิธีอัปเดตหรือลบ skill ที่นำเข้าจะถูกคัดลอกไปไว้ในโฟลเดอร์ skill (`~/.kiro/skills/` หรือ `.kiro/skills/`) ตารางจึงใช้วิธีลบโฟลเดอร์นั้น

## เอกสารทางการของแต่ละเครื่องมือ

ถ้าพาธหรือหน้าจอเปลี่ยนไป ให้ยึดตามเอกสารทางการ: [Claude Code](https://code.claude.com/docs/en/skills) · [แอป Claude](https://support.claude.com/en/articles/12512180-using-skills-in-claude) · [ChatGPT](https://help.openai.com/en/articles/20001066-skills-in-chatgpt) · [OpenAI Codex](https://learn.chatgpt.com/docs/build-skills) · [GitHub Copilot](https://docs.github.com/en/copilot/how-tos/copilot-cli/customize-copilot/add-skills) · [VS Code](https://code.visualstudio.com/docs/agent-customization/agent-skills) · [Cursor](https://cursor.com/docs/skills) · [Gemini CLI](https://geminicli.com/docs/cli/skills/) · [Google Antigravity](https://antigravity.google/docs/skills) · [Devin Desktop](https://docs.devin.ai/desktop/cascade/skills) · [OpenCode](https://opencode.ai/docs/skills) · [Cline](https://docs.cline.bot/customization/skills) · [Kiro](https://kiro.dev/docs/skills/) · [JetBrains Junie](https://junie.jetbrains.com/docs/agent-skills.html) · [Roo Code](https://roocodeinc.github.io/Roo-Code/features/skills/) · [skills](https://github.com/vercel-labs/skills) · [gh skill](https://cli.github.com/manual/gh_skill_install)
