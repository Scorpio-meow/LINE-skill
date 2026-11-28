# LINE-skill

[繁體中文](README.md) | [English](README_en.md) | [日本語](README_ja.md) | [ไทย](README_th.md) | **Bahasa Indonesia** | [한국어](README_ko.md)

Agent Skill untuk asisten coding AI: **`line-dev`**. Skill ini membuat Claude, Codex, GitHub Copilot, Cursor, Gemini CLI, dan alat sejenis lebih andal saat membangun, men-debug, dan mengoperasikan platform LINE — webhook Messaging API, pesan reply/push dan kuota pesan, Flex Message, rich menu, bot obrolan grup, LIFF, dan LINE Login. Skill ini memakai format terbuka [Agent Skills](https://agentskills.io) (satu folder beserta satu file `SKILL.md`), jadi bisa dipakai di alat apa pun yang mendukung format ini.

- **Spesifikasi selalu dicek langsung ke dokumentasi resmi**: skill ini tidak menyertakan salinan dokumentasi, hanya indeks "topik → URL resmi" dan skrip pencarian. Setiap kali angka, batasan, atau harga diperlukan, AI langsung mencarinya di markdown mentah resmi di GitHub (sumber yang disinkronkan ke developers.line.biz) dan mencantumkan halaman developers.line.biz sebagai rujukan.
- **Daftar jebakan dari pengalaman nyata**: verifikasi tanda tangan harus memakai raw body, webhook harus dibalas dalam sekitar 2 detik, reply token hanya sekali pakai dan cepat kedaluwarsa, push ke grup dihitung per anggota, akun yang belum terverifikasi tidak bisa mengambil daftar anggota grup, cara menulis dan meng-escape mention textV2, batas ukuran dan URI Flex, batas gambar dan urutan prioritas rich menu, kedaluwarsa ID token LIFF dan verifikasi di sisi server, userId yang berbeda antar-provider… Setiap poin ditulis dalam format "gejala → penyebab → solusi → halaman resmi".
- **Operasikan LINE API secara langsung**: tersedia skrip yang hanya memakai pustaka standar Python. Operasi tulis secara default hanya dry-run dan baru benar-benar dijalankan setelah Anda mengonfirmasi dengan menambahkan `--yes`; token/secret hanya dibaca dari variabel lingkungan atau `.env` dan tidak pernah dicetak.

> Proyek ini bukan proyek resmi LY Corporation. LINE adalah merek dagang LY Corporation.

## Mulai cepat

Pasang dengan satu baris perintah [`skills`](https://github.com/vercel-labs/skills); perintah ini mendeteksi alat AI di komputer Anda dan menaruh skill di folder yang sesuai:

```bash
bunx skills add Scorpio-meow/LINE-skill --skill line-dev -g
```

- `-g` memasang ke direktori home (bisa dipakai di semua proyek); hapus `-g` untuk memasang hanya di proyek saat ini.
- Untuk memasang hanya ke alat tertentu, tambahkan `-a`, misalnya `-a claude-code -a codex`; nilai untuk setiap alat ada di [tabel di panduan pemasangan](INSTALL_id.md#folder-skill-per-alat).
- Tidak punya [Bun](https://bun.sh)? Ganti `bunx` dengan `npx`.

Setelah terpasang, skill otomatis aktif saat Anda bertanya tentang pengembangan LINE, misalnya:

> Berapa lama reply token bot LINE berlaku sebelum kedaluwarsa?

Jika skill termuat, jawabannya akan mengecek dokumentasi resmi terlebih dahulu dan menyertakan tautan developers.line.biz. Saat skrip pertama kali dijalankan, sebagian besar alat akan meminta izin Anda untuk menjalankan perintah atau mengakses jaringan.

## Pemasangan

Untuk alat lain, pemasangan manual, aplikasi Claude, ChatGPT, Agensi, serta cara memperbarui dan menghapus, lihat [panduan pemasangan](INSTALL_id.md).

## Penggunaan skrip

Skill memanggil skrip-skrip ini sendiri; Anda juga bisa menjalankannya langsung. Membutuhkan Python 3.8 atau lebih baru tanpa paket tambahan (di Windows, gunakan `python` atau `py -3`).

```bash
# Cari dokumentasi resmi (diambil langsung, di-cache sehari; pencarian teks penuh jika git tersedia)
python3 skills/line-dev/scripts/line_docs.py search "loading animation"
python3 skills/line-dev/scripts/line_docs.py section "Send push message"
python3 skills/line-dev/scripts/line_docs.py page messaging-api/pricing --grep count

# Messaging API: simpan token di variabel lingkungan, atau arahkan --env-file ke .env proyek Anda
export LINE_CHANNEL_ACCESS_TOKEN=...
python3 skills/line-dev/scripts/line_api.py info                     # info bot
python3 skills/line-dev/scripts/line_api.py quota                    # kuota dan pemakaian bulan ini
python3 skills/line-dev/scripts/line_api.py validate push card.json  # validasi format pesan tanpa mengirim
python3 skills/line-dev/scripts/line_api.py push --to Uxxxx --text "tes"        # dry-run: hanya menampilkan apa yang akan dikirim
python3 skills/line-dev/scripts/line_api.py push --to Uxxxx --text "tes" --yes  # benar-benar mengirim
python3 skills/line-dev/scripts/line_api.py richmenu-validate menu.json --image menu.png
python3 skills/line-dev/scripts/line_api.py richmenu-deploy menu.json menu.png --default        # dry-run
python3 skills/line-dev/scripts/line_api.py webhook-test

# Debug webhook: simpan secret di variabel lingkungan
export LINE_CHANNEL_SECRET=...
python3 skills/line-dev/scripts/webhook_tools.py selftest http://localhost:3000/webhook
python3 skills/line-dev/scripts/webhook_tools.py simulate http://localhost:3000/webhook postback --source group
python3 skills/line-dev/scripts/webhook_tools.py sample memberJoined
```

`selftest` mengirim empat permintaan secara berurutan — Verify di Console (`events` kosong), event dengan tanda tangan yang benar, tanda tangan yang salah, dan tanpa tanda tangan — serta mengecek apakah ada respons yang melewati batas waktu 2 detik LINE.

## Struktur proyek

```
skills/line-dev/
├── SKILL.md                      # Instruksi utama (untuk AI, berbahasa Inggris)
├── references/
│   ├── doc-map.md                # Indeks dokumentasi resmi: aturan URL, daftar halaman, anchor API reference, OpenAPI, halaman status, pengumuman penghentian
│   └── gotchas/                  # Jebakan dari pengalaman nyata dan pola desain, satu file per topik; AI hanya membaca yang diperlukan
│       ├── webhooks-and-hosting.md
│       ├── messaging.md
│       ├── groups-and-mentions.md
│       ├── rich-menus.md
│       ├── liff-and-login.md
│       └── security-and-architecture.md
└── scripts/
    ├── line_docs.py              # Cari dokumentasi resmi secara langsung: pencarian teks penuh, bagian API reference, halaman panduan (dengan URL yang bisa dikutip)
    ├── line_api.py               # CLI Messaging API (dry-run terlebih dahulu)
    └── webhook_tools.py          # Hitung/verifikasi tanda tangan, simulasikan LINE memanggil webhook, selftest sekali jalan
evals/                            # Skenario uji yang dipakai untuk mengembangkan skill ini
.github/                          # Dokumen komunitas (panduan kontribusi, kode etik, kebijakan keamanan, pernyataan aksesibilitas, bantuan) dan templat issue/PR
```

## Keamanan

- Operasi tulis — push/multicast/broadcast, mengatur webhook, menerbitkan/menjadikan default/menghapus rich menu, mengeluarkan bot dari grup — hanya dry-run tanpa `--yes`: memvalidasi dulu, lalu mencetak permintaan lengkap beserta jenis penerima, jumlah anggota grup (push ke grup dihitung per anggota), dan sisa kuota bulan ini.
- Pengiriman pesan otomatis menyertakan `X-Line-Retry-Key`, jadi percobaan ulang setelah timeout tidak mengirim pesan ganda.
- `line_api.py` hanya terhubung ke `api.line.me` dan `api-data.line.me`, `line_docs.py` hanya terhubung ke GitHub untuk mengambil dokumentasi, dan `webhook_tools.py` hanya memanggil URL yang Anda tentukan (mengirim tanda tangan, bukan secret); token/secret tidak pernah muncul di output.
- Skill menjalankan skrip di komputer Anda (atau di lingkungan eksekusi alat AI); Anda bisa membaca `SKILL.md` dan `scripts/` sebelum memasang.

## Sumber dokumentasi resmi

Sumber dokumentasi resmi yang dirujuk skill ini: [LINE Developers](https://developers.line.biz/) dan sumber markdown-nya, [line/line-developers-docs-source](https://github.com/line/line-developers-docs-source) (README-nya secara eksplisit mengizinkan penggunaan oleh alat AI). Dokumentasi resmi terus diperbarui, jadi skill hanya menyimpan indeks, bukan salinan.

## Hasil pengujian

`evals/evals.json` berisi 5 skenario uji yang dipakai untuk mengembangkan skill ini — debug webhook 401, mencari spesifikasi bot grup, menerbitkan rich menu, autentikasi pengguna LIFF, dan code review bot grup — dengan total 49 kriteria penilaian. `evals/files/richmenu/` berisi materi rich menu yang sengaja diberi kesalahan; `fake-env.txt` adalah token palsu yang dibuat secara acak: saat menjalankan skenario 3, salin ke folder kerja dan ganti namanya menjadi `.env` (soal menyebut token ada di `.env`).

Perbandingan terbaru memakai Claude Opus 5.5, setiap skenario dijalankan sekali dengan dan tanpa skill, dinilai secara blind:

| Pengujian | Dengan skill | Tanpa skill |
|---|---|---|
| 5 skenario, 49 kriteria penilaian | 47/49 | 44/49 |
| Setelah skill direvisi untuk dua kriteria yang gagal, skenario 1 dan 5 dijalankan ulang (total kelima skenario) | 49/49 | — |
| Uji pemicu (10 kalimat yang seharusnya memicu skill dan 10 kalimat mirip yang tidak seharusnya, masing-masing 3 kali) | Semuanya dinilai benar | — |

- Dengan skill rata-rata 16% lebih cepat.
- Selisih terbesar ada pada LIFF (peringatan keamanan tentang versi LIFF SDK yang sudah deprecated, dan login ulang hanya saat token kedaluwarsa) dan penerbitan rich menu (tidak menaruh token di baris perintah, konfirmasi sebelum diterbitkan).

## Berkontribusi

Laporan spesifikasi LINE yang sudah usang, jebakan baru, dan perbaikan skrip maupun dokumentasi sangat diterima.

- Alur kerja, prinsip skill, dan cara memeriksa perubahan: [Panduan kontribusi](.github/CONTRIBUTING_id.md)
- [Kode Etik](.github/i18n/CODE_OF_CONDUCT_id.md)
- Laporkan celah keamanan secara privat sesuai [kebijakan keamanan](.github/SECURITY_id.md); jangan membuka issue publik.
- Status aksesibilitas dan keterbatasan yang diketahui: [Pernyataan aksesibilitas](.github/ACCESSIBILITY_id.md)

## Lisensi

[MIT](LICENSE)
