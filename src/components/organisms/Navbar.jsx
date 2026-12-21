import { Building } from '../atoms/StudioIcons';
import TextSize from "../molecules/TextSize";
import Brand from '../molecules/Brand';
import { useEffect, useRef, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { Home, Packages, Workflow, Questions, Hosting, Terms, NavMark } from "../molecules/NavIcons";
import WhatsAppIcon from "../atoms/WhatsAppIcon";
import { BUSINESS_INFO } from "../../data/catalogData";
import "./navbar.css";

const primary = [
  ["/", "Beranda", Home],
  ["/paket", "Paket layanan", Packages],
  ["/alur-sop", "Alur kerja", Workflow],
  ["/tentang", "Tentang kami", Building],
];
const help = [
  ["/faq", "Pertanyaan umum", Questions, "Biaya, waktu pengerjaan, dan revisi"],
  ["/eksklusi-server", "Hosting dan server", Hosting, "Batas layanan dan biaya hosting"],
  ["/ketentuan", "Ketentuan layanan", Terms, "Hak cipta, garansi, dan privasi data"]
];
const contactUrl = "https://wa.me/" + BUSINESS_INFO.waNumber + "?text=" +
  encodeURIComponent("Halo Aksara Tech, saya ingin berkonsultasi mengenai proyek website.");

function ContactLink({ onNavigate, label = "Konsultasi" }) {
  return (
    <a href={contactUrl} className="site-contact" target="_blank" rel="noopener noreferrer"
      aria-label="Konsultasi WhatsApp" onClick={onNavigate}>
      <WhatsAppIcon/><span>{label}</span>
    </a>
  );
}

function ProjectLink({ onNavigate }) {
  return (
    <NavLink to="/pesan" className="site-project" aria-label="Mulai proyek" onClick={onNavigate}>
      Mulai proyek
      <NavMark name="project" size={17}/>
    </NavLink>
  );
}

export default function Navbar() {
  const menu = useRef(null);
  const support = useRef(null);
  const closeHelpTimer = useRef(null);
  const closeButton = useRef(null);
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    menu.current.close();
    support.current.open = false;
  }, [location.key]);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    const reset = () => {
      menu.current.close();
      support.current.open = false;
    };
    const dismiss = event => {
      if (!support.current.contains(event.target)) support.current.open = false;
    };
    const escape = event => {
      const panel = support.current;
      if (event.key !== "Escape" || !panel.open) return;
      if (panel.contains(document.activeElement)) panel.querySelector("summary").focus();
      panel.open = false;
    };
    document.addEventListener("keydown", escape);
    desktop.addEventListener("change", reset);
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    return () => {
      clearTimeout(closeHelpTimer.current);
      document.removeEventListener("keydown", escape);
      desktop.removeEventListener("change", reset);
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
    };
  }, []);

  function moveHelp(event) {
    const keys = ["ArrowDown","ArrowUp","Home","End"];
    if (!keys.includes(event.key)) return;
    event.preventDefault();
    const panel = event.currentTarget;
    panel.open = true;
    const links = Array.from(panel.querySelectorAll("a"));
    const current = links.indexOf(document.activeElement);
    let next = current + (event.key==="ArrowDown" ? 1 : -1);
    if (event.key==="Home") next = 0;
    if (event.key==="End" || (current===-1 && event.key==="ArrowUp")) next = links.length-1;
    links[(next+links.length)%links.length]?.focus();
  }

  function showHelp(event) {
    clearTimeout(closeHelpTimer.current);
    if (event.pointerType === "mouse") event.currentTarget.open = true;
  }

  function hideHelp(event) {
    if (event.pointerType !== "mouse") return;
    const panel = event.currentTarget;
    closeHelpTimer.current = setTimeout(() => {
      if (!panel.querySelector("a:focus-visible")) panel.open = false;
    }, 180);
  }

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
      <div className="container site-bar">
        <Brand onNavigate={navigate}/>
        <nav className="site-links" aria-label="Navigasi utama">
          {primary.map(([path, label]) => (
            <NavLink end key={path} to={path} onClick={navigate}>{label}</NavLink>
          ))}
          <details ref={support} onKeyDown={moveHelp} onPointerEnter={showHelp} onPointerLeave={hideHelp}>
            <summary>Bantuan <NavMark name="down"/></summary>
            <div className="site-help">
              <div className="site-help-list">
                {help.map(([path, label, Icon, description]) => (
                  <NavLink key={path} to={path} onClick={navigate}>
                    <span className="site-help-icon"><Icon/></span>
                    <span>{label}<small>{description}</small></span>
                    <NavMark name="next"/>
                  </NavLink>
                ))}
              </div>
            </div>
          </details>
        </nav>
        <div className="site-actions">
          <TextSize/>
          <ContactLink/>
          <ProjectLink onNavigate={navigate}/>
          <button className="site-toggle" type="button" aria-label="Buka menu" aria-haspopup="dialog" aria-expanded={open}
            aria-controls="site-menu" onClick={openMenu}>
            <NavMark name="menu" size={23}/>
          </button>
        </div>
      </div>
      <dialog ref={menu} id="site-menu" aria-label="Menu navigasi" onClose={() => setOpen(false)}
        onClick={event => { if (event.target === event.currentTarget) menu.current.close(); }}>
        <div className="site-sheet">
          <div className="container site-sheet-top">
            <Brand onNavigate={navigate}/>
            <button ref={closeButton} className="site-toggle" type="button" aria-label="Tutup menu" onClick={() => menu.current.close()}>
              <NavMark name="close" size={23}/>
            </button>
          </div>
          <nav className="container" aria-label="Navigasi utama">
            {[...primary, ...help].map(([path, label, Icon]) => (
              <NavLink end key={path} to={path} onClick={navigate}>
                <Icon size={24}/>
                <span>{label}</span>
                <NavMark name="next"/>
              </NavLink>
            ))}
          </nav>
          <div className="container site-sheet-actions">
            <ProjectLink onNavigate={navigate}/>
            <ContactLink label="Konsultasi WhatsApp" onNavigate={() => menu.current.close()}/>
            <small>{BUSINESS_INFO.phoneDisplay} · 08.00–22.00 WIB</small>
          </div>
        </div>
      </dialog>
    </header>
  );
}
