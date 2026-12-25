# Pernyataan aksesibilitas

[繁體中文](/.github/ACCESSIBILITY.md) | [English](/.github/ACCESSIBILITY_en.md) | [日本語](/.github/ACCESSIBILITY_ja.md) | [ไทย](/.github/ACCESSIBILITY_th.md) | **Bahasa Indonesia** | [한국어](/.github/ACCESSIBILITY_ko.md)

Kami ingin pengembang yang memakai pembaca layar, pembesar layar, keyboard atau input suara, atau yang bekerja dalam berbagai bahasa, bisa memakai skill ini dan ikut berkontribusi.

## Cakupan

Proyek ini tidak memiliki halaman web atau antarmuka grafis. Isinya adalah:

- Dokumen Markdown: README dan panduan pemasangan dalam enam bahasa, `SKILL.md`, `references/`
- Tiga skrip Python untuk baris perintah
- Materi uji yang dipakai untuk pengembangan

Alat AI dan terminal yang Anda pakai juga memengaruhi tingkat aksesibilitasnya.

## Yang didukung

- Skrip menghasilkan teks biasa dan tidak bergantung pada warna, kontrol kursor, atau animasi; semuanya bisa dilakukan dengan keyboard.
- Skrip mengatur standard output ke UTF-8 untuk mengurangi karakter rusak saat konsol Windows menampilkan teks bahasa Tionghoa, Jepang, Thai, dan Korea.
- Dokumen dibagi per bagian dengan judul Markdown, sehingga Anda bisa melompat ke bagian yang diperlukan dengan navigasi judul di pembaca layar.
- Saat membantu Anda mengembangkan bot LINE, skill akan mengingatkan agar pesan seperti Flex Message diberi `altText`: teks ini muncul di notifikasi, daftar chat, dan pratinjau kutipan.

## Lingkungan yang didukung

- macOS, Linux, Windows (PowerShell, Windows Terminal), dengan Python 3.8 atau lebih baru.
- Terminal yang bisa menampilkan UTF-8.
- Dokumen bisa dibaca di situs GitHub, penampil Markdown, atau editor teks biasa.

## Keterbatasan yang diketahui

- Tabel "Folder skill per alat" di [panduan pemasangan](/INSTALL_id.md) terdiri dari 5 kolom dan 12 baris, sehingga sulit dibaca dengan pembaca layar atau di layar sempit.
- Bagian "Struktur proyek" di README menggambar pohon direktori dengan karakter garis (`├──`, `└──`), yang mungkin dibacakan satu per satu oleh pembaca layar.
- `SKILL.md`, `references/`, serta pesan dan bantuan `-h` skrip hanya dalam bahasa Inggris.
- Dokumen dalam bahasa lain adalah terjemahan; jika berbeda, [versi bahasa Tionghoa Tradisional](/README.md) yang berlaku.
- Antarmuka Claude, ChatGPT, Codex, dan alat lainnya disediakan vendor masing-masing dan di luar kendali proyek ini.
- Kami belum melakukan pengujian sistematis dengan pembaca layar.

## Melaporkan hambatan

[Buka issue "Accessibility barrier" (hambatan aksesibilitas)](https://github.com/Scorpio-meow/LINE-skill/issues/new?template=accessibility.yml), lalu jelaskan di mana Anda mengalaminya, teknologi bantu dan lingkungan yang Anda pakai, serta kesulitan yang Anda hadapi. Jika tidak nyaman melaporkannya secara publik, Anda bisa mengirim email ke yao921024@gmail.com. Proyek ini dikelola oleh satu orang, jadi tidak ada batas waktu respons yang pasti, tetapi setiap laporan akan dibaca.

Saran tentang pengingat aksesibilitas lain yang sebaiknya diberikan skill saat membangun bot LINE juga diterima.

Terakhir diperbarui: 2026-12-26
