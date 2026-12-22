# Arah desain BelajarPas

Arah: playful dan segar untuk siswa SMA dan mahasiswa. Bahasa visualnya alat tulis dan buku catatan versi dingin: kertas biru es, outline navy, stiker, dan garis putus-putus seperti buku tulis.

**Dial: ENERGY 2 / RHYTHM 2 / MOTION 2**

- ENERGY 2: ramah dan hidup, tapi tidak sekeras portofolio agensi.
- RHYTHM 2: ritme halaman konsisten dengan beberapa patahan (hero asimetris, band masalah, manfaat tidak seukuran, langkah bernomor menggantung, band CTA).
- MOTION 2: tekan stiker saat hover, transisi antar layar kuis, entrance halus di hero. Semua gerak dimatikan kalau `prefers-reduced-motion`.

**Palet dan alasannya**

Tiga warna pilihan pemilik produk, dengan peran yang jelas:

- Navy `#101D49`: semua teks, outline stiker, bayangan offset, dan tombol utama. Teks putih di atasnya sekitar 16:1, jadi tombol utama selalu aman.
- Glacier blue `#82B0DB`: warna panel, chip, tint, dan isian bar. Latar halaman memakai versi yang dicampur putih (`#E9F2FB`) supaya teks navy di atasnya kontras tinggi; putih di atas glacier blue memang gagal AA, jadi glacier blue tidak pernah dipakai sebagai dasar teks terang.
- Lemon `#F7EB4F`: aksen saja, yaitu band CTA, chip highlight langkah, progress bar, dan titik loading, selalu dipasangkan dengan teks atau border navy. Navy di atas lemon sekitar 13,6:1.

Warna turunan: `#1F4E7A` (glacier gelap) untuk tautan, kicker, focus ring, dan status sukses; tint muda `#DCEAF7`, `#FCF6D5`, `#E3E8F2` untuk latar panel. Semua pasangan teks diverifikasi terhadap WCAG AA memakai script kontras.

**Tipografi dan alasannya**

- Baloo 2 untuk heading: sans-serif bulat yang hangat, ujung hurufnya membulat mengikuti motif stiker di tombol dan chip, jadi identitas playful-nya tetap kuat tanpa serif.
- Plus Jakarta Sans untuk body: karya desainer Indonesia untuk produk Indonesia, dan tetap terbaca enak di layar kecil. Hierarki antara heading dan body dijaga lewat kontras ketebalan (800 vs 400-500), bukan beda keluarga huruf.

**Motif identitas**

1. Outline stiker: border navy 2px plus bayangan offset solid yang "tertindih" saat ditekan. Dipakai di tombol utama, chip gaya belajar, dan badge hasil.
2. Garis putus-putus seperti buku tulis pada langkah cara kerja.

**Keputusan yang sengaja tidak diambil**

- Tanpa foto stok, tanpa ilustrasi generik, tanpa testimoni: belum ada data nyata, jadi tidak ada yang dipamerkan.
- Tanpa FAQ: belum ada pertanyaan pengguna nyata untuk dijawab.
- Tanpa mode gelap: satu tema biru dijaga konsisten; halamannya pendek dan kontekstualnya "kertas".

**Aksesibilitas**

Kontras semua pasangan teks diverifikasi terhadap WCAG AA, semua kontrol bisa dioperasikan pakai keyboard (Tab, Enter, Escape-free karena tanpa modal), focus ring 3px terlihat di tema, target sentuh minimal 44px, error formulir ditulis sebagai teks bukan cuma warna.
