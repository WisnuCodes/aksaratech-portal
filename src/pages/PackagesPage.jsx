import TechHint from "../components/molecules/TechHint";
import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { PACKAGES, ADDONS } from '../data/catalogData';
import { addonTime } from '../utils/projectEstimate';
import { formatPriceRange, formatWorkdays } from "../utils/displayFormat";
import { Clock, CheckCircle2, ChevronRight, LayoutGrid, List, ArrowUpRight, Calculator, ArrowDown, X } from '../components/atoms/StudioIcons';
import ShareActions from '../components/molecules/ShareActions';
import { compareQuery, readComparison, showInAddress } from '../utils/estimateLink';
import { glide } from '../utils/motion';
import PackagePreview from './PackagePreview';
import './packages.css';

const categories = {ALL:"Semua", BUSINESS:"Bisnis", ACADEMIC:"Akademik"};
const packageNames = (key, id) => PACKAGES.filter(pkg => pkg[key].includes(id)).map(pkg => pkg.shortName).join(", ");
const addonTypes = {All:"Semua", Document:"Dokumen", Feature:"Fitur", Maintenance:"Pemeliharaan"};
const goals = {
  1: "Mempromosikan satu produk atau acara",
  2: "Menampilkan katalog dan menerima pesan WhatsApp",
  3: "Memperkenalkan perusahaan dan layanannya",
  4: "Menjual produk dengan keranjang belanja",
  5: "Membangun aplikasi untuk penelitian",
  6: "Mengerjakan modul praktikum sederhana"
};

function matches(pkg, category) {
  return category === "ALL" || (pkg.number <= 4 ? "BUSINESS" : "ACADEMIC") === category;
}

function price(pkg) {
  return formatPriceRange(pkg.minPrice, pkg.maxPrice);
}

export default function PackagesPage({ onSelectPackage }) {
  const navigate = useNavigate();
  const [activeCategoryFilter, setActiveCategoryFilter] = useState('ALL');
  const [activeAddonFilter, setActiveAddonFilter] = useState('All');
  const [viewMode, setViewMode] = useState('grid'); // 'grid' | 'list'

  const [params] = useSearchParams();
  const [selected, setSelected] = useState(() => readComparison(params));
  const results = useRef(null);
  // Cards enter one by one on the first view; after that, filters move them instead.
  const [rearranged, setRearranged] = useState(false);
  const [goal, setGoal] = useState("");
  const recommended = PACKAGES.find(pkg => pkg.id === goal);
  const comparing = selected.length >= 2;
  const columns = comparing ? PACKAGES.filter(p=>selected.includes(p.id)) : PACKAGES;

  const query = compareQuery(PACKAGES.map(pkg => pkg.id).filter(id => selected.includes(id)));
  useEffect(() => showInAddress(query), [query]);

  function rearrange(update) {
    glide(results.current, () => {
      setRearranged(true);
      update();
    });
  }

  function toggleCompare(id) {
    setSelected(ids=>ids.includes(id) ? ids.filter(item=>item!==id) : [...ids,id]);
  }

  function compareChoice(pkg) {
    const checked = selected.includes(pkg.id);
    return (
      <label key={pkg.id} className="compare-choice">
        <input type="checkbox" checked={checked} disabled={!checked && selected.length===3}
          onChange={()=>toggleCompare(pkg.id)}/>
        {pkg.shortName}
      </label>
    );
  }

  const handleChoosePackage = (pkgId) => {
    if (onSelectPackage) {
      onSelectPackage(pkgId);
    }
    navigate('/pesan');
  };

  const simulation = goal ? "/simulasi?paket=" + goal : "/simulasi";
  const filteredPackages = PACKAGES.filter(pkg => matches(pkg, activeCategoryFilter));
  if (recommended) filteredPackages.sort((a,b)=>Number(b.id===goal)-Number(a.id===goal));
  const filteredAddons = activeAddonFilter === 'All' 
    ? ADDONS 
    : ADDONS.filter(a => a.type === activeAddonFilter);

  // Comparison matrix items
  const comparisonRows = [
    { label: 'Tipe Sistem', key: 'systemType' },
    { label: 'Estimasi Pengerjaan', render: (p) => formatWorkdays(p.minDays, p.maxDays) },
    { 
      label: 'Harga paket', render: price },
    { label: 'Jumlah Halaman', render: (p) => p.pages },
    { 
      label: 'Database Relasional & CRUD', 
      render: (p) => [2, 4, 5, 6].includes(p.number) ? (
        <span className="matrix-yes">
          <CheckCircle2 size={15} />
          <span>{p.number === 6 ? 'MySQL/Postgres' : 'MySQL & CRUD'}</span>
        </span>
      ) : (
        <span className="matrix-optional">Opsional via Add-on</span>
      )
    },
    { 
      label: 'Sistem Autentikasi / Login', 
      render: (p) => {
        if (p.number === 5) {
          return (
            <span className="matrix-yes">
              <CheckCircle2 size={15} />
              <span>Multi-Role (Kompleks)</span>
            </span>
          );
        }
        if (p.number === 6) {
          return (
            <span className="matrix-yes">
              <CheckCircle2 size={15} />
              <span>Bisa Multi-Role</span>
            </span>
          );
        }
        return <span className="matrix-optional">Opsional via Add-on</span>;
      }
    },
    { 
      label: 'Dokumen Rekayasa SRS & SDD', 
      render: (p) => p.includeDocs ? (
        <span className="matrix-yes">
          <CheckCircle2 size={15} />
          <span>Termasuk</span>
        </span>
      ) : (
        <span className="matrix-optional">Add-on</span>
      )
    },
    { 
      label: 'Pemodelan Diagram UML', 
      render: (p) => [2, 4, 5].includes(p.number) ? (
        <span className="matrix-yes">
          <CheckCircle2 size={15} />
          <span>Termasuk</span>
        </span>
      ) : (
        <span className="matrix-optional">Add-on</span>
      )
    },
    { 
      label: 'Garansi Bug & Error Kode', 
      render: () => (
        <span className="matrix-pill">1 Minggu (7 Hari)</span>
      ) 
    },
    { label: 'Kuota Revisi Maksimal', render: () => <span className="matrix-pill">3 kali</span> },
    { label: 'Skema Pembayaran', render: () => <span className="matrix-payment">DP 50% / Pelunasan 50%</span> }
  ];

  return (
    <div className="packages-page">
      <header className="catalog-heading">
        <div className="container">
          <nav aria-label="Lokasi halaman"><Link to="/">Beranda</Link><ChevronRight size={15}/>Paket layanan</nav>
          <div className="catalog-row">
            <div>
              <h1>Paket <span>layanan</span></h1>
              <p>Pilih paket bisnis atau akademik. Setiap paket mencakup hingga tiga kali revisi dan garansi bug selama tujuh hari.</p>
            </div>
            <div className="studio-actions">
              <Link data-action="primary" to={simulation}><Calculator size={18}/> Simulasi biaya</Link>
              <Link data-action="secondary" to="/pesan">Isi kebutuhan <ArrowUpRight size={18}/></Link>
            </div>
          </div>
        </div>
      </header>
      <section className="container catalog-body" aria-label="Katalog paket">
        <div className="package-finder">
          <div>
            <label htmlFor="package-goal">Apa tujuan proyek Anda?</label>
            <p role="status">{recommended ? <>Rekomendasi kami: <Link to={"/paket/"+goal}>{recommended.shortName}</Link> · <Link to={simulation}>Hitung biaya</Link></> : <>Pilih tujuan, atau <Link to="/#kuis-paket">jawab tiga pertanyaan</Link> untuk satu rekomendasi.</>}</p>
          </div>
          <select id="package-goal" value={goal} onChange={event => {
            const next = event.target.value;
            rearrange(() => {
              setGoal(next);
              setActiveCategoryFilter("ALL");
            });
          }}>
            <option value="">Semua kebutuhan</option>
            {PACKAGES.map(pkg => <option key={pkg.id} value={pkg.id}>{goals[pkg.number]}</option>)}
          </select>
        </div>
        <div className="catalog-row catalog-toolbar">
          <div role="group" aria-label="Kategori paket">
            {Object.entries(categories).map(([key, label]) => (
              <button key={key} aria-pressed={activeCategoryFilter === key} onClick={() => rearrange(() => {
                setActiveCategoryFilter(key);
                if (recommended && !matches(recommended,key)) setGoal("");
              })}>
                {label} <small>{PACKAGES.filter(pkg => matches(pkg,key)).length}</small>
              </button>
            ))}
          </div>
          <div role="group" aria-label="Tampilan paket">
            <a data-action="secondary" href="#perbandingan">Bandingkan {selected.length>0 && "("+selected.length+")"} <ArrowDown size={16}/></a>
            {[["grid",LayoutGrid,"Kartu"],["list",List,"Daftar"]].map(([mode,Icon,label]) => (
              <button key={mode} aria-label={label} title={label} aria-pressed={viewMode === mode} onClick={() => setViewMode(mode)}><Icon size={19}/></button>
            ))}
          </div>
        </div>
        <div ref={results} className={`catalog-results catalog-${viewMode}`}>
          {filteredPackages.map(pkg => (
            <article key={pkg.id} className={rearranged ? undefined : "reveal-item"} data-recommended={goal===pkg.id}>
              <div className="catalog-cover"><PackagePreview number={pkg.number}/></div>
              <div className="catalog-info">
                <div className="catalog-meta">
                  <span>Paket 0{pkg.number}</span>
                  <small><Clock size={15}/>{formatWorkdays(pkg.minDays, pkg.maxDays)}</small>
                  {goal===pkg.id && <b className="package-match"><CheckCircle2 size={15}/>Rekomendasi</b>}
                </div>
                <h2>{pkg.shortName}</h2>
                <strong>{price(pkg)}</strong>
                <p>{pkg.summary}</p>
                <label className="compare-choice">
                  <input type="checkbox" checked={selected.includes(pkg.id)}
                    disabled={selected.length===3 && !selected.includes(pkg.id)}
                    onChange={()=>toggleCompare(pkg.id)}/>
                  Bandingkan
                </label>
              </div>
              <div className="catalog-buttons">
                <Link data-action="secondary" to={"/paket/" + pkg.id} aria-label={"Rincian " + pkg.shortName}>Rincian <ChevronRight size={16}/></Link>
                <button data-action="primary" onClick={() => handleChoosePackage(pkg.id)}>Pilih paket <ArrowUpRight size={17}/></button>
              </div>

            </article>
          ))}
        </div>
        {selected.length>0 && <div className="compare-bar">
          <span role="status">{selected.length} dari 3 paket</span>
          <ul>{PACKAGES.filter(pkg => selected.includes(pkg.id)).map(pkg => <li key={pkg.id}>
            <button aria-label={"Hapus " + pkg.shortName + " dari perbandingan"} onClick={()=>toggleCompare(pkg.id)}>{pkg.shortName}<X size={15}/></button>
          </li>)}</ul>
          <button onClick={()=>setSelected([])}>Atur ulang</button>
          <a href="#perbandingan">{comparing ? "Bandingkan" : "Pilih satu lagi"} <ArrowDown size={16}/></a>
        </div>}
      </section>
      <section id="perbandingan" className="catalog-section">
        <div className="container">
          <h2>Perbandingan paket</h2>
          <p className="compare-note" role="status">
            {comparing ? "Membandingkan " + columns.length + " paket pilihan." : "Pilih dua atau tiga paket untuk membandingkan cakupannya."}
          </p>
          <div className="compare-options" role="group" aria-label="Paket yang dibandingkan">
            {PACKAGES.map(compareChoice)}
            {!!selected.length && <button onClick={()=>setSelected([])}>Tampilkan semua</button>}
          </div>
          <div key={columns.length} className="catalog-table" tabIndex={0} role="region" aria-label="Tabel perbandingan paket">
            <table style={{minWidth:comparing ? 140 + 160 * columns.length : 1160}}>
              <thead><tr>
                <th scope="col">Cakupan</th>
                {columns.map(pkg => <th key={pkg.id} scope="col"><small>Paket 0{pkg.number}</small>{pkg.shortName}</th>)}
              </tr></thead>
              <tbody>
                {comparisonRows.map(row => (
                  <tr key={row.label}>
                    <th scope="row">{row.label}</th>
                    {columns.map(pkg => <td key={pkg.id}>{row.render ? row.render(pkg) : pkg[row.key]}</td>)}
                  </tr>
                ))}
              </tbody>
              <tfoot><tr><th scope="row">Mulai proyek</th>{columns.map(pkg=>
                <td key={pkg.id}><button data-action="secondary" aria-label={"Pilih "+pkg.shortName} onClick={()=>handleChoosePackage(pkg.id)}>Pilih paket <ArrowUpRight size={15}/></button></td>
              )}</tr></tfoot>
            </table>
          </div>
          {comparing && <ShareActions label="Bagikan perbandingan" path={"/paket" + query + "#perbandingan"}
            text={"Perbandingan paket Aksara Tech: " + columns.map(pkg => pkg.shortName).join(", ") + "."}/>}
        </div>
      </section>
      <section className="catalog-section container">
        <h2>Layanan tambahan</h2>
        <div className="studio-filter" role="group" aria-label="Kategori layanan tambahan">
          {Object.entries(addonTypes).map(([key,label]) =>
            <button key={key} aria-pressed={activeAddonFilter===key} onClick={() => setActiveAddonFilter(key)}>{label}</button>
          )}
        </div>
        <p className="addon-note">Semua tambahan bisa dipilih di paket mana pun, kecuali yang sudah termasuk. Setiap layanan mencantumkan paket yang paling cocok dan paket yang sudah mencakupnya.</p>
        {filteredAddons.map(addon => (
          <div className="catalog-addon" key={addon.id}>
            <div><h3>{addon.name}<TechHint term={addon.id}/></h3><p>{addon.description} {addonTime(addon.id)}</p>
              <p><b>Paling cocok untuk</b> {packageNames("addonIds", addon.id)}</p>
              {packageNames("includedAddonIds", addon.id) && <p><b>Sudah termasuk di</b> {packageNames("includedAddonIds", addon.id)}</p>}
            </div>
            <strong>{addon.priceDisplay}</strong>
            <Link to="/pesan">Ajukan <ArrowUpRight size={17}/></Link>
          </div>
        ))}
      </section>
      <div className="container budget-invite">
        <div><h2>Sesuaikan dengan anggaran Anda</h2>
          <p>Hitung biaya tambahan, uang muka, dan estimasi waktu pengerjaan.</p></div>
        <Link data-action="primary" to={simulation}><Calculator size={18}/>Buka simulasi</Link>
      </div>
    </div>
  );
}
