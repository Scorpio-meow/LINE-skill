# Panduan pemasangan

[繁體中文](INSTALL.md) | [English](INSTALL_en.md) | [日本語](INSTALL_ja.md) | [ไทย](INSTALL_th.md) | **Bahasa Indonesia** | [한국어](INSTALL_ko.md)

Membutuhkan **Python 3.8 atau lebih baru**; tidak perlu memasang paket. Mencari dokumentasi resmi memerlukan akses ke `raw.githubusercontent.com` atau `github.com`, dan mengoperasikan LINE API memerlukan `api.line.me`.

## Folder skill per alat

Folder pribadi berlaku untuk semua proyek di komputer ini; folder proyek berada di bawah root proyek dan bisa di-commit untuk dibagikan ke tim. Setelah terpasang, `SKILL.md` seharusnya berada di `<folder skill>/line-dev/SKILL.md`.

| Alat | Nilai `-a` | Folder pribadi | Folder proyek | Panggil manual |
|---|---|---|---|---|
| Claude Code | `claude-code` | `~/.claude/skills/` | `.claude/skills/` | `/line-dev` |
| OpenAI Codex (CLI, ekstensi IDE, aplikasi desktop ChatGPT) | `codex` | `~/.agents/skills/` | `.agents/skills/` | `/skills` atau `$line-dev` |
| GitHub Copilot (VS Code, Copilot CLI, JetBrains) | `github-copilot` | `~/.copilot/skills/` | `.github/skills/` | `/line-dev` |
| Grok Build (sebelumnya Cursor) | `cursor` | `~/.cursor/skills/` | `.cursor/skills/` | Ketik `/` di chat Agent lalu pilih |
| Gemini CLI | `gemini-cli` | `~/.gemini/skills/` | `.gemini/skills/` | `/skills list` untuk mengecek apakah sudah termuat |
| Google Antigravity | `antigravity` | `~/.gemini/config/skills/` | `.agents/skills/` | `/line-dev` |
| Devin Desktop (sebelumnya Windsurf) | `devin` | `~/.config/devin/skills/` | `.devin/skills/` | `/line-dev` |
| OpenCode | `opencode` | `~/.config/opencode/skills/` | `.opencode/skills/` | — |
| Cline | `cline` | `~/.cline/skills/` | `.cline/skills/` | `/line-dev` |
| Kiro | `kiro-cli` | `~/.kiro/skills/` | `.kiro/skills/` | Ketik `/` lalu pilih |
| JetBrains Junie | `junie` | `~/.junie/skills/` | `.junie/skills/` | `/line-dev` atau `$line-dev` |
| Roo Code | `roo` | `~/.roo/skills/` | `.roo/skills/` | — |

Di Windows, `~` adalah folder pengguna Anda (`%USERPROFILE%`); pengecualiannya Devin, yang folder pribadinya `%APPDATA%\devin\skills\`. Alat memakai skill secara otomatis saat percakapan membutuhkannya; "Panggil manual" adalah cara memintanya secara eksplisit.

- Antigravity (App dan CLI), Codex, Copilot, Gemini CLI, Grok Build, Kiro CLI (3.7.1 ke atas), OpenCode, Devin Desktop, Junie, dan Roo Code juga membaca `~/.agents/skills/`, jadi satu salinan di sana cukup untuk semuanya. Claude Code hanya membaca `~/.claude/skills/`.
- `bunx skills` menaruh skill di `.agents/skills/` bersama (`~/.agents/skills/` dengan `-g`) dan membuat tautan untuk alat lain. Jika suatu alat tidak mendeteksinya, pasang secara manual ke folder di tabel.
- Alat yang tidak ada di tabel (Amp, Goose, Kilo Code, Trae, Qwen Code, dll.) juga bisa dipasang dengan `bunx skills`; lihat [README skills](https://github.com/vercel-labs/skills) untuk nilai `-a`-nya.
- Devin Desktop juga membaca `.windsurf/skills/` dari era Windsurf; kelola skill dari **Customize** → **Skills** di sidebar agent.
- UI terminal Grok Build membaca `~/.grok/skills/`, `~/.agents/skills/`, dan `.grok/skills/` di proyek, bukan `.cursor/skills/`.
- Cline mengaktifkan skill baru secara default; aktifkan atau nonaktifkan di tab **Skills** di bagian bawah panelnya.

## Pemasangan manual

Contoh ini memakai `~/.agents/skills/`; untuk alat lain, ubah `TARGET` ke path di tabel.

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

Jika alat tidak mendeteksinya, mulai ulang alat tersebut.

## Cara pemasangan lain

- **GitHub CLI** (2.90 atau lebih baru; `gh skill` saat ini masih public preview): nilai `--agent` sama dengan `-a` di tabel.

  ```bash
  gh skill install Scorpio-meow/LINE-skill line-dev --agent claude-code --scope user
  ```

- **OpenAI Codex**: di Codex, ketik

  ```text
  $skill-installer install https://github.com/Scorpio-meow/LINE-skill/tree/main/skills/line-dev
  ```

  Installer menaruhnya di `~/.codex/skills/line-dev` (`$CODEX_HOME/skills/` jika Anda mengatur `CODEX_HOME`), lokasi lama yang dipertahankan demi kompatibilitas. Untuk memakai `~/.agents/skills/` dari tabel, pasang dengan `bunx skills` atau salin manual. Codex membaca keduanya, jadi simpan satu salinan saja; jika tidak, muncul dua skill dengan nama yang sama.

  Sandbox Codex secara default tanpa akses jaringan, sehingga Codex meminta persetujuan Anda saat skrip mencari dokumentasi atau memanggil LINE API. Untuk selalu mengizinkannya, tambahkan ini ke `~/.codex/config.toml`:

  ```toml
  [sandbox_workspace_write]
  network_access = true
  ```

- **GitHub Copilot CLI**: setelah clone, jalankan `copilot skill add LINE-skill/skills/line-dev`; jika ditambahkan di tengah sesi, muat dengan `/skills reload`. Perintah ini hanya mendaftarkan lokasinya, jadi jangan hapus folder hasil clone. Commit ke `.github/skills/` di repo agar Copilot cloud agent juga memakainya.
- **Gemini CLI**: secara default dipasang di cakupan pengguna; tambahkan `--scope workspace` untuk memasang hanya di proyek saat ini.

  ```bash
  gemini skills install https://github.com/Scorpio-meow/LINE-skill.git --path skills/line-dev
  ```

- **Kiro**: di panel Kiro, buka **Agent Steering & Skills** → **+** → **Import a skill** → **GitHub**, dengan URL `https://github.com/Scorpio-meow/LINE-skill/tree/main/skills/line-dev`. Setelah mengimpor, pastikan `scripts/` dan `references/` ada (dokumentasi tidak menyebut apakah subfolder ikut terbawa); jika tidak, pasang secara manual.

## Aplikasi Claude (web/desktop)

1. Aktifkan eksekusi kode: untuk paket Free, Pro, Max, dan Ultra, buka **Settings > Capabilities** lalu aktifkan "Code execution and file creation" ("Create and edit files" di tampilan baru); untuk paket Team dan Enterprise, pemilik organisasi membuka **Organization settings > Plugins & skills**, tab **Policy**, lalu memastikan eksekusi kode dan "Skills" sama-sama aktif.
2. Clone atau unduh repo, lalu kompres folder `line-dev` saja menjadi `line-dev.zip`, dengan `line-dev/` di tingkat teratas ZIP. "Download ZIP" dari GitHub berisi seluruh repo dan tidak bisa langsung diunggah.
   - macOS/Linux: di folder `LINE-skill/skills`, jalankan `zip -r ../../line-dev.zip line-dev -x '*.DS_Store'`.
   - Windows: di File Explorer, klik kanan folder `skills\line-dev` → "Compress to ZIP file" (di Windows 10, "Send to → Compressed (zipped) folder").
3. Di sidebar, klik **Plugins** → **Add** → **Upload plugin**, lalu unggah ZIP; jika sidebar Anda masih menampilkan **Customize**, buka **Customize > Skills** dan klik **+** → **Create skill** → **Upload a skill**.

- Skill yang diunggah hanya tersedia untuk akun Anda; pemilik organisasi bisa menyediakannya (provisioning) untuk seluruh organisasi.
- Mencari dokumentasi resmi biasanya berjalan: jika `raw.githubusercontent.com` tidak bisa dijangkau, `line_docs.py` memakai `github.com`.
- `api.line.me`, yang dibutuhkan `line_api.py`, diblokir secara default; pada paket Team dan Enterprise, pemilik organisasi bisa menambahkan domain yang diizinkan di Capabilities pada pengaturan organisasi. Untuk mengoperasikan LINE API, sebaiknya gunakan Claude Code atau alat serupa di komputer Anda sendiri.
- Jika antarmukanya berubah, ikuti [panduan resmi](https://support.claude.com/en/articles/12512180-using-skills-in-claude).

## ChatGPT

Tersedia untuk pengguna yang memenuhi syarat di paket Business, Enterprise, Healthcare, dan Edu; pengaturan workspace menentukan boleh tidaknya mengunggah ([artikel bantuan resmi](https://help.openai.com/en/articles/20001066-skills-in-chatgpt)).

1. Siapkan `line-dev.zip` seperti dijelaskan di bagian sebelumnya.
2. Di sidebar, buka **Plugins** → tab **Skills**, klik **Add** → **Upload from your computer**, lalu unggah ZIP.
3. Di chat, ketik `@` lalu pilih `line-dev`, atau biarkan ChatGPT memutuskan sendiri.

Skill ChatGPT dan Codex tidak tersinkron, jadi pasang di masing-masing. Untuk mengoperasikan LINE API, sebaiknya gunakan Codex atau alat serupa di komputer Anda sendiri.

## Agensi

Di [halaman skill di Agensi](https://agensi.io/skills/line-dev) (gratis), klik "Copy prompt to install" lalu tempel prompt-nya ke asisten AI Anda; asisten akan terhubung ke Agensi dan memasang skill. Setelah itu, setiap pemakaian memuat versi terbaru di Agensi; pembaruan repo ini muncul di sana setelah disetujui Agensi.

Agensi tidak menyimpan skill di komputer Anda, dan [ketentuannya](https://agensi.io/terms) tidak mengizinkan menyimpannya. Saat skrip diperlukan, asisten AI mengambilnya dari Agensi dan memberikannya ke Python lewat input standar (stdin); dalam mode ini JSON tidak bisa dialirkan dengan `-`, jadi gunakan file atau argumen langsung. Jika Anda sering mengoperasikan LINE API, pasang dengan salah satu cara di atas.

## Memperbarui dan menghapus

| Cara pemasangan | Memperbarui | Menghapus |
|---|---|---|
| `bunx skills` | `bunx skills update line-dev` | `bunx skills remove -g line-dev` (tanpa `-g` jika dipasang di proyek) |
| `gh skill` | `gh skill update` | Hapus folder `line-dev` |
| Codex (`$skill-installer`) | Hapus, lalu pasang lagi (installer berhenti jika folder sudah ada) | Hapus folder `~/.codex/skills/line-dev` |
| Copilot CLI (`copilot skill add`) | Jalankan `git pull` di folder `LINE-skill`, plus `/skills reload` di sesi yang sedang berjalan | `copilot skill remove` dengan path folder `line-dev` (file tetap ada) |
| Gemini CLI | Hapus lalu pasang ulang | `gemini skills uninstall line-dev` |
| Kiro | Hapus, lalu impor lagi | Hapus `line-dev` dari `~/.kiro/skills/` atau `.kiro/skills/` (tidak didokumentasikan; disimpulkan dari tujuan impor) |
| Salin manual | Jalankan `git pull` di folder `LINE-skill`, lalu salin lagi | Hapus folder `line-dev` |
| Aplikasi Claude, ChatGPT | Hapus, lalu unggah ZIP baru | Hapus di halaman Skills |
| Agensi | Selalu memakai versi terbaru | Tidak ada yang disimpan di komputer Anda |

## Dokumentasi resmi tiap alat

Jika path atau antarmuka berubah, dokumentasi resmi yang berlaku: [Claude Code](https://code.claude.com/docs/en/skills) · [Aplikasi Claude](https://support.claude.com/en/articles/12512180-using-skills-in-claude) · [ChatGPT](https://help.openai.com/en/articles/20001066-skills-in-chatgpt) · [OpenAI Codex](https://learn.chatgpt.com/docs/build-skills) · [GitHub Copilot](https://docs.github.com/en/copilot/how-tos/copilot-cli/customize-copilot/add-skills) · [VS Code](https://code.visualstudio.com/docs/agent-customization/agent-skills) · [Grok Build](https://docs.grok.com/build/agents-window/skills) · [Gemini CLI](https://geminicli.com/docs/cli/skills/) · [Google Antigravity](https://antigravity.google/docs/skills) · [Devin Desktop](https://docs.devin.ai/desktop/devin-local/customizations) · [OpenCode](https://opencode.ai/docs/skills) · [Cline](https://docs.cline.bot/customization/skills) · [Kiro](https://kiro.dev/docs/skills/) · [JetBrains Junie](https://junie.jetbrains.com/docs/agent-skills.html) · [Roo Code](https://roocodeinc.github.io/Roo-Code/features/skills/) · [skills](https://github.com/vercel-labs/skills) · [gh skill](https://cli.github.com/manual/gh_skill_install)
