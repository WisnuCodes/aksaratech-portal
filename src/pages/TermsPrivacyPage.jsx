import { notify } from "../utils/notify";
import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import './terms.css';
import {
  FileText,
  ShieldCheck,
  AlertTriangle,
  RefreshCw,
  Lock,
  CheckCircle2,
  Copy,
  Check,
  Printer,
  ChevronRight,
  MessageCircle,
  FileCheck,
  CreditCard,
  Building,
  List
} from '../components/atoms/StudioIcons';
import { BUSINESS_INFO } from '../data/catalogData';

const sections = [
  {
    id: 'identitas',
    number: '1',
    title: 'Identitas Usaha & Saluran Komunikasi Tunggal',
    topic: 'Identitas dan kontak',
    icon: Building,
    summary: 'Seluruh transaksi dan komunikasi sah hanya melalui nomor WhatsApp resmi tunggal Aksara Tech.',
    content: (
      <div className="terms-clause-content">
        <p className="terms-lead-text">
          <strong>AKSARA TECH</strong> adalah penyedia jasa rekayasa perangkat lunak mandiri (<em>Digital Solutions &amp; Software Engineering</em>) yang beroperasi secara transparan, independen, dan terstandar.
        </p>

        <div className="terms-callout-box">
          <div className="terms-callout-header">
            <ShieldCheck size={18} />
            <strong className="terms-callout-title">Saluran Komunikasi &amp; Transaksi Tunggal:</strong>
          </div>
          <p className="terms-callout-desc">
            Seluruh konsultasi teknis, verifikasi kebutuhan, penerbitan surat penawaran, penagihan termin pembayaran, serta penyerahan master berkas koding dilakukan secara tunggal melalui kontak WhatsApp resmi: <strong>{BUSINESS_INFO.phoneDisplay}</strong> ({BUSINESS_INFO.phoneInternational}).
          </p>
        </div>

        <p className="terms-note-text">
          Catatan: Aksara Tech tidak bertanggung jawab atas kesepakatan verbal, transaksi finansial, atau pengalihan dana yang dilakukan di luar saluran resmi tersebut.
        </p>
      </div>
    )
  },
  {
    id: 'eksklusi',
    number: '2',
    title: 'Batasan Ruang Lingkup Mutlak (Eksklusi Server & Hosting)',
    topic: 'Batas layanan',
    icon: AlertTriangle,
    summary: 'Fokus murni rekayasa software. Aksara Tech tidak menyediakan, mengelola, atau menagih biaya server/hosting.',
    content: (
      <div className="terms-clause-content">
        <p className="terms-lead-text">
          Aksara Tech berfokus murni pada rekayasa perangkat lunak (<em>software engineering</em>), pembuatan kode sumber aplikasi, perancangan basis data, dan penyusunan dokumen formal rekayasa (SRS &amp; SDD).
        </p>

        <div className="terms-callout-box">
          <div className="terms-callout-header">
            <AlertTriangle size={18} />
            <strong className="terms-callout-title">Hal-Hal Tegas di Luar Tanggung Jawab Aksara Tech:</strong>
          </div>
          <ul className="terms-bullet-list">
            {[
              'Penyewaan, registrasi, atau perpanjangan domain internet (.com, .id, dll).',
              'Pembelian langganan server, cPanel, VPS, Cloud Hosting, atau dedicated server.',
              'Proses deployment rilis berkas ke server pihak ketiga milik Klien.',
              'Penanganan kendala server down, serangan DDoS, atau gangguan infrastruktur penyedia hosting.'
            ].map((item, idx) => (
              <li key={idx} className="terms-bullet-item">
                <span className="terms-dot">•</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="terms-callout-box subtle">
          <p className="terms-callout-desc">
            <strong>Software Maintenance Harian (Rp 50.000/hari):</strong> Murni terbatas pada pemeliharaan baris kode, penanganan error logika, refactoring script, dan penyesuaian fungsi aplikasi — <em>bukan</em> pemeliharaan mesin server fisik atau cloud pihak ketiga.
          </p>
        </div>
      </div>
    )
  },
  {
    id: 'revisi',
    number: '3',
    title: 'Kebijakan Kuota Revisi Maksimal 3 Kali Mutlak',
    topic: 'Revisi',
    icon: RefreshCw,
    summary: 'Seluruh paket dibatasi kuota revisi maksimal 3 kali mutlak pasca penyerahan pratinjau pertama (Preview 1).',
    content: (
      <div className="terms-clause-content">
        <p className="terms-lead-text">
          Demi kepastian jadwal rilis yang tepat waktu dan transparansi kerja kedua belah pihak, seluruh paket di Aksara Tech mencakup fasilitas kuota revisi <strong>MAKSIMAL 3 KALI secara mutlak</strong> setelah pratinjau pertama (Preview 1) diserahkan:
        </p>

        <div className="terms-steps-grid">
          {[
            {
              title: 'Berlaku Menyeluruh Tanpa Pembedaan Minor / Mayor',
              desc: 'Seluruh bentuk koreksi—baik penyesuaian tata letak teks maupun perubahan alur kerja—dihitung dalam jatah kuota 3 kali yang sama.'
            },
            {
              title: 'Format Daftar Poin Terstruktur (Revision List)',
              desc: 'Setiap pengajuan revisi wajib dirangkum secara tertulis dalam 1 daftar tersusun rapi agar pengembang dapat mengerjakannya secara simultan.'
            },
            {
              title: 'Mekanisme Add-on Pasca Kuota Ke-3',
              desc: 'Permintaan penyesuaian setelah kuota 3 kali habis dialihkan sebagai modul Add-on resmi berbayar dan memerlukan konfirmasi tertulis baru.'
            }
          ].map((rule, idx) => (
            <div key={idx} className="terms-step-card">
              <div className="terms-step-indicator">
                <CheckCircle2 size={16} />
                <strong className="terms-step-title">{rule.title}</strong>
              </div>
              <p className="terms-step-desc">{rule.desc}</p>
            </div>
          ))}
        </div>
      </div>
    )
  },
  {
    id: 'pembayaran',
    number: '4',
    title: 'Skema Finansial & Pembayaran Dua Termin (50:50)',
    topic: 'Pembayaran',
    icon: CreditCard,
    summary: 'Pembayaran terbagi transparan menjadi 2 termin: Uang Muka 50% di awal dan Pelunasan 50% pasca preview disetujui.',
    content: (
      <div className="terms-clause-content">
        <p className="terms-lead-text">
          Aksara Tech menerapkan transparansi finansial penuh tanpa biaya siluman melalui skema termin pembayaran 50:50 yang terstruktur:
        </p>

        <div className="terms-payment-grid">
          <div className="terms-payment-card">
            <div className="terms-payment-header">
              <CreditCard size={18} />
              <strong>Termin 1: Uang Muka (DP 50%)</strong>
            </div>
            <p className="terms-payment-desc">
              Wajib diselesaikan sebelum kick-off penulisan kode dimulai. Bersifat <strong>non-refundable</strong> apabila Klien membatalkan proyek secara sepihak setelah proses koding berjalan.
            </p>
          </div>

          <div className="terms-payment-card highlight">
            <div className="terms-payment-header">
              <CheckCircle2 size={18} />
              <strong>Termin 2: Pelunasan (50%)</strong>
            </div>
            <p className="terms-payment-desc">
              Wajib diselesaikan setelah hasil preview disetujui, sebelum penyerahan master berkas final (.zip, .sql, PDF dokumentasi) dan sebelum masa garansi resmi aktif.
            </p>
          </div>
        </div>
      </div>
    )
  },
  {
    id: 'kerahasiaan',
    number: '5',
    title: 'Jaminan Kerahasiaan 100% & Data Cleansing Policy',
    topic: 'Privasi dan data',
    icon: Lock,
    summary: 'Perlindungan penuh data sensitif klien dan pembersihan lingkungan pengujian pasca serah terima.',
    content: (
      <div className="terms-clause-content">
        <p className="terms-lead-text">
          Aksara Tech menjamin kerahasiaan penuh atas identitas Klien, brief materi bisnis, data sensitif, dan seluruh kode sumber proyek yang dikembangkan.
        </p>

        <div className="terms-callout-box">
          <div className="terms-callout-header">
            <Lock size={18} />
            <strong className="terms-callout-title">Protokol Sanitasi Data (Data Cleansing Policy):</strong>
          </div>
          <p className="terms-callout-desc">
            Seluruh berkas pengujian, basis data dummy uji coba, dan kredensial sementara yang tersimpan di lingkungan sistem internal kami akan dibersihkan secara permanen pasca proyek dinyatakan lunas dan serah terima tuntas.
          </p>
        </div>
      </div>
    )
  },
  {
    id: 'garansi',
    number: '6',
    title: 'Garansi Pemeliharaan Kode 1 Minggu (7 Hari Kalender)',
    topic: 'Garansi',
    icon: ShieldCheck,
    summary: 'Jaminan perbaikan bug dan galat runtime gratis selama 7 hari kalender pasca penyerahan berkas master.',
    content: (
      <div className="terms-clause-content">
        <p className="terms-lead-text">
          Setiap proyek resmi Aksara Tech dilindungi oleh <strong>Garansi Perbaikan Bug Kode selama 1 Minggu (7 hari kalender)</strong> pasca serah terima berkas final:
        </p>

        <ul className="terms-bullet-list">
          <li className="terms-bullet-item">
            <span className="terms-dot">•</span>
            <span><strong>Cakupan Garansi:</strong> Penanganan galat fungsi (<em>runtime error</em>), kesalahan sintaks koding, atau ketidaksesuaian fungsional terhadap lembar brief teknis awal.</span>
          </li>
          <li className="terms-bullet-item">
            <span className="terms-dot">•</span>
            <span><strong>Pengecualian:</strong> Tidak mencakup penambahan fitur baru di luar lembar kesepakatan awal (fitur baru dialihkan ke Add-on resmi).</span>
          </li>
          <li className="terms-bullet-item">
            <span className="terms-dot">•</span>
            <span><strong>Gugurnya Garansi:</strong> Garansi gugur otomatis apabila source code telah dimodifikasi mandiri oleh pihak ketiga atau kendala server hosting eksternal milik klien.</span>
          </li>
        </ul>
      </div>
    )
  },
  {
    id: 'serah-terima',
    number: '7',
    title: 'Penyerahan Hak Cipta & Berkas Master Final',
    topic: 'Hak cipta dan berkas',
    icon: FileCheck,
    summary: 'Kepemilikan kode sumber penuh 100% dialihkan ke Klien tanpa enkripsi atau kunci lisensi.',
    content: (
      <div className="terms-clause-content">
        <p className="terms-lead-text">
          Setelah pelunasan 100% diterima, Aksara Tech menyerahkan seluruh deliverables master secara lengkap tanpa retensi:
        </p>

        <div className="terms-callout-box">
          <ul className="terms-bullet-list">
            <li className="terms-bullet-item">
              <CheckCircle2 size={16} />
              <span><strong>Master Source Code Penuh (.zip):</strong> Kode sumber bersih terstruktur tanpa proteksi obfuscation.</span>
            </li>
            <li className="terms-bullet-item">
              <CheckCircle2 size={16} />
              <span><strong>Skema Basis Data (.sql):</strong> Struktur tabel relasional siap impor dengan integritas relasi.</span>
            </li>
            <li className="terms-bullet-item">
              <CheckCircle2 size={16} />
              <span><strong>Dokumen Rekayasa (SRS &amp; SDD):</strong> Berkas PDF formal &amp; Diagram UML lengkap (sesuai spesifikasi paket).</span>
            </li>
          </ul>
        </div>

        <p className="terms-note-text">
          Seluruh hak guna dan kepemilikan kode sumber diserahkan secara bebas dan mutlak kepada pihak Klien.
        </p>
      </div>
    )
  }
];

export default function TermsPrivacyPage() {
  const [active, setActive] = useState("all");
  const [status, setStatus] = useState("");
  const layout = useRef(null);

  function choose(id) {
    setActive(id);
    if (layout.current.getBoundingClientRect().top < 86) {
      layout.current.scrollIntoView({ behavior: "instant" });
    }
  }

  async function copySummary() {
    const summary = `[KETENTUAN LAYANAN RESMI AKSARA TECH]
1. Kontak Tunggal: WA ${BUSINESS_INFO.phoneDisplay} (${BUSINESS_INFO.phoneInternational})
2. Eksklusi Server: Software murni, tidak melayani sewa hosting/domain/cPanel.
3. Kuota Revisi: Maksimal 3 kali mutlak (minor/mayor dihitung merata).
4. Termin Pembayaran: DP 50% non-refundable & Pelunasan 50% sebelum serah terima berkas.
5. Kerahasiaan: Jaminan kerahasiaan 100% & Data Cleansing Policy pasca serah terima.
6. Garansi Kode: Bebas bug 7 hari kalender pasca rilis master.
7. Deliverables: Full Master Source Code (.zip), .sql relasional, dan SRS/SDD PDF.`;
    try {
      await navigator.clipboard.writeText(summary);
      setStatus("Tersalin");
      notify("Ringkasan ketentuan disalin");
    } catch {
      setStatus("Gagal menyalin");
      notify("Tidak dapat menyalin ringkasan.", true);
    }
  }

  return (
    <div className="terms-page">
      <div className="terms-hero">
        <div className="container">
          <div>
            <nav aria-label="Lokasi halaman" className="terms-path">
              <Link to="/">Beranda</Link><ChevronRight size={15}/> Ketentuan layanan
            </nav>
            <h1>Ketentuan layanan <br/><span>dan kebijakan privasi</span></h1>
            <p>Pelajari cakupan layanan, pembayaran, revisi, dan cara Aksara Tech menjaga data serta hak Anda atas kode sumber.</p>
            <div className="terms-actions">
              <button type="button" onClick={copySummary} onBlur={() => setStatus("")}>
                {status === "Tersalin" ? <Check size={17}/> : <Copy size={17}/>}
                <span>{status || "Salin ringkasan"}</span>
              </button>
              <button type="button" onClick={() => window.print()}><Printer size={17}/>Cetak</button>
            </div>
          </div>
          <img src="/terms-document.svg" alt="" width="390" height="280"/>
        </div>
      </div>
      <div className="container terms-layout" ref={layout}>
        <aside>
          <nav aria-label="Daftar pasal" className="terms-index">
            <h2>Daftar pasal</h2>
            <button type="button" onClick={() => choose("all")} aria-pressed={active === "all"}>
              <List size={18}/> Semua pasal <span>{sections.length}</span>
            </button>
            {sections.map(({id,number,topic}) => (
              <button type="button" key={id} aria-pressed={active === id} onClick={() => choose(id)}>
                <span>0{number}</span>{topic}
              </button>
            ))}
          </nav>
          <select aria-label="Pilih pasal" value={active} onChange={e => choose(e.target.value)}>
            <option value="all">Semua pasal ({sections.length})</option>
            {sections.map(s => <option key={s.id} value={s.id}>Pasal {s.number} - {s.topic}</option>)}
          </select>
        </aside>
        <div className="terms-reader">
          <div className="terms-meta">
            <span><FileText size={16}/> AT/LEGAL/SOP-V1.4</span>
            Aksara Tech Enterprise Solutions
          </div>
          {sections.map(({id,number,title,summary,content,icon: Icon}) => (
            <article key={id} id={"pasal-"+number} hidden={active !== "all" && active !== id}>
              <div className="terms-kicker"><Icon size={18}/> Pasal {number}</div>
              <h2>{title}</h2>
              <p className="terms-summary">{summary}</p>
              {content}
            </article>
          ))}
          <section className="terms-acceptance">
            <h2>Persetujuan ketentuan layanan</h2>
            <p>Dengan mengirimkan lembar brief kebutuhan dan menyelesaikan pembayaran Uang Muka (DP 50%), Klien dinyatakan telah membaca, memahami, dan menyetujui seluruh ketentuan tata kelola operasional Aksara Tech di atas secara mutlak.</p>
            <a href={"https://wa.me/"+BUSINESS_INFO.waNumber+"?text=Halo%20Aksara%20Tech,%20saya%20ingin%20berkonsultasi%20terkait%20Ketentuan%20Layanan%20dan%20SOP%20Kerja."}
              target="_blank" rel="noopener noreferrer"><MessageCircle size={18}/>Tanya via WhatsApp</a>
          </section>
        </div>
      </div>
    </div>
  );
}
