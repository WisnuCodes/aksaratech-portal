import { PACKAGES, ADDONS } from "../../data/catalogData";
import { formatRupiah } from "../../utils/documentEngine";
import { BUDGET } from "../../utils/estimateLink";
import { Wallet } from "../atoms/StudioIcons";

const goals = [
  ["Promosi satu halaman", "landing-page", "addon-seo"],
  ["Katalog produk", "umkm-katalog", "addon-new-page"],
  ["Profil perusahaan", "company-profile", "addon-multilanguage"],
  ["Toko dengan keranjang", "e-commerce", "addon-payment-gateway"],
  ["Modul skripsi", "skripsi-akademik", "addon-custom-module"],
  ["Aplikasi tugas kuliah", "tugas-kuliah-harian", "addon-uml"]
];

export function Balance({ budget, total }) {
  const diff = budget - total;
  return <span className="budget-balance" data-over={diff<0}>
    {diff<0 ? "Melebihi anggaran " : "Sisa anggaran "}{formatRupiah(Math.abs(diff))}
  </span>;
}

const { min, max, step } = BUDGET;

export default function BudgetPlanner({ budget, setBudget, active, setActive, pkg, select, addons, total, toggle }) {
  const goal = goals.find(item=>item[1]===pkg.id);
  const addon = ADDONS.find(item=>item.id===goal[2]);
  const selected = addons.find(item=>item.id===addon.id);
  const alternatives = PACKAGES.filter(item =>
    item.id!==pkg.id && (item.number<=4)===(pkg.number<=4) &&
    total - pkg.maxPrice + item.maxPrice <= budget
  ).sort((a,b)=>b.maxPrice-a.maxPrice);
  return (
    <div className="budget-panel">
      <div className="budget-line">
        <label htmlFor="budget-limit"><Wallet size={22}/>Anggaran proyek</label>
        <button type="button" role="switch" aria-checked={active} aria-label="Gunakan batas anggaran"
          onClick={()=>setActive(!active)}>{active ? "Aktif" : "Tanpa batas"}<i/></button>
      </div>
      <div className="budget-inputs">
        <div>
          <output htmlFor="budget-limit">{formatRupiah(budget)}</output>
          <input id="budget-limit" type="range" min={min} max={max} step={step}
            style={{"--progress":(budget-min)/(max-min)*100+"%"}} value={budget}
            aria-valuetext={formatRupiah(budget)} onChange={e=>{setBudget(Number(e.target.value));setActive(true)}}/>
          <div className="budget-scale"><span>{formatRupiah(min)}</span><span>{formatRupiah(max)}</span></div>
        </div>
        <div>
          <label htmlFor="budget-goal">Kebutuhan utama</label>
          <select id="budget-goal" value={pkg.id} onChange={e=>select(e.target.value)}>
            {goals.map(([label,id])=><option key={id} value={id}>{label}</option>)}
          </select>
        </div>
      </div>
      {active && <div className="budget-feedback" aria-live="polite">
        <Balance budget={budget} total={total}/>
        {total>budget && (alternatives.length ?
          <div>Paket lain yang sesuai anggaran
            {alternatives.map(item=><button type="button" key={item.id}
              onClick={()=>select(item.id)}>{item.shortName}</button>)}
          </div> : <small>Kurangi tambahan atau naikkan anggaran.</small>)}
      </div>}
      <label className="budget-extra">
        <input type="checkbox" checked={!!selected} onChange={()=>toggle(addon.id)}/>
        <span>{selected?.name || addon.name}</span><b>+ {formatRupiah(selected?.minPrice ?? addon.minPrice)}{!selected && addon.id==="addon-new-page" && "/halaman"}</b>
      </label>
    </div>
  );
}
