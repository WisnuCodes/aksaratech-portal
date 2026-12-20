import { Link } from "react-router-dom";
import { ArrowUpRight, MessageCircle, Check } from "lucide-react";
import { BUSINESS_INFO } from "../../data/catalogData";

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
      <rect width="540" height="440" fill="url(#draft)" />
      <g stroke="#86aff5" strokeDasharray="4 5" fill="none">
        <path d="M0 146 279 0M0 300 540 18M0 420 540 138M0 106 540 388M0 246 370 440M130 0 540 215"/>
      </g>
      {[148,82,16].map((y,i) => (
        <g key={y} transform={`translate(239 ${y}) matrix(.86 .46 -.86 .46 0 0)`}>
          <use href="#deck" transform="translate(11 11)" fill={["#0d2868","#1044c1","#96baff"][i]} />
          <use href="#deck" fill={["#123b96","url(#plate)","#fbfdff"][i]} stroke={i===2?"#9cbfff":"#669aff"} strokeWidth="2"/>
          {i===2 && <>
            <path d="M0 44H300" stroke="#c6d8f4" strokeWidth="2"/>
            {[24,40,56].map(x=><circle key={x} cx={x} cy="22" r="5" fill={x===24?"#ffbd21":"#adcbff"}/>)}
            <rect x="93" y="15" width="174" height="14" rx="7" fill="#e4eeff"/>
            <rect x="20" y="62" width="138" height="144" rx="15" fill="#195aff"/>
            <path d="m67 114-21 20 21 20m44-40 21 20-21 20m-13-53-18 66" stroke="#fafcff" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
            {[87,51,99,73,90].map((w,j)=><rect key={j} x="178" y={72+j*22} width={w} height="9" rx="4" fill={j?"#bdd5ff":"#173781"}/>)}
            <rect x="178" y="184" width="57" height="18" rx="6" fill="#ffca32"/>
          </>}
        </g>
      ))}
      {[100,166].map(y=><path key={y} d={`M57 ${y+37}v43m425 -88v43`} stroke="#2765ed" strokeDasharray="4 4" />)}
      {[[65,62],[470,354],[432,48],[93,362]].map(([x,y])=><path key={x} transform={`translate(${x} ${y})`} d="M-7 0H7M0-7V7" stroke="#2460dc" strokeWidth="2"/>)}
    </svg>
  );
}

export default function HeroSection() {
  return (
    <section id="beranda" className="studio-intro">
      <div className="container studio-grid">
        <div>
          <h1>Software khusus <br/><em>untuk Anda.</em></h1>
          <p>Aksara Tech membangun aplikasi web, merancang basis data, dan menyusun dokumentasi teknis untuk bisnis dan proyek akademik.</p>
          <div className="studio-actions">
            <Link to="/pesan">Mulai proyek <ArrowUpRight size={19}/></Link>
            <a href={`https://wa.me/${BUSINESS_INFO.waNumber}?text=Halo%20Aksara%20Tech,%20saya%20ingin%20konsultasi%20proyek.`} target="_blank" rel="noopener noreferrer"><MessageCircle size={18}/> Konsultasi WhatsApp</a>
          </div>
        </div>
        <SystemIllustration />
      </div>
      <ul className="container studio-terms">
        {["Paket hingga Rp500.000", "Hak milik kode sumber", "Hingga 3 kali revisi", "Garansi bug 7 hari"].map(term =>
          <li key={term}><Check size={17} strokeWidth={3}/>{term}</li>
        )}
      </ul>
    </section>
  );
}
