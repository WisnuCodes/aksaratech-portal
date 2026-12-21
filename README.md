![Aksara Tech — Pengembangan web dan dokumentasi teknis](docs/aksara-banner.svg)

# Aksara Tech Portal

Portal layanan Aksara Tech membantu calon klien membandingkan paket, mencoba desain, dan menghitung biaya proyek sebelum menghubungi tim melalui WhatsApp.

**[Buka website](https://aksaratech-portal.vercel.app/)** · [Paket dan harga](https://aksaratech-portal.vercel.app/paket) · [Alur kerja](https://aksaratech-portal.vercel.app/alur-sop) · [Tentang kami](https://aksaratech-portal.vercel.app/tentang)

## Dari konsep hingga brief

| Tahap | Yang bisa dilakukan |
| --- | --- |
| Eksplorasi desain | Coba enam demo konsep dalam tampilan desktop, tablet, atau ponsel. Ubah warna, tema, tipografi, dan bentuk tombol. |
| Perbandingan paket | Pilih dua atau tiga paket untuk membandingkan cakupan, biaya, durasi, dan dokumentasi. |
| Simulasi anggaran | Atur anggaran dan layanan tambahan. Lihat estimasi waktu, uang muka, pelunasan, dan selisih biaya. |
| Penyusunan brief | Lengkapi tujuh langkah, periksa ringkasan, lalu cetak atau buka draf pesan di WhatsApp. |

Demo portofolio merupakan contoh desain. Estimasi biaya dan jadwal perlu dikonfirmasi bersama tim sebelum pengerjaan.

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

Draf formulir disimpan di `localStorage` pada perangkat pengguna. Menghapus data situs juga menghapus draf. Tombol WhatsApp membuka pesan yang masih bisa ditinjau dan diedit sebelum dikirim.

### Panduan pemeliharaan

| Perubahan | Lokasi |
| --- | --- |
| Paket, harga, layanan tambahan, dan kontak | [catalogData.js](src/data/catalogData.js) |
| Perhitungan biaya, durasi, dan jumlah tambahan | [projectEstimate.js](src/utils/projectEstimate.js) |
| Konsep portofolio dan preferensi desain | [designs.js](src/data/designs.js) · [DesignStudio.jsx](src/components/organisms/DesignStudio.jsx) |
| Validasi formulir dan draf WhatsApp | [useOrderForm.js](src/hooks/useOrderForm.js) · [documentEngine.js](src/utils/documentEngine.js) |
| Rute dan halaman | [App.jsx](src/App.jsx) · [pages](src/pages) |
| Judul halaman, metadata, dan sitemap | [seo.js](src/data/seo.js) · [seoPlugin.js](seoPlugin.js) |
| Animasi banner README | [aksara-banner.svg](docs/aksara-banner.svg) |

## Pengujian

Lihat [hasil Lighthouse dan pengujian responsif](docs/audit.md) untuk delapan halaman publik.

## Publikasi

Jalankan `npm run build` lalu publikasikan isi `dist/`. Konfigurasi rute tersedia untuk [Vercel](vercel.json) dan [Apache](public/.htaccess).

Jika domain berubah, perbarui alamat situs di [seo.js](src/data/seo.js), [index.html](index.html), [robots.txt](public/robots.txt), dan [documentEngine.js](src/utils/documentEngine.js). Setelah build, periksa tautan langsung ke halaman paket dan gambar pratinjau [Open Graph](public/social/beranda.jpg).

---

[Dukungan](https://aksaratech-portal.vercel.app/faq) · [Ketentuan layanan dan privasi](https://aksaratech-portal.vercel.app/ketentuan) · [Mulai proyek](https://aksaratech-portal.vercel.app/pesan)
