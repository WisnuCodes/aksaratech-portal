export const glossary = {
  hosting: "Hosting adalah layanan yang menyediakan tempat dan sumber daya untuk menjalankan situs di internet.",
  domain: "Domain adalah alamat yang diketik pengunjung untuk membuka situs Anda.",
  "addon-new-page": "Halaman tambahan memiliki alamat dan konten sendiri, misalnya halaman karier.",
  "addon-multilanguage": "Pengunjung dapat memilih bahasa untuk tampilan dan konten situs.",
  "addon-custom-module": "Modul khusus menambahkan fungsi di luar paket, seperti pencatatan reservasi.",
  "addon-maintenance-daily": "Pemeliharaan harian mencakup perbaikan kode aplikasi. Pengelolaan server dilakukan terpisah.",
  "addon-srs-sdd": "SRS merinci kebutuhan aplikasi. SDD menjelaskan rancangan teknis untuk memenuhi kebutuhan tersebut.",
  "addon-uml": "UML adalah cara menggambarkan hubungan antarbagian sistem dan alur kerjanya melalui diagram.",
  "addon-seo": "SEO membantu mesin pencari memahami isi dan struktur halaman website.",
  "addon-mysql-crud": "CRUD mencakup empat tindakan pada data, yaitu menambah, membaca, mengubah, dan menghapus.",
  "addon-auth-multi-role": "Hak akses berbeda untuk setiap peran. Misalnya, staf dapat mengubah stok dan pemilik dapat melihat laporan.",
  "addon-payment-gateway": "Layanan yang memproses pembayaran dan memberi tahu aplikasi ketika transaksi berhasil."
};

const terms = [
  // Nama, kepanjangan atau padanan, definisi, contoh penggunaan.
  ["API", "Application Programming Interface", "Aturan yang menentukan cara satu aplikasi meminta data atau menjalankan fungsi di aplikasi lain.", "Saat pembeli memilih kota, toko mengirim tujuan dan berat paket ke API kurir. Kurir mengembalikan pilihan ongkos kirim."],
  ["Basis data", "Database", "Kumpulan data terstruktur yang dapat dicari, diperbarui, dan dihubungkan satu sama lain.", "Toko menyimpan pelanggan dan pesanan di tabel terpisah. Nomor pelanggan menghubungkan setiap pesanan dengan pemiliknya."],
  ["CRUD", "Create, Read, Update, Delete", glossary["addon-mysql-crud"], "Di panel katalog, admin bisa menambah produk, melihat detail, mengganti harga, dan menghapus produk lama."],
  ["Modul khusus", "Custom module", glossary["addon-custom-module"], "Untuk reservasi ruang, modul memeriksa tanggal dan jam agar dua orang tidak memesan ruang yang sama pada waktu yang sama."],
  ["Multi-role", "Hak akses berdasarkan peran", "Sistem membatasi tindakan pengguna sesuai peran yang diberikan pada akunnya.", "Kasir dapat mencatat penjualan. Manajer juga dapat mengubah harga dan mengunduh laporan bulanan."],
  ["Payment gateway", "Gerbang pembayaran", "Layanan yang menghubungkan aplikasi dengan penyedia pembayaran dan menyampaikan status transaksi.", "Setelah pelanggan membayar lewat QRIS, toko menerima konfirmasi dari penyedia lalu memperbarui status pesanan."],
  ["SQL", "Structured Query Language", "Bahasa untuk membaca dan mengubah data di basis data relasional. Berkas .sql juga bisa memuat struktur tabel.", "Pengelola toko menggunakan kueri SQL untuk menjumlahkan nilai pesanan yang sudah dibayar bulan ini."],
  ["Backend", "Sisi server", "Bagian aplikasi yang mengolah permintaan, menjalankan aturan bisnis, dan mengakses data di server.", "Saat pesanan masuk, backend memeriksa stok dan menghitung harga berdasarkan data produk terbaru."],
  ["Autentikasi", "Authentication", "Proses memastikan identitas pengguna sebelum aplikasi memberikan akses ke akun.", "Saat staf masuk ke panel admin, aplikasi memeriksa email dan kata sandi. Peran staf menentukan menu yang boleh dibuka."],
  ["Integrasi", "System integration", "Penghubung antarsistem yang memungkinkan data atau perintah berpindah sesuai aturan yang disepakati.", "Setelah transaksi di kasir, jumlah stok yang tampil di katalog web ikut berkurang."]
];

const web = [
  ["Domain", "Nama domain", "Nama yang memudahkan pengunjung menemukan situs di internet. Domain dapat diarahkan ke layanan hosting yang dipilih.", "Pada alamat https://contoh.id/katalog, contoh.id adalah nama domain dan /katalog adalah jalur halaman."],
  ["Hosting", "Web hosting", glossary.hosting, "Untuk situs katalog, hosting menyajikan berkas halaman dan foto produk. Jika ada panel admin, periksa juga dukungan server dan basis datanya."],
  ["SEO", "Search Engine Optimization", glossary["addon-seo"], "Halaman produk memakai judul spesifik, deskripsi yang sesuai, serta teks alternatif untuk foto. Peringkat pencarian tetap bergantung pada banyak faktor."],
  ["Halaman tambahan", "Additional page", "Halaman dengan alamat dan isi tersendiri di luar cakupan halaman yang sudah disepakati.", "Perusahaan menambahkan /karier berisi lowongan. Menambah paragraf di halaman profil yang ada biasanya cukup dengan menyunting konten."],
  ["Multibahasa", "Multilingual", glossary["addon-multilanguage"], "Versi /id dan /en menampilkan informasi yang sama dalam dua bahasa. Tentukan siapa yang menyiapkan terjemahan sebelum pengerjaan."],
  ["Deployment", "Publikasi aplikasi", "Proses memasang dan mengatur versi aplikasi agar bisa dipakai di lingkungan tujuan.", "Setelah versi uji disetujui, pengembang menerbitkan versi tersebut ke hosting produksi dan memeriksa tautan serta formulir."],
  ["Desain responsif", "Responsive web design", "Tata letak yang menyesuaikan lebar layar agar isi tetap terbaca dan kontrol mudah digunakan.", "Katalog menampilkan tiga kolom di desktop dan satu kolom di ponsel tanpa perlu menggeser layar ke samping."],
  ["Frontend", "Antarmuka web", "Bagian aplikasi yang tampil dan merespons interaksi pengguna di peramban.", "Ketika pengunjung memilih kategori, frontend memperbarui daftar produk dan menandai kategori yang aktif."],
  ["Landing page", "Halaman tujuan", "Halaman yang mengarahkan pengunjung ke satu tindakan utama, seperti mendaftar atau menghubungi penjual.", "Iklan kelas memasak mengarah ke halaman berisi jadwal, harga, dan tombol pendaftaran."],
  ["CMS", "Content Management System", "Sistem pengelolaan konten yang memungkinkan editor memperbarui isi situs melalui panel pengelola.", "Staf sekolah dapat menerbitkan berita, memasang gambar, dan menjadwalkan pengumuman tanpa menyunting kode."],
  ["UI", "User Interface", "Elemen antarmuka yang digunakan untuk membaca informasi dan berinteraksi dengan aplikasi.", "Ukuran tombol, warna pesan kesalahan, serta posisi label pada formulir merupakan keputusan desain UI."],
  ["UX", "User Experience", "Pengalaman pengguna saat menyelesaikan tujuan, termasuk kemudahan memahami alur dan memperbaiki kesalahan.", "Pelanggan bisa mengoreksi alamat pengiriman tanpa harus mengisi ulang seluruh pesanan."]
];

const documents = [
  ["UML", "Unified Modeling Language", "Bahasa visual untuk menggambarkan struktur dan perilaku sistem melalui beberapa jenis diagram.", "Diagram aktivitas memperlihatkan alur persetujuan cuti, sedangkan diagram kelas menggambarkan hubungan antara pegawai dan pengajuan."],
  ["SRS", "Software Requirements Specification", "Dokumen yang menjelaskan kebutuhan pengguna, fungsi aplikasi, batasan, dan kriteria yang harus dipenuhi.", "Untuk fitur peminjaman, SRS menetapkan bahwa anggota hanya dapat meminjam tiga buku sekaligus."],
  ["SDD", "Software Design Description", "Dokumen rancangan teknis yang menjelaskan bagaimana sistem memenuhi kebutuhan dalam SRS.", "Untuk membatasi peminjaman, SDD menjelaskan struktur tabel, cara menghitung pinjaman aktif, dan respons saat batas tercapai."],
  ["Kode sumber", "Source code", "Berkas program yang dapat dibaca dan diubah pengembang untuk memperbaiki atau menambah fungsi aplikasi.", "Untuk mengubah aturan diskon, pengembang menyunting berkas perhitungan harga dan menguji ulang hasilnya."],
  ["Wireframe", "Kerangka halaman", "Sketsa susunan halaman untuk menentukan letak dan urutan informasi sebelum memilih gaya visual.", "Pada halaman katalog, sketsa menunjukkan posisi pencarian, filter, daftar produk, dan tombol untuk membuka detail."],
  ["ERD", "Entity Relationship Diagram", "Diagram yang memetakan entitas data, atribut, dan hubungan di antaranya sebelum basis data dibuat.", "Satu pelanggan dapat memiliki banyak pesanan. Setiap pesanan terhubung ke sejumlah produk melalui detail pesanan."],
  ["Use case", "Kasus penggunaan", "Uraian interaksi antara pengguna atau sistem lain dan aplikasi untuk mencapai tujuan tertentu.", "Kasus penggunaan pembatalan pesanan menjelaskan siapa yang boleh membatalkan, kapan pembatalan diizinkan, dan hasilnya."]
];

const projects = [
  ["Brief", "Ringkasan kebutuhan", "Ringkasan tujuan, pengguna, fitur, dan batasan proyek untuk menyusun penawaran.", "Pemilik kedai menjelaskan bahwa pelanggan perlu melihat menu, memilih cabang, lalu memesan melalui WhatsApp."],
  ["DP", "Down payment", "Uang muka yang dibayarkan sebelum pengerjaan dimulai dan diperhitungkan dalam total biaya.", "Jika total proyek Rp300.000 dan uang muka 50%, pembayaran awal Rp150.000 dan sisa pelunasannya Rp150.000."],
  ["Prototipe", "Prototype", "Model awal tampilan atau alur aplikasi untuk menguji ide sebelum seluruh fungsi dibangun.", "Tim mencoba alur pemesanan dari katalog sampai halaman konfirmasi dengan data contoh dan tanpa transaksi nyata."],
  ["Revisi", "Penyesuaian hasil kerja", "Perubahan terhadap hasil kerja dalam cakupan yang disepakati. Permintaan fitur baru perlu dinilai terpisah.", "Mengganti urutan informasi pada halaman produk dapat termasuk revisi. Menambah sistem poin pelanggan bisa mengubah cakupan."],
  ["Pemeliharaan harian", "Maintenance", glossary["addon-maintenance-daily"], "Tim menelusuri penyebab formulir gagal terkirim, memperbaiki kode, lalu menguji ulang proses pengiriman."],
  ["Bug", "Kesalahan perangkat lunak", "Perilaku aplikasi yang menyimpang dari hasil yang ditetapkan dalam spesifikasi.", "Jika dua barang seharga Rp50.000 menghasilkan total Rp50.000, laporkan langkah pemesanan dan hasil yang seharusnya Rp100.000."],
  ["Ruang lingkup", "Scope of work", "Batas pekerjaan yang disepakati, termasuk fitur, hasil yang diserahkan, dan pekerjaan yang dikecualikan.", "Proyek katalog mencakup daftar produk dan pemesanan lewat WhatsApp. Pembayaran otomatis perlu disepakati secara terpisah."]
];

export const entries = Object.entries({ Web: web, Sistem: terms, Dokumentasi: documents, Proyek: projects })
  .flatMap(([category, items]) => items.map(([name, alias, description, example]) =>
    ({ name, category, alias, description, example })))
  .sort((a,b)=>a.name.localeCompare(b.name,"id"));
