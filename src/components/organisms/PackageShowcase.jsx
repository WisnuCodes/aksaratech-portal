import { Link } from "react-router-dom";
import { ArrowUpRight, Calculator, Clock } from "../atoms/StudioIcons";
import PackageQuiz from "./PackageQuiz";
import { PACKAGES } from "../../data/catalogData";
import { formatPriceRange, formatWorkdays } from "../../utils/displayFormat";

const marks = {
  "landing-page": <>
    <rect x="3" y="6" width="34" height="26" rx="5" fill="currentColor"/>
    <path d="M9 13h19M9 19h10M9 25h6" stroke="white"/>
    <path d="m22 18 15 8-6 2-2 7Z" fill="#ffcb39" stroke="#133977"/>
  </>,
  "umkm-katalog": <>
    <rect x="6" y="12" width="28" height="23" rx="3" fill="currentColor"/>
    <path d="M8 5h24l5 10q-4 7-9 1-4 6-8 0-4 6-8 0-4 6-9-1Z" fill="#ffcb39" stroke="#133977"/>
    <path d="M12 35V24h7v11m5-11h5v5h-5Z" fill="white"/>
  </>,
  "company-profile": <>
    <path d="M5 34V10l18-6v30M23 13l11 4v17" fill="currentColor" stroke="#133977"/>
    <path d="M11 15h1m5-2h1m-7 8h1m5-2h1m10 3h1m-1 5h1" stroke="white"/>
    <path d="M12 34v-8h6v8" fill="#ffcb39"/>
    <path d="M3 35h34" stroke="#133977"/>
  </>,
  "e-commerce": <>
    <path d="M8 11h29l-4 13H12" fill="currentColor"/>
    <path d="M3 6h5l5 23h19" fill="none" stroke="#133977"/>
    <path d="M18 17h11" stroke="#ffcb39"/>
    <circle cx="16" cy="34" r="3" fill="#133977"/><circle cx="30" cy="34" r="3" fill="#133977"/>
  </>,
  "skripsi-akademik": <>
    <path d="M8 16v12q12 9 24 0V16" fill="#133977"/>
    <path d="M2 14 20 5l18 9-18 9Z" fill="currentColor" stroke="white"/>
    <path d="m20 14 15 4v10m-2 3 2-4 2 4" stroke="#ffbc23" fill="none"/>
  </>,
  "tugas-kuliah-harian": <>
    <rect x="6" y="3" width="27" height="34" rx="4" fill="currentColor"/>
    <path d="M12 10h13" stroke="#ffcb39"/>
    <path d="m15 19-4 4 4 4m9-8 4 4-4 4m-3-11-3 14" stroke="white" fill="none"/>
  </>
};

export default function PackageShowcase({ onSelectPackage }) {
  return (
    <section id="paket" className="studio-band">
      <div className="container">
        <div className="band-heading">
          <h2>Paket <span>layanan</span></h2>
          <Link to="/paket">Bandingkan semua paket <ArrowUpRight/></Link>
        </div>
        <ul className="offer-list">
          {PACKAGES.map(pkg => (
            <li key={pkg.id} className="offer reveal-item">
              <svg className="offer-art" viewBox="0 0 40 40" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                {marks[pkg.id]}
              </svg>
              <div className="offer-copy">
                <small>{pkg.number <= 4 ? "Bisnis" : "Akademik"}</small>
                <h3><Link to={"/paket/"+pkg.id}>{pkg.shortName}<ArrowUpRight size={17}/></Link></h3>
                <p>{pkg.summary}</p>
              </div>
              <span className="offer-days"><Clock size={17}/>{formatWorkdays(pkg.minDays,pkg.maxDays)}</span>
              <strong>{formatPriceRange(pkg.minPrice,pkg.maxPrice)}</strong>
              <Link className="offer-calc" aria-label={"Simulasi biaya " + pkg.shortName} to={"/simulasi?paket="+pkg.id}>
                <Calculator size={17}/> Simulasi
              </Link>
            </li>
          ))}
        </ul>
        <PackageQuiz onSelectPackage={onSelectPackage}/>
      </div>
    </section>
  );
}
