import { useState } from "react";
import BenefitArt from "./BenefitArt";
import { Link } from "react-router-dom";
import { Code2, Files, Wallet, History, Server, Lock, Check } from "../atoms/StudioIcons";

const benefits = [
  [Code2, "Kode sumber", "Kode yang mudah dikembangkan",
    "Tim Anda dapat mempelajari struktur aplikasi dan menambah fitur setelah proyek selesai.",
    ["Kode sumber lengkap tanpa penyamaran", "Struktur modul dan folder yang jelas", "Panduan instalasi di komputer lokal"]],
  [Files, "Dokumentasi", "Dari kebutuhan hingga desain sistem",
    "Pilih dokumentasi sesuai kebutuhan proyek dan cakupan paket untuk membantu tim memahami cara kerja aplikasi.",
    ["Spesifikasi kebutuhan perangkat lunak (SRS)", "Deskripsi desain perangkat lunak (SDD)", "Diagram UML dan relasi data (ERD)"]],
  [Wallet, "Biaya proyek", "Harga disepakati sejak awal",
    "Harga paket dasar maksimal Rp500.000. Layanan tambahan dihitung terpisah. Kami mencantumkan fitur, jadwal, dan biaya dalam surat penawaran sebelum pengerjaan.",
    ["Uang muka 50% dari nilai proyek", "Pelunasan 50% sebelum serah terima", "Biaya tambahan hanya untuk layanan yang Anda minta"]],
  [History, "Proses revisi", "Hingga tiga putaran revisi",
    "Setelah melihat pratinjau pertama, Anda dapat mengirim catatan perbaikan sesuai ruang lingkup proyek.",
    ["Satu daftar tertulis per putaran", "Revisi kecil dan besar dihitung dengan cara yang sama", "Setiap putaran tercatat di lembar kendali"]],
  [Server, "Hosting dan domain", "Anda bebas memilih penyedia",
    "Harga paket tidak termasuk hosting dan domain. Anda memilih penyedia, memegang akses akun, dan membayar langsung kepada penyedia.",
    ["Anda mengatur pendaftaran dan perpanjangan domain", "Anda atau penyedia pilihan Anda menangani publikasi situs, konfigurasi, dan pemeliharaan server"],
    "/eksklusi-server"],
  [Lock, "Privasi data", "Berkas proyek tetap pribadi",
    "Kami menjaga kerahasiaan identitas, materi akademik, dan informasi bisnis selama dan setelah pengerjaan.",
    ["Publikasi identitas hanya dengan izin", "Kode dan basis data tidak dibagikan ke pihak ketiga", "Arsip internal dihapus berkala setelah pelunasan dan serah terima"]]
];

export default function WhyChooseUsSection() {
  const [active, setActive] = useState(0);
  const [, , title, description, items, link] = benefits[active];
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
            <BenefitArt key={active} index={active}/>
            <div>
              <h3>{title}</h3>
              <p>{description}</p>
              <ul>{items.map(item => <li key={item}><Check size={18}/>{item}</li>)}</ul>
              {link && <Link to={link}>Lihat ketentuan hosting dan domain</Link>}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
