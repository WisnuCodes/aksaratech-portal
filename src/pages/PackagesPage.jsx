import TechHint from "../components/molecules/TechHint";
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { PACKAGES, ADDONS } from '../data/catalogData';
import { formatRupiah } from '../utils/documentEngine';
import InstantPriceEstimator from '../components/organisms/InstantPriceEstimator';
import { Clock, CheckCircle2, ChevronRight, ChevronDown, LayoutGrid, List, ArrowUpRight, Calculator, ArrowDown } from '../components/atoms/StudioIcons';
import PackagePreview from './PackagePreview';
import './packages.css';

const categories = {ALL:"Semua", BUSINESS:"Bisnis", ACADEMIC:"Akademik"};
const addonTypes = {All:"Semua", Document:"Dokumen", Feature:"Fitur", Maintenance:"Pemeliharaan"};
const summaries = {
  1: "Satu halaman responsif untuk promosi produk atau kampanye bisnis.",
  2: "Etalase produk dengan pencarian dan pemesanan lewat WhatsApp.",
  3: "Profil perusahaan dengan 5–8 halaman dan formulir kontak.",
  4: "Toko daring dengan kategori produk, keranjang, dan checkout WhatsApp.",
  5: "Aplikasi web sesuai rancangan penelitian, lengkap dengan SRS, SDD, dan UML.",
  6: "Modul praktikum atau proyek kuliah sederhana dengan penjelasan kode."
};

function matches(pkg, category) {
  return category === "ALL" || (pkg.number <= 4 ? "BUSINESS" : "ACADEMIC") === category;
}

function price(pkg) {
  return pkg.minPrice === pkg.maxPrice ? formatRupiah(pkg.minPrice)
    : formatRupiah(pkg.minPrice) + " – " + formatRupiah(pkg.maxPrice);
}

export default function PackagesPage({ onSelectPackage }) {
  const navigate = useNavigate();
  const [activeCategoryFilter, setActiveCategoryFilter] = useState('ALL');
  const [activeAddonFilter, setActiveAddonFilter] = useState('All');
  const [viewMode, setViewMode] = useState('grid'); // 'grid' | 'list'
  const [expandedListPkg, setExpandedListPkg] = useState({});

  const [selected, setSelected] = useState([]);
  const comparing = selected.length >= 2;
  const columns = comparing ? PACKAGES.filter(p=>selected.includes(p.id)) : PACKAGES;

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

  const toggleExpandPkg = (pkgId) => {
    setExpandedListPkg(prev => ({
      ...prev,
      [pkgId]: !prev[pkgId]
    }));
  };

  const handleChoosePackage = (pkgId) => {
    if (onSelectPackage) {
      onSelectPackage(pkgId);
    }
    navigate('/pesan');
  };

  const filteredPackages = PACKAGES.filter(pkg => matches(pkg, activeCategoryFilter));
  const filteredAddons = activeAddonFilter === 'All' 
    ? ADDONS 
    : ADDONS.filter(a => a.type === activeAddonFilter);

  // Comparison matrix items
  const comparisonRows = [
    { label: 'Tipe Sistem', key: 'systemType' },
    { label: 'Estimasi Pengerjaan', render: (p) => `${p.minDays}–${p.maxDays} Hari Kerja` },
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
              <a href="#kalkulator"><Calculator size={18}/> Simulasi biaya</a>
              <Link to="/pesan">Isi kebutuhan <ArrowUpRight size={18}/></Link>
            </div>
          </div>
        </div>
      </header>
      <section className="container catalog-body" aria-label="Katalog paket">
        <div className="catalog-row catalog-toolbar">
          <div role="group" aria-label="Kategori paket">
            {Object.entries(categories).map(([key, label]) => (
              <button key={key} aria-pressed={activeCategoryFilter === key} onClick={() => setActiveCategoryFilter(key)}>
                {label} <small>{PACKAGES.filter(pkg => matches(pkg,key)).length}</small>
              </button>
            ))}
          </div>
          <div role="group" aria-label="Tampilan paket">
            <a href="#perbandingan">Bandingkan {selected.length>0 && "("+selected.length+")"} <ArrowDown size={16}/></a>
            {[["grid",LayoutGrid,"Kartu"],["list",List,"Daftar"]].map(([mode,Icon,label]) => (
              <button key={mode} aria-label={label} title={label} aria-pressed={viewMode === mode} onClick={() => setViewMode(mode)}><Icon size={19}/></button>
            ))}
          </div>
        </div>
        <div className={`catalog-results catalog-${viewMode}`}>
          {filteredPackages.map(pkg => (
            <article key={pkg.id}>
              <div className="catalog-cover"><PackagePreview number={pkg.number}/></div>
              <div className="catalog-info">
                <div className="catalog-meta">
                  <span>Paket 0{pkg.number}</span>
                  <small><Clock size={15}/>{pkg.minDays}–{pkg.maxDays} hari kerja</small>
                </div>
                <h2>{pkg.shortName}</h2>
                <strong>{price(pkg)}</strong>
                <p>{summaries[pkg.number]}</p>
                <label className="compare-choice">
                  <input type="checkbox" checked={selected.includes(pkg.id)}
                    disabled={selected.length===3 && !selected.includes(pkg.id)}
                    onChange={()=>toggleCompare(pkg.id)}/>
                  Bandingkan
                </label>
              </div>
              <div className="catalog-buttons">
                <button aria-expanded={!!expandedListPkg[pkg.id]} onClick={() => toggleExpandPkg(pkg.id)}>
                  Rincian <ChevronDown size={17}/>
                </button>
                <button onClick={() => handleChoosePackage(pkg.id)}>Pilih paket <ArrowUpRight size={17}/></button>
              </div>
              {expandedListPkg[pkg.id] && (
                <div className="catalog-details">
                  <h3>{pkg.name}</h3>
                  <p>{pkg.description}</p>
                  <p>{pkg.pages}</p>
                  <h3>Fitur utama</h3>
                  <ul>{pkg.features.map(item => <li key={item}>{item}</li>)}</ul>
                  <h3>Yang Anda terima</h3>
                  <ul>{pkg.deliverables.map(item => <li key={item}>{item}</li>)}</ul>
                  <p>{pkg.docsSummary}</p>
                </div>
              )}
            </article>
          ))}
        </div>
        {selected.length>0 && <div className="compare-bar">
          <span role="status">{selected.length} dari 3 paket dipilih</span>
          <button onClick={()=>setSelected([])}>Atur ulang</button>
          <a href="#perbandingan">{comparing ? "Lihat perbandingan" : "Pilih satu lagi"} <ArrowDown size={16}/></a>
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
                <td key={pkg.id}><button aria-label={"Pilih "+pkg.shortName} onClick={()=>handleChoosePackage(pkg.id)}>Pilih paket <ArrowUpRight size={15}/></button></td>
              )}</tr></tfoot>
            </table>
          </div>
        </div>
      </section>
      <section className="catalog-section container">
        <h2>Layanan tambahan</h2>
        <div className="studio-filter" role="group" aria-label="Kategori layanan tambahan">
          {Object.entries(addonTypes).map(([key,label]) =>
            <button key={key} aria-pressed={activeAddonFilter===key} onClick={() => setActiveAddonFilter(key)}>{label}</button>
          )}
        </div>
        {filteredAddons.map(addon => (
          <div className="catalog-addon" key={addon.id}>
            <div><h3>{addon.name}<TechHint term={addon.id}/></h3><p>{addon.description}</p></div>
            <strong>{addon.priceDisplay}</strong>
            <Link to="/pesan">Ajukan <ArrowUpRight size={17}/></Link>
          </div>
        ))}
      </section>
      <InstantPriceEstimator onSelectPackage={onSelectPackage} />
    </div>
  );
}
