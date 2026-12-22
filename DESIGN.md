# Arah desain BelajarPas

Arah: hangat dan playful untuk siswa SMA dan mahasiswa. Bahasa visualnya alat tulis dan buku catatan: kertas krem, outline tinta, stiker, dan garis putus-putus seperti buku tulis.

**Dial: ENERGY 2 / RHYTHM 2 / MOTION 2**

- ENERGY 2: ramah dan hidup, tapi tidak sekeras portofolio agensi.
- RHYTHM 2: ritme halaman konsisten dengan beberapa patahan (hero asimetris, band masalah, manfaat tidak seukuran, langkah bernomor menggantung, band CTA).
- MOTION 2: tekan stiker saat hover, transisi antar layar kuis, entrance halus di hero. Semua gerak dimatikan kalau `prefers-reduced-motion`.

**Palet dan alasannya**

- Kertas `#FFF6EB` dan tinta cokelat `#38271E`: nuansa kertas buku tulis, jadi identitasnya hangat sejak latar.
- Aksen oranye bakar `#C2410C`: satu warna untuk tombol utama, progress, dan garis bawah coretan. Kontras teks putih di atasnya 5.2:1, aman WCAG AA.
- Hijau tua `#14614B`: warna sekunder untuk elemen auditori dan status sukses, supaya tombol dan badge tidak semua satu warna.

**Tipografi dan alasannya**

- Baloo 2 untuk heading: sans-serif bulat yang hangat, ujung hurufnya membulat mengikuti motif stiker di tombol dan chip, jadi identitas playful-nya tetap kuat tanpa serif.
- Plus Jakarta Sans untuk body: karya desainer Indonesia untuk produk Indonesia, dan tetap terbaca enak di layar kecil. Hierarki antara heading dan body dijaga lewat kontras ketebalan (800 vs 400-500), bukan beda keluarga huruf.

**Motif identitas**

1. Outline stiker: border tinta 2px plus bayangan offset solid yang "tertindih" saat ditekan. Dipakai di tombol utama, chip gaya belajar, dan badge hasil.
2. Garis bawah coretan (SVG squiggle) di kata kunci heading.
3. Garis putus-putus seperti buku tulis pada langkah cara kerja.

**Keputusan yang sengaja tidak diambil**

- Tanpa foto stok, tanpa ilustrasi generik, tanpa testimoni: belum ada data nyata, jadi tidak ada yang dipamerkan.
- Tanpa FAQ: belum ada pertanyaan pengguna nyata untuk dijawab.
- Tanpa mode gelap: satu tema hangat dijaga konsisten; halamannya pendek dan kontekstualnya "kertas".

**Aksesibilitas**

Kontras semua pasangan teks diverifikasi terhadap WCAG AA, semua kontrol bisa dioperasikan pakai keyboard (Tab, Enter, Escape-free karena tanpa modal), focus ring 3px terlihat di tema, target sentuh minimal 44px, error formulir ditulis sebagai teks bukan cuma warna.
