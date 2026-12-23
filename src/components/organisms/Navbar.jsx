import TextSize from "../molecules/TextSize";
import Brand from '../molecules/Brand';
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import {
  Home, Packages, Workflow, Portfolio, Simulation, OrderGuide, Glossary,
  About, Questions, Hosting, Terms, Articles, NavMark
} from "../molecules/NavIcons";
import WhatsAppIcon from "../atoms/WhatsAppIcon";
import { BUSINESS_INFO } from "../../data/catalogData";
import "./navbar.css";

const primary = [
  ["/", "Beranda", Home],
  ["/paket", "Paket layanan", Packages],
  ["/alur-sop", "Alur kerja", Workflow],
  ["/portofolio", "Portofolio", Portfolio],
  ["/simulasi", "Simulasi", Simulation],
];
const helpGroups = [
  ["Persiapan proyek", [
    ["/panduan", "Panduan pemesanan", OrderGuide, "Siapkan materi dan kirim brief"],
    ["/artikel", "Artikel dan tips", Articles, "Anggaran, jenis website, dan skripsi"],
    ["/glosarium", "Glosarium teknis", Glossary, "Arti istilah dalam paket layanan"],
    ["/faq", "Pertanyaan umum", Questions, "Biaya, waktu pengerjaan, dan revisi"],
  ]],
  ["Tentang layanan", [
    ["/tentang", "Tentang kami", About, "Profil dan layanan Aksara Tech"],
    ["/eksklusi-server", "Hosting dan server", Hosting, "Batas layanan dan biaya hosting"],
    ["/ketentuan", "Ketentuan layanan", Terms, "Hak cipta, garansi, dan privasi data"],
  ]],
];
const help = helpGroups.flatMap(([, items]) => items);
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

const shortcuts = {
  "/": ["/paket", "Lihat paket"],
  "/paket": ["/simulasi", "Simulasi"],
  "/simulasi": ["#ringkasan-biaya", "Total biaya"],
  "/portofolio": ["/paket", "Paket"],
  "/panduan": ["/pesan", "Isi brief"],
  "/glosarium": ["#cari-istilah", "Cari istilah"],
  "/faq": ["#cari-faq", "Cari FAQ"],
  "/artikel": ["/paket", "Lihat paket"],
  "/alur-sop": ["#revisi", "Revisi"],
  "/tentang": ["/paket", "Paket"],
  "/ketentuan": ["/faq", "FAQ"],
  "/eksklusi-server": ["/faq", "FAQ"],
  "/pesan": [contactUrl, "Bantuan"]
};

function MobileAction({ path, onNavigate }) {
  const [href, label] = path.startsWith("/paket/") ? ["/simulasi?paket="+path.split("/")[2], "Simulasi"] : shortcuts[path] || shortcuts["/"];
  const props = {className:"mobile-action", "data-action":"primary", onClick:onNavigate};
  if (href.startsWith("/")) return <NavLink {...props} to={href}>{label}</NavLink>;
  return <a {...props} href={href} target={href===contactUrl ? "_blank" : undefined} rel="noopener noreferrer">{label}</a>;
}

function ProjectLink({ onNavigate }) {
  return (
    <NavLink to="/pesan" data-action="primary" className="site-project" aria-label="Mulai proyek" onClick={onNavigate}>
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
  const links = useRef(null);

  useLayoutEffect(() => {
    const nav = links.current;
    const update = () => {
      const active = nav.querySelector(":scope > [aria-current], details:has([aria-current]) summary");
      const box = active?.getBoundingClientRect();
      nav.style.setProperty("--active-width", (box?.width || 0) + "px");
      if (box) nav.style.setProperty("--active-left", (box.left - nav.getBoundingClientRect().left) + "px");
    };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(nav);
    for (const item of nav.children) observer.observe(item);
    return () => observer.disconnect();
  }, [location.pathname]);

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
        <nav ref={links} className="site-links" aria-label="Navigasi utama">
          {primary.map(([path, label]) => (
            <NavLink end={path!=="/paket"} key={path} to={path} onClick={navigate}>{label}</NavLink>
          ))}
          <details ref={support} onKeyDown={moveHelp} onPointerEnter={showHelp} onPointerLeave={hideHelp}>
            <summary>Bantuan <NavMark name="down"/></summary>
            <div className="site-help">
              <div className="site-help-list">
                {helpGroups.map(([title, items], index) => (
                  <div key={title} role="group" aria-labelledby={"bantuan-" + index}>
                    <p id={"bantuan-" + index}>{title}</p>
                    {items.map(([path, label, Icon, description]) => (
                      <NavLink key={path} to={path} onClick={navigate}>
                        <Icon/>
                        <span>{label}<small>{description}</small></span>
                      </NavLink>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </details>
        </nav>
        <div className="site-actions">
          <TextSize/>
          <MobileAction path={location.pathname}/>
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
              <NavLink end={path!=="/paket"} key={path} to={path} onClick={navigate}>
                <Icon size={24}/>
                <span>{label}</span>
                <NavMark name="next"/>
              </NavLink>
            ))}
          </nav>
          <div className="container site-sheet-actions">
            <MobileAction path={location.pathname} onNavigate={() => menu.current.close()}/>
            {location.pathname !== "/pesan" && <ProjectLink onNavigate={navigate}/>}
            {location.pathname !== "/pesan" && <ContactLink label="Konsultasi WhatsApp" onNavigate={() => menu.current.close()}/>}
            <small>{BUSINESS_INFO.phoneDisplay} · 08.00–22.00 WIB</small>
          </div>
        </div>
      </dialog>
    </header>
  );
}
