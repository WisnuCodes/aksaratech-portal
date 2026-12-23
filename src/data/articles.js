import { PACKAGES, ADDONS, BUSINESS_INFO } from "./catalogData.js";
import { formatRupiah, formatWorkdays } from "../utils/displayFormat.js";

// Prices and timelines come from the catalog so articles never quote stale numbers.
const pkg = Object.fromEntries(PACKAGES.map(item => [item.id, item]));
const price = id => formatRupiah(pkg[id].minPrice);
const days = id => formatWorkdays(pkg[id].minDays, pkg[id].maxDays);
const deposit = BUSINESS_INFO.dpPercent + "%";
const revisions = BUSINESS_INFO.revisionMax + " kali";

const articles = [
  {
    slug: "biaya-website-umkm",
    title: "Berapa biaya membuat website UMKM?",
    description: "Rincian biaya website untuk usaha kecil: apa yang menentukan harga, biaya yang sering terlupa, dan cara menyusun anggaran.",
    category: "Bisnis",
    date: "2026-12-23",
    packages: ["umkm-katalog", "landing-page"],
    body: [
      { p: [
        "Pertanyaan pertama hampir semua pemilik usaha sama: website itu habis berapa? Jawabannya tergantung pada apa yang perlu dikerjakan website tersebut. Halaman promosi satu produk dan toko daring dengan keranjang belanja adalah dua pekerjaan yang sangat berbeda.",
        "Artikel ini membantu Anda memperkirakan biaya sebelum menghubungi pengembang, supaya penawaran yang Anda terima lebih mudah dibandingkan."
      ] },
      { h: "Tiga hal yang menentukan harga", list: [
        "Jumlah halaman. Satu halaman panjang lebih cepat dibuat daripada lima halaman terpisah dengan navigasi.",
        "Fitur yang membutuhkan basis data. Katalog yang bisa ditambah sendiri, pencarian produk, dan keranjang belanja perlu penyimpanan data dan halaman pengelola.",
        "Kesiapan materi. Foto produk, deskripsi, dan logo yang sudah siap memangkas waktu pengerjaan dan putaran revisi."
      ] },
      { h: "Kisaran harga per jenis website", p: [
        "Berikut harga paket di Aksara Tech sebagai gambaran. Semua paket sudah termasuk tampilan yang menyesuaikan ponsel dan desktop."
      ], list: [
        `Landing page untuk promosi satu produk atau kampanye: ${price("landing-page")}, selesai dalam ${days("landing-page")}.`,
        `Website UMKM dengan katalog produk dan pemesanan lewat WhatsApp: ${price("umkm-katalog")}, selesai dalam ${days("umkm-katalog")}.`,
        `Company profile dengan beberapa halaman dan formulir kontak: ${price("company-profile")}, selesai dalam ${days("company-profile")}.`,
        `Toko daring dengan kategori, keranjang, dan checkout WhatsApp: ${price("e-commerce")}, selesai dalam ${days("e-commerce")}.`
      ] },
      { h: "Biaya yang sering terlupa", p: [
        "Harga pembuatan website belum mencakup domain dan hosting. Keduanya dibayar langsung oleh pemilik website ke penyedia layanan, biasanya per tahun. Dengan begitu domain dan server tercatat atas nama Anda sendiri.",
        `Perubahan setelah ${revisions} revisi dihitung sebagai layanan tambahan. Jika website perlu diperbarui secara berkala, siapkan juga anggaran pemeliharaan. Di Aksara Tech biayanya ${formatRupiah(BUSINESS_INFO.maintenanceDailyPrice)} per hari kerja.`
      ] },
      { h: "Cara pembayaran yang umum", p: [
        `Kebanyakan pengembang meminta uang muka sebelum mulai bekerja. Di Aksara Tech uang muka ${deposit} dibayar setelah penawaran disetujui. Sisanya dilunasi sebelum berkas akhir diserahkan, setelah Anda melihat pratinjau dan meminta revisi.`
      ] },
      { h: "Supaya anggaran tidak membengkak", list: [
        "Tulis tujuan website dalam satu kalimat, misalnya \"pelanggan bisa melihat menu dan memesan lewat WhatsApp\".",
        "Mulai dari paket yang mencukupi tujuan itu. Halaman dan fitur bisa ditambah setelah website berjalan.",
        "Kumpulkan foto, teks, dan logo sebelum proyek dimulai.",
        "Hitung total biaya, uang muka, dan pelunasan lewat halaman simulasi sebelum mengisi brief."
      ] }
    ]
  },
  {
    slug: "persiapan-aplikasi-skripsi",
    title: "Persiapan sebelum memesan aplikasi web untuk skripsi",
    description: "Daftar bahan yang perlu disiapkan mahasiswa sebelum memesan aplikasi skripsi, dari rancangan penelitian hingga jadwal bimbingan.",
    category: "Akademik",
    date: "2026-12-23",
    packages: ["skripsi-akademik", "tugas-kuliah-harian"],
    body: [
      { p: [
        "Aplikasi skripsi berbeda dari website biasa. Ia harus mengikuti rancangan penelitian yang sudah disetujui dosen pembimbing, dan Anda harus bisa menjelaskannya saat sidang.",
        "Persiapan yang baik membuat pengerjaan lebih cepat dan revisi lebih sedikit. Berikut hal yang perlu Anda siapkan."
      ] },
      { h: "Pastikan rancangan sudah disetujui", p: [
        "Mulailah setelah judul, rumusan masalah, dan metode penelitian disetujui pembimbing. Mengubah metode di tengah pengerjaan biasanya berarti mengubah alur data dan basis data. Perubahan sebesar itu menghabiskan jatah revisi."
      ] },
      { h: "Bahan yang perlu dikirim", list: [
        "Bab 1 sampai Bab 3, atau minimal rumusan masalah dan metode penelitian.",
        "Algoritma atau metode yang dipakai beserta contoh perhitungannya, misalnya SAW, AHP, atau Naive Bayes.",
        "Contoh data uji dalam format Excel atau CSV.",
        "Daftar pengguna dan hak aksesnya, misalnya admin, dosen, dan mahasiswa.",
        "Format laporan yang diminta, misalnya rekap per bulan atau hasil perangkingan.",
        "Ketentuan kampus tentang bahasa pemrograman, framework, atau basis data."
      ] },
      { h: "Pilih paket sesuai kebutuhan", p: [
        `Untuk skripsi dengan basis data dan algoritma khusus, paket Modul Akademik seharga ${price("skripsi-akademik")} sudah termasuk dokumen SRS, SDD, dan diagram UML. Waktu pengerjaannya ${days("skripsi-akademik")}.`,
        `Untuk tugas mata kuliah atau praktikum yang lebih sederhana, paket Tugas Harian seharga ${price("tugas-kuliah-harian")} selesai dalam ${days("tugas-kuliah-harian")} dan dilengkapi komentar pada setiap fungsi.`
      ] },
      { h: "Sesuaikan dengan jadwal bimbingan", p: [
        `Hitung mundur dari jadwal bimbingan berikutnya. Setelah pratinjau pertama Anda mendapat ${revisions} revisi. Mintalah pratinjau beberapa hari sebelum bimbingan, supaya masukan dosen masih bisa masuk ke putaran revisi.`
      ] },
      { h: "Pahami aplikasi Anda sendiri", p: [
        "Dosen penguji akan bertanya tentang alur program dan cara algoritma bekerja. Gunakan dokumen dan komentar kode yang diserahkan untuk mempelajari aplikasi sebelum sidang. Jalankan juga aplikasinya di laptop Anda sendiri.",
        "Pastikan pula penggunaan jasa pengembangan sesuai dengan aturan kampus Anda."
      ] }
    ]
  },
  {
    slug: "landing-page-atau-company-profile",
    title: "Landing page atau company profile: mana yang Anda butuhkan?",
    description: "Perbedaan landing page dan company profile dari tujuan, jumlah halaman, biaya, dan waktu pengerjaan, serta cara memilih di antara keduanya.",
    category: "Bisnis",
    date: "2026-12-23",
    packages: ["landing-page", "company-profile"],
    body: [
      { p: [
        "Keduanya sama-sama website untuk bisnis, tetapi tujuannya berbeda. Landing page dibuat agar pengunjung melakukan satu tindakan. Company profile dibuat agar pengunjung mengenal dan percaya pada usaha Anda."
      ] },
      { h: "Landing page: satu halaman, satu tujuan", p: [
        `Landing page berisi satu halaman panjang yang mengarahkan pengunjung ke satu tombol, misalnya "Pesan sekarang" atau "Daftar". Halaman ini cocok dipasangkan dengan iklan atau kampanye. Biayanya ${price("landing-page")} dengan waktu pengerjaan ${days("landing-page")}.`
      ] },
      { h: "Company profile: beberapa halaman untuk dikenal", p: [
        `Company profile terdiri dari ${pkg["company-profile"].pages.replace(/ Halaman.*/, "").replace(" - ", "–")} halaman. Isinya profil, visi dan misi, layanan, portofolio, dan kontak. Calon klien, mitra, atau pemberi tender biasanya membukanya untuk menilai usaha Anda. Biayanya ${price("company-profile")} dengan waktu pengerjaan ${days("company-profile")}.`
      ] },
      { h: "Pilih landing page jika", list: [
        "Anda sedang menjalankan iklan atau promosi untuk satu produk.",
        "Anda butuh website dalam waktu singkat dan anggaran terbatas.",
        "Ukuran keberhasilannya jelas: jumlah pesan, pendaftar, atau pembeli."
      ] },
      { h: "Pilih company profile jika", list: [
        "Usaha Anda punya beberapa layanan yang perlu dijelaskan terpisah.",
        "Calon klien perlu melihat portofolio dan legalitas sebelum menghubungi.",
        "Website akan dilampirkan dalam proposal, penawaran, atau tender."
      ] },
      { h: "Bisa dimulai dari satu halaman", p: [
        `Jika belum yakin, mulailah dari landing page. Halaman baru bisa ditambahkan kemudian dengan biaya ${formatRupiah(ADDONS.find(addon => addon.id === "addon-new-page").minPrice)} per halaman, sehingga website tumbuh mengikuti kebutuhan usaha.`
      ] }
    ]
  }
];

const words = article => article.body.flatMap(block => [...(block.p || []), ...(block.list || [])]).join(" ").split(/\s+/).length;

export const ARTICLES = articles.map(article => ({ ...article, minutes: Math.max(1, Math.round(words(article) / 200)) }));

export function formatArticleDate(date) {
  return new Date(date + "T00:00:00").toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });
}
