# Panduan pemasangan

[繁體中文](INSTALL.md) | [English](INSTALL_en.md) | [日本語](INSTALL_ja.md) | [ไทย](INSTALL_th.md) | **Bahasa Indonesia** | [한국어](INSTALL_ko.md)

Membutuhkan **Python 3.8 atau lebih baru** (skrip hanya memakai pustaka standar; tidak perlu memasang paket). Mencari dokumentasi resmi memerlukan akses ke `raw.githubusercontent.com` atau `github.com`; mengoperasikan LINE API secara langsung memerlukan akses ke `api.line.me`.

## Folder skill per alat

Pemasangan manual berarti menyalin folder `line-dev` ke folder skill yang dibaca alat tersebut, sehingga `SKILL.md` berada di `<folder skill>/line-dev/SKILL.md`. Folder pribadi berlaku untuk semua proyek di komputer ini; folder proyek berada di bawah root proyek dan bisa di-commit agar dipakai bersama tim.

| Alat | Nilai `-a` | Folder pribadi | Folder proyek | Panggil manual |
|---|---|---|---|---|
| Claude Code | `claude-code` | `~/.claude/skills/` | `.claude/skills/` | `/line-dev` |
| OpenAI Codex (CLI, ekstensi IDE, aplikasi desktop ChatGPT) | `codex` | `~/.agents/skills/` | `.agents/skills/` | `/skills` atau `$line-dev` |
| GitHub Copilot (VS Code, Copilot CLI, JetBrains) | `github-copilot` | `~/.copilot/skills/` | `.github/skills/` | `/line-dev` |
| Cursor | `cursor` | `~/.cursor/skills/` | `.cursor/skills/` | Ketik `/` di chat Agent lalu pilih |
| Gemini CLI | `gemini-cli` | `~/.gemini/skills/` | `.gemini/skills/` | `/skills list` untuk mengecek apakah sudah termuat |
| Google Antigravity | `antigravity` | `~/.gemini/config/skills/` | `.agents/skills/` | — |
| Devin Desktop (sebelumnya Windsurf) | `devin` | `~/.config/devin/skills/` | `.devin/skills/` | `@line-dev` |
| OpenCode | `opencode` | `~/.config/opencode/skills/` | `.opencode/skills/` | — |
| Cline | `cline` | `~/.cline/skills/` | `.cline/skills/` | `/line-dev` |
| Kiro | `kiro-cli` | `~/.kiro/skills/` | `.kiro/skills/` | Ketik `/` lalu pilih |
| JetBrains Junie | `junie` | `~/.junie/skills/` | `.junie/skills/` | `/line-dev` atau `$line-dev` |
| Roo Code | `roo` | `~/.roo/skills/` | `.roo/skills/` | — |

Di Windows, `~` adalah folder pengguna (`%USERPROFILE%`). Semua alat otomatis memakai skill saat percakapan relevan; kolom "Panggil manual" hanya menunjukkan cara memintanya secara eksplisit.

- Codex, Copilot, Cursor, Gemini CLI, OpenCode, Devin Desktop, Junie, dan Roo Code juga membaca `~/.agents/skills/`, jadi jika Anda memakai beberapa alat, cukup taruh satu salinan di sana untuk dipakai bersama. Claude Code hanya membaca `~/.claude/skills/`.
- `bunx skills` menaruh skill di `.agents/skills/` bersama (dengan `-g`: `~/.agents/skills/`) lalu membuat tautan untuk alat lain. Jika setelah itu alat tidak mendeteksinya, pasang secara manual ke folder di tabel seperti cara di bawah.
- Alat yang tidak ada di tabel (Amp, Goose, Kilo Code, Trae, Qwen Code, dll.) juga bisa dipasang dengan `bunx skills`; nilai `-a`-nya ada di [README skills](https://github.com/vercel-labs/skills).
- Devin Desktop juga masih membaca `~/.codeium/windsurf/skills/` dan `.windsurf/skills/` dari era Windsurf.

## Pemasangan manual

Contoh di bawah menyalin ke `~/.agents/skills/`; untuk alat lain, ubah `TARGET` ke path di tabel.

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

Jika alat tidak mendeteksi skill baru, mulai ulang alat tersebut sekali.

## Cara pemasangan lain

- **GitHub CLI** (2.90 atau lebih baru; `gh skill` saat ini masih public preview): nilai `--agent` sama dengan `-a` di tabel.

  ```bash
  gh skill install Scorpio-meow/LINE-skill line-dev --agent claude-code --scope user
  ```

- **OpenAI Codex**: di Codex, ketik

  ```text
  $skill-installer install https://github.com/Scorpio-meow/LINE-skill/tree/main/skills/line-dev
  ```

  Installer menaruhnya di `~/.codex/skills/line-dev` (`$CODEX_HOME/skills/` jika Anda mengatur `CODEX_HOME`), bukan di `~/.agents/skills/` seperti di tabel. Codex membaca keduanya, tetapi `~/.codex/skills/` adalah lokasi lama yang dipertahankan demi kompatibilitas; untuk memakai `~/.agents/skills/`, pasang dengan `bunx skills` atau salin manual. Jangan simpan salinan di keduanya, karena dua skill dengan nama yang sama akan muncul di menu.

  Secara default Codex menjalankan perintah di sandbox tanpa akses jaringan, sehingga akan meminta persetujuan Anda saat skrip mencari dokumentasi atau memanggil LINE API. Untuk selalu mengizinkan, tambahkan ini ke `~/.codex/config.toml`:

  ```toml
  [sandbox_workspace_write]
  network_access = true
  ```

- **GitHub Copilot CLI**: setelah clone, jalankan `copilot skill add LINE-skill/skills/line-dev`; jika ditambahkan di tengah sesi, muat dengan `/skills reload`. Menambahkan folder hanya mendaftarkan lokasinya tanpa menyalin, jadi jangan hapus folder hasil clone. Jika ditaruh di `.github/skills/` dalam repo lalu di-commit, Copilot cloud agent juga akan memakainya.
- **Gemini CLI**: secara default dipasang di cakupan pengguna; tambahkan `--scope workspace` untuk memasang hanya di proyek saat ini.

  ```bash
  gemini skills install https://github.com/Scorpio-meow/LINE-skill.git --path skills/line-dev
  ```

- **Kiro**: di panel Kiro, buka **Agent Steering & Skills** → **+** → **Import a skill** → **GitHub**; URL harus menunjuk ke subfolder tempat skill berada: `https://github.com/Scorpio-meow/LINE-skill/tree/main/skills/line-dev`. Dokumentasi Kiro tidak menyebut apakah impor ikut membawa subfolder, jadi setelah mengimpor, pastikan folder skill berisi `scripts/` dan `references/`; jika tidak, salin seluruh folder `line-dev` secara manual.
- **Devin Desktop**: kelola skill dari **⋯** → **Skills** di kanan atas panel Cascade.
- **Cline**: skill baru aktif secara default; aktifkan atau nonaktifkan di tab **Skills** di bagian bawah panel Cline.

## Aplikasi Claude (web/desktop)

1. Aktifkan eksekusi kode: untuk paket Pro dan Max, buka **Settings > Capabilities** lalu aktifkan "Code execution and file creation"; untuk paket Team dan Enterprise, pemilik organisasi mengaktifkan "Code execution and file creation" dan "Skills" di pengaturan organisasi.
2. Buat `line-dev.zip` sendiri. Tingkat teratas ZIP harus folder `line-dev/`; "Download ZIP" dari GitHub berisi seluruh repo (tingkat teratas `LINE-skill-main/`) sehingga tidak bisa langsung diunggah, jadi ekstrak dulu atau clone repo, lalu kompres folder `line-dev` saja.
   - macOS/Linux: di folder `LINE-skill/skills`, jalankan `zip -r ../../line-dev.zip line-dev -x '*.DS_Store'`.
   - Windows: di File Explorer, klik kanan folder `skills\line-dev` → "Compress to ZIP file" (di Windows 10: "Send to → Compressed (zipped) folder").
3. Buka **Customize > Skills**, klik **+** → **Create skill** → **Upload a skill**, lalu unggah ZIP. Jika antarmuka Anda menampilkan **Settings > Capabilities**, klik **Upload skill** di bagian Skills.

Skill yang diunggah hanya bisa dipakai oleh akun Anda; agar bisa dipakai seluruh organisasi, pemilik organisasi harus menyediakannya (provisioning). Lingkungan eksekusi kode aplikasi biasanya hanya mengizinkan manajer paket, `github.com`, dan beberapa domain lain: jika `line_docs.py` tidak bisa menjangkau `raw.githubusercontent.com`, skrip ini otomatis mengambil dokumentasi yang sama dari `github.com`; `api.line.me` yang dibutuhkan `line_api.py` diblokir secara default, dan pada paket Team dan Enterprise pemilik organisasi bisa menambahkan domain yang diizinkan di Capabilities pada pengaturan organisasi. Untuk mengoperasikan LINE API secara langsung, sebaiknya gunakan Claude Code atau alat serupa di komputer Anda sendiri. Jika antarmukanya berubah, ikuti [panduan resmi](https://support.claude.com/en/articles/12512180-using-skills-in-claude).

## ChatGPT

Menurut [artikel bantuan resmi](https://help.openai.com/en/articles/20001066-skills-in-chatgpt), skill di ChatGPT saat ini tersedia untuk pengguna yang memenuhi syarat di paket Business, Enterprise, Healthcare, dan Edu, dan boleh tidaknya mengunggah ditentukan oleh pengaturan workspace.

1. Siapkan `line-dev.zip` seperti dijelaskan di bagian sebelumnya.
2. Di sidebar, buka **Plugins** → tab **Skills**, klik **Create** → **Upload from your computer**, lalu unggah ZIP.
3. Di chat, ketik `@` lalu pilih `line-dev`, atau biarkan ChatGPT memutuskan sendiri.

Saat ini skill ChatGPT dan Codex tidak tersinkron, jadi pasang secara terpisah jika Anda memakai Codex. Untuk mengoperasikan LINE API secara langsung, sebaiknya gunakan Codex atau alat serupa di komputer Anda sendiri.

## Agensi

Skill ini juga tersedia gratis di [Agensi](https://agensi.io/skills/line-dev). Di halaman skill, klik "Copy prompt to install", lalu tempel prompt yang tersalin ke asisten AI Anda; asisten akan terhubung ke Agensi dan memasang skill-nya. Asisten yang sudah terhubung ke konektor Agensi memuat versi terbaru dari Agensi setiap kali dipakai.

Agensi tidak menyimpan skill di komputer Anda, dan [ketentuan layanannya](https://agensi.io/terms) juga tidak mengizinkan menyimpannya, jadi skrip di `scripts/` untuk mencari dokumentasi, mengoperasikan API, dan menguji webhook tidak ada di komputer Anda. Dalam hal ini skill meminta asisten AI mengambil skrip dari Agensi dan memberikannya ke Python lewat input standar (stdin) tanpa menyimpannya; dengan cara ini JSON tidak bisa dikirim lewat stdin dengan `-`, jadi berikan file atau tulis JSON langsung di argumen. Jika Anda sering mengoperasikan LINE API secara langsung, sebaiknya pasang dengan salah satu cara di atas.

Pembaruan di repo ini baru muncul di Agensi setelah disetujui Agensi, jadi konten terbaru selalu ada di repo ini.

## Memperbarui dan menghapus

| Cara pemasangan | Memperbarui | Menghapus |
|---|---|---|
| `bunx skills` | `bunx skills update line-dev` | `bunx skills remove line-dev` |
| `gh skill` | `gh skill update` | Hapus folder `line-dev` |
| Codex (`$skill-installer`) | Hapus folder `~/.codex/skills/line-dev`, lalu pasang lagi (installer berhenti jika folder sudah ada) | Hapus folder `~/.codex/skills/line-dev` |
| Copilot CLI (`copilot skill add`) | Jalankan `git pull` di folder `LINE-skill`; jika sesi sedang berjalan, jalankan juga `/skills reload` | `copilot skill remove` dengan path folder `line-dev` (hanya membatalkan pendaftaran; file tetap ada) |
| Gemini CLI | Hapus lalu pasang ulang | `gemini skills uninstall line-dev` |
| Kiro | Hapus `line-dev` dari folder skill, lalu impor lagi | Hapus `line-dev` dari folder skill |
| Salin manual | Jalankan `git pull` di folder `LINE-skill`, lalu salin lagi | Hapus folder `line-dev` |
| Aplikasi Claude, ChatGPT | Hapus yang lama lalu unggah ZIP baru | Hapus di halaman Skills |
| Agensi | Tidak perlu apa-apa: versi terbaru dimuat dari Agensi setiap kali dipakai | Tidak ada yang disimpan di komputer Anda, jadi tidak perlu dihapus |

Dokumentasi Kiro tidak menjelaskan cara memperbarui atau menghapus; skill yang diimpor disalin ke folder skill (`~/.kiro/skills/` atau `.kiro/skills/`), jadi tabel ini memakai cara menghapus folder tersebut.

## Dokumentasi resmi tiap alat

Jika path atau antarmuka berubah, ikuti dokumentasi resmi: [Claude Code](https://code.claude.com/docs/en/skills) · [Aplikasi Claude](https://support.claude.com/en/articles/12512180-using-skills-in-claude) · [ChatGPT](https://help.openai.com/en/articles/20001066-skills-in-chatgpt) · [OpenAI Codex](https://learn.chatgpt.com/docs/build-skills) · [GitHub Copilot](https://docs.github.com/en/copilot/how-tos/copilot-cli/customize-copilot/add-skills) · [VS Code](https://code.visualstudio.com/docs/agent-customization/agent-skills) · [Cursor](https://cursor.com/docs/skills) · [Gemini CLI](https://geminicli.com/docs/cli/skills/) · [Google Antigravity](https://antigravity.google/docs/skills) · [Devin Desktop](https://docs.devin.ai/desktop/cascade/skills) · [OpenCode](https://opencode.ai/docs/skills) · [Cline](https://docs.cline.bot/customization/skills) · [Kiro](https://kiro.dev/docs/skills/) · [JetBrains Junie](https://junie.jetbrains.com/docs/agent-skills.html) · [Roo Code](https://roocodeinc.github.io/Roo-Code/features/skills/) · [skills](https://github.com/vercel-labs/skills) · [gh skill](https://cli.github.com/manual/gh_skill_install)
