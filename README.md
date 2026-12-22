![Aksara Tech — Pengembangan web dan dokumentasi teknis](docs/aksara-banner.svg)

# Aksara Tech Portal

**[Buka portal](https://aksaratech-portal.vercel.app/)** · [Coba simulasi](https://aksaratech-portal.vercel.app/simulasi) · [Panduan pemesanan](https://aksaratech-portal.vercel.app/panduan) · [Rilis terbaru](https://github.com/WisnuCodes/aksaratech-portal/releases/latest)

Aksara Tech Portal membantu pelaku usaha, organisasi, dan mahasiswa merencanakan proyek web. Pengunjung dapat mencoba konsep desain, membandingkan enam paket, lalu menyusun rincian kebutuhan untuk dibahas bersama tim melalui WhatsApp.

## Contoh penggunaan

Pemilik kedai kopi yang ingin menampilkan katalog produk bisa memulai dari [konsep Kopi Karsa](https://aksaratech-portal.vercel.app/portofolio?konsep=1). Setelah memilih gaya visual, buka [paket UMKM & Katalog](https://aksaratech-portal.vercel.app/paket/umkm-katalog) dan [hitung anggarannya](https://aksaratech-portal.vercel.app/simulasi?paket=umkm-katalog). Tambahkan halaman sesuai kebutuhan, lalu periksa total dan jadwal sebelum [menyusun brief](https://aksaratech-portal.vercel.app/pesan).

## Dari konsep hingga brief

| Tahap | Yang bisa dilakukan |
| --- | --- |
| [Eksplorasi desain](https://aksaratech-portal.vercel.app/portofolio) | Coba enam konsep dalam tampilan desktop, tablet, atau ponsel. Ubah warna, tema, tipografi, dan bentuk tombol. |
| [Perbandingan paket](https://aksaratech-portal.vercel.app/paket) | Pilih dua atau tiga paket untuk membandingkan cakupan, biaya, durasi, dan dokumentasi. |
| Simulasi anggaran | Atur anggaran dan layanan tambahan. Lihat estimasi waktu, uang muka, pelunasan, dan selisih biaya. |
| Penyusunan brief | Lengkapi tujuh langkah, periksa ringkasan, lalu cetak atau buka draf pesan di WhatsApp. |

Konsep portofolio adalah contoh desain. Harga paket dasar berkisar antara Rp100.000 dan Rp500.000. Layanan tambahan dapat menaikkan total biaya. Hosting dan domain dikelola terpisah oleh klien. Tim akan mengonfirmasi biaya dan jadwal dalam penawaran.

Pelajari [alur pengerjaan](https://aksaratech-portal.vercel.app/alur-sop) atau buka [glosarium](https://aksaratech-portal.vercel.app/glosarium) untuk memahami istilah seperti SRS, UML, dan API.

## Menjalankan proyek

Gunakan Node.js 22.12 atau lebih baru dan npm. Jalankan perintah berikut dari terminal.

```sh
git clone https://github.com/WisnuCodes/aksaratech-portal.git
cd aksaratech-portal
npm ci
npm run dev
```

Buka [localhost:5173](http://localhost:5173) atau alamat yang ditampilkan Vite jika port tersebut sedang digunakan.

| Perintah | Fungsi |
| --- | --- |
| `npm run dev` | Menjalankan server pengembangan dengan pembaruan otomatis. |
| `npm run lint -- src` | Memeriksa kode aplikasi dengan Oxlint. |
| `npm run build` | Membuat situs statis, metadata tiap halaman, dan sitemap di `dist/`. |
| `npm run preview` | Meninjau hasil build secara lokal. |

## Arsitektur

Antarmuka menggunakan React 19, React Router 7, Vite 8, CSS, dan ilustrasi SVG lokal. Alur pemesanan publik berjalan di browser tanpa server aplikasi.

Daftar [teknologi layanan](https://aksaratech-portal.vercel.app/tentang#teknologi) mencakup pilihan untuk proyek klien, termasuk Rust, Next.js, dan MongoDB. Dependensi portal tercantum di [package.json](package.json).

Draf formulir disimpan di `localStorage` pada perangkat pengguna. Menghapus data situs juga menghapus draf. Tombol WhatsApp membuka pesan yang masih bisa ditinjau dan diedit sebelum dikirim. Portal tidak mencatat pesanan di basis data atau menyinkronkan brief ke layanan lain. Tim menerima pesan setelah pengguna mengirimnya melalui WhatsApp.

### Panduan pemeliharaan

| Perubahan | Lokasi |
| --- | --- |
| Paket, harga, layanan tambahan, dan kontak | [catalogData.js](src/data/catalogData.js) |
| Istilah teknis dan kategori pencarian | [glossary.js](src/data/glossary.js) |
| Logo teknologi | [TechStackSection.jsx](src/components/organisms/TechStackSection.jsx) · [SVG lokal](src/assets/technology) dari [Simple Icons](https://simpleicons.org/) |
| Perhitungan biaya, durasi, dan jumlah tambahan | [projectEstimate.js](src/utils/projectEstimate.js) |
| Konsep portofolio dan preferensi desain | [designs.js](src/data/designs.js) · [DesignStudio.jsx](src/components/organisms/DesignStudio.jsx) |
| Validasi formulir dan draf WhatsApp | [useOrderForm.js](src/hooks/useOrderForm.js) · [documentEngine.js](src/utils/documentEngine.js) |
| Rute dan halaman | [App.jsx](src/App.jsx) · [pages](src/pages) |
| Judul halaman, metadata, dan sitemap | [seo.js](src/data/seo.js) · [seoPlugin.js](seoPlugin.js) |
| Animasi banner README | [aksara-banner.svg](docs/aksara-banner.svg) |

## Pengujian

Jalankan `npm test`, `npm run lint -- src tests`, `npm run build`, lalu `npm run preview`. Pada hasil build, periksa alur berikut.

- Buka tautan langsung ke detail paket dan muat ulang halaman.
- Pilih paket di simulasi, ubah layanan tambahan, lalu periksa total serta pembagian pembayaran.
- Isi sebagian brief, muat ulang, dan pastikan draf dapat dipulihkan.
- Uji navigasi dengan keyboard dan aktifkan preferensi pengurangan gerakan di perangkat.
- Pastikan contoh testimoni yang belum terverifikasi hanya muncul dalam mode pengembangan.

Lihat [arsip audit Lighthouse](docs/audit.md) untuk delapan halaman publik dan [catatan v1.0.0](docs/releases/v1.0.0.md) untuk cakupan pengujian rilis pertama.

## Publikasi

Jalankan `npm run build` lalu publikasikan isi `dist/`. Konfigurasi rute tersedia untuk [Vercel](vercel.json) dan [Apache](public/.htaccess).

Jika domain berubah, perbarui alamat situs di [seo.js](src/data/seo.js), [index.html](index.html), dan [robots.txt](public/robots.txt). Setelah build, periksa tautan langsung ke halaman paket dan gambar pratinjau [Open Graph](public/social/beranda.jpg).

---

[Dukungan](https://aksaratech-portal.vercel.app/faq) · [Ketentuan layanan dan privasi](https://aksaratech-portal.vercel.app/ketentuan) · [Mulai proyek](https://aksaratech-portal.vercel.app/pesan)
