# Panduan kontribusi

[繁體中文](/.github/CONTRIBUTING.md) | [English](/.github/CONTRIBUTING_en.md) | [日本語](/.github/CONTRIBUTING_ja.md) | [ไทย](/.github/CONTRIBUTING_th.md) | **Bahasa Indonesia** | [한국어](/.github/CONTRIBUTING_ko.md)

Terima kasih sudah mau membantu! Baca dulu [Kode Etik](/.github/i18n/CODE_OF_CONDUCT_id.md). Issue dan PR boleh dalam bahasa apa pun yang tersedia untuk README; balasan mungkin dalam bahasa Tionghoa Tradisional atau Inggris.

> Proyek ini bukan proyek resmi LY Corporation. Laporkan masalah pada platform LINE itu sendiri (aplikasi LINE, Messaging API, LIFF, LINE Login) ke LINE.

## Yang bisa Anda bantu

| Yang ingin Anda lakukan | Caranya |
|---|---|
| Pertanyaan tentang pemasangan atau penggunaan, ide yang ingin didiskusikan | Tanyakan di [Discussions](https://github.com/Scorpio-meow/LINE-skill/discussions) |
| Spesifikasi LINE berubah, tautan rusak | Buka issue "Outdated LINE info or broken link" (info LINE usang atau tautan rusak) dengan sumber resminya |
| Menemukan jebakan yang belum dibahas skill | Buka issue "Feature request or new gotcha" (permintaan fitur atau jebakan baru), atau langsung kirim PR untuk menambahkannya ke `references/gotchas/` |
| Skrip error, atau AI sudah mengikuti skill tetapi tetap salah | Buka issue "Bug report" (laporan bug) |
| Dokumentasi sulit dipahami, terjemahan keliru, masalah aksesibilitas | Buka issue yang sesuai, atau langsung kirim PR |
| Celah keamanan | **Jangan buka issue**; laporkan secara privat sesuai [SECURITY.md](/.github/SECURITY_id.md) |

Untuk perubahan yang lebih besar (perintah skrip baru, mengubah alur di `SKILL.md`, menambah file jebakan baru), buka issue untuk berdiskusi terlebih dahulu.

## Mengubah skill

Baca dulu [`SKILL.md`](/skills/line-dev/SKILL.md). PR ditinjau berdasarkan poin-poin berikut:

1. **Tidak ada salinan dokumentasi resmi**: spesifikasi selalu dicek langsung di [LINE Developers](https://developers.line.biz/). Jika perlu mengutip, tulis URL-nya atau nama bagian yang bisa ditemukan `line_docs.py`, jangan menempelkan potongan panjang ke repo.
2. **Entri jebakan punya format tetap**: gejala atau aturan → penyebab → solusi, diikuti `Re-check:` dengan halaman resminya (path relatif terhadap `https://developers.line.biz/en/`). Tandai angka yang bisa berubah dengan "(at the time of writing)", dan perbarui tahun dan bulan verifikasi di bagian atas file.
3. **`SKILL.md` ditulis untuk dibaca AI**: dalam bahasa Inggris, singkat dan tepat; detail ditaruh di `references/`, satu file per topik.
4. **Skrip hanya memakai pustaka standar Python 3.8+**.
5. **Penanganan token dan secret tidak boleh dilonggarkan**: hanya dibaca dari variabel lingkungan atau `--env-file`, tidak pernah dicetak atau ditulis ke file; `line_api.py` hanya terhubung ke `api.line.me` dan `api-data.line.me`, `line_docs.py` hanya terhubung ke GitHub, dan `webhook_tools.py` hanya memanggil URL yang diberikan pengguna serta hanya mengirim tanda tangan.
6. **Operasi tulis secara default hanya dry-run**: tanpa `--yes`, tidak ada yang benar-benar dikirim atau diubah. Ini juga berlaku untuk perintah baru, yang juga dicantumkan di Safety tiers dalam `SKILL.md`.

## Lingkungan pengembangan

```bash
git clone https://github.com/Scorpio-meow/LINE-skill.git
cd LINE-skill
```

Agar alat AI Anda membaca versi yang sedang Anda ubah, hapus `line-dev` yang sudah terpasang, lalu buat tautan. Contohnya untuk Claude Code; folder alat lain ada di [panduan pemasangan](/INSTALL_id.md#folder-skill-per-alat):

macOS/Linux:

```bash
ln -s "$PWD/skills/line-dev" ~/.claude/skills/line-dev
```

Windows PowerShell (junction tidak memerlukan hak administrator):

```powershell
New-Item -ItemType Junction -Path "$HOME\.claude\skills\line-dev" -Target "$PWD\skills\line-dev"
```

## Memeriksa perubahan

Saat ini belum ada pengujian otomatis, jadi setidaknya jalankan perintah berikut (di Windows, gunakan `python` atau `py -3`):

```bash
# Ketiga skrip bisa dijalankan
python3 skills/line-dev/scripts/line_api.py -h
python3 skills/line-dev/scripts/line_docs.py -h
python3 skills/line-dev/scripts/webhook_tools.py -h

# Operasi yang tidak memerlukan token
python3 skills/line-dev/scripts/webhook_tools.py sample text
python3 skills/line-dev/scripts/line_docs.py section "Send push message"
```

- **Kompatibel dengan Python 3.8**: jangan memakai sintaks atau fungsi yang ditambahkan di 3.9 atau lebih baru (misalnya anotasi tipe `list[str]`, `str.removeprefix`, `match`). Jika punya [uv](https://docs.astral.sh/uv/), Anda bisa menjalankannya dengan 3.8: `uv run --no-project --python 3.8 python skills/line-dev/scripts/line_api.py -h`.
- **Mengubah fitur terkait webhook**: jalankan `webhook_tools.py selftest <url>` terhadap webhook lokal Anda.
- **Mengubah perintah tulis di `line_api.py`**: pastikan tanpa `--yes` perintah hanya mencetak permintaan. Untuk benar-benar mengirim, gunakan channel uji Anda sendiri.
- **Mengubah `SKILL.md` atau jebakan (gotchas)**: jalankan prompt yang relevan di [`evals/`](/evals) sekali sebelum dan sekali sesudah perubahan, lalu tulis jumlah kriteria yang lulus di PR. Menempelkan prompt ke alat AI lalu menilai secara manual juga boleh. Jika menambahkan topik besar, prompt baru juga diterima.
  - `evals.json` berisi 5 prompt (kriteria di `expectations`); 4 lainnya masing-masing punya folder sendiri (kriteria di `graders/`).
  - `files/richmenu/` adalah materi rich menu yang sengaja diberi kesalahan. Untuk prompt 3, salin token palsu buatan acaknya, `fake-env.txt`, ke folder kerja dan ganti namanya menjadi `.env`.
  - Jika Anda mengubah deskripsi skill, gunakan `trigger-queries.json` untuk memastikan skill hanya dimuat saat seharusnya.

## Dokumentasi dan terjemahan

- Bahasa Tionghoa Tradisional adalah versi utama. Jika Anda mengubah isinya, perbarui juga bahasa lainnya; untuk bahasa yang tidak Anda kuasai, catat di PR dan pengelola akan melengkapinya.
- Catat perubahan yang penting di blok `[Unreleased]` pada [`CHANGELOG.md`](/CHANGELOG.md), mengikuti format [Keep a Changelog](https://keepachangelog.com/id/1.1.0/).
- Jika Anda mengubah isi skill (termasuk `scripts/` dan `references/`), naikkan `metadata.version` di `SKILL.md` (misalnya 1.0 → 1.1); `CHANGELOG.md` dan Agensi memakai nomor yang sama.

## Mengirim PR

- Satu PR untuk satu hal.
- Gunakan format [Conventional Commits](https://www.conventionalcommits.org/id/v1.0.0/) untuk pesan commit, dan tambahkan scope `line-dev` saat mengubah skill itu sendiri, misalnya `fix(line-dev): 擋下 line_docs.py 的路徑穿越` atau `docs: 更新評測結果`. Deskripsinya boleh ditulis dalam bahasa apa pun.
- **Jangan pernah meng-commit token, secret, userId, atau groupId sungguhan.** Selalu gunakan nilai palsu yang dibuat secara acak di contoh dan materi uji.
- Isi templat PR dengan apa yang Anda ubah dan bagaimana Anda mengujinya.

## Lisensi

Kontribusi yang Anda kirim akan dirilis di bawah [lisensi MIT](/LICENSE) proyek ini.
