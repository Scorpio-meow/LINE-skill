# คู่มือการติดตั้ง

[繁體中文](INSTALL.md) | [English](INSTALL_en.md) | [日本語](INSTALL_ja.md) | **ไทย** | [Bahasa Indonesia](INSTALL_id.md) | [한국어](INSTALL_ko.md)

ต้องใช้ **Python 3.8 ขึ้นไป** ไม่ต้องติดตั้งแพ็กเกจ การค้นเอกสารทางการต้องเชื่อมต่อ `raw.githubusercontent.com` หรือ `github.com` ได้ ส่วนการเรียก LINE API ต้องเชื่อมต่อ `api.line.me` ได้

## โฟลเดอร์ skill ของแต่ละเครื่องมือ

โฟลเดอร์ส่วนตัวใช้ได้กับทุกโปรเจกต์ในเครื่องนี้ ส่วนโฟลเดอร์โปรเจกต์อยู่ใต้รูทของโปรเจกต์ และ commit เพื่อแชร์ให้ทีมได้ เมื่อติดตั้งแล้ว `SKILL.md` ควรอยู่ที่ `<โฟลเดอร์ skill>/line-dev/SKILL.md`

| เครื่องมือ | ค่า `-a` | โฟลเดอร์ส่วนตัว | โฟลเดอร์โปรเจกต์ | เรียกใช้เอง |
|---|---|---|---|---|
| Claude Code | `claude-code` | `~/.claude/skills/` | `.claude/skills/` | `/line-dev` |
| OpenAI Codex (CLI, ส่วนขยาย IDE, แอป ChatGPT บนเดสก์ท็อป) | `codex` | `~/.agents/skills/` | `.agents/skills/` | `/skills` หรือ `$line-dev` |
| GitHub Copilot (VS Code, Copilot CLI, JetBrains) | `github-copilot` | `~/.copilot/skills/` | `.github/skills/` | `/line-dev` |
| Grok Build (เดิมคือ Cursor) | `cursor` | `~/.cursor/skills/` | `.cursor/skills/` | พิมพ์ `/` ในแชท Agent แล้วเลือก |
| Gemini CLI | `gemini-cli` | `~/.gemini/skills/` | `.gemini/skills/` | ใช้ `/skills list` ตรวจว่าโหลดแล้วหรือยัง |
| Google Antigravity | `antigravity` | `~/.gemini/config/skills/` | `.agents/skills/` | `/line-dev` |
| Devin Desktop (เดิมคือ Windsurf) | `devin` | `~/.config/devin/skills/` | `.devin/skills/` | `/line-dev` |
| OpenCode | `opencode` | `~/.config/opencode/skills/` | `.opencode/skills/` | — |
| Cline | `cline` | `~/.cline/skills/` | `.cline/skills/` | `/line-dev` |
| Kiro | `kiro-cli` | `~/.kiro/skills/` | `.kiro/skills/` | พิมพ์ `/` แล้วเลือก |
| JetBrains Junie | `junie` | `~/.junie/skills/` | `.junie/skills/` | `/line-dev` หรือ `$line-dev` |
| Roo Code | `roo` | `~/.roo/skills/` | `.roo/skills/` | — |

บน Windows `~` คือโฟลเดอร์ผู้ใช้ (`%USERPROFILE%`) ยกเว้น Devin ที่โฟลเดอร์ส่วนตัวคือ `%APPDATA%\devin\skills\` เครื่องมือจะใช้ skill เองเมื่อบทสนทนาเกี่ยวข้อง คอลัมน์ "เรียกใช้เอง" คือวิธีสั่งให้ใช้อย่างชัดเจน

- Antigravity (App และ CLI), Codex, Copilot, Gemini CLI, Grok Build, Kiro CLI (3.7.1 ขึ้นไป), OpenCode, Devin Desktop, Junie และ Roo Code อ่าน `~/.agents/skills/` ด้วย วางไว้ที่นั่นชุดเดียวก็ใช้ร่วมกันได้ ส่วน Claude Code อ่านแค่ `~/.claude/skills/`
- `bunx skills` จะวาง skill ไว้ที่ `.agents/skills/` ซึ่งใช้ร่วมกัน (ถ้าใส่ `-g` คือ `~/.agents/skills/`) แล้วสร้างลิงก์ให้เครื่องมืออื่น ถ้าเครื่องมือไม่เห็น skill ให้ติดตั้งแบบแมนนวลไปยังโฟลเดอร์ในตาราง
- เครื่องมือที่ไม่อยู่ในตาราง (Amp, Goose, Kilo Code, Trae, Qwen Code ฯลฯ) ก็ติดตั้งด้วย `bunx skills` ได้ ดูค่า `-a` ได้ที่ [README ของ skills](https://github.com/vercel-labs/skills)
- Devin Desktop ยังอ่าน `.windsurf/skills/` จากยุค Windsurf ด้วย จัดการ skill ได้จาก **Customize** → **Skills** ในแถบด้านข้างของ agent
- UI แบบเทอร์มินัลของ Grok Build อ่าน `~/.grok/skills/`, `~/.agents/skills/` และ `.grok/skills/` ของโปรเจกต์ แต่ไม่อ่าน `.cursor/skills/`
- Cline เปิดใช้ skill ใหม่เป็นค่าเริ่มต้น สลับเปิด/ปิดได้ในแท็บ **Skills** ด้านล่างของแผง

## การติดตั้งแบบแมนนวล

ตัวอย่างนี้ใช้ `~/.agents/skills/` ถ้าใช้เครื่องมืออื่น ให้เปลี่ยน `TARGET` เป็นพาธในตาราง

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

  ตัวติดตั้งจะวางไว้ที่ `~/.codex/skills/line-dev` (ถ้าตั้งค่า `CODEX_HOME` ไว้ จะเป็น `$CODEX_HOME/skills/`) ซึ่งเป็นตำแหน่งเก่าที่เก็บไว้เพื่อความเข้ากันได้ ถ้าต้องการใช้ `~/.agents/skills/` ตามตาราง ให้ติดตั้งด้วย `bunx skills` หรือคัดลอกเอง Codex อ่านทั้งสองที่ จึงควรเก็บไว้ชุดเดียว ไม่อย่างนั้นจะมี skill ชื่อเดียวกันสองรายการ

  sandbox ของ Codex ไม่มีเครือข่ายเป็นค่าเริ่มต้น จึงจะขออนุมัติเมื่อสคริปต์ค้นเอกสารหรือเรียก LINE API ถ้าต้องการอนุญาตตลอด ให้เพิ่มใน `~/.codex/config.toml`:

  ```toml
  [sandbox_workspace_write]
  network_access = true
  ```

- **GitHub Copilot CLI**: หลัง clone ให้รัน `copilot skill add LINE-skill/skills/line-dev` ถ้าเพิ่มระหว่างเซสชัน ให้โหลดด้วย `/skills reload` คำสั่งนี้แค่ลงทะเบียนตำแหน่ง จึงต้องเก็บโฟลเดอร์ที่ clone ไว้ ถ้าวางใน `.github/skills/` ของ repo แล้ว commit Copilot cloud agent ก็จะใช้ด้วย
- **Gemini CLI**: ค่าเริ่มต้นติดตั้งในขอบเขตผู้ใช้ เพิ่ม `--scope workspace` เพื่อติดตั้งเฉพาะโปรเจกต์ปัจจุบัน

  ```bash
  gemini skills install https://github.com/Scorpio-meow/LINE-skill.git --path skills/line-dev
  ```

- **Kiro**: ในแผง Kiro ไปที่ **Agent Steering & Skills** → **+** → **Import a skill** → **GitHub** ใส่ URL `https://github.com/Scorpio-meow/LINE-skill/tree/main/skills/line-dev` หลังนำเข้าแล้วให้ตรวจว่ามี `scripts/` และ `references/` (เอกสารไม่ได้บอกว่าจะรวมโฟลเดอร์ย่อยมาด้วยหรือไม่) ถ้าไม่มี ให้ติดตั้งแบบแมนนวล

## แอป Claude (เว็บ/เดสก์ท็อป)

1. เปิดการรันโค้ด: แผน Free, Pro, Max และ Ultra ไปที่ **Settings > Capabilities** แล้วเปิด "Code execution and file creation" (หน้าจอแบบใหม่ใช้ชื่อ "Create and edit files") ส่วนแผน Team และ Enterprise เจ้าของ (owner) องค์กรต้องไปที่ **Organization settings > Plugins & skills** แท็บ **Policy** แล้วตรวจว่าเปิดทั้งการรันโค้ดและ "Skills" แล้ว
2. clone หรือดาวน์โหลด repo แล้วบีบอัดเฉพาะโฟลเดอร์ `line-dev` เป็น `line-dev.zip` โดยชั้นบนสุดของ ZIP ต้องเป็น `line-dev/` ส่วน "Download ZIP" ของ GitHub จะได้ทั้ง repo ซึ่งอัปโหลดตรง ๆ ไม่ได้
   - macOS/Linux: ในโฟลเดอร์ `LINE-skill/skills` ให้รัน `zip -r ../../line-dev.zip line-dev -x '*.DS_Store'`
   - Windows: ใน File Explorer คลิกขวาที่โฟลเดอร์ `skills\line-dev` → "Compress to ZIP file" (บน Windows 10 คือ "Send to → Compressed (zipped) folder")
3. ที่แถบด้านข้าง กด **Plugins** → **Add** → **Upload plugin** แล้วอัปโหลด ZIP ถ้าแถบด้านข้างยังเป็น **Customize** ให้ไปที่ **Customize > Skills** แล้วกด **+** → **Create skill** → **Upload a skill**

- skill ที่อัปโหลดใช้ได้เฉพาะบัญชีของคุณ เจ้าขององค์กรจัดสรร (provision) ให้ทั้งองค์กรได้
- การค้นเอกสารทางการมักใช้ได้ตามปกติ: ถ้าเชื่อมต่อ `raw.githubusercontent.com` ไม่ได้ `line_docs.py` จะใช้ `github.com` แทน
- `api.line.me` ที่ `line_api.py` ต้องใช้ถูกบล็อกเป็นค่าเริ่มต้น สำหรับแผน Team และ Enterprise เจ้าขององค์กรเพิ่มโดเมนที่อนุญาตได้ที่ Capabilities ในการตั้งค่าองค์กร ถ้าต้องการเรียก LINE API แนะนำให้ใช้ Claude Code หรือเครื่องมือลักษณะเดียวกันบนเครื่องของคุณเอง
- ถ้าหน้าจอเปลี่ยนไป ให้ยึดตาม[คู่มือทางการ](https://support.claude.com/en/articles/12512180-using-skills-in-claude)

## ChatGPT

เปิดให้ผู้ใช้ที่มีสิทธิ์ในแผน Business, Enterprise, Healthcare และ Edu ส่วนจะอัปโหลดได้หรือไม่ขึ้นอยู่กับการตั้งค่าเวิร์กสเปซ ([คู่มือทางการ](https://help.openai.com/en/articles/20001066-skills-in-chatgpt))

1. เตรียม `line-dev.zip` ตามวิธีในหัวข้อก่อนหน้า
2. ที่แถบด้านข้าง ไปที่ **Plugins** → แท็บ **Skills** กด **Add** → **Upload from your computer** แล้วอัปโหลด ZIP
3. ในแชท พิมพ์ `@` แล้วเลือก `line-dev` หรือปล่อยให้ ChatGPT ตัดสินใจเอง

skill ของ ChatGPT และ Codex ไม่ซิงก์กัน ต้องติดตั้งแยกกัน ถ้าต้องการเรียก LINE API แนะนำให้ใช้ Codex หรือเครื่องมือลักษณะเดียวกันบนเครื่องของคุณเอง

## Agensi

ใน[หน้า skill บน Agensi](https://agensi.io/skills/line-dev) (ฟรี) กด "Copy prompt to install" แล้ววางพรอมต์ให้ผู้ช่วย AI ของคุณ ผู้ช่วยจะเชื่อมต่อกับ Agensi และติดตั้ง skill ให้ หลังจากนั้นทุกครั้งที่ใช้จะโหลดเวอร์ชันล่าสุดบน Agensi ส่วนการอัปเดตใน repo นี้จะขึ้นที่นั่นเมื่อ Agensi อนุมัติแล้ว

Agensi ไม่บันทึก skill ลงในเครื่องของคุณ และ[ข้อกำหนดการใช้งาน](https://agensi.io/terms)ก็ไม่อนุญาตให้บันทึกไว้ เมื่อต้องใช้สคริปต์ ผู้ช่วย AI จะดึงจาก Agensi แล้วส่งให้ Python ทางอินพุตมาตรฐาน (stdin) ในโหมดนี้ส่ง JSON ทาง pipe ด้วย `-` ไม่ได้ ต้องใช้ไฟล์หรือใส่ในอาร์กิวเมนต์ ถ้าเรียก LINE API บ่อย แนะนำให้ติดตั้งด้วยวิธีข้างต้นแทน

## การอัปเดตและการลบ

| วิธีติดตั้ง | อัปเดต | ลบ |
|---|---|---|
| `bunx skills` | `bunx skills update line-dev` | `bunx skills remove -g line-dev` (ถ้าติดตั้งไว้ในโปรเจกต์ ไม่ต้องใส่ `-g`) |
| `gh skill` | `gh skill update` | ลบโฟลเดอร์ `line-dev` |
| Codex (`$skill-installer`) | ลบแล้วติดตั้งใหม่ (ถ้ามีโฟลเดอร์อยู่แล้ว ตัวติดตั้งจะหยุดทำงาน) | ลบโฟลเดอร์ `~/.codex/skills/line-dev` |
| Copilot CLI (`copilot skill add`) | รัน `git pull` ในโฟลเดอร์ `LINE-skill` และรัน `/skills reload` ในเซสชันที่เปิดอยู่ | `copilot skill remove` ตามด้วยพาธของโฟลเดอร์ `line-dev` (ไฟล์ยังอยู่) |
| Gemini CLI | ลบแล้วติดตั้งใหม่ | `gemini skills uninstall line-dev` |
| Kiro | ลบแล้วนำเข้าอีกครั้ง | ลบ `line-dev` จาก `~/.kiro/skills/` หรือ `.kiro/skills/` (เอกสารไม่ได้ระบุ อนุมานจากตำแหน่งที่นำเข้า) |
| คัดลอกเอง | รัน `git pull` ในโฟลเดอร์ `LINE-skill` แล้วคัดลอกอีกครั้ง | ลบโฟลเดอร์ `line-dev` |
| แอป Claude, ChatGPT | ลบแล้วอัปโหลด ZIP ใหม่ | ลบในหน้า Skills |
| Agensi | ใช้เวอร์ชันล่าสุดเสมอ | ไม่มีอะไรบันทึกไว้ในเครื่อง |

## เอกสารทางการของแต่ละเครื่องมือ

ถ้าพาธหรือหน้าจอเปลี่ยนไป ให้ยึดตามเอกสารทางการ: [Claude Code](https://code.claude.com/docs/en/skills) · [แอป Claude](https://support.claude.com/en/articles/12512180-using-skills-in-claude) · [ChatGPT](https://help.openai.com/en/articles/20001066-skills-in-chatgpt) · [OpenAI Codex](https://learn.chatgpt.com/docs/build-skills) · [GitHub Copilot](https://docs.github.com/en/copilot/how-tos/copilot-cli/customize-copilot/add-skills) · [VS Code](https://code.visualstudio.com/docs/agent-customization/agent-skills) · [Grok Build](https://docs.grok.com/build/agents-window/skills) · [Gemini CLI](https://geminicli.com/docs/cli/skills/) · [Google Antigravity](https://antigravity.google/docs/skills) · [Devin Desktop](https://docs.devin.ai/desktop/devin-local/customizations) · [OpenCode](https://opencode.ai/docs/skills) · [Cline](https://docs.cline.bot/customization/skills) · [Kiro](https://kiro.dev/docs/skills/) · [JetBrains Junie](https://junie.jetbrains.com/docs/agent-skills.html) · [Roo Code](https://roocodeinc.github.io/Roo-Code/features/skills/) · [skills](https://github.com/vercel-labs/skills) · [gh skill](https://cli.github.com/manual/gh_skill_install)
