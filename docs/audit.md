# Audit delapan halaman publik

Pada 21 Desember 2026, Lighthouse 13.9.1 menguji build produksi lokal di Chrome dengan simulasi perangkat seluler. Beranda diuji ulang setelah perubahan animasi pembuka. Angka ini berasal dari satu pengukuran per halaman dan dapat berubah sesuai perangkat, jaringan, dan server.

| Halaman | Performa | Aksesibilitas | SEO | LCP (detik) | CLS |
| --- | ---: | ---: | ---: | ---: | ---: |
| `/` | 99 | 100 | 100 | 2,1 | 0 |
| `/paket` | 97 | 100 | 100 | 2,3 | 0 |
| `/pesan` | 98 | 100 | 100 | 2,3 | 0 |
| `/faq` | 98 | 100 | 100 | 2,3 | 0,069 |
| `/tentang` | 98 | 100 | 100 | 2,3 | 0,073 |
| `/alur-sop` | 97 | 100 | 100 | 2,3 | 0,073 |
| `/eksklusi-server` | 98 | 100 | 100 | 2,3 | 0,073 |
| `/ketentuan` | 97 | 100 | 100 | 2,2 | 0,073 |

LCP mengukur waktu hingga elemen konten terbesar tampil. CLS mengukur pergeseran tata letak yang tidak terduga. Skor aksesibilitas hanya mencakup pemeriksaan otomatis Lighthouse.

## Pemeriksaan di Chrome

- Pengujian mencakup 129 lebar layar, termasuk rentang 320–3440 piksel dan satu piksel di kedua sisi breakpoint CSS. Dengan variasi ukuran teks dan orientasi, totalnya 172 konfigurasi per halaman. Dalam 1.376 pemeriksaan, lebar gulir dokumen dan navbar tidak melebihi area tampilan lebih dari satu piksel. Pemeriksaan ini tidak mendeteksi semua kemungkinan teks terpotong di dalam komponen.
- Pengujian keyboard mencakup tautan lewati navigasi, menu Bantuan, pengaturan ukuran teks, dan perpindahan fokus pada formulir. Ukuran teks tetap tersimpan setelah pemuatan ulang.
- Saat modul halaman sengaja diperlambat, kerangka halaman muncul selama pemuatan dan hilang setelah konten siap.
- Setelah kunjungan daring dan aktivasi service worker, menghentikan server lokal memunculkan halaman offline saat navigasi. Tombol coba lagi memuat situs setelah server kembali tersedia.
- Transisi logo diperiksa pada layar 1366 × 768 dan 390 × 844. Tab melewati animasi dan memfokuskan tautan lewati navigasi. Preferensi pengurangan gerakan menonaktifkan animasi pembuka.

Untuk mengulang audit, jalankan `npm run build` dan `npm run preview`. Buka setiap rute di Chrome dan gunakan Lighthouse dalam mode navigasi seluler dengan kategori Performance, Accessibility, dan SEO.
