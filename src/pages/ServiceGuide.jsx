import { Link } from "react-router-dom";
import { ArrowUpRight, ChevronRight } from "../components/atoms/StudioIcons";
import "./workflow.css";

export default function ServiceGuide({ breadcrumb, title, intro, artwork, headerControl, closing, children }) {
  return (
    <div id="beranda" className="service-guide">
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
      {children}
      {closing ?? <section className="flow-close">
        <div className="container">
          <h2>Siap memulai proyek?</h2>
          <div className="studio-actions">
            <Link to="/pesan">Isi kebutuhan proyek <ArrowUpRight size={18}/></Link>
            <Link to="/paket">Lihat paket</Link>
          </div>
        </div>
      </section>}
    </div>
  );
}
