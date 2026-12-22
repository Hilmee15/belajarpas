# BelajarPas, Kuis Gaya Belajar (demo tugas praktik)

Aplikasi kuis sederhana: pengguna menjawab 8 pertanyaan, mengisi nama dan email, lalu mendapat hasil gaya belajar (visual, auditori, atau kinestetik) beserta tips singkat. Dibuat untuk tugas praktik rekrutmen AI Product & Web Developer. Produknya fiktif; isian nama dan email tidak disimpan di mana pun (tanpa backend, tanpa database).

**Halaman**

- `/` : landing page (Bagian 3B)
- `/kuis/` : aplikasi kuis (Bagian 3A)

**Coba di lokal**

```bash
python -m http.server 8000
# buka http://localhost:8000
```

Tidak ada build step, tidak ada dependensi. HTML, CSS, dan JavaScript polos, jadi bisa di-hosting di mana saja (dipakai di sini: GitHub Pages).

**Struktur**

```
index.html          landing page
kuis/index.html     aplikasi kuis (intro, 8 soal, formulir, hasil)
assets/style.css    design system: token warna, tombol, landing
assets/quiz.css     layar kuis, formulir, hasil
assets/quiz.js      data 8 soal, logika penilaian, validasi formulir
assets/track.js     helper event tracking
DESIGN.md           arah desain dan alasannya
```

**Peta event tracking (Bagian 2)**

`assets/track.js` menyiapkan fungsi `track(event, params)` yang meneruskan ke `dataLayer` dan ke `fbq('track', ...)` begitu tim iklan memasang base code Meta Pixel. Penempatan eventnya:

| Event | Dipicu saat | Kenapa |
|---|---|---|
| PageView | Halaman mana pun dibuka (otomatis dari Pixel) | Baseline trafik |
| ViewContent | Tombol "Mulai kuis" ditekan | Memisahkan pengunjung yang benar-benar mulai kuis |
| Lead | Formulir nama + email tervalidasi dan disubmit | Momen penangkapan kontak, titik optimasi iklan |
| CompleteRegistration | Halaman hasil tampil | Menandai pengguna yang menyelesaikan seluruh alur |

Lead sengaja dikirim setelah validasi lolos, bukan saat tombol diklik, supaya event tidak menghitung klik kosong.

**Catatan desain**

Latar biru es muda, teks dan tombol navy, aksen lemon. Heading pakai Baloo 2 (sans-serif bulat yang mengikuti motif stiker), body pakai Plus Jakarta Sans (huruf karya desainer Indonesia untuk produk Indonesia). Detail lengkap dan alasannya ada di [DESIGN.md](DESIGN.md).
