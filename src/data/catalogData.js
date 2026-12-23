import { formatPriceRange } from "../utils/displayFormat.js";
// Master Catalog Data & Business Rules for Aksara Tech
export const BUSINESS_INFO = {
  name: "AKSARA TECH",
  tagline: "Digital Solutions & Software Engineering",
  phone: "085600386692",
  phoneDisplay: "0856-0038-6692",
  phoneInternational: "+6285600386692",
  waNumber: "6285600386692",
  revisionMax: 3,
  dpPercent: 50,
  maxPackagePrice: 500000,
  maintenanceDailyPrice: 50000,
  warrantyPeriod: "1 Minggu (7 Hari)",
  warrantyDescription: "Garansi Bug & Error Kode selama 1 Minggu (7 Hari Kalender) Pasca Serah Terima",
};

// purposes and addonIds drive the order form and simulation. includedAddonIds lists extras the package already covers; the rest are shown as not suitable.
export const PACKAGES = [
  {
    id: "landing-page",
    purposes: ["Peluncuran produk baru", "Kampanye promosi", "Portofolio profesional"],
    addonIds: ["addon-srs-sdd", "addon-uml", "addon-new-page", "addon-seo", "addon-multilanguage", "addon-mysql-crud", "addon-custom-module", "addon-auth-multi-role", "addon-maintenance-daily", "addon-google-maps", "addon-dark-mode", "addon-export-report", "addon-email-notification"],
    includedAddonIds: [],
    number: 1,
    name: "Landing Page Korporat",
    shortName: "Landing Page",
    summary: "Satu halaman responsif untuk promosi produk atau kampanye bisnis.",
    category: "High-Conversion Campaign",
    description: "1 Halaman web komersial eksklusif berstandar enterprise dengan tata letak responsif optimal, dirancang untuk konversi kampanye promosi bisnis.",
    minPrice: 200000,
    maxPrice: 200000,
    minDays: 3,
    maxDays: 5,
    systemType: "Statis (Tanpa Database/Login)",
    pages: "1 Halaman Panjang (Single Page Multi-Section)",
    sections: ["Hero Section", "Value Proposition", "Benefit & Solusi", "Testimoni / Portofolio", "CTA & Kontak"],
    features: ["Hero Section Responsif", "Value Proposition Bisnis", "Benefit & Solusi Layanan", "Testimoni / Portofolio", "Form Kontak & CTA"],
    deliverables: ["Master Source Code aplikasi web siap operasional", "Panduan lokal run / deployment lokal"],
    includeDocs: false,
    docsSummary: "Tanpa Dokumen Rekayasa (Opsional via Add-on)",
    includeRevision: "Fasilitas kuota revisi MAKSIMAL 3 KALI secara mutlak (minor/mayor)",
    warranty: "Garansi Bug & Error Kode 1 Minggu (7 Hari)",
    badge: "Paling Cepat Selesai",
    recommendedFor: "Peluncuran produk baru, kampanye promosi, portofolio profesional tunggal."
  },
  {
    id: "umkm-katalog",
    purposes: ["Usaha dagang", "Toko ritel", "Katalog jasa"],
    addonIds: ["addon-srs-sdd", "addon-uml", "addon-new-page", "addon-seo", "addon-multilanguage", "addon-custom-module", "addon-auth-multi-role", "addon-payment-gateway", "addon-maintenance-daily", "addon-google-maps", "addon-dark-mode", "addon-blog", "addon-export-report", "addon-user-manual", "addon-shipping-cost", "addon-email-notification"],
    includedAddonIds: ["addon-mysql-crud"],
    number: 2,
    name: "Website UMKM & Katalog Produk Digital",
    shortName: "UMKM & Katalog",
    summary: "Etalase produk dengan pencarian dan pemesanan lewat WhatsApp.",
    category: "Sistem Dinamis Database",
    description: "3 hingga 5 Halaman web terstruktur elegan dilengkapi etalase produk interaktif, pencarian real-time, manajemen katalog produk, dan tombol checkout order WhatsApp.",
    minPrice: 300000,
    maxPrice: 300000,
    minDays: 4,
    maxDays: 7,
    systemType: "Dinamis dengan Database MySQL (CRUD & Manajemen Katalog)",
    pages: "3 - 5 Halaman Terstruktur (Beranda, Profil Usaha, Etalase Katalog, Kontak)",
    sections: ["Beranda Dinamis", "Profil Usaha", "Etalase Produk dengan Pencarian", "Manajemen Data Katalog (CRUD)", "Direct Order WhatsApp"],
    features: ["Katalog Produk Dinamis", "Pencarian Real-Time", "Manajemen CRUD Database MySQL", "Direct Checkout WhatsApp", "Profil Bisnis Terstruktur"],
    deliverables: ["Full Source Code lengkap", "Database Relasional (.sql)", "Ringkasan Dokumen SRS Fungsional", "ERD Database & Use Case Diagram"],
    includeDocs: true,
    docsSummary: "Termasuk Dokumen: Ringkasan SRS, ERD Database, & Use Case Diagram",
    includeRevision: "Fasilitas kuota revisi MAKSIMAL 3 KALI secara mutlak (minor/mayor)",
    warranty: "Garansi Bug & Error Kode 1 Minggu (7 Hari)",
    badge: "Paling Populer UMKM",
    recommendedFor: "Usaha dagang, toko ritel, katalog jasa, dan UMKM yang butuh etalase digital."
  },
  {
    id: "company-profile",
    purposes: ["Perusahaan", "Agensi", "Kantor konsultan", "Organisasi profesional"],
    addonIds: ["addon-srs-sdd", "addon-uml", "addon-new-page", "addon-seo", "addon-multilanguage", "addon-mysql-crud", "addon-custom-module", "addon-auth-multi-role", "addon-maintenance-daily", "addon-google-maps", "addon-dark-mode", "addon-blog", "addon-export-report", "addon-email-notification"],
    includedAddonIds: ["addon-user-manual"],
    number: 3,
    name: "Company Profile Korporat",
    shortName: "Company Profile",
    summary: "Profil perusahaan dengan 5–8 halaman dan formulir kontak.",
    category: "Standard Enterprise",
    description: "5 hingga 8 Halaman korporat berkelas eksekutif dengan arsitektur sistem modern, navigasi mendalam profil perusahaan, visi-misi, serta formulir pesan interaktif.",
    minPrice: 400000,
    maxPrice: 400000,
    minDays: 5,
    maxDays: 8,
    systemType: "Semi-Dinamis (Informasi korporat & form pesan interaktif)",
    pages: "5 - 8 Halaman Korporat Eksekutif",
    sections: ["Beranda Eksekutif", "Visi, Misi & Nilai Perusahaan", "Layanan Korporat", "Portofolio Proyek", "Struktur Organisasi / Tim", "Hubungi Kami"],
    features: ["Navigasi Korporat Multi-Halaman", "Profil Visi & Misi Perusahaan", "Portofolio Proyek Interaktif", "Formulir Kontak Validasi", "Desain Responsif Eksekutif"],
    deliverables: ["Master Source Code korporat terstruktur", "Panduan Operasional & Dokumentasi Penggunaan"],
    includeDocs: false,
    docsSummary: "Panduan Operasional (SRS/SDD opsional via Add-on)",
    includeRevision: "Fasilitas kuota revisi MAKSIMAL 3 KALI secara mutlak (minor/mayor)",
    warranty: "Garansi Bug & Error Kode 1 Minggu (7 Hari)",
    badge: "Standar Eksekutif",
    recommendedFor: "Perusahaan skala menengah, agensi, kantor konsultan, dan organisasi profesional."
  },
  {
    id: "e-commerce",
    purposes: ["Brand retail", "Toko pakaian", "Kuliner", "Pedagang daring"],
    addonIds: ["addon-srs-sdd", "addon-uml", "addon-new-page", "addon-seo", "addon-multilanguage", "addon-custom-module", "addon-auth-multi-role", "addon-payment-gateway", "addon-maintenance-daily", "addon-google-maps", "addon-dark-mode", "addon-blog", "addon-export-report", "addon-user-manual", "addon-shipping-cost", "addon-email-notification"],
    includedAddonIds: ["addon-mysql-crud"],
    number: 4,
    name: "E-Commerce / Toko Daring",
    shortName: "E-Commerce Store",
    summary: "Toko daring dengan kategori produk, keranjang, dan checkout WhatsApp.",
    category: "Standard Store",
    description: "Sistem keranjang belanja online interaktif dengan manajemen katalog produk komprehensif, multi-kategori, dan alur checkout otomatis terhubung ke WhatsApp bisnis.",
    minPrice: 450000,
    maxPrice: 450000,
    minDays: 6,
    maxDays: 9,
    systemType: "Dinamis Kompleks dengan Database MySQL (Produk, Keranjang, Transaksi)",
    pages: "Multi-Halaman Interaktif (Etalase, Detail Produk, Keranjang, Checkout)",
    sections: ["Katalog Produk Multi-Kategori", "Keranjang Belanja Interaktif", "Filter & Pencarian Lanjutan", "Checkout Form Terformat WA", "Panel Manajemen Data"],
    features: ["Katalog Produk Multi-Kategori", "Keranjang Belanja Real-Time", "Pencarian & Filter Cepat", "Sistem Checkout WhatsApp Otomatis", "Database Produk MySQL"],
    deliverables: ["Full Source Code E-Commerce Store", "Database Relasional (.sql)", "Dokumen SRS Fungsional", "ERD Database & Sequence Diagram"],
    includeDocs: true,
    docsSummary: "Termasuk Dokumen: Dokumen SRS Fungsional, ERD Database, & Sequence Diagram",
    includeRevision: "Fasilitas kuota revisi MAKSIMAL 3 KALI secara mutlak (minor/mayor)",
    warranty: "Garansi Bug & Error Kode 1 Minggu (7 Hari)",
    badge: "Solusi Penjualan",
    recommendedFor: "Brand retail, toko pakaian, kuliner, dan pedagang daring yang ingin order WhatsApp instan."
  },
  {
    id: "skripsi-akademik",
    purposes: ["Skripsi atau tugas akhir", "Tugas kuliah", "Proyek mahasiswa"],
    addonIds: ["addon-new-page", "addon-custom-module", "addon-maintenance-daily", "addon-dark-mode", "addon-export-report", "addon-user-manual"],
    includedAddonIds: ["addon-srs-sdd", "addon-uml", "addon-mysql-crud", "addon-auth-multi-role"],
    number: 5,
    name: "Tugas Kuliah / Project Mahasiswa / Modul Akademik",
    shortName: "Modul Skripsi",
    summary: "Aplikasi web sesuai rancangan penelitian, lengkap dengan SRS, SDD, dan UML.",
    category: "Mahasiswa & Akademisi",
    description: "Perancangan & pengembangan sistem berbasis web sesuai bab, rancangan sistem, & tugas kuliah, dibangun dengan arsitektur modern (MVC Framework / PHP Native / TypeScript) lengkap dokumen SRS & SDD formal dan diagram UML lengkap.",
    minPrice: 500000,
    maxPrice: 500000,
    minDays: 5,
    maxDays: 10,
    systemType: "Full Dinamis dengan Arsitektur Database Kompleks & Multi-Role",
    pages: "Sesuai Rancangan Bab Skripsi & Kebutuhan Kasus",
    sections: ["Sistem Login Multi-Role / Hak Akses", "Pengolahan Data / Algoritma Kasus", "Laporan & Rekapitulasi Data", "Database Relasional Kompleks"],
    features: ["Sistem Autentikasi Multi-Role", "Pengolahan Data Algoritma Khusus", "Laporan & Rekapitulasi Data", "Database Relasional Kompleks", "Dokumen Lengkap Siap Sidang"],
    deliverables: [
      "Master Source Code sistem web lengkap",
      "Database Relasional (.sql) dengan data uji coba",
      "Dokumen SRS & SDD Lengkap (Standar Rekayasa Formal)",
      "UML Diagrams Lengkap (Class, ERD, Use Case, Activity, Sequence)"
    ],
    includeDocs: true,
    docsSummary: "TERMASUK LENGKAP: Dokumen SRS & SDD Formal + UML Diagrams Lengkap",
    includeRevision: "Fasilitas kuota revisi MAKSIMAL 3 KALI secara mutlak (minor/mayor)",
    warranty: "Garansi Bug & Error Kode 1 Minggu (7 Hari)",
    badge: "Paling Lengkap & Siap Sidang",
    recommendedFor: "Mahasiswa Teknik Informatika, Sistem Informasi, Manajemen Informatika yang butuh sistem siap sidang."
  },
  {
    id: "tugas-kuliah-harian",
    purposes: ["Tugas harian", "Praktikum koding", "Mini-project kuliah"],
    addonIds: ["addon-srs-sdd", "addon-uml", "addon-new-page", "addon-custom-module", "addon-maintenance-daily", "addon-dark-mode", "addon-export-report", "addon-user-manual"],
    includedAddonIds: ["addon-mysql-crud", "addon-auth-multi-role"],
    number: 6,
    name: "Tugas Kuliah Sederhana (Modul Tugas Harian)",
    shortName: "Tugas Harian",
    summary: "Modul praktikum atau proyek kuliah sederhana dengan penjelasan kode.",
    category: "Praktikum & Modul Harian",
    description: "Pembuatan modul tugas harian, praktikum, atau mini-project kuliah (Front-End / Back-End / Full-Stack Sederhana) dengan clean code, sistem login (bisa multi-role), & komentar penjelas di setiap fungsi untuk memudahkan saat ditanya dosen.",
    minPrice: 100000,
    maxPrice: 100000,
    minDays: 1,
    maxDays: 3,
    systemType: "Dinamis Interaktif dengan Database MySQL / PostgreSQL (CRUD & Autentikasi Multi-Role)",
    pages: "3 - 5 Halaman (Fleksibel Sesuai Kebutuhan Tugas)",
    sections: ["Sistem Login & Autentikasi (Bisa Multi-Role)", "Modul Fungsional Tugas", "Formulir & Validasi Input", "CRUD Database Sederhana", "Komentar Penjelas Kode"],
    features: ["Pilihan Stack Bebas (PHP Native/Laravel/CI/React/Node)", "Sistem Login & Autentikasi (Bisa Multi-Role)", "Clean Code & Komentar Penjelas per Fungsi", "CRUD & Pengolahan Data Interaktif", "100% Responsif & Siap Run"],
    deliverables: ["Full Master Source Code (.zip)", "Skema Database (.sql)", "Catatan Ringkas Struktur Folder & Panduan Run Singkat"],
    includeDocs: false,
    docsSummary: "Termasuk Panduan Singkat Alur Kodingan & Komentar Kode Fungsi",
    includeRevision: "Fasilitas kuota revisi MAKSIMAL 3 KALI secara mutlak (minor/mayor)",
    warranty: "Garansi Bug & Error Kode 1 Minggu (7 Hari)",
    badge: "Paling Cepat & Hemat",
    recommendedFor: "Mahasiswa yang butuh tugas harian, praktikum koding, atau mini-project kuliah cepat selesai."
  }
];

export const ADDONS = [
  {
    id: "addon-srs-sdd",
    needsDatabase: true,
    number: 1,
    name: "Pembuatan Dokumen SRS & SDD Tambahan",
    description: "Penyusunan dokumen rekayasa perangkat lunak Software Requirements Specification (SRS) & Software Design Document (SDD) terperinci.",
    minPrice: 50000,
    maxPrice: 50000,
    complexity: "Menengah / Standar",
    type: "Document"
  },
  {
    id: "addon-uml",
    needsDatabase: true,
    number: 2,
    name: "Pembuatan UML & Diagram Sistem Lengkap",
    description: "Pemodelan lengkap: Class Diagram, ERD Database, Use Case, Activity, & Sequence Diagram sesuai sistem.",
    minPrice: 50000,
    maxPrice: 50000,
    complexity: "Menengah / Standar",
    type: "Document"
  },
  {
    id: "addon-new-page",
    number: 3,
    name: "Penambahan Halaman Baru",
    description: "Pembuatan halaman web tambahan di luar paket standar utama berdasarkan permintaan khusus Klien.",
    minPrice: 35000,
    maxPrice: 35000,
    complexity: "Sederhana / Mudah",
    type: "Feature"
  },
  {
    id: "addon-seo",
    number: 4,
    name: "Optimasi SEO On-Page Lanjutan",
    description: "Pengaturan meta tags korporat, OpenGraph social card, sitemap XML, robots.txt, serta heading.",
    minPrice: 40000,
    maxPrice: 40000,
    complexity: "Sederhana / Mudah",
    type: "Feature"
  },
  {
    id: "addon-multilanguage",
    number: 5,
    name: "Fitur Multi-Bahasa (Localization)",
    description: "Penerjemahan dan konfigurasi antarmuka website ke dalam Bahasa Inggris atau bahasa asing lain.",
    minPrice: 45000,
    maxPrice: 45000,
    complexity: "Menengah / Sedang",
    type: "Feature"
  },
  {
    id: "addon-mysql-crud",
    number: 6,
    name: "Integrasi Database MySQL & CRUD",
    description: "Perancangan dan pemodelan basis data relasional, tabel data, serta panel admin untuk menambah, mengubah, dan menghapus data (CRUD).",
    minPrice: 60000,
    maxPrice: 60000,
    complexity: "Menengah / Sedang",
    type: "Feature"
  },
  {
    id: "addon-custom-module",
    number: 7,
    name: "Custom Request Modul Khusus",
    description: "Pengembangan modul fitur kustom spesifik di luar paket standar berdasarkan kebutuhan operasional.",
    minPrice: 50000,
    maxPrice: 50000,
    complexity: "Menengah / Custom",
    type: "Feature"
  },
  {
    id: "addon-auth-multi-role",
    needsDatabase: true,
    number: 8,
    name: "Sistem Autentikasi Login & Multi-Role",
    description: "Penambahan fitur login/register & manajemen multi-level role (Admin, User, Manager, Supervisor).",
    minPrice: 65000,
    maxPrice: 65000,
    complexity: "Kompleks / Rumit",
    type: "Feature"
  },
  {
    id: "addon-payment-gateway",
    needsDatabase: true,
    number: 9,
    name: "Integrasi Payment Gateway Otomatis",
    description: "Penghubungan sistem pembayaran otomatis (Midtrans, Xendit, atau QRIS Instant) sesuai modul API. Untuk tugas atau skripsi, bisa memakai mode uji coba tanpa transaksi asli.",
    minPrice: 75000,
    maxPrice: 75000,
    complexity: "Sangat Rumit",
    type: "Feature"
  },
  {
    id: "addon-google-maps",
    number: 10,
    name: "Google Maps & Tautan Media Sosial",
    description: "Peta lokasi interaktif, tombol petunjuk arah, dan tautan ke akun media sosial Anda.",
    minPrice: 25000,
    maxPrice: 25000,
    complexity: "Sederhana / Mudah",
    type: "Feature"
  },
  {
    id: "addon-dark-mode",
    number: 11,
    name: "Mode Gelap & Terang",
    description: "Pilihan tampilan gelap dan terang yang tersimpan di perangkat pengunjung.",
    minPrice: 30000,
    maxPrice: 30000,
    complexity: "Sederhana / Mudah",
    type: "Feature"
  },
  {
    id: "addon-blog",
    needsDatabase: true,
    number: 12,
    name: "Blog & Manajemen Artikel",
    description: "Halaman artikel dengan kategori, serta panel untuk menulis, mengubah, dan menerbitkan konten.",
    minPrice: 55000,
    maxPrice: 55000,
    complexity: "Menengah / Sedang",
    type: "Feature"
  },
  {
    id: "addon-shipping-cost",
    needsDatabase: true,
    number: 13,
    name: "Cek Ongkos Kirim Otomatis",
    description: "Pembeli melihat tarif kurir berdasarkan alamat tujuan dan berat produk. Biaya langganan API kurir, jika ada, ditanggung terpisah.",
    minPrice: 60000,
    maxPrice: 60000,
    complexity: "Kompleks / Rumit",
    type: "Feature"
  },
  {
    id: "addon-email-notification",
    number: 14,
    name: "Notifikasi Email Otomatis",
    description: "Email otomatis ke Anda dan pelanggan setiap ada formulir atau pesanan masuk.",
    minPrice: 40000,
    maxPrice: 40000,
    complexity: "Menengah / Sedang",
    type: "Feature"
  },
  {
    id: "addon-export-report",
    needsDatabase: true,
    number: 15,
    name: "Ekspor Laporan PDF & Excel",
    description: "Unduh data atau rekapitulasi dari sistem ke berkas PDF dan Excel.",
    minPrice: 45000,
    maxPrice: 45000,
    complexity: "Menengah / Sedang",
    type: "Feature"
  },
  {
    id: "addon-user-manual",
    number: 16,
    name: "Buku Panduan Pengguna",
    description: "Panduan PDF bergambar untuk setiap menu, disusun untuk admin dan pengguna akhir.",
    minPrice: 35000,
    maxPrice: 35000,
    complexity: "Sederhana / Mudah",
    type: "Document"
  },
  {
    id: "addon-maintenance-daily",
    number: 17,
    name: "Software Maintenance & Code Enhancement (Harian)",
    description: "Layanan pemeliharaan sistem harian, perbaikan bug/error kode, pembaruan skrip, dan code enhancement.",
    minPrice: 50000,
    maxPrice: 50000,
    complexity: "Tarif Harian",
    type: "Maintenance"
  }
].map(item => ({
  ...item,
  priceDisplay: formatPriceRange(item.minPrice, item.maxPrice)
    + (item.id === "addon-new-page" ? "/halaman" : item.id === "addon-maintenance-daily" ? "/hari" : "")
}));

export const TECH_STACKS = {
  frontend: [
    { name: "JavaScript dan TypeScript", desc: "JavaScript menjalankan interaksi seperti pencarian dan filter. TypeScript membantu pengembang menemukan kesalahan tipe data saat menulis kode." },
    { name: "React dan Next.js", desc: "React menyusun tampilan dari komponen yang bisa digunakan kembali. Next.js membantu menyiapkan halaman di server atau saat proses build." },
    { name: "Angular", desc: "Menyatukan navigasi, formulir, dan pengelolaan data pada aplikasi dengan banyak halaman." },
    { name: "Vue.js, Vite, dan CSS", desc: "Vue mengatur interaksi, Vite menyiapkan berkas aplikasi, dan CSS menyesuaikan tata letak untuk berbagai ukuran layar." }
  ],
  backend: [
    { name: "Rust", desc: "Kami menggunakan Rust untuk layanan dan alat pengolahan data yang memerlukan kinerja tinggi dengan penggunaan memori yang efisien." },
    { name: "PHP dan Laravel", desc: "Memproses formulir, memeriksa hak akses, dan menghubungkan aplikasi dengan basis data." },
    { name: "Node.js dan NestJS", desc: "Menjalankan JavaScript di server dan memisahkan fungsi seperti katalog, pesanan, dan akun ke dalam modul." },
    { name: "Express.js dan REST API", desc: "Menyediakan jalur pertukaran data antara tampilan aplikasi dan server, misalnya untuk mengambil daftar produk." }
  ],
  database: [
    { name: "MySQL, MariaDB, dan PostgreSQL", desc: "Menyimpan data yang saling berhubungan dalam tabel, seperti pelanggan, pesanan, dan pembayaran." },
    { name: "MongoDB dan Mongoose", desc: "Menyimpan data berbentuk dokumen dan mengatur strukturnya, misalnya untuk produk dengan atribut yang berbeda." },
    { name: "Redis", desc: "Menyimpan sesi pengguna atau salinan sementara data yang sering diakses agar aplikasi dapat merespons lebih cepat." }
  ],
  modeling: [
    { name: "Draw.io dan Lucidchart", desc: "Menggambarkan alur kerja, hubungan data, dan interaksi pengguna melalui diagram UML dan ERD." },
    { name: "SRS dan SDD", desc: "SRS mencatat kebutuhan aplikasi. SDD menjelaskan rancangan teknis yang memenuhi kebutuhan tersebut." },
    { name: "Git", desc: "Mencatat riwayat perubahan kode agar pengembang bisa meninjau perbedaan versi dan bekerja bersama." }
  ]
};

export const WORKFLOW_STEPS = [
  {
    step: 1,
    title: "Meninjau Katalog Layanan & Plafon Tarif",
    desc: "Customer mempelajari paket deliverables, spesifikasi fungsional, estimasi durasi (1–10 hari kerja), dan plafon tarif resmi (maks Rp500.000) tanpa biaya tersembunyi."
  },
  {
    step: 2,
    title: "Pengisian Lembar Kebutuhan Proyek (Brief Teknis)",
    desc: "Customer mengisi formulir kebutuhan secara terstruktur di website: spesifikasi sistem, UI/UX, database, modul kustom, dan petunjuk teknis sebagai acuan mutlak koding."
  },
  {
    step: 3,
    title: "Analisis Teknis & Penerbitan Penawaran Harga",
    desc: "Tim pengembang Aksara Tech memetakan modul dan menerbitkan Surat Penawaran Harga resmi (nomor OFFER-AT-2026-____) dengan rincian deliverables, jadwal, dan biaya transparan."
  },
  {
    step: 4,
    title: "Pembayaran DP 50% & Pemrosesan Kode Program",
    desc: "Penulisan source code, database (.sql), dan dokumen rekayasa formal (SRS/SDD/UML) resmi dimulai setelah penerimaan uang muka (DP) 50% dari total nilai penawaran."
  }
];

export const SERVER_EXCLUSIONS = [
  "Pembelian, pendaftaran, perpanjangan, atau konfigurasi nama domain internet (.com, .id, .ac.id, dll).",
  "Penyewaan, konfigurasi server, instalasi environment, atau pembayaran tagihan hosting (cPanel, VPS, Cloud Server, Dedicated Server).",
  "Proses deployment, upload berkas, rilis, atau pengisian konfigurasi SSL/DNS ke server publik milik Customer / Pelanggan.",
  "Pemeliharaan server fisik/cloud (server maintenance), penanganan server down, serangan siber pada hosting, atau kendala infrastruktur pihak ketiga."
];

export const FAQS = [
  {
    id: "faq-hosting",
    category: "Infrastruktur",
    badge: "Hosting & Server",
    q: "Apakah biaya pembuatan website sudah termasuk hosting dan domain?",
    a: "Tidak. Harga paket mencakup pengembangan aplikasi, basis data, dan dokumentasi sesuai paket. Anda memilih penyedia hosting, membeli domain, dan mengelola server publik sendiri.",
    highlight: "SAMA SEKALI TIDAK TERMASUK HOSTING & DOMAIN",
    takeaway: "Aksara Tech fokus pada rekayasa kode sumber & arsitektur sistem. Klien memiliki kontrol penuh atas akun hosting dan domain pribadi.",
    takeawayType: "warning"
  },
  {
    id: "faq-revisi",
    category: "Ketentuan",
    badge: "Kuota Revisi",
    q: "Bagaimana ketentuan kuota revisi di Aksara Tech?",
    a: "Setiap paket mencakup maksimal 3 putaran revisi setelah pratinjau pertama. Perubahan kecil dan besar dihitung dengan cara yang sama. Setelah kuota habis, revisi tambahan dikenakan biaya Rp50.000–Rp75.000.",
    highlight: "MAKSIMAL 3 KALI REVISI MUTLAK",
    takeaway: "Berlaku mutlak untuk seluruh jenis revisi tanpa pembedaan minor/mayor. Penyesuaian setelah kuota habis dihitung sebagai add-on.",
    takeawayType: "warning"
  },
  {
    id: "faq-garansi",
    category: "Garansi",
    badge: "Jaminan Kualitas",
    q: "Apakah ada garansi setelah proyek selesai diserahkan?",
    a: "Ya. Semua paket mencakup perbaikan bug kode dan kesalahan fungsi tanpa biaya selama 7 hari kalender setelah serah terima berkas akhir. Garansi berlaku untuk fungsi yang disepakati di awal.",
    highlight: "GARANSI 7 HARI KALENDER GRATIS",
    takeaway: "Perbaikan bug kode dan eror fungsional dijamin bebas biaya selama 7 hari kalender pasca serah terima berkas final.",
    takeawayType: "success"
  },
  {
    id: "faq-waktu",
    category: "Timeline",
    badge: "Estimasi Waktu",
    q: "Berapa lama estimasi pengerjaan proyek?",
    a: "Paket dasar memerlukan 1–10 hari kerja. Layanan tambahan dapat memperpanjang jadwal. Estimasi per paket (Tugas Kuliah Harian: 1–3 hari, Landing Page: 3–5 hari, UMKM: 4–7 hari, Compro: 5–8 hari, E-Commerce: 6–9 hari, Skripsi/Akademik: 5–10 hari).",
    highlight: "1 HINGGA 10 HARI KERJA",
    takeaway: "Timeline transparan dan terpantau dengan tahapan terukur: Kick-off, Development, Preview, dan Final Delivery.",
    takeawayType: "primary"
  },
  {
    id: "faq-pembayaran",
    category: "Pembayaran",
    badge: "Skema DP & Termin",
    q: "Bagaimana skema pembayaran di Aksara Tech?",
    a: "Pembayaran dibagi 2 termin: Uang Muka (DP) minimum 50% di awal sebelum penulisan kode dimulai (bersifat non-refundable bila pembatalan sepihak setelah koding jalan), dan pelunasan 50% diselesaikan sebelum penyerahan master berkas final (.zip, .sql, PDF).",
    highlight: "TERMIN 50% DP & 50% PELUNASAN",
    takeaway: "Uang Muka 50% untuk memulai koding, pelunasan 50% dilakukan setelah preview disetujui sebelum pengiriman berkas final.",
    takeawayType: "primary"
  },
  {
    id: "faq-keamanan",
    category: "Keamanan",
    badge: "Kerahasiaan Data",
    q: "Apakah data dan kode sumber proyek saya dijamin aman?",
    a: "Kami menjaga kerahasiaan materi dan kode sumber proyek. Draf disimpan di browser Anda. Saat membuka WhatsApp, isi draf diteruskan ke WhatsApp. Tim kami menerima pesan setelah Anda mengirimnya.",
    highlight: "Kerahasiaan proyek",
    takeaway: "Atur ulang formulir jika memakai perangkat bersama. Jangan cantumkan kata sandi dalam brief.",
    takeawayType: "success"
  },
  {
    id: "faq-deliverables",
    category: "Deliverables",
    badge: "Serah Terima Berkas",
    q: "Apa saja berkas yang akan saya terima saat proyek selesai?",
    a: "Anda akan menerima master berkas arsip Source Code (.zip), Skema Database (.sql), serta Dokumen Rekayasa Sistem (SRS & SDD PDF Terstruktur dan Diagram UML Lengkap) sesuai paket yang disepakati.",
    highlight: "MASTER .ZIP + .SQL + DOKUMEN REKAYASA",
    takeaway: "Source code lengkap, skema database teruji, dan berkas dokumentasi formal berstandar rekayasa perangkat lunak.",
    takeawayType: "primary"
  }
];

// Only move a review here once its source, date and permission to publish are confirmed.
export const TESTIMONIALS = [];

export const REVIEW_PREVIEWS = import.meta.env?.DEV ? [
  {
    id: "testi-1",
    name: "Rian Prawira",
    role: "Mahasiswa Teknik Informatika",
    organization: "Universitas Negeri di Yogyakarta",
    packageUsed: "Tugas Akhir / Skripsi Mahasiswa",
    rating: 5,
    tag: "Akademik & Skripsi",
    date: "Oktober 2026",
    quote: "Sistem web berbasis Laravel dan database MySQL yang dibangun Aksara Tech sangat rapi dan modular. Yang paling krusial, dokumen formal SRS & SDD dan diagram UML-nya (Use Case, Activity, Sequence, ERD) sangat presisi sehingga saya bisa menjawab semua pertanyaan dosen penguji saat sidang tanpa kendala!"
  },
  {
    id: "testi-2",
    name: "Dewi Anggraeni",
    role: "Owner & Founder",
    organization: "Zora Apparel (Brand Fashion)",
    packageUsed: "Website UMKM & Katalog Digital",
    rating: 5,
    tag: "UMKM & Ritel",
    date: "September 2026",
    quote: "Katalog produk interaktif dengan tombol checkout langsung ke WhatsApp sangat memudahkan pembeli kami. Pengerjaan cepat hanya 5 hari kerja, desain elegan di smartphone, dan transparansi harganya sangat jujur tanpa biaya siluman."
  },
  {
    id: "testi-3",
    name: "Hendro Kusuma, S.T.",
    role: "Direktur Operasional",
    organization: "CV Multi Sarana Rekayasa",
    packageUsed: "Company Profile Korporat",
    rating: 5,
    tag: "Korporat & B2B",
    date: "Agustus 2026",
    quote: "Company profile korporat kami sekarang terlihat sangat profesional dan bonafide untuk keperluan presentasi tender rekanan. Struktur kode rapi, alur SOP 4 tahap sangat disiplin, dan serah terima berkas master .zip sangat tertib."
  },
  {
    id: "testi-4",
    name: "Dimas Pratama",
    role: "Marketing Specialist",
    organization: "Kopi Nusantara Roastery",
    packageUsed: "Landing Page Korporat",
    rating: 5,
    tag: "High-Conversion",
    date: "Juli 2026",
    quote: "Landing page kampanye promosi kami menghasilkan tingkat klik dan konversi yang tinggi. Performa load halaman sangat gesit, tata letak visual elegan, dan proses revisinya terstruktur jelas."
  },
  {
    id: "testi-5",
    name: "Satria Ramadhan",
    role: "Pengelola Toko Online",
    organization: "Toko Perkakas Teknik Mandiri",
    packageUsed: "E-Commerce / Toko Daring",
    rating: 5,
    tag: "E-Commerce",
    date: "Juni 2026",
    quote: "Sistem keranjang belanja online yang terhubung langsung ke WhatsApp bisnis kami memangkas waktu input pesanan hingga 70%. Alur transaksi jadi serba otomatis dan rapi."
  },
  {
    id: "testi-6",
    name: "Teguh Wicaksono",
    role: "Software Lead",
    organization: "Digital Agency Partner",
    packageUsed: "Software Maintenance Harian",
    rating: 5,
    tag: "Maintenance Koding",
    date: "Mei 2026",
    quote: "Layanan maintenance koding Rp50.000/hari sangat solutif untuk refactoring kode lama dan perbaikan bug sistem. Komunikasi via WhatsApp korporat sangat responsif dan solutif."
  }
] : [];

export const TRUST_METRICS = [
  { value: "1 – 10 Hari", label: "Disiplin Timeline Pengerjaan", detail: "Jadwal terukur per paket" },
  { value: "Maks 3x", label: "Kuota Revisi Mutlak", detail: "Terstruktur tanpa ambigu" },
  { value: "Rp500.000", label: "Plafon Maksimal Resmi", detail: "Tarif transparan & adil" },
  { value: "100%", label: "Jaminan Kerahasiaan", detail: "Data cleansing policy pasca lunas" }
];
