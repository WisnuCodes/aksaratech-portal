import TechHint from "../molecules/TechHint";
import { formatWorkdays } from "../../utils/displayFormat";
import AnimatedPrice from "../molecules/AnimatedPrice";
import { glide, lightUnlocked } from "../../utils/motion";
import { notify } from "../../utils/notify";
import { Fragment, useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowDown, ArrowUpRight, Printer, Check, Clock, Building, Send, ShoppingCart, Terminal, FileText, LayoutGrid, RotateCcw, X } from "../atoms/StudioIcons";
import WhatsAppIcon from "../atoms/WhatsAppIcon";
import { coveredAddons, fitAddons, lacksDatabase, packageAddons } from "../../utils/packageScope";
import { PACKAGES, BUSINESS_INFO } from "../../data/catalogData";
import { formatRupiah } from "../../utils/documentEngine";
import { addonTime, estimateProject } from "../../utils/projectEstimate";
import { DEFAULT_PACKAGE, estimateQuery, showInAddress } from "../../utils/estimateLink";
import ShareActions from "../molecules/ShareActions";
import AddonQuantity from "../molecules/AddonQuantity";
import AddonScope from "../molecules/AddonScope";
import BudgetPlanner, { Balance } from "./BudgetPlanner";
import "./estimator.css";

const packageTypes = { all: "Semua", business: "Bisnis", academic: "Akademik" };
const addonTypes = { all: "Semua", Feature: "Fitur", Document: "Dokumen", Maintenance: "Pemeliharaan" };
const packageIcons = [Send, LayoutGrid, Building, ShoppingCart, FileText, Terminal];

function Filters({ label, options, active, select }) {
  return (
    <div className="estimate-filters" role="group" aria-label={label}>
      {Object.entries(options).map(([key, name]) => (
        <button key={key} type="button" aria-pressed={key === active} onClick={() => select(key)}>{name}</button>
      ))}
    </div>
  );
}

export default function InstantPriceEstimator({
  initial, onSelectPackage, packageId, setPackageId, packageFilter, setPackageFilter
}) {
  const navigate = useNavigate();
  const extrasList = useRef(null);
  const receipt = useRef(null);
  const summary = useRef(null);
  const [chosenIds, setAddonIds] = useState(initial.addonIds);
  const [quantities, setQuantities] = useState(initial.quantities);
  const [addonFilter, setAddonFilter] = useState("all");
  const [storageError, setStorageError] = useState(false);
  const [budget,setBudget] = useState(initial.budget ?? 350000);
  const [planning,setPlanning] = useState(initial.budget !== null);

  const pkg = PACKAGES.find(item => item.id === packageId);
  const packages = PACKAGES.filter(item =>
    packageFilter === "all" || (item.number <= 4 ? "business" : "academic") === packageFilter
  );
  const { common, others } = packageAddons(pkg);
  const available = [...common, ...others];
  const addonIds = fitAddons(pkg, chosenIds);
  const excluded = coveredAddons(pkg, chosenIds);
  const types = Object.fromEntries(Object.entries(addonTypes).filter(([key]) =>
    key === "all" || available.some(item => item.type === key)));
  const activeType = types[addonFilter] ? addonFilter : "all";
  const extras = available.filter(item => activeType === "all" || item.type === activeType);
  const firstOther = extras.find(item => others.includes(item));
  const { addons, minPrice, dpMin, minDays, maxDays } = estimateProject(pkg, addonIds, quantities);
  const total = formatRupiah(minPrice);
  const duration = formatWorkdays(minDays, maxDays);

  const query = estimateQuery(packageId, addonIds, quantities, planning ? budget : null);

  useEffect(() => {
    showInAddress(query === "?paket=" + DEFAULT_PACKAGE ? "" : query);
  }, [query]);

  function toggle(id) {
    lightUnlocked(extrasList.current, () => glide([receipt.current, summary.current], () =>
      setAddonIds(ids => ids.includes(id) ? ids.filter(value => value !== id) : [...ids,id])));
  }

  function reset() {
    notify("Simulasi diatur ulang.");
    setBudget(350000);
    setPlanning(false);
    setPackageId(DEFAULT_PACKAGE);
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
      "Simulasi " + window.location.origin + "/simulasi" + query,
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
          <h2 className="estimator-title">Rincian simulasi</h2>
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
                  <small><Clock size={14}/>{formatWorkdays(item.minDays, item.maxDays)}</small>
                </label>
                );
              })}
            </div>
            <div className="estimate-step">
              <h3><span>2</span>Layanan tambahan <small>Opsional</small></h3>
              <Filters label="Kategori tambahan simulasi" options={types} active={activeType} select={setAddonFilter}/>
            </div>
            <AddonScope pkg={pkg}/>
            {excluded.length > 0 && <p className="estimate-excluded" role="status">Tidak dihitung karena sudah termasuk dalam paket {pkg.shortName}: {excluded.join(", ")}.</p>}
            <div className="estimate-extras" ref={extrasList}>
              {extras.map(item => {
                const selected = addons.find(extra => extra.id === item.id);
                const locked = lacksDatabase(pkg, item, addonIds);
                return (
                  <Fragment key={item.id}>
                  {item === firstOther && <h4>Pilihan lain <small>Jarang dipakai di paket {pkg.shortName}, tetapi tetap bisa ditambahkan.</small></h4>}
                  <div>
                    <label>
                      <input type="checkbox" checked={!!selected} disabled={locked} onChange={() => toggle(item.id)}/>
                      <span>{item.name}<small>{locked ? "Perlu database. Pilih Integrasi Database MySQL & CRUD dulu." : item.description + " " + addonTime(item.id)}</small></span>
                      <strong>{item.priceDisplay}</strong>
                    </label>
                    <TechHint term={item.id}/>
                    {selected && <AddonQuantity item={selected} onChange={count => setQuantities(prev => ({...prev,[item.id]:count}))}/>}
                  </div>
                  </Fragment>
                );
              })}
            </div>
            <a className="estimate-jump" href="#ringkasan-biaya">
              <span>{total}<small>{duration}</small></span>Lihat rincian <ArrowDown size={17}/>
            </a>
          </div>
          <aside ref={summary} id="ringkasan-biaya" className="estimate-summary" aria-label="Ringkasan simulasi">
            <div className="paper-title">Aksara Tech / Simulasi proyek</div>
            <div className="estimate-details">
              <div className="receipt-heading">
                <h3>Estimasi proyek</h3>
                <button type="button" onClick={()=>window.print()}><Printer size={17}/>Cetak</button>
              </div>
              <div className="receipt-columns"><span>Layanan</span><span>Biaya</span></div>
              <div ref={receipt}>
              <div className="estimate-item"><span>{pkg.shortName}</span><b>{formatRupiah(pkg.minPrice)}</b></div>
              {addons.map(item => (
                <div key={item.id} className="estimate-item">
                  <span>{item.name}</span>
                  <b>{formatRupiah(item.minPrice)}</b>
                  <button type="button" aria-label={"Hapus " + item.name} onClick={() => toggle(item.id)}><X size={16}/></button>
                </div>
              ))}
              {!addons.length && <p>Belum ada layanan tambahan.</p>}
              </div>
            </div>
            <div className="estimate-total" aria-live="polite" aria-atomic="true">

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
            <div className="estimate-details receipt-actions">
              <button type="button" data-action="primary" className="estimate-order" onClick={proceed}>Lanjut ke formulir <ArrowUpRight size={18}/></button>
              <button type="button" data-action="contact" className="estimate-wa" onClick={consult}><WhatsAppIcon/>Konsultasi WhatsApp</button>
              {storageError && <p role="alert">Pilihan belum tersimpan. Izinkan penyimpanan di browser atau konsultasikan rincian lewat WhatsApp.</p>}
              <ShareActions label="Bagikan estimasi" path={"/simulasi" + query}
                text={"Estimasi " + pkg.shortName + " di Aksara Tech: " + total + ", " + duration + "."}/>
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
