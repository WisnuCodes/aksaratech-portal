import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Check, ChevronRight, ShieldCheck } from "../components/atoms/StudioIcons";
import ServiceGuide from "./ServiceGuide";

const stages = [
  {
    label: "Pilih paket",
    time: "Tahap awal",
    title: "Tentukan cakupan proyek",
    description: "Bandingkan enam paket bisnis dan akademik dengan harga Rp100.000–Rp500.000. Estimasi pengerjaan berkisar 1–10 hari kerja, tergantung paket.",
    items: [
      "Cocokkan fitur dan berkas yang Anda perlukan dengan isi paket.",
      "Periksa harga paket dan biaya layanan tambahan.",
      <>Pelajari <Link to="/eksklusi-server">batasan layanan hosting dan domain</Link>.</>
    ],
    action: "Bandingkan paket",
    path: "/paket"
  },
  {
    label: "Kirim kebutuhan",
    time: "10–15 menit",
    title: "Ceritakan kebutuhan Anda",
    description: "Isi formulir proyek agar tim kami bisa menilai kebutuhan teknis dan menyiapkan penawaran.",
    items: [
      "Cantumkan nomor WhatsApp aktif dan referensi desain.",
      "Pilih fitur, basis data, dan dokumen seperti SRS, SDD, atau UML.",
      "Simpan nomor permintaan yang dibuat otomatis.",
      "Periksa isian, lalu kirim melalui WhatsApp ke 0856-0038-6692."
    ],
    action: "Isi formulir proyek",
    path: "/pesan"
  },
  {
    label: "Penawaran dan DP",
    time: "1 hari kerja",
    title: "Tinjau surat penawaran",
    description: "Kami memeriksa kelayakan teknis, lalu mengirim surat penawaran bernomor yang memuat rincian pekerjaan, biaya, dan jadwal.",
    items: [
      "Pastikan fitur, berkas akhir, dan jadwal sesuai kesepakatan.",
      "Berikan persetujuan tertulis sebelum membayar uang muka 50%.",
      "Uang muka tidak dapat dikembalikan setelah pengerjaan kode dimulai."
    ],
    action: "Baca ketentuan",
    path: "/ketentuan"
  },
  {
    label: "Revisi dan rilis",
    time: "1–10 hari kerja",
    title: "Uji hasil dan terima berkas",
    description: "Setelah uang muka terverifikasi, kami mengembangkan aplikasi, menyiapkan basis data dan dokumentasi sesuai paket, lalu mengirim pratinjau pertama.",
    items: [
      "Uji aplikasi dan ajukan hingga tiga putaran revisi. Kami mencatat setiap putaran di lembar kendali.",
      "Lunasi sisa 50% sesuai tagihan sebelum serah terima.",
      "Simpan berkas proyek (.zip, .sql, PDF) sesuai paket. Kami membersihkan arsip internal setelah serah terima."
    ],
    action: "Lihat aturan revisi",
    path: "#revisi"
  }
];

const rules = [
  ["Uji pratinjau pertama", "Kuota mulai berlaku setelah Anda menerima pratinjau pertama dan bisa mencoba aplikasi sendiri."],
  ["Kirim satu daftar tertulis", "Gabungkan semua catatan dalam satu daftar per putaran. Setiap daftar yang diproses memakai satu kuota, baik untuk perubahan kecil maupun besar."],
  ["Periksa hasil perbaikan", "Gunakan sisa kuota jika masih ada yang perlu disesuaikan. Setelah tiga putaran, revisi tambahan dikenakan biaya Rp50.000–Rp150.000."]
];

function ProjectArtwork() {
  return (
    <svg className="flow-art" viewBox="0 0 340 196" fill="none" aria-hidden="true">
      <pattern id="flow-dots" width="14" height="14" patternUnits="userSpaceOnUse">
        <circle cx="6" cy="6" r="1.2" fill="#acc6fa"/>
      </pattern>
      <rect width="340" height="196" fill="url(#flow-dots)"/>
      <g transform="rotate(-10 146 100)">
        <rect x="56" y="28" width="163" height="135" rx="13" fill="#1546b8"/>
        <rect x="56" y="22" width="163" height="135" rx="13" fill="#2366f8"/>
        <path d="M74 44h36m-36 12h22" stroke="#a3c4ff" strokeWidth="5" strokeLinecap="round"/>
      </g>
      <g transform="rotate(6 182 101)">
        <rect x="104" y="24" width="152" height="150" rx="13" fill="#96baff"/>
        <rect x="104" y="19" width="152" height="150" rx="13" fill="#fcfdff" stroke="#98b8f8"/>
        <rect x="143" y="11" width="74" height="18" rx="6" fill="#132e69"/>
        {[48,85,122].map((y,i) => (
          <g key={y} transform={`translate(122 ${y})`}>
            <rect width="22" height="22" rx="6" fill={i===2?"#ffcc39":"#1858e5"}/>
            <path d="M5 11l4 4 8-9" stroke={i===2?"#132e69":"#fff"} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M36 6h70" stroke="#719ffb" strokeWidth="6" strokeLinecap="round"/>
            <path d="M36 16h45" stroke="#d0e1fe" strokeWidth="5" strokeLinecap="round"/>
          </g>
        ))}
      </g>
      <g transform="translate(277 75) rotate(35)">
        <rect width="21" height="88" rx="6" fill="#ffca32"/>
        <path d="M15 0q6 0 6 6v79h-6Z" fill="#efa719"/>
        <path d="M0 10h21v7H0ZM0 85h21L10.5 106Z" fill="#123778"/>
        <path d="M0 85h21l-6 12H6Z" fill="#ffe7ba"/>
      </g>
      <path d="M42 143v18m-9-9h18M288 38v18m-9-9h18" stroke="#215bf4" strokeWidth="3"/>
    </svg>
  );
}

export default function WorkflowPage() {
  const [selected, setSelected] = useState(0);
  const current = stages[selected];
  const detail = useRef(null);

  function showNextStage() {
    setSelected(selected + 1);
    detail.current.focus({ preventScroll: true });
    if (detail.current.getBoundingClientRect().top < 90) {
      detail.current.scrollIntoView({ block: "start" });
    }
  }

  return (
    <ServiceGuide
      breadcrumb="Alur SOP"
      title={<>Alur kerja <span>proyek</span></>}
      intro={<>Ikuti empat tahap dari pemilihan paket hingga serah terima. Cek waktu pengerjaan, jadwal pembayaran, dan <a href="#revisi">aturan revisi</a>.</>}
      artwork={<ProjectArtwork/>}
    >
      <section className="container flow-guide" aria-label="Tahapan proyek">
        <ol className="flow-rail">
          {stages.map((stage,i) => (
            <li key={stage.label} className="reveal-step" data-done={i < selected}>
              <button aria-pressed={selected === i} aria-controls="stage-details" onClick={() => setSelected(i)}>
                <span>0{i+1}</span>
                <span>{stage.label}<small>{stage.time}</small></span>
                <ChevronRight size={19}/>
              </button>
            </li>
          ))}
        </ol>
        <div className="flow-detail" ref={detail} tabIndex={-1} id="stage-details" aria-live="polite">
          <small>Tahap {selected+1} dari {stages.length}</small>
          <h2>{current.title}</h2>
          <p>{current.description}</p>
          <ul>{current.items.map((item,i) => <li key={i}><Check size={18}/><span>{item}</span></li>)}</ul>
          <div className="flow-actions">
            <Link data-action="primary" to={current.path} reloadDocument={current.path.startsWith("#")}>{current.action}<ArrowUpRight size={18}/></Link>
            {selected < stages.length-1 && (
              <button data-action="secondary" onClick={showNextStage}>Tahap berikutnya <ChevronRight size={17}/></button>
            )}
          </div>
        </div>
      </section>

      <section className="flow-rules" id="revisi">
        <div className="container">
          <div>
            <h2>Hingga tiga putaran <span>revisi</span></h2>
            <aside>
              <ShieldCheck size={26}/>
              <div><h3>Garansi bug 7 hari</h3>
                <p>Setelah revisi ketiga atau serah terima, kami tetap memperbaiki bug kode selama tujuh hari kalender.</p>
              </div>
            </aside>
          </div>
          <ol>{rules.map(([title, text]) => (
            <li key={title}><h3>{title}</h3><p>{text}</p></li>
          ))}</ol>
        </div>
      </section>
    </ServiceGuide>
  );
}
