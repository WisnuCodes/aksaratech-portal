import { useState } from "react";
import { Code2, Files, Wallet, History, Server, Lock, Check } from "../atoms/StudioIcons";

const benefits = [
  [Code2, "Kode sumber", "Kode yang mudah dikembangkan",
    "Tim Anda dapat mempelajari struktur aplikasi dan menambah fitur setelah proyek selesai.",
    ["Kode sumber lengkap tanpa penyamaran", "Struktur modul dan folder yang jelas", "Panduan instalasi di komputer lokal"]],
  [Files, "Dokumentasi", "Dari kebutuhan hingga desain sistem",
    "Pilih dokumentasi sesuai kebutuhan proyek dan cakupan paket untuk membantu tim memahami cara kerja aplikasi.",
    ["Spesifikasi kebutuhan perangkat lunak (SRS)", "Deskripsi desain perangkat lunak (SDD)", "Diagram UML dan relasi data (ERD)"]],
  [Wallet, "Biaya proyek", "Harga disepakati sejak awal",
    "Harga paket maksimal Rp500.000. Kami mencantumkan fitur, jadwal, dan biaya dalam surat penawaran sebelum pengerjaan.",
    ["Uang muka 50% dari nilai proyek", "Pelunasan 50% sebelum serah terima", "Biaya tambahan hanya untuk layanan yang Anda minta"]],
  [History, "Proses revisi", "Hingga tiga putaran revisi",
    "Setelah melihat pratinjau pertama, Anda dapat mengirim catatan perbaikan sesuai ruang lingkup proyek.",
    ["Satu daftar tertulis per putaran", "Revisi kecil dan besar dihitung dengan cara yang sama", "Setiap putaran tercatat di lembar kendali"]],
  [Server, "Hosting dan domain", "Anda bebas memilih penyedia",
    "Anda memegang kendali atas akun hosting dan domain. Kami menyerahkan berkas proyek agar Anda bisa menjalankannya sendiri.",
    ["Hak milik kode sumber di tangan Anda", "Akses server tetap milik Anda", "Tanpa biaya langganan server dari Aksara Tech"]],
  [Lock, "Privasi data", "Berkas proyek tetap pribadi",
    "Kami menjaga kerahasiaan identitas, materi akademik, dan informasi bisnis selama dan setelah pengerjaan.",
    ["Publikasi identitas hanya dengan izin", "Kode dan basis data tidak dibagikan ke pihak ketiga", "Arsip internal dihapus berkala setelah pelunasan dan serah terima"]]
];

export default function WhyChooseUsSection() {
  const [active, setActive] = useState(0);
  const [Icon, , title, description, items] = benefits[active];
  return (
    <section className="studio-band benefits">
      <div className="container">
        <h2>Mengapa memilih <span>Aksara Tech?</span></h2>
        <div className="benefit-layout">
          <div className="benefit-options" role="group" aria-label="Keunggulan layanan">
            {benefits.map(([Symbol, label], i) => (
              <button key={label} aria-pressed={i === active} onClick={() => setActive(i)}>
                <Symbol size={20}/>{label}
              </button>
            ))}
          </div>
          <div className="benefit-detail" aria-live="polite">
            <Icon size={40} strokeWidth={1.6} aria-hidden="true"/>
            <h3 key={active}>{title}</h3>
            <p>{description}</p>
            <ul>{items.map(item => <li key={item}><Check size={18}/>{item}</li>)}</ul>
          </div>
        </div>
      </div>
    </section>
  );
}
