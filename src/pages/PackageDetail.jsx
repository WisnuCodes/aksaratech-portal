import { Link } from "react-router-dom";
import { ArrowUpRight, Calculator, CheckCircle2, Clock } from "../components/atoms/StudioIcons";
import { formatPriceRange, formatWorkdays } from "../utils/displayFormat";
import PackagePreview from "./PackagePreview";
import "./packages.css";
import "./resources.css";

export default function PackageDetail({ pkg, onSelectPackage }) {
  return (
    <div className="packages-page package-detail">
      <header className="catalog-heading">
        <div className="container">
          <nav aria-label="Lokasi halaman"><Link to="/">Beranda</Link> / <Link to="/paket">Paket layanan</Link> / Paket 0{pkg.number}</nav>
          <div className="package-overview">
            <div>
              <h1>{pkg.shortName}</h1>
              <p>{pkg.recommendedFor}</p>
              <div className="package-quote">
                <strong>{formatPriceRange(pkg.minPrice,pkg.maxPrice)}</strong>
                <span><Clock size={18}/>{formatWorkdays(pkg.minDays,pkg.maxDays)}</span>
              </div>
              <div className="studio-actions">
                <Link data-action="primary" to="/pesan" onClick={()=>onSelectPackage(pkg.id)}>Pilih paket <ArrowUpRight size={18}/></Link>
                <Link data-action="secondary" to={"/simulasi?paket="+pkg.id}><Calculator size={18}/>Simulasi biaya</Link>
              </div>
            </div>
            <PackagePreview number={pkg.number}/>
          </div>
        </div>
      </header>
      <section className="container package-scope">
        <div>
          <h2>{pkg.name}</h2>
          <p>{pkg.description}</p>
          <dl>{[["Jenis sistem",pkg.systemType],["Cakupan",pkg.pages],["Dokumentasi",pkg.docsSummary],
            ["Revisi","Hingga 3 kali"],["Garansi bug","7 hari"]].map(([key,value])=>
              <div key={key}><dt>{key}</dt><dd>{value}</dd></div>)}</dl>
          <p>Hosting dan domain dikelola terpisah. <Link to="/eksklusi-server">Lihat ketentuan server</Link></p>
        </div>
        <div>
          {[["Fitur utama",pkg.features],["Yang Anda terima",pkg.deliverables]].map(([title,rows])=>
            <section key={title}><h2>{title}</h2><ul>{rows.map(row=>
              <li key={row}><CheckCircle2 size={18}/>{row}</li>)}</ul></section>)}
          <Link to="/panduan">Panduan pemesanan <ArrowUpRight size={16}/></Link>
        </div>
      </section>
    </div>
  );
}
