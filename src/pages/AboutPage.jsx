import { Link } from "react-router-dom";
import ServiceGuide from "./ServiceGuide";
import { Code2, Files, Database, ArrowUpRight } from "../components/atoms/StudioIcons";
import { BUSINESS_INFO } from "../data/catalogData";
import "./about.css";

const services = [
  [Code2,"Aplikasi web","Dari halaman promosi hingga toko dengan keranjang. Kami menyesuaikan alur halaman dengan tindakan yang ingin dilakukan pengunjung."],
  [Database,"Basis data","Kami merancang relasi data, hak akses, dan pengelolaan informasi sesuai kebutuhan aplikasi."],
  [Files,"Dokumentasi teknis","Kami menyusun spesifikasi kebutuhan, rancangan sistem, serta diagram UML sesuai cakupan paket."]
];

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
      intro="Kami membantu pelaku usaha, organisasi, dan mahasiswa mengubah kebutuhan proyek menjadi aplikasi web yang bisa mereka kelola dan kembangkan sendiri."
      artwork={<StudioArt/>}>
      <section className="container about-work">
        <div>
          <h2>Apa yang kami kerjakan</h2>
          <p>Satu proyek bisa mencakup tampilan, pengolahan data, dan dokumentasi. Anda memilih cakupan yang diperlukan.</p>
          <Link to="/paket">Bandingkan paket <ArrowUpRight size={17}/></Link>
        </div>
        <div>{services.map(([Icon,title,copy])=><article key={title}>
          <Icon size={27}/><div><h3>{title}</h3><p>{copy}</p></div>
        </article>)}</div>
      </section>
      <section className="about-terms">
        <div className="container about-work">
          <h2>Cara kami bekerja</h2>
          <div>
            <p>Sebelum pengerjaan, kami menyepakati fitur, biaya, dan jadwal melalui WhatsApp. Anda bisa meninjau pratinjau dan mengajukan hingga {BUSINESS_INFO.revisionMax} kali revisi sesuai ruang lingkup.</p>
            <p>Setelah pelunasan, Anda menerima kode sumber dan berkas sesuai paket. Anda bebas memilih penyedia hosting. Garansi perbaikan bug berlaku tujuh hari setelah serah terima.</p>
            <Link to="/alur-sop">Lihat alur kerja <ArrowUpRight size={17}/></Link>
            <a href={"https://wa.me/"+BUSINESS_INFO.waNumber}>WhatsApp {BUSINESS_INFO.phoneDisplay} <ArrowUpRight size={17}/></a>
          </div>
        </div>
      </section>
    </ServiceGuide>
  );
}
