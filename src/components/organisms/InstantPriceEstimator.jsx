import AnimatedPrice from "../molecules/AnimatedPrice";
import { notify } from "../../utils/notify";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowDown, ArrowUpRight, Printer, Check, Clock, Building, Send, ShoppingCart, Terminal, FileText, LayoutGrid, RotateCcw, X } from "../atoms/StudioIcons";
import WhatsAppIcon from "../atoms/WhatsAppIcon";
import { PACKAGES, ADDONS, BUSINESS_INFO } from "../../data/catalogData";
import { formatRupiah } from "../../utils/documentEngine";
import { estimateProject } from "../../utils/projectEstimate";
import AddonQuantity from "../molecules/AddonQuantity";
import BudgetPlanner, { Balance } from "./BudgetPlanner";
import "./estimator.css";

const packageTypes = { all: "Semua", business: "Bisnis", academic: "Akademik" };
const addonTypes = { all: "Semua", Feature: "Fitur", Document: "Dokumen", Maintenance: "Pemeliharaan" };
const packageIcons = [Send, LayoutGrid, Building, ShoppingCart, FileText, Terminal];
const initialPackage = "umkm-katalog";

function Filters({ label, options, active, select }) {
  return (
    <div className="estimate-filters" role="group" aria-label={label}>
      {Object.entries(options).map(([key, name]) => (
        <button key={key} type="button" aria-pressed={key === active} onClick={() => select(key)}>{name}</button>
      ))}
    </div>
  );
}

export default function InstantPriceEstimator({ onSelectPackage }) {
  const navigate = useNavigate();
  const [packageId, setPackageId] = useState(initialPackage);
  const [addonIds, setAddonIds] = useState([]);
  const [quantities, setQuantities] = useState({});
  const [packageFilter, setPackageFilter] = useState("all");
  const [addonFilter, setAddonFilter] = useState("all");
  const [storageError, setStorageError] = useState(false);
  const [budget,setBudget] = useState(350000);
  const [planning,setPlanning] = useState(false);

  const pkg = PACKAGES.find(item => item.id === packageId);
  const packages = PACKAGES.filter(item =>
    packageFilter === "all" || (item.number <= 4 ? "business" : "academic") === packageFilter
  );
  const extras = ADDONS.filter(item => addonFilter === "all" || item.type === addonFilter);
  const { addons, minPrice, dpMin, minDays, maxDays } = estimateProject(pkg, addonIds, quantities);
  const total = formatRupiah(minPrice);
  const duration = minDays + "–" + maxDays + " hari kerja";

  function toggle(id) {
    setAddonIds(ids => ids.includes(id) ? ids.filter(value => value !== id) : [...ids,id]);
  }

  function reset() {
    notify("Simulasi diatur ulang.");
    setBudget(350000);
    setPlanning(false);
    setPackageId(initialPackage);
    setAddonIds([]);
    setQuantities({});
    setPackageFilter("all");
    setAddonFilter("all");
    setStorageError(false);
  }

  function consult() {
    const message = [
      "Halo Aksara Tech, saya ingin berkonsultasi tentang simulasi proyek berikut.",
      "Paket " + pkg.name + " — " + formatRupiah(pkg.minPrice),
      ...addons.map(item => "• " + item.name + " — " + formatRupiah(item.minPrice)),
      "Total estimasi " + total,
      ...(planning ? ["Anggaran " + formatRupiah(budget)] : []),
      "DP 50% " + formatRupiah(dpMin),
      "Pelunasan " + formatRupiah(minPrice - dpMin),
      "Waktu pengerjaan " + duration,
      "Apakah jadwal pengerjaan tersedia?"
    ].join("\n");
    window.open("https://wa.me/" + BUSINESS_INFO.waNumber + "?text=" + encodeURIComponent(message), "_blank", "noopener,noreferrer");
  }

  function proceed() {
    try {
      const key = "aksara_order_brief_v1";
      const draft = JSON.parse(localStorage.getItem(key) || "{}");
      localStorage.setItem(key, JSON.stringify({
        ...draft, selectedPackageId: packageId, selectedAddonIds: addonIds, addonQuantities: quantities,
        budget: planning ? budget : null
      }));
    } catch {
      setStorageError(true);
      return;
    }
    onSelectPackage?.(packageId);
    notify("Pilihan simulasi tersimpan di perangkat ini.");
    navigate("/pesan");
  }

  return (
    <section id="kalkulator" className="estimator-section">
      <div className="container">
        <div className="estimate-heading">
          <div>
            <h2 className="estimator-title">Simulasi biaya <span>dan waktu</span></h2>
            <p>Geser anggaran atau pilih paket. Biaya dan waktu pengerjaan langsung diperbarui.</p>
          </div>
          <button type="button" onClick={reset}><RotateCcw size={16}/>Atur ulang</button>
        </div>
        <div className="estimate-layout">
          <div className="estimate-options">
            <BudgetPlanner budget={budget} setBudget={setBudget} active={planning} setActive={setPlanning}
              pkg={pkg} addons={addons} total={minPrice} toggle={toggle}
              select={id=>{setPackageId(id);setPackageFilter("all")}}/>
            <div className="estimate-step">
              <h3><span>1</span>Pilih paket</h3>
              <Filters label="Kategori paket simulasi" options={packageTypes} active={packageFilter} select={setPackageFilter}/>
            </div>
            <div className="estimate-packages">
              {packages.map(item => {
                const Icon = packageIcons[item.number - 1];
                return (
                <label key={item.id}>
                  <input type="radio" name="estimate-package" checked={item.id === packageId} onChange={() => setPackageId(item.id)}/>
                  <Icon size={22}/>
                  <span>{item.shortName}</span>
                  <strong>{formatRupiah(item.minPrice)}</strong>
                  <small><Clock size={14}/>{item.minDays}–{item.maxDays} hari kerja</small>
                </label>
                );
              })}
            </div>
            <div className="estimate-step">
              <h3><span>2</span>Layanan tambahan <small>Opsional</small></h3>
              <Filters label="Kategori tambahan simulasi" options={addonTypes} active={addonFilter} select={setAddonFilter}/>
            </div>
            <div className="estimate-extras">
              {extras.map(item => {
                const selected = addons.find(extra => extra.id === item.id);
                return (
                  <div key={item.id}>
                    <label>
                      <input type="checkbox" checked={!!selected} onChange={() => toggle(item.id)}/>
                      <span>{item.name}<small>{item.description}</small></span>
                      <strong>{item.priceDisplay}</strong>
                    </label>
                    {selected && <AddonQuantity item={selected} onChange={count => setQuantities(prev => ({...prev,[item.id]:count}))}/>}
                  </div>
                );
              })}
            </div>
            <a className="estimate-jump" href="#ringkasan-biaya">
              <span>{total}<small>{duration}</small></span>Lihat rincian <ArrowDown size={17}/>
            </a>
          </div>
          <aside id="ringkasan-biaya" className="estimate-summary" aria-label="Ringkasan simulasi">
            <div className="paper-title">Aksara Tech / Simulasi proyek</div>
            <div className="estimate-total" aria-live="polite" aria-atomic="true">
              <svg className="estimate-art" viewBox="0 0 100 96" aria-hidden="true" fill="none">
                <g transform="rotate(10 50 46)">
                  <rect x="14" y="15" width="68" height="64" rx="11" fill="#729eff"/>
                  <rect x="14" y="10" width="68" height="64" rx="11" fill="#f3f8ff"/>
                  <path d="M14 31h68V21q0-11-11-11H25q-11 0-11 11Z" fill="#4285ff"/>
                  <path d="M31 5v12M65 5v12" stroke="#ffcf3b" strokeWidth="6" strokeLinecap="round"/>
                  {[38,53].map(y=>[24,39,54].map(x=><rect key={x} x={x} y={y} width="10" height="10" rx="2" fill={x===39&&y===38?"#1655e6":"#b9d2ff"}/>))}
                </g>
                <circle cx="73" cy="68" r="22" fill="#ffd047" stroke="#153e91" strokeWidth="3"/>
                <path d="M73 55v13l9 5" stroke="#102650" strokeWidth="4" strokeLinecap="round"/>
              </svg>
              <h3>Total estimasi</h3>
              <strong><AnimatedPrice amount={minPrice}/></strong>
              {planning && <>
                <div className="budget-track"><i style={{width:Math.min(100,minPrice/budget*100)+"%"}}/></div>
                <Balance total={minPrice} budget={budget}/>
              </>}
              <span><Clock size={17}/>{duration}</span>
              <div className="estimate-payments">
                <div>DP 50%<b>{formatRupiah(dpMin)}</b></div>
                <div>Pelunasan 50%<b>{formatRupiah(minPrice-dpMin)}</b></div>
              </div>
            </div>
            <div className="estimate-details">
              <div className="receipt-heading">
                <h3>Rincian biaya</h3>
                <button type="button" onClick={()=>window.print()}><Printer size={17}/>Cetak</button>
              </div>
              <div className="estimate-item"><span>{pkg.shortName}</span><b>{formatRupiah(pkg.minPrice)}</b></div>
              {addons.map(item => (
                <div key={item.id} className="estimate-item">
                  <span>{item.name}</span>
                  <b>{formatRupiah(item.minPrice)}</b>
                  <button type="button" aria-label={"Hapus " + item.name} onClick={() => toggle(item.id)}><X size={16}/></button>
                </div>
              ))}
              {!addons.length && <p>Belum ada layanan tambahan.</p>}
              <button type="button" className="estimate-order" onClick={proceed}>Lanjut ke formulir <ArrowUpRight size={18}/></button>
              <button type="button" className="estimate-wa" onClick={consult}><WhatsAppIcon/>Konsultasi WhatsApp</button>
              {storageError && <p role="alert">Pilihan belum tersimpan. Izinkan penyimpanan di browser atau konsultasikan rincian lewat WhatsApp.</p>}
              <p>Biaya akhir mengikuti surat penawaran Aksara Tech.</p>
            </div>
          </aside>
        </div>
        <ul className="estimate-benefits">
          {["Kode sumber milik Anda","Hingga 3 kali revisi","Garansi bug 7 hari"].map(item =>
            <li key={item}><Check size={17}/>{item}</li>
          )}
        </ul>
      </div>
    </section>
  );
}
