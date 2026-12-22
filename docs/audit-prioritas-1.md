# Audit prioritas 1 · 23 Desember 2026

Audit ini mencakup build produksi lokal portal publik. Pemeriksaan Vercel sebelum pembaruan menemukan HTTPS aktif, pengalihan HTTP 308, kompresi Brotli, dan respons 200 untuk URL yang tidak terdaftar. Konfigurasi baru menghapus pengalihan umum ke beranda agar host dapat menyajikan 404.

## Fungsi bisnis

- Enam paket dan sepuluh layanan tambahan menghasilkan 6.144 kombinasi pilihan satuan. Pengujian memeriksa biaya, batas hari kerja, DP, dan pelunasan terhadap tabel acuan terpisah. Pengujian kuantitas mencakup batas bawah, dua unit, dan batas atas.
- Di Chrome, perbandingan dua dan tiga paket berhasil. Pilihan keempat dinonaktifkan. Simulasi Landing Page dengan dua halaman tambahan menghasilkan Rp270.000, DP Rp135.000, dan pelunasan Rp135.000. Hasil konsisten di ringkasan dan draf WhatsApp.
- Formulir menolak kontak kosong dan persetujuan yang belum lengkap. Draf bertahan setelah muat ulang. Dua dokumen A4 dicetak ke PDF. Pengujian berhenti sebelum pesan dikirim.
- Draf baru tidak memilih fitur database secara otomatis. Pesan memuat tujuan proyek, rincian fitur, anggaran, dan jadwal. Pengunjung diberi tahu bahwa draf tersimpan di browser dan tautan WhatsApp memuat isinya.

## Halaman dan tautan

Chrome headless memeriksa 18 halaman publik pada lebar 320, 390, 768, 1024, 1366, 1920, dan 3440 piksel. Tidak terdeteksi luapan horizontal halaman, kesalahan konsol, atau tautan internal yang putus dalam 78 tujuan unik yang dirender saat halaman dibuka. Enam variasi tautan WhatsApp mengarah ke nomor resmi yang sama. URL unduhan lokal diperiksa terpisah dari tautan jaringan. Pengukuran ini tidak mencakup semua keadaan interaktif atau browser lain.

## Performa

Lighthouse seluler, satu pengukuran lokal per halaman selama audit. Skor aksesibilitas, praktik terbaik, dan SEO masing-masing 100 untuk kelima halaman.

| Halaman | Performa | LCP | CLS | TBT |
| --- | ---: | ---: | ---: | ---: |
| Beranda | 98 | 1,67 dtk | 0 | 104 ms |
| Paket | 98 | 2,35 dtk | 0 | 32 ms |
| Pemesanan | 98 | 2,39 dtk | 0 | 70 ms |
| Simulasi | 97 | 2,43 dtk | 0,073 | 48 ms |
| Portofolio | 98 | 2,26 dtk | 0,073 | 29 ms |

TBT mengukur waktu pemblokiran selama pengujian. INP pengguna nyata belum tersedia. Konfirmasi [Core Web Vitals](https://web.dev/articles/vitals) memerlukan data lapangan. Berkas utama sebelum kompresi berukuran sekitar 362 kB JavaScript, 71 kB CSS, dan 29 kB font lokal. Gambar berbagi sosial tersedia untuk 18 halaman.

## Keamanan dan pemeliharaan

Vite diperbarui dari 8.3.5 ke 8.4.5 setelah [peringatan keamanan server pengembangan](https://github.com/advisories/GHSA-p4f5-76q4-ffq7). Audit npm ulang tidak melaporkan kerentanan yang dikenal. Rute pengelola lama menampilkan halaman tidak ditemukan. Build tidak memuat modul penyimpanan pesanan, integrasi GitHub, atau sinkronisasi spreadsheet lama.

Kebijakan keamanan konten membatasi skrip ke asal situs dan hash skrip bawaan. Bila mengubah skrip di index.html atau public/offline.html, perbarui hash di vercel.json dan public/.htaccess. Aset build berversi dapat disimpan lama. Browser memeriksa ulang service worker.

## Pemeriksaan ulang

Jalankan dari direktori proyek dengan Node.js dan npm.

```sh
npm ci
npm audit
npm test
npm run lint -- src tests
npm run build
npm run preview
```

Tes Node memeriksa harga, durasi, pesan, tautan materi, cakupan rute, gambar sosial, dan hash skrip. Ulangi pemeriksaan Chrome, Lighthouse, dan PDF secara terpisah. Setelah deployment, buka tautan langsung setiap halaman dari sitemap, periksa header aset dan service worker, lalu pastikan URL acak menghasilkan HTTP 404. Jika terjadi regresi, pulihkan deployment publik yang sudah diverifikasi aman dan periksa ulang rute yang dihapus.
