import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Check, Layers, Calculator, LayoutGrid, FileCheck, Send } from "../components/atoms/StudioIcons";
import { ServiceIntro } from "./ServiceGuide";
import "./guide.css";

const tasks = [
  "Tujuan proyek dan calon pengguna",
  "Daftar fitur yang wajib tersedia",
  "Logo, teks, dan gambar yang sudah ada",
  "Referensi tampilan yang disukai",
  "Batas anggaran dan target selesai"
];

const steps = [
  [Layers, "Tentukan paket", "Pilih tujuan proyek di katalog untuk melihat rekomendasi. Bandingkan fitur dan hasil yang Anda terima dari setiap paket.", "/paket", "Bandingkan paket"],
  [Calculator, "Hitung biaya dan waktu", "Pilih layanan tambahan yang Anda butuhkan. Periksa total biaya, uang muka, pelunasan, dan estimasi waktu pengerjaan.", "/simulasi", "Simulasikan biaya"],
  [LayoutGrid, "Pilih referensi desain", "Coba beberapa konsep, warna, dan jenis huruf. Pilih “Gunakan desain ini” untuk membawa desain dan paketnya ke formulir.", "/portofolio", "Jelajahi portofolio"],
  [FileCheck, "Isi dan periksa brief", "Lengkapi kontak, tujuan proyek, dan daftar fitur. Pastikan tautan materi bisa dibuka, lalu periksa paket dan layanan tambahan di ringkasan.", "/pesan", "Buka formulir"],
  [Send, "Kirim lewat WhatsApp", "Pilih “Buka WhatsApp”, periksa pesan, lalu kirim. Tunggu konfirmasi cakupan, biaya, dan jadwal dari tim sebelum membayar uang muka.", "/alur-sop", "Lihat alur setelah pemesanan"]
];

function GuideArtwork() {
  return (
    <svg className="flow-art" viewBox="0 0 340 196" fill="none" aria-hidden="true">
      <pattern id="guide-dots" width="14" height="14" patternUnits="userSpaceOnUse">
        <circle cx="6" cy="6" r="1.2" fill="#abcaff"/>
      </pattern>
      <rect width="340" height="196" fill="url(#guide-dots)"/>
      <g transform="rotate(-6 170 98)">
        <path d="M54 47h232v124H189q-19 17-38 0H54z" fill="#123d9e" stroke="#123d9e" strokeWidth="12" strokeLinejoin="round"/>
        <rect x="48" y="34" width="244" height="136" rx="10" fill="#1655e6"/>
        <path d="M61 34q57-20 109 0 52-20 109 0v127q-57-16-109 4-52-20-109-4z" fill="#96baff"/>
        <path d="M61 25q57-20 109 0v132q-52-20-109-4z" fill="#fcfdff" stroke="#95b8ff"/>
        <path d="M170 25q52-20 109 0v128q-57-16-109 4z" fill="#f4f8ff" stroke="#95b8ff"/>
        <path d="M235 16l22 3v42l-11-9-11 7z" fill="#ffc52b"/>
        <path d="M81 43h44" stroke="#13336c" strokeWidth="8" strokeLinecap="round"/>
        <path d="M81 62h68M81 77h54M81 92h68M81 107h62M81 122h44" stroke="#adcaff" strokeWidth="6" strokeLinecap="round"/>
        {[64,91,118].map(y=><g key={y} transform={"translate(192 "+y+")"}>
          <rect x="-8" y="-8" width="16" height="16" rx="4" fill="#1655e6"/>
          <path d="M-4 0l3 3 5-6" stroke="white" strokeWidth="2" strokeLinecap="round"/>
          <path d="M18 0h39" stroke="#86afff" strokeWidth="6" strokeLinecap="round"/>
        </g>)}
      </g>
      <path d="M23 74h18m-9-9v18M299 130h18m-9-9v18" stroke="#1655e6" strokeWidth="3"/>
    </svg>
  );
}

export default function GuidePage() {
  const [checked,setChecked] = useState([]);
  const percent = Math.round(checked.length / tasks.length * 100);
  return (
    <div className="service-guide">
      <ServiceIntro
        breadcrumb="Panduan pemesanan"
        title={<>Panduan <span>pemesanan</span></>}
        intro={<>Gunakan <a href="#persiapan">daftar persiapan</a> untuk menyiapkan materi proyek. Ikuti lima langkah dari memilih paket hingga mengirim brief lewat WhatsApp.</>}
        artwork={<GuideArtwork/>}
      />
      <div className="container order-guide">
        <ol aria-label="Langkah pemesanan">
          {steps.map(([Icon,name,description,url,label],index)=>
            <li key={url} className="reveal-item">
              <span className="guide-icon"><Icon size={26}/></span>
              <div>
                <small>Langkah 0{index+1}</small>
                <h2>{name}</h2>
                <p>{description}</p>
                <Link to={url}>{label}<ArrowUpRight size={16}/></Link>
              </div>
            </li>
          )}
        </ol>
        <aside id="persiapan" aria-labelledby="guide-title" tabIndex={-1}>
          <div className="guide-progress">
            <h2 id="guide-title">Persiapan proyek</h2>
            <div role="status">
              <span>{percent===100 ? "Semua materi siap" : checked.length+" dari "+tasks.length+" siap"}</span>
              <strong>{percent}%</strong>
            </div>
            <progress aria-label="Kesiapan proyek" max={tasks.length} value={checked.length}/>
          </div>
          {tasks.map(task=><label key={task}>
            <input type="checkbox" checked={checked.includes(task)} onChange={e=>setChecked(e.target.checked ? [...checked,task] : checked.filter(t=>t!==task))}/>
            <Check size={16}/>
            {task}
          </label>)}
          <Link data-action="primary" to="/pesan">Mulai isi brief<ArrowUpRight size={18}/></Link>
          <small>Daftar ini opsional. Centang akan hilang saat Anda meninggalkan halaman.</small>
        </aside>
      </div>
    </div>
  );
}
