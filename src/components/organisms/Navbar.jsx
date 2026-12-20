import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ArrowUpRight, ChevronRight, CircleHelp, FileText, Layers, Menu, Route, Server, X } from "lucide-react";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import { BUSINESS_INFO } from "../../data/catalogData";
import "./navbar.css";

const links = [
  ["/paket", "Paket layanan", "Harga, fitur, dan simulasi biaya", Layers],
  ["/alur-sop", "Alur SOP", "Tahapan proyek dan revisi", Route],
  ["/eksklusi-server", "Eksklusi server", "Batasan hosting dan domain", Server],
  ["/faq", "FAQ", "Pertanyaan umum", CircleHelp],
  ["/ketentuan", "Ketentuan", "Syarat layanan dan privasi", FileText]
];

const contactUrl = "https://wa.me/" + BUSINESS_INFO.waNumber + "?text=" +
  encodeURIComponent("Halo Aksara Tech, saya ingin berkonsultasi mengenai proyek website.");

function Brand({ onNavigate }) {
  return (
    <Link to="/" className="site-brand" aria-label="Beranda Aksara Tech" onClick={onNavigate}>
      <img src="/brand-icon.png" alt="" width="50" height="29"/>
      <span>AKSARA <b>TECH</b></span>
    </Link>
  );
}

function ContactLink({ onNavigate }) {
  return (
    <a href={contactUrl} className="site-contact" target="_blank" rel="noopener noreferrer"
      aria-label="Konsultasi WhatsApp" onClick={onNavigate}>
      <WhatsAppIcon fontSize="small"/><span>Konsultasi</span>
    </a>
  );
}

function ProjectLink({ onNavigate }) {
  return (
    <NavLink to="/pesan" className="site-project" onClick={onNavigate}>
      Mulai proyek <ArrowUpRight size={17} aria-hidden="true"/>
    </NavLink>
  );
}

export default function Navbar() {
  const menu = useRef(null);
  const closeButton = useRef(null);
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    menu.current.close();
  }, [location.key]);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    const closeOnDesktop = () => {
      if (desktop.matches) menu.current.close();
    };
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, []);

  function navigate(event) {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    menu.current.close();
    if (event.currentTarget.pathname === location.pathname) {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }

  function openMenu() {
    menu.current.showModal();
    closeButton.current.focus({ preventScroll: true });
    menu.current.scrollTop = 0;
    setOpen(true);
  }

  return (
    <header className="site-header">
      <div className="site-bar">
        <Brand onNavigate={navigate}/>
        <nav className="site-links" aria-label="Navigasi utama">
          {links.map(([path, label]) => (
            <NavLink key={path} to={path} onClick={navigate}>{label}</NavLink>
          ))}
        </nav>
        <div className="site-actions">
          <ContactLink/>
          <ProjectLink onNavigate={navigate}/>
          <button className="site-toggle" type="button" aria-haspopup="dialog" aria-expanded={open}
            aria-controls="site-menu" onClick={openMenu}>
            <Menu size={20}/>Menu
          </button>
        </div>
      </div>
      <dialog ref={menu} id="site-menu" aria-label="Menu navigasi" onClose={() => setOpen(false)}
        onClick={event => { if (event.target === event.currentTarget) menu.current.close(); }}>
        <div className="site-sheet">
          <div className="site-sheet-top">
            <Brand onNavigate={navigate}/>
            <button ref={closeButton} className="site-toggle" type="button" onClick={() => menu.current.close()}>
              <X size={20}/>Tutup
            </button>
          </div>
          <nav aria-label="Navigasi utama">
            {links.map(([path, label, description, Icon]) => (
              <NavLink key={path} to={path} onClick={navigate}>
                <Icon size={21} aria-hidden="true"/>
                <span>{label}<small>{description}</small></span>
                <ChevronRight size={18} aria-hidden="true"/>
              </NavLink>
            ))}
          </nav>
          <div className="site-sheet-actions">
            <ProjectLink onNavigate={navigate}/>
            <ContactLink onNavigate={() => menu.current.close()}/>
            <small>{BUSINESS_INFO.phoneDisplay} · 08.00–22.00 WIB</small>
          </div>
        </div>
      </dialog>
    </header>
  );
}
