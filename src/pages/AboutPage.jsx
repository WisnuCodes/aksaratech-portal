import { useState } from "react";
import { Link } from "react-router-dom";
import ServiceGuide from "./ServiceGuide";
import PackagePreview from "./PackagePreview";
import { ChevronDown, Code2, Files, Database, ArrowUpRight, Calendar, Clock3, MessageCircle, Layers } from "../components/atoms/StudioIcons";
import { BUSINESS_INFO, PACKAGES, TECH_STACKS } from "../data/catalogData";
import { formatPriceRange, formatWorkdays } from "../utils/displayFormat";
import "./about.css";

const services = [
  [Code2, "Aplikasi web", "Kami menyusun halaman berdasarkan tindakan yang ingin dilakukan pengunjung, seperti mencari produk, mengisi formulir, atau membuat pesanan. Tampilan menyesuaikan layar ponsel dan desktop."],
  [Database, "Basis data dan hak akses", "Kami memetakan informasi yang perlu disimpan, hubungan antardata, dan siapa yang boleh mengubahnya. Misalnya, staf toko dapat memperbarui stok, sementara pemilik meninjau laporan."],
  [Files, "Dokumentasi teknis", "Sesuai paket, kami menyusun spesifikasi kebutuhan (SRS), rancangan sistem (SDD), dan diagram UML. Dokumen ini membantu Anda menelusuri hubungan antara kebutuhan pengguna dan cara kerja aplikasi."]
];

const examples = [
  {
    audience: "Pelaku usaha", id: "umkm-katalog",
    title: "Katalog untuk kedai kopi",
    need: "Pemilik kedai sering mengirim ulang foto menu dan daftar harga setiap kali ada pertanyaan di WhatsApp.",
    solution: "Pelanggan bisa mencari produk di katalog dan meneruskan pesanan ke WhatsApp. Saat harga berubah, pemilik cukup memperbaruinya di panel pengelola."
  },
  {
    audience: "Organisasi", id: "company-profile",
    title: "Profil untuk yayasan pendidikan",
    need: "Calon mitra perlu memahami program yayasan, melihat kegiatan sebelumnya, dan menemukan kontak pengurus.",
    solution: "Kami memisahkan profil, program, dan dokumentasi kegiatan ke halaman yang mudah ditelusuri. Formulir kontak memberi calon mitra jalur langsung untuk mengajukan kerja sama."
  },
  {
    audience: "Mahasiswa", id: "skripsi-akademik",
    title: "Sistem peminjaman untuk penelitian",
    need: "Seorang mahasiswa ingin menguji alur peminjaman buku dan menjelaskan bagaimana sistem membatasi jumlah pinjaman aktif.",
    solution: "Aturan peminjaman dicatat di SRS. Rancangan tabel dan alur validasi dijelaskan di SDD, lalu diuji dengan data contoh untuk membandingkan hasil aplikasi dengan aturan tersebut."
  }
];

function ProjectExamples() {
  const [selected, setSelected] = useState(examples[0]);
  const pkg = PACKAGES.find(item => item.id === selected.id);
  return (
    <section className="about-examples">
      <div className="container">
        <h2>Contoh kebutuhan proyek</h2>
        <div className="about-options" role="group" aria-label="Pilih contoh proyek">
          {examples.map(item => (
            <button key={item.id} type="button" aria-pressed={item.id === selected.id}
              aria-controls="about-example" onClick={() => setSelected(item)}>
              {item.audience}
            </button>
          ))}
        </div>
        <div id="about-example" aria-live="polite">
          <div>
            <h3>{selected.title}</h3>
            <p>{selected.need}</p>
            <p>{selected.solution}</p>
          </div>
          <div className="about-package">
            <PackagePreview number={pkg.number}/>
            <Link to={"/paket/" + pkg.id}>Paket {pkg.shortName} <ArrowUpRight size={17}/></Link>
            <p>{formatPriceRange(pkg.minPrice,pkg.maxPrice)} · {formatWorkdays(pkg.minDays,pkg.maxDays)}</p>
          </div>
        </div>
      </div>
    </section>
  );
}


function StudioArt() {
  return <svg className="flow-art" viewBox="0 0 340 210" fill="none" aria-hidden="true">
    <pattern id="about-dots" width="14" height="14" patternUnits="userSpaceOnUse">
      <circle cx="7" cy="7" r="1.2" fill="#a2bffe"/>
    </pattern>
    <rect width="340" height="210" fill="url(#about-dots)"/>
    <path d="M126 188h88l-14-36h-60Z" fill="#739fff"/>
    <rect x="105" y="184" width="130" height="9" rx="4" fill="#123778"/>
    <rect x="49" y="22" width="242" height="145" rx="14" fill="#123778"/>
    <rect x="49" y="16" width="242" height="143" rx="14" fill="#1655e6"/>
    <rect x="59" y="26" width="222" height="112" rx="6" fill="#fcfdff"/>
    <path d="M59 47h222" stroke="#cadcff" strokeWidth="2"/>
    {[72,82,92].map(x=><circle key={x} cx={x} cy="37" r="3" fill={x===72?"#ffbf21":"#9bbcff"}/>)}
    <path d="M158 67h92m-92 15h65m-65 15h82m-82 15h38" stroke="#96baff" strokeWidth="6" strokeLinecap="round"/>
    <g className="about-code" transform="rotate(-8 86 98)">
      <rect x="18" y="58" width="116" height="89" rx="12" fill="#103679"/>
      <path d="m57 85-17 17 17 17m37-34 17 17-17 17m-11-43-14 52" stroke="#f9fcff" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round"/>
    </g>
    <path d="M248 105v64l17-16 17 28 16-10-16-26 23-6Z" fill="#ffca32" stroke="#f7faff" strokeWidth="3"/>
  </svg>;
}

export default function AboutPage() {
  return (
    <ServiceGuide breadcrumb="Tentang kami" title={<>Tentang <span>Aksara Tech</span></>}
      intro="Aksara Tech adalah studio pengembangan web yang berdiri pada Oktober 2026. Kami membantu pelaku usaha, organisasi, dan mahasiswa membangun aplikasi yang bisa mereka kelola sendiri."
      artwork={<StudioArt/>}>
      <section className="container about-story">
        <div className="reveal-item">
          <h2>Tujuan kami</h2>
          <p>Kami membantu Anda menentukan fitur yang paling penting bagi pengguna dan tim Anda. Sebelum pengembangan dimulai, kami menjelaskan manfaat setiap pilihan, biaya yang diperlukan, dan waktu pengerjaannya.</p>
          <p>Untuk usaha yang menerima pesanan melalui WhatsApp, katalog digital dapat memudahkan pelanggan memilih produk dan menghubungi penjual. Jika pelanggan perlu menyelesaikan transaksi langsung di situs, kami merancang alur belanja dari pemilihan produk hingga konfirmasi pembayaran.</p>
          <p>Setelah proyek selesai, Anda tetap memegang kendali atas aplikasi. Kami menyerahkan kode sumber dan seluruh berkas yang disepakati agar tim Anda dapat memelihara aplikasi secara mandiri atau melanjutkan pengembangannya bersama mitra pilihan Anda.</p>
        </div>
        <aside className="reveal-item" aria-label="Profil singkat Aksara Tech">
          <h3>Profil singkat</h3>
          <dl>
            <div><dt><Calendar size={18}/>Berdiri</dt><dd><time dateTime="2026-10">Oktober 2026</time></dd></div>
            <div><dt><Layers size={18}/>Layanan</dt><dd>{PACKAGES.length} paket web dan akademik</dd></div>
            <div><dt><Clock3 size={18}/>Jam layanan</dt><dd>08.00–22.00 WIB</dd></div>
            <div><dt><MessageCircle size={18}/>WhatsApp</dt><dd><a href={"https://wa.me/"+BUSINESS_INFO.waNumber}>{BUSINESS_INFO.phoneDisplay}<ArrowUpRight size={16}/></a></dd></div>
          </dl>
        </aside>
      </section>
      <ProjectExamples/>
      <section className="container about-work">
        <div>
          <h2>Apa yang kami kerjakan</h2>
          <p>Kebutuhan setiap proyek berbeda. Anda bisa memilih paket berdasarkan fungsi aplikasi, cara mengelola data, dan dokumen yang diperlukan.</p>
          <Link data-action="secondary" to="/paket">Bandingkan paket <ArrowUpRight size={17}/></Link>
        </div>
        <div>{services.map(([Icon,title,copy])=><article key={title} className="reveal-item">
          <Icon size={27}/><div><h3>{title}</h3><p>{copy}</p></div>
        </article>)}
          <Link to="/glosarium">Kenali istilah teknis <ArrowUpRight size={17}/></Link>
        </div>
      </section>
      <section id="teknologi" className="container about-work about-tech">
        <div>
          <h2>Teknologi yang kami gunakan</h2>
          <p>Setiap proyek memakai kombinasi alat yang berbeda. Kami menyesuaikannya dengan fitur yang dibutuhkan, lingkungan hosting, dan kemampuan tim Anda untuk merawat aplikasi.</p>
        </div>
        <div>
          {Object.entries({frontend:"Antarmuka web", backend:"Server dan API", database:"Basis data", modeling:"Dokumentasi dan kode"}).map(([key,label]) => (
            <details key={key} className="reveal-item" open={key === "frontend"}>
              <summary>{label}<ChevronDown size={18}/></summary>
              <dl>
                {TECH_STACKS[key].map(item => (
                  <div key={item.name}><dt>{item.name}</dt><dd>{item.desc}</dd></div>
                ))}
              </dl>
            </details>
          ))}
        </div>
      </section>
      <section className="about-terms">
        <div className="container about-work">
          <div>
            <h2>Cara kami bekerja</h2>
            <p>Anda bisa memeriksa biaya sebelum memesan dan menguji aplikasi sebelum melunasi pembayaran.</p>
            <Link to="/alur-sop">Lihat alur kerja <ArrowUpRight size={17}/></Link>
          </div>
          <div>
            <article className="reveal-item"><div>
              <h3>Kesepakatan sebelum pengerjaan</h3>
              <p>Ceritakan tujuan, calon pengguna, fitur utama, dan jadwal yang Anda inginkan melalui formulir. Kami meninjau kebutuhan tersebut dan mengirim penawaran melalui WhatsApp. Pengerjaan dimulai setelah Anda menyetujui rincian dan uang muka {BUSINESS_INFO.dpPercent}% terverifikasi.</p>
            </div></article>
            <article className="reveal-item"><div>
              <h3>Pratinjau dan revisi</h3>
              <p>Coba alur utama aplikasi, lalu kumpulkan catatan dalam satu daftar per putaran. Setiap proyek mencakup hingga {BUSINESS_INFO.revisionMax} putaran revisi sesuai kesepakatan. Kami membahas biaya dan waktu untuk fitur baru secara terpisah.</p>
            </div></article>
            <article className="reveal-item"><div>
              <h3>Serah terima dan garansi</h3>
              <p>Setelah pelunasan, Anda menerima kode sumber, berkas basis data, dan dokumentasi sesuai paket. Simpan salinan berkas tersebut. Anda bebas memilih penyedia hosting dan domain. Garansi perbaikan bug berlaku tujuh hari kalender setelah serah terima.</p>
              <Link to="/eksklusi-server">Ketentuan hosting <ArrowUpRight size={17}/></Link>
              <Link to="/ketentuan">Layanan dan privasi <ArrowUpRight size={17}/></Link>
            </div></article>
          </div>
        </div>
      </section>
    </ServiceGuide>
  );
}
