import { useSearchParams } from "react-router-dom";
import { concepts } from "../data/designs";
import Portfolio from "../components/organisms/DesignStudio";
import ServiceGuide from "./ServiceGuide";
import "./portfolio.css";

function PortfolioArtwork() {
  return (
    <svg className="flow-art" viewBox="0 0 340 196" fill="none" aria-hidden="true">
      <pattern id="portfolio-dots" width="14" height="14" patternUnits="userSpaceOnUse">
        <circle cx="6" cy="6" r="1.2" fill="#abcaff"/>
      </pattern>
      <rect width="340" height="196" fill="url(#portfolio-dots)"/>
      <g transform="rotate(-9 144 101)">
        <rect x="52" y="31" width="183" height="137" rx="14" fill="#1648b8"/>
        <rect x="52" y="25" width="183" height="137" rx="14" fill="#2666fa"/>
      </g>
      <g transform="rotate(6 184 94)">
        <rect x="86" y="23" width="196" height="143" rx="14" fill="#98bcff"/>
        <rect x="86" y="17" width="196" height="143" rx="14" fill="#fcfdff" stroke="#8eb3ff"/>
        <path d="M86 43H282" stroke="#bfd5ff"/>
        <circle cx="101" cy="30" r="3.5" fill="#ffc32a"/>
        <path d="M113 30h1m11 0h1" stroke="#92b6ff" strokeWidth="7" strokeLinecap="round"/>
        <rect x="101" y="56" width="91" height="88" rx="7" fill="#dbe9ff"/>
        <circle cx="165" cy="77" r="12" fill="#ffc32a"/>
        <path d="M101 125l33-37 45 56h-71q-7 0-7-7z" fill="#1655e6"/>
        <path d="M138 144l36-43 18 20v16q0 7-7 7z" fill="#719eff"/>
        <path d="M207 66h54" stroke="#153269" strokeWidth="8" strokeLinecap="round"/>
        <path d="M207 84h55m-55 13h35" stroke="#a9c7ff" strokeWidth="6" strokeLinecap="round"/>
        <rect x="204" y="114" width="43" height="14" rx="5" fill="#1655e6"/>
      </g>
      <path d="M242 120l58 21-24 7 13 23-13 7-13-23-15 18z" fill="#ffca32" stroke="#123474" strokeWidth="3.5" strokeLinejoin="round"/>
      <path d="M29 149h18m-9-9v18M289 43h18m-9-9v18" stroke="#1655e6" strokeWidth="3"/>
    </svg>
  );
}

export default function PortfolioPage({onSelectPackage}) {
  const [params] = useSearchParams();
  const index = Number(params.get("konsep"));
  const initialIndex = Number.isInteger(index) && concepts[index] ? index : 0;
  return (
    <ServiceGuide
      breadcrumb="Portofolio"
      title={<>Portofolio <span>interaktif</span></>}
      intro={<>Jelajahi enam contoh desain web. Pilih konsep, sesuaikan tampilan, lalu gunakan pilihan Anda untuk <a href="#preferensi">brief proyek</a>.</>}
      artwork={<PortfolioArtwork/>}
    >
      <Portfolio key={initialIndex} initialIndex={initialIndex} onSelectPackage={onSelectPackage}/>
    </ServiceGuide>
  );
}
