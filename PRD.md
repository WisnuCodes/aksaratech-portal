# Aksara Tech Portal · Spesifikasi produk

## Tujuan

Portal publik membantu calon klien memilih layanan, menghitung anggaran, dan menyusun kebutuhan proyek untuk dibahas melalui WhatsApp. Pengunjung dapat menggunakan situs tanpa akun.

## Alur pengguna

1. Tinjau contoh desain di portofolio dan simpan preferensi jika diperlukan.
2. Bandingkan paket berdasarkan fitur, biaya, serta waktu pengerjaan.
3. Pilih layanan tambahan dan periksa estimasi biaya, uang muka, serta pelunasan.
4. Isi formulir kebutuhan, periksa ringkasan, dan setujui ketentuan layanan.
5. Buka draf WhatsApp. Pengguna dapat mengedit, mengirim, atau membatalkan pesan di WhatsApp.

Tim mengonfirmasi ruang lingkup, pembayaran, revisi, dan serah terima secara langsung dengan klien. Membuka draf tidak membuktikan bahwa pesan sudah terkirim.

## Batas penyimpanan dan integrasi

- Situs menggunakan React dan Vite dengan hasil build statis untuk Vercel atau Apache.
- Draf formulir dan preferensi pengguna disimpan di browser perangkat tersebut. Pengguna dapat mengatur ulang formulir.
- Portal tidak membuat salinan pesanan, melakukan sinkronisasi ke spreadsheet, atau memerlukan kredensial pengelola.
- Estimasi biaya dan waktu dihitung di perangkat pengguna. Tombol WhatsApp membuka draf berisi rincian yang telah ditinjau.

## Kriteria penerimaan

- Hasil build hanya mencakup halaman publik, halaman informasi kesalahan, dan halaman offline.
- Rute yang tidak dikenal menampilkan halaman 404. Parameter URL lama tidak mengubah pengaturan perangkat atau mengimpor data.
- Pengunjung dapat memuat ulang formulir, melanjutkan draf, dan meninjau pesan WhatsApp tanpa permintaan jaringan ke layanan internal.
- Perbandingan paket, simulasi, portofolio, dan pencetakan ringkasan tetap tersedia.

Spesifikasi terdahulu tersedia dalam [arsip v1.0.0](https://github.com/WisnuCodes/aksaratech-portal/blob/v1.0.0/PRD.md).
