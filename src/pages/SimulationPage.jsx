import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { readEstimate } from "../utils/estimateLink";
import InstantPriceEstimator from "../components/organisms/InstantPriceEstimator";
import "./packages.css";
import { ServiceIntro } from "./ServiceGuide";

function BudgetArtwork() {
  return (
    <svg className="flow-art" viewBox="0 0 340 196" fill="none" aria-hidden="true">
      <pattern id="budget-dots" width="14" height="14" patternUnits="userSpaceOnUse">
        <circle cx="6" cy="6" r="1.2" fill="#abcaff"/>
      </pattern>
      <rect width="340" height="196" fill="url(#budget-dots)"/>
      <g transform="rotate(-10 133 98)">
        <rect x="64" y="25" width="133" height="151" rx="12" fill="#98bcff"/>
        <rect x="64" y="19" width="133" height="151" rx="12" fill="#fcfdff" stroke="#8eb3ff"/>
        <path d="M84 42h55" stroke="#153269" strokeWidth="8" strokeLinecap="round"/>
        <path d="M84 58h83M84 147h63" stroke="#b8d1ff" strokeWidth="6" strokeLinecap="round"/>
        <rect x="82" y="106" width="16" height="24" rx="4" fill="#97baff"/>
        <rect x="106" y="89" width="16" height="41" rx="4" fill="#528cff"/>
        <rect x="130" y="73" width="16" height="57" rx="4" fill="#1655e6"/>
      </g>
      <g transform="rotate(8 217 101)">
        <rect x="161" y="32" width="112" height="150" rx="16" fill="#133e9a"/>
        <rect x="161" y="26" width="112" height="150" rx="16" fill="#1655e6"/>
        <rect x="173" y="39" width="88" height="34" rx="7" fill="#edf5ff"/>
        <path d="M205 60h7m9 0h7m9 0h12" stroke="#153269" strokeLinecap="round" strokeWidth="5"/>
        {[0,1,2].map(row=>[0,1,2].map(col=>
          <rect key={col} x={173+col*31} y={84+row*28} width="25" height="22" rx="5"
            fill={row===2 && col===2 ? "#ffca32" : col===2 ? "#a7c5ff" : "#fcfdff"}/>
        ))}
        <path d="M242 148h11m-11 6h11" stroke="#123474" strokeWidth="2.5" strokeLinecap="round"/>
      </g>
      <circle cx="270" cy="141" r="29" fill="#f5a712"/>
      <circle cx="270" cy="137" r="28" fill="#ffce39" stroke="#fff2bb" strokeWidth="2"/>
      <path d="M256 145v-19h7a5 5 0 0 1 0 10h-7m6 0 7 9m5 5v-18m0 6a6 6 0 1 0 12 0 6 6 0 1 0-12 0" stroke="#774308" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M28 112h18m-9-9v18M294 50h18m-9-9v18" stroke="#1655e6" strokeWidth="3"/>
    </svg>
  );
}

export default function SimulationPage({ onSelectPackage }) {
  const [params] = useSearchParams();
  const [initial] = useState(() => readEstimate(params));
  const [packageId, setPackageId] = useState(initial.packageId);
  const [packageFilter, setPackageFilter] = useState("all");
  return (
    <div className="packages-page simulation-page">
      <div className="service-guide">
        <ServiceIntro
          breadcrumb="Simulasi anggaran"
          title={<>Simulasi <span>anggaran</span></>}
          intro={<>Tentukan anggaran dan pilih <Link to="/paket">paket layanan</Link>. Estimasi biaya, uang muka, dan waktu pengerjaan akan mengikuti pilihan Anda.</>}
          artwork={<BudgetArtwork/>}
        />
      </div>
      <InstantPriceEstimator initial={initial} onSelectPackage={onSelectPackage} packageId={packageId}
        setPackageId={setPackageId} packageFilter={packageFilter} setPackageFilter={setPackageFilter}/>
    </div>
  );
}
