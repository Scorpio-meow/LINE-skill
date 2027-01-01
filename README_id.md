# LINE-skill

[繁體中文](README.md) | [English](README_en.md) | [日本語](README_ja.md) | [ไทย](README_th.md) | **Bahasa Indonesia** | [한국어](README_ko.md)

Agent Skill untuk asisten coding AI: **`line-dev`**. Skill ini membuat Claude, Codex, GitHub Copilot, Cursor, Gemini CLI, dan alat sejenis lebih andal saat membangun, men-debug, dan mengoperasikan platform LINE: webhook Messaging API, pesan reply/push dan kuota pesan, Flex Message, rich menu, bot obrolan grup, LIFF, LINE MINI App, LINE Login, penargetan audiens, dan statistik pesan. Bisa dipakai di alat apa pun yang mendukung format terbuka [Agent Skills](https://agentskills.io).

- **Spesifikasi dicek langsung**: angka, batasan, dan harga dicari saat itu juga di [sumber markdown](https://github.com/line/line-developers-docs-source) resmi LINE (yang secara eksplisit mengizinkan penggunaan oleh alat AI) dan ditautkan ke [developers.line.biz](https://developers.line.biz/). Skill ini hanya membawa indeks dan skrip pencarian, bukan salinan dokumentasi.
- **Jebakan dari pengalaman nyata**: misalnya, verifikasi tanda tangan harus memakai raw body, reply token hanya sekali pakai, push ke grup dihitung per anggota, dan narrowcast bisa membalas 202 tetapi tidak sampai ke siapa pun. Setiap entri memuat gejala, penyebab, solusi, dan halaman resmi.
- **Mengoperasikan LINE API**: operasi tulis secara default hanya dry-run dan baru dijalankan dengan `--yes`.

> Proyek ini bukan proyek resmi LY Corporation. LINE adalah merek dagang LY Corporation.

## Mulai cepat

Pasang dengan [`skills`](https://github.com/vercel-labs/skills), yang mendeteksi alat AI di komputer Anda dan menaruh skill di folder yang sesuai:

```bash
bunx skills add Scorpio-meow/LINE-skill --skill line-dev -g
```

- Tidak punya [Bun](https://bun.sh): ganti `bunx` dengan `npx` (perlu Node.js 22.20 ke atas).
- Hanya untuk proyek saat ini: hapus `-g`.
- Hanya untuk alat tertentu: tambahkan `-a`, misalnya `-a claude-code -a codex`; nilainya ada di [panduan pemasangan](INSTALL_id.md#folder-skill-per-alat).

Setelah terpasang, skill aktif saat Anda bertanya tentang pengembangan LINE, misalnya:

> Berapa lama reply token bot LINE berlaku sebelum kedaluwarsa?

Jika skill termuat, jawabannya menyertakan tautan ke developers.line.biz. Saat skrip pertama kali dijalankan, sebagian besar alat meminta Anda mengizinkan perintah atau akses jaringan.

Untuk pemasangan manual, aplikasi Claude, ChatGPT, Agensi, serta memperbarui atau menghapus, lihat [panduan pemasangan](INSTALL_id.md).

## Penggunaan skrip

Skill menjalankan skrip ini sendiri; Anda juga bisa memakainya langsung. Membutuhkan Python 3.8 atau lebih baru tanpa paket tambahan (di Windows, gunakan `python` atau `py -3`).

```bash
cd skills/line-dev/scripts

# Cari dokumentasi resmi (di-cache sehari; pencarian teks penuh memerlukan git)
python3 line_docs.py search "loading animation"
python3 line_docs.py section "Send push message"
python3 line_docs.py page messaging-api/pricing --grep count

# Operasikan Messaging API (token juga bisa dibaca dari .env lewat --env-file)
export LINE_CHANNEL_ACCESS_TOKEN=...
python3 line_api.py quota                                         # kuota dan pemakaian bulan ini
python3 line_api.py push --to Uxxxx --text "tes"                  # dry-run: hanya menampilkan apa yang akan dikirim
python3 line_api.py push --to Uxxxx --text "tes" --yes            # benar-benar mengirim
python3 line_api.py richmenu-deploy menu.json menu.png --default  # dry-run: terbitkan rich menu

# Uji webhook
export LINE_CHANNEL_SECRET=...
python3 webhook_tools.py selftest http://localhost:3000/webhook
python3 webhook_tools.py simulate http://localhost:3000/webhook postback --source group
```

`selftest` mengirim empat permintaan (Verify di Console dengan `events` kosong, tanda tangan yang benar, tanda tangan yang salah, dan tanpa tanda tangan) lalu mengecek apakah ada respons yang melewati batas waktu 2 detik LINE. Untuk perintah lain, lihat `-h` tiap skrip.

## Keamanan

- Operasi tulis seperti mengirim pesan, mengatur webhook, menerbitkan atau menghapus rich menu, dan keluar dari grup hanya dry-run tanpa `--yes`: skrip memvalidasi dulu, lalu mencetak permintaan lengkap, penerima, jumlah anggota grup, dan sisa kuota bulan ini.
- Pesan yang dikirim menyertakan `X-Line-Retry-Key`, jadi percobaan ulang setelah timeout tidak mengirim pesan ganda.
- Token dan secret hanya dibaca dari variabel lingkungan atau `.env` dan tidak pernah dicetak.
- `line_api.py` hanya terhubung ke `api.line.me` dan `api-data.line.me`, `line_docs.py` hanya ke GitHub, dan `webhook_tools.py` hanya ke URL yang Anda berikan, dengan mengirim tanda tangan tetapi tidak pernah secret.
- Skrip berjalan di komputer Anda (atau di lingkungan eksekusi alat AI); Anda bisa membaca `SKILL.md` dan `scripts/` sebelum memasang.

## Hasil pengujian

10 skenario dijalankan dengan Claude Sonnet 5.6 dan dinilai secara blind oleh Claude Opus 5.6 (2027-01, versi 1.4). Pengujian tanpa skill tetap boleh mencari sendiri dokumentasi resmi secara online.

| Skenario | Dengan skill | Tanpa skill |
|---|---|---|
| Debug webhook 401 | 8/8 | 6/8 |
| Mencari spesifikasi bot grup | 11/11 | 10/11 |
| Menerbitkan rich menu | 10/10 | 9/10 |
| Autentikasi pengguna LIFF | 10/10 | 8/10 |
| Versi lama LIFF SDK yang diblokir | 10/10 | 10/10 |
| Menurunkan rich menu bertab | 15/15 | 15/15 |
| Narrowcast yang tidak diterima siapa pun | 10/10 | 10/10 |
| Bot yang menyimpan dan merangkum obrolan grup | 15/15 | 14/15 |
| Code review bot grup, pesan layanan MINI App | 20/20 | 20/20 |
| Total | 109/109 | 102/109 |

Waktunya hampir sama; pengujian dengan skill memakai token 17% lebih banyak.

**Uji pemicu**: 10 prompt yang seharusnya memuat skill ini dan 10 prompt mirip yang tidak seharusnya, semuanya dinilai benar (Claude Opus 5.6, tanpa skill lain selain bawaan).

Prompt dan kriteria penilaiannya ada di [`evals/`](evals).

## Struktur proyek

```
skills/line-dev/
├── SKILL.md              # Instruksi utama (berbahasa Inggris, untuk AI)
├── references/
│   ├── doc-map.md        # Indeks dokumentasi resmi
│   └── gotchas/          # Jebakan, satu file untuk tiap 8 topik; AI hanya membaca yang diperlukan
└── scripts/
    ├── line_docs.py      # Cari dokumentasi resmi
    ├── line_api.py       # Operasikan Messaging API
    └── webhook_tools.py  # Hitung tanda tangan, simulasikan event, uji webhook
evals/                    # Prompt evaluasi dan kriteria penilaian
.github/                  # Dokumen komunitas dan templat issue/PR
```

## Berkontribusi

Laporan spesifikasi LINE yang usang, jebakan baru, dan perbaikan skrip atau dokumentasi sangat diterima; lihat [panduan kontribusi](.github/CONTRIBUTING_id.md) dan [Kode Etik](.github/i18n/CODE_OF_CONDUCT_id.md). Laporkan celah keamanan secara privat sesuai [kebijakan keamanan](.github/SECURITY_id.md), jangan lewat issue publik.

Lainnya: [Bantuan](.github/SUPPORT_id.md) · [Pernyataan aksesibilitas](.github/ACCESSIBILITY_id.md) · [Changelog](CHANGELOG.md) (bahasa Tionghoa Tradisional)

## Lisensi

[MIT](LICENSE)
