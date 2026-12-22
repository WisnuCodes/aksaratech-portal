import TechHint from "../components/molecules/TechHint";
import { Link } from "react-router-dom";
import { Activity, ArrowUpRight, Check, ChevronDown, CloudUpload, Globe, Minus, Server } from "../components/atoms/StudioIcons";
import { BUSINESS_INFO } from "../data/catalogData";
import { formatRupiah } from "../utils/documentEngine";
import ServiceGuide from "./ServiceGuide";
import "./server-exclusion.css";

const scope = [
  {
    title: "Termasuk dalam paket",
    icon: Check,
    items: [
      "Kode sumber aplikasi dalam berkas ZIP",
      "Skema basis data SQL untuk paket dengan basis data",
      "Dokumentasi SRS, SDD, dan UML sesuai paket",
      "Panduan menjalankan aplikasi di komputer lokal",
      "Garansi perbaikan bug kode selama 7 hari kalender"
    ]
  },
  {
    title: "Anda kelola sendiri",
    icon: Minus,
    items: [
      "Pembelian dan perpanjangan domain",
      "Sewa hosting, VPS, atau server cloud",
      "Pengunggahan aplikasi ke server publik",
      "Pengaturan DNS, nameserver, dan sertifikat SSL",
      "Pemeliharaan server dan penanganan gangguan hosting"
    ]
  }
];

const topics = [
  [Globe, "Domain dan DNS", "Daftarkan domain atas nama Anda. Anda atau penyedia domain mengatur perpanjangan, nameserver, dan catatan DNS agar alamat situs mengarah ke server yang tepat."],
  [Server, "Hosting dan VPS", "Pilih penyedia dan bayar biaya langganan bulanan atau tahunan langsung kepada mereka. Anda memegang akses penuh ke akun hosting. Aksara Tech tidak menambahkan biaya sewa server."],
  [CloudUpload, "Publikasi aplikasi", "Kami menyerahkan berkas proyek dan panduan untuk menjalankannya secara lokal. Anda atau tim pengelola server mengunggah berkas melalui cPanel atau SSH, mengimpor data, dan memasang sertifikat SSL."],
  [Activity, "Gangguan server", "Jika server tidak dapat diakses karena gangguan pusat data, kerusakan server, atau serangan DDoS, hubungi penyedia hosting. Garansi Aksara Tech mencakup kesalahan pada kode aplikasi."]
];

function ServerArtwork() {
  return (
    <svg className="flow-art" viewBox="0 0 340 196" fill="none" aria-hidden="true">
      <pattern id="server-grid" width="14" height="14" patternUnits="userSpaceOnUse">
        <circle cx="7" cy="7" r="1.2" fill="#abc5fa"/>
      </pattern>
      <rect width="340" height="196" fill="url(#server-grid)"/>
      <path d="M24 118h46v-14h40m103-26h58V51h40" stroke="#81a9f4" strokeWidth="2" strokeDasharray="5 4"/>
      <circle cx="24" cy="118" r="5" fill="#2464eb"/>
      <circle cx="311" cy="51" r="5" fill="#2464eb"/>
      {[100,59,18].map((y,i) => (
        <g key={y} transform={`translate(68 ${y})`}>
          <path d="M0 30 49 0H193Q202 0 202 8V38L155 69H0Z" fill="#123785"/>
          <path d="M4 27 49 0H193Q199 0 201 4L154 33H4Z" fill={i===2?"#6197ff":"#91b8ff"}/>
          <rect y="26" width="158" height="43" rx="9" fill={i===2?"#1759e8":"#fcfdff"} stroke="#90b4fb"/>
          {[18,31].map(x => <circle key={x} cx={x} cy="47" r="4" fill={x===18?"#ffca32":"#96b8ff"}/>)}
          {[92,101,110,119,128,137].map(x => <path key={x} d={`M${x} 41v12`} stroke={i===2?"#e4efff":"#679aff"} strokeWidth="4" strokeLinecap="round"/>)}
        </g>
      ))}
      <circle cx="252" cy="142" r="35" fill="#ffca32" stroke="#eff5ff" strokeWidth="5"/>
      <g stroke="#123274" strokeWidth="2.5">
        <circle cx="252" cy="142" r="19"/>
        <ellipse cx="252" cy="142" rx="9" ry="19"/>
        <path d="M233 142h38m-34-11q15 7 30 0m-30 22q15-7 30 0"/>
      </g>
      <path d="M93 41l29-17h70l-29 17Z" fill="#8bb4ff"/>
      <path d="M108 38l17-10m-4 10 17-10m-4 10 17-10" stroke="#1444ab" strokeWidth="3" strokeLinecap="round"/>
      <path d="M52 39v20m-10-10h20m231 43v14m-7-7h14" stroke="#2263ed" strokeWidth="3"/>
    </svg>
  );
}

export default function ServerExclusionPage() {
  return (
    <ServiceGuide
      breadcrumb="Eksklusi server"
      title={<>Hosting dan <span>domain</span></>}
      intro="Kami membangun aplikasi dan menyerahkan kode sumbernya kepada Anda. Harga paket tidak mencakup domain, hosting, atau pemasangan aplikasi di server publik."
      artwork={<ServerArtwork/>}
    >
      <section className="container server-scope" aria-label="Cakupan layanan">
        {scope.map(({title, icon: Icon, items}) => (
          <div key={title}>
            <h2>{title}</h2>
            <ul>{items.map(item => <li key={item}><Icon size={18} aria-hidden="true"/>{item}</li>)}</ul>
          </div>
        ))}
      </section>
      <section className="server-topics">
        <div className="container server-split">
          <div>
            <h2>Siapa yang mengelola <span>server?</span></h2>
            <p>Kode sumber dan basis data sepenuhnya milik Anda. Anda bebas memilih penyedia hosting<TechHint term="hosting"/> dan mengelola akun sendiri.</p>
            <Link to="/paket">Bandingkan paket <ArrowUpRight size={18}/></Link>
          </div>
          <div>
            {topics.map(([Icon,title,description]) => (
              <details key={title}>
                <summary><Icon size={21}/>{title}<ChevronDown size={19}/></summary>
                <p>{description}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
      <section className="container server-split server-care">
        <div>
          <h2>Pemeliharaan aplikasi</h2>
          <p>Layanan tambahan ini mencakup perbaikan dan pengembangan kode. Operasional server tetap Anda kelola bersama penyedia hosting.</p>
          <p className="care-rate"><strong>{formatRupiah(BUSINESS_INFO.maintenanceDailyPrice)}</strong> per hari</p>
        </div>
        <ul>
          {["Penelusuran dan perbaikan bug aplikasi", "Penataan ulang struktur kode", "Pembaruan pustaka dan skrip", "Optimasi kueri basis data", "Penyesuaian kecil pada konten dan tampilan"].map(item =>
            <li key={item}><Check size={18}/>{item}</li>
          )}
        </ul>
      </section>
    </ServiceGuide>
  );
}
