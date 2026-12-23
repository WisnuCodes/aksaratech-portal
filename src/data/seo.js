import { PACKAGES } from "./catalogData.js";
import { ARTICLES } from "./articles.js";
export const origin = "https://aksaratech-portal.vercel.app";

export const pages = {
  "/": ["Aksara Tech - Aplikasi Web dan Dokumentasi Teknis", "Jelajahi layanan pengembangan web untuk bisnis dan proyek akademik. Coba enam demo desain dan hitung biaya proyek."],
  "/paket": ["Paket Layanan Website | Aksara Tech", "Bandingkan harga, fitur, dan waktu pengerjaan enam paket aplikasi web untuk bisnis dan akademik."],
  ...Object.fromEntries(PACKAGES.map(pkg => ["/paket/" + pkg.id, [
    pkg.shortName + " | Paket Aksara Tech", pkg.description
  ]])),
  "/portofolio": ["Portofolio Interaktif | Aksara Tech", "Jelajahi enam contoh website dan sesuaikan warna, bentuk, serta tipografi sebelum memulai proyek."],
  "/simulasi": ["Simulasi Anggaran | Aksara Tech", "Hitung biaya, uang muka, pelunasan, dan waktu pengerjaan untuk paket dan layanan tambahan pilihan Anda."],
  "/panduan": ["Panduan Pemesanan | Aksara Tech", "Siapkan materi dan ikuti panduan pemesanan dari pemilihan paket hingga pengiriman brief lewat WhatsApp."],
  "/glosarium": ["Glosarium Teknis | Aksara Tech", "Cari arti istilah pengembangan web, hosting, basis data, dan dokumen teknis dalam bahasa Indonesia."],
  "/tentang": ["Tentang Kami | Aksara Tech", "Kenali layanan Aksara Tech untuk pengembangan aplikasi web, perancangan basis data, dan dokumentasi teknis."],
  "/alur-sop": ["Alur Kerja dan Revisi Proyek | Aksara Tech", "Pelajari proses pemesanan, penawaran, revisi, dan serah terima kode sumber."],
  "/eksklusi-server": ["Hosting dan Domain | Aksara Tech", "Pahami layanan server, domain, dan hosting yang dikelola sendiri oleh pemilik website."],
  "/artikel": ["Artikel dan Tips | Aksara Tech", "Baca tips menyusun anggaran website, memilih jenis website bisnis, dan menyiapkan aplikasi untuk skripsi."],
  ...Object.fromEntries(ARTICLES.map(article => ["/artikel/" + article.slug, [
    article.title + " | Aksara Tech", article.description
  ]])),
  "/faq": ["Pertanyaan Umum | Aksara Tech", "Temukan jawaban tentang biaya proyek, revisi, garansi, waktu pengerjaan, dan pembayaran."],
  "/ketentuan": ["Ketentuan Layanan dan Privasi | Aksara Tech", "Baca ketentuan pengerjaan, kepemilikan kode sumber, privasi data, dan garansi proyek."],
  "/pesan": ["Mulai Proyek | Aksara Tech", "Susun kebutuhan proyek, pilih fitur dan preferensi desain, lalu tinjau ringkasan sebelum membuka WhatsApp."]
};

export function metadata(path) {
  path = path.replace(/\/$/, "") || "/";
  const page = pages[path];
  const errorTitle = /^\/(?:error(?:\/|$)|500$|503$)/.test(path)
    ? "Terjadi kesalahan"
    : "404 · Halaman tidak ditemukan";
  const [title, description] = page || [errorTitle + " | Aksara Tech", errorTitle];
  const article = ARTICLES.find(item => path === "/artikel/" + item.slug);
  return {
    title, description,
    canonical: origin + path,
    image: origin + "/social/" + (page && path!=="/" ? path.slice(1).replace("/", "-") : "beranda") + ".jpg",
    robots: page ? "index,follow" : "noindex,nofollow",
    schema: JSON.stringify({
      "@context": "https://schema.org",
      "@type": article ? "Article" : path === "/tentang" ? "AboutPage" : "WebPage",
      name: title, description, url: origin + path,
      ...article && { headline: article.title, datePublished: article.date, inLanguage: "id-ID" },
      isPartOf: { "@type": "WebSite", name: "Aksara Tech", url: origin + "/" },
      publisher: { "@type": "Organization", name: "Aksara Tech", url: origin + "/", logo: origin + "/brand-icon.png" }
    })
  };
}
