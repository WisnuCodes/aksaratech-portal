import { Link } from "react-router-dom";
import { ArrowUpRight, ChevronRight } from "../components/atoms/StudioIcons";
import "./workflow.css";

export function ServiceIntro({ breadcrumb, title, intro, artwork, headerControl }) {
  return (
    <header className="flow-intro">
      <div className="container">
        <div>
          <nav aria-label="Lokasi halaman"><Link to="/">Beranda</Link><ChevronRight size={16}/>{breadcrumb}</nav>
          <h1>{title}</h1>
          {intro && <p>{intro}</p>}
          {headerControl}
        </div>
        {artwork}
      </div>
    </header>
  );
}

export default function ServiceGuide({ closing, children, ...introProps }) {
  return (
    <div id="beranda" className="service-guide">
      <ServiceIntro {...introProps}/>
      {children}
      {closing ?? <section className="flow-close">
        <div className="container">
          <h2>Siap memulai proyek?</h2>
          <div className="studio-actions">
            <Link data-action="accent" to="/pesan">Isi kebutuhan proyek <ArrowUpRight size={18}/></Link>
            <Link data-action="secondary" to="/paket">Lihat paket</Link>
          </div>
        </div>
      </section>}
    </div>
  );
}
