import { Link } from "react-router-dom";
import { ArrowUpRight, FileCode2, RefreshCw, ShieldCheck, Wallet } from "../atoms/StudioIcons";
import WhatsAppIcon from "../atoms/WhatsAppIcon";
import { BUSINESS_INFO } from "../../data/catalogData";

const terms = [
  [Wallet, "Paket hingga", "Rp" + BUSINESS_INFO.maxPackagePrice.toLocaleString("id-ID")],
  [FileCode2, "Hak milik", "kode sumber"],
  [RefreshCw, "Hingga", BUSINESS_INFO.revisionMax + " kali revisi"],
  [ShieldCheck, "Garansi bug", "7 hari"]
];

function SystemIllustration() {
  return (
    <svg className="system-art" viewBox="0 0 540 440" aria-hidden="true">
      <defs>
        <pattern id="draft" width="18" height="18" patternUnits="userSpaceOnUse">
          <circle cx="9" cy="9" r="1" fill="#acc5ee" />
        </pattern>
        <linearGradient id="plate" x2="1" y2="1">
          <stop stopColor="#6caaff" /><stop offset="1" stopColor="#1349df" />
        </linearGradient>
        <path id="deck" d="M26 0H274Q300 0 300 26V202Q300 228 274 228H26Q0 228 0 202V26Q0 0 26 0Z" />
      </defs>
      <g className="art-guides">
        <rect width="540" height="440" fill="url(#draft)" />
        <path stroke="#86aff5" strokeDasharray="4 5" fill="none" d="M0 146 279 0M0 300 540 18M0 420 540 138M0 106 540 388M0 246 370 440M130 0 540 215"/>
      </g>
      <path d="m57 310 243 123 185-99-244-121Z" fill="#174ec6" opacity=".08"/>
      {[148,82,16].map((y,i) => (
        <g className="system-layer" key={y} transform={`translate(239 ${y}) matrix(.86 .46 -.86 .46 0 0)`}>
          <use href="#deck" transform="translate(11 11)" fill={["#0d2868","#1044c1","#96baff"][i]} />
          <use href="#deck" fill={["#123b96","url(#plate)","#fbfdff"][i]} stroke={i===2?"#9cbfff":"#669aff"} strokeWidth="2"/>
          {i===2 && <>
            <path d="M0 44H300" stroke="#c6d8f4" strokeWidth="2"/>
            {[24,40,56].map(x=><circle key={x} cx={x} cy="22" r="5" fill={x===24?"#ffbd21":"#adcbff"}/>)}
            <rect x="93" y="15" width="174" height="14" rx="7" fill="#e4eeff"/>
            <rect x="20" y="62" width="138" height="144" rx="15" fill="#164dd2"/>
            <path d="M35 62h108q15 0 15 15v9L20 185V77q0-15 15-15Z" fill="#2365ff"/>
            <path d="m67 114-21 20 21 20m44-40 21 20-21 20m-13-53-18 66" stroke="#fafcff" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
            {[87,51,99,73,90].map((w,j)=><rect key={j} x="178" y={72+j*22} width={w} height="9" rx="4" fill={j?"#bdd5ff":"#173781"}/>)}
            <rect x="178" y="184" width="57" height="18" rx="6" fill="#ffca32"/>
            <path d="M189 193h31m-5-5 5 5-5 5" stroke="#143778" strokeWidth="2.8" fill="none"/>
          </>}
        </g>
      ))}
      {[100,166].map(y=><path key={y} d={`M57 ${y+37}v43m425 -88v43`} stroke="#2765ed" strokeDasharray="4 4" />)}
      <g className="system-cursor" transform="translate(86 146) rotate(-12)" strokeLinejoin="round">
        <path d="M0 7v70l20-17 16 30 16-9-17-30 26-6Z" fill="#102f77"/>
        <path d="M0 0v70l20-17 16 30 16-9-17-30 26-6Z" fill="#ffca32" stroke="#fcfdff" strokeWidth="4"/>
        <path d="M-9-10l-9-10m25 6 4-14M-16 5l-15 1" stroke="#1655e6" strokeWidth="4" strokeLinecap="round"/>
      </g>
      <g transform="translate(448 233)">
        <ellipse cy="77" rx="53" ry="21" fill="#0e2d6e" opacity=".18"/>
        {[48,24,0].map(y => (
          <g key={y} transform={`translate(0 ${y})`}>
            <path d="M-48 0v20a48 18 0 0 0 96 0V0Z" fill="#164ac1" stroke="#a6cbff" strokeWidth="2"/>
            <ellipse rx="48" ry="18" fill="#f7fbff" stroke="#a6cbff" strokeWidth="2"/>
            <path d="M-36 18q8 5 19 6" fill="none" stroke="#89b8ff" strokeWidth="4" strokeLinecap="round"/>
            <circle className="system-light" cx="29" cy="22" r="3.6" fill="#ffca32"/>
          </g>
        ))}
        <ellipse rx="33" ry="10" fill="#dfebff"/>
        <ellipse rx="16" ry="5" fill="#8fb6ff"/>
      </g>
      {[[65,62],[470,354],[432,48],[93,362]].map(([x,y])=><path key={x} transform={`translate(${x} ${y})`} d="M-7 0H7M0-7V7" stroke="#2460dc" strokeWidth="2"/>)}
    </svg>
  );
}

export default function HeroSection() {
  return (
    <section id="beranda" className="studio-intro">
      <div className="container studio-grid">
        <div>
          <h1>Aplikasi web <span>sesuai kebutuhan.</span></h1>
          <p>Aksara Tech membantu Anda membangun aplikasi untuk bisnis dan proyek akademik, dari rancangan basis data hingga dokumentasi teknis.</p>
          <div className="studio-actions">
            <Link to="/pesan">Mulai proyek <ArrowUpRight size={17}/></Link>
            <a href={`https://wa.me/${BUSINESS_INFO.waNumber}?text=Halo%20Aksara%20Tech,%20saya%20ingin%20konsultasi%20proyek.`} target="_blank" rel="noopener noreferrer"><WhatsAppIcon/> Konsultasi WhatsApp</a>
          </div>
          <a className="portfolio-jump" href="#portofolio">Coba desain interaktif <ArrowUpRight size={16}/></a>
        </div>
        <SystemIllustration />
      </div>
      <div className="container">
        <ul className="studio-terms">
          {terms.map(([Icon, label, value]) => (
            <li key={label}>
              <Icon size={20} strokeWidth={1.9} aria-hidden="true"/>
              <span>{label} <strong>{value}</strong></span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
