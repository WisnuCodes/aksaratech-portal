import { formatRupiah } from "../../utils/displayFormat";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, FileCode2, Laptop, Smartphone, RefreshCw, ShieldCheck, Wallet } from "../atoms/StudioIcons";
import WhatsAppIcon from "../atoms/WhatsAppIcon";
import { BUSINESS_INFO } from "../../data/catalogData";

const terms = [
  [Wallet, "Paket hingga", formatRupiah(BUSINESS_INFO.maxPackagePrice)],
  [FileCode2, "Hak milik", "kode sumber"],
  [RefreshCw, "Hingga", BUSINESS_INFO.revisionMax + " kali revisi"],
  [ShieldCheck, "Garansi bug", "7 hari"]
];

function SystemIllustration() {
  const [mobile, setMobile] = useState(false);
  const [manual, setManual] = useState(false);

  useEffect(() => {
    if (manual) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let timer;
    function syncRotation() {
      window.clearInterval(timer);
      if (!document.hidden && !reducedMotion.matches) {
        timer = window.setInterval(() => setMobile(current => !current), 5500);
      }
    }
    syncRotation();
    reducedMotion.addEventListener("change", syncRotation);
    document.addEventListener("visibilitychange", syncRotation);
    return () => {
      window.clearInterval(timer);
      reducedMotion.removeEventListener("change", syncRotation);
      document.removeEventListener("visibilitychange", syncRotation);
    };
  }, [manual]);

  function chooseDevice(isMobile) {
    setManual(true);
    setMobile(isMobile);
  }

  return (
    <div className="system-preview">
    <svg className="system-art" viewBox="0 0 540 440" aria-hidden="true">
      <defs>
        <pattern id="draft" width="18" height="18" patternUnits="userSpaceOnUse">
          <circle cx="9" cy="9" r="1" fill="#acc5ee" />
        </pattern>
        <linearGradient id="plate" x2="1" y2="1">
          <stop stopColor="#78b3ff" /><stop offset=".48" stopColor="#3577f6" /><stop offset="1" stopColor="#103ec8" />
        </linearGradient>
        <linearGradient id="hero-base" x2=".3" y2="1">
          <stop stopColor="#2364d9"/><stop offset="1" stopColor="#0e327c"/>
        </linearGradient>
        <linearGradient id="hero-glass" x2=".9" y2="1">
          <stop stopColor="#fff"/><stop offset="1" stopColor="#eef5ff"/>
        </linearGradient>
        <filter id="hero-shadow" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="10"/>
        </filter>
        <path id="deck" d="M26 0H274Q300 0 300 26V202Q300 228 274 228H26Q0 228 0 202V26Q0 0 26 0Z" />
      </defs>
      <g className="art-guides">
        <rect width="540" height="440" fill="url(#draft)" />
        <path stroke="#86aff5" strokeDasharray="4 5" fill="none" d="M0 146 279 0M0 300 540 18M0 420 540 138M0 106 540 388M0 246 370 440M130 0 540 215"/>
      </g>
      {mobile ? (
        <g className="phone-preview" transform="rotate(8 270 220)">
          <rect x="166" y="47" width="208" height="370" rx="36" fill="#103574" opacity=".22" filter="url(#hero-shadow)"/>
          <path d="M168 108v28m0 14v28m204-62v46" stroke="#123778" strokeWidth="6" strokeLinecap="round"/>
          <rect x="169" y="32" width="202" height="386" rx="33" fill="#103574"/>
          <rect x="169" y="22" width="202" height="386" rx="33" fill="url(#plate)" stroke="#8dbdff" strokeWidth="2"/>
          <rect x="178" y="31" width="184" height="368" rx="26" fill="url(#hero-glass)"/>
          <rect x="239" y="38" width="62" height="10" rx="5" fill="#123778"/>
          <circle cx="293" cy="43" r="2.4" fill="#80adff"/>
          <circle cx="201" cy="72" r="8" fill="#ffbf21"/>
          <path d="M219 72h44m61-4h17m-17 8h17" stroke="#174299" strokeWidth="5" strokeLinecap="round"/>
          <rect x="193" y="99" width="154" height="128" rx="16" fill="url(#plate)"/>
          <path d="m248 143-20 20 20 20m44-40 20 20-20 20m-13-53-18 66" stroke="white" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
          <rect x="194" y="247" width="104" height="12" rx="6" fill="#173781"/>
          <path d="M198 279h143m-143 16h121m-121 16h80" stroke="#bdd5ff" strokeWidth="8" strokeLinecap="round"/>
          <rect x="193" y="333" width="154" height="34" rx="10" fill="#ffca32"/>
          <path d="M250 350h40m-7-7 7 7-7 7" stroke="#143778" strokeWidth="4" fill="none"/>
          <path d="M245 387h50" stroke="#123778" strokeWidth="5" strokeLinecap="round"/>
        </g>
      ) : <>
      <use href="#deck" transform="translate(239 177) matrix(.86 .46 -.86 .46 0 0)" fill="#173978" opacity=".22" filter="url(#hero-shadow)"/>
      {[144,82,20].map((y,i) => (
        <g className="system-layer" key={y} transform={`translate(239 ${y}) matrix(.86 .46 -.86 .46 0 0)`}>
          {i>0 && <use href="#deck" transform="translate(26 26) scale(.95)" fill="#072766" opacity=".32" filter="url(#hero-shadow)"/>}
          <use href="#deck" transform="translate(11 11)" fill={["#0d2868","#1044c1","#96baff"][i]} />
          <use href="#deck" fill={["url(#hero-base)","url(#plate)","url(#hero-glass)"][i]} stroke={i===2?"#9cbfff":"#669aff"} strokeWidth="2"/>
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
      {[20,82].map(y=><path key={y} d={`M56 ${y+119}v40M484 ${y+152}v40`} stroke="#699af4" strokeDasharray="4 4" />)}
      </>}
      <g className="system-cursor" transform={mobile ? "translate(311 304) rotate(-12)" : "translate(86 146) rotate(-12)"} strokeLinejoin="round">
        <path d="M0 7v70l20-17 16 30 16-9-17-30 26-6Z" fill="#102f77"/>
        <path d="M0 0v70l20-17 16 30 16-9-17-30 26-6Z" fill="#ffca32" stroke="#fcfdff" strokeWidth="4"/>
        <path d="M-9-10l-9-10m25 6 4-14M-16 5l-15 1" stroke="#1655e6" strokeWidth="4" strokeLinecap="round"/>
      </g>
      {[[65,62],[470,354],[432,48],[93,362]].map(([x,y])=><path key={x} transform={`translate(${x} ${y})`} d="M-7 0H7M0-7V7" stroke="#2460dc" strokeWidth="2"/>)}
    </svg>
    <div className="hero-devices" role="group" aria-label="Pratinjau desain responsif">
      <button type="button" aria-pressed={!mobile} onClick={()=>chooseDevice(false)}>
        <Laptop size={18}/> Desktop
      </button>
      <button type="button" aria-pressed={mobile} onClick={()=>chooseDevice(true)}>
        <Smartphone size={18}/> Ponsel
      </button>
    </div>
    </div>
  );
}

export default function HeroSection() {
  return (
    <section id="beranda" className="studio-intro">
      <div className="container studio-grid">
        <div>
          <h1>Aplikasi web <span>sesuai <em className="hero-mark">kebutuhan<svg viewBox="0 0 300 26" preserveAspectRatio="none" aria-hidden="true">
            <mask id="hero-mark-go" maskUnits="userSpaceOnUse" x="0" y="-4" width="300" height="34"><path d="M0 16C70 7 170 4 300 8" pathLength="1"/></mask>
            <mask id="hero-mark-back" maskUnits="userSpaceOnUse" x="0" y="-4" width="300" height="34"><path d="M300 8C215 10 130 15 50 24" pathLength="1"/></mask>
            <path mask="url(#hero-mark-go)" d="M2 17C60 6 170 0 295 5Q300 7 295 10C180 7 80 12 8 20Q1 21 2 17Z"/>
            <path mask="url(#hero-mark-back)" d="M296 6C215 8 130 13 55 23.5Q51 25 56 25C135 18 215 14 295 10Q299 8 296 6Z"/>
          </svg></em>.</span></h1>
          <p>Kelola <strong>bisnis</strong> atau <strong>proyek akademik</strong> Anda dengan aplikasi web yang mudah digunakan di ponsel dan desktop.</p>
          <div className="studio-actions">
            <Link data-action="primary" to="/pesan">Mulai proyek <ArrowUpRight size={17}/></Link>
            <a data-action="contact" href={`https://wa.me/${BUSINESS_INFO.waNumber}?text=Halo%20Aksara%20Tech,%20saya%20ingin%20konsultasi%20proyek.`} target="_blank" rel="noopener noreferrer"><WhatsAppIcon/> Konsultasi WhatsApp</a>
          </div>
          <Link className="portfolio-jump" to="/portofolio">Jelajahi portofolio <ArrowUpRight size={16}/></Link>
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
