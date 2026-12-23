import CopyButton from "../molecules/CopyButton";
import { Link } from "react-router-dom";
import { ArrowUp, ArrowUpRight, Clock3 } from "../atoms/StudioIcons";
import WhatsAppIcon from "../atoms/WhatsAppIcon";
import Brand from "../molecules/Brand";
import { BUSINESS_INFO } from "../../data/catalogData";
import "./footer.css";

const currentYear = new Date().getFullYear();

function returnToTop(event) {
  event.preventDefault();
  window.scrollTo({ top: 0, behavior: "instant" });
  document.querySelector(".site-bar .site-brand")?.focus({ preventScroll: true });
}


export default function Footer() {
  return (
    <footer className="studio-footer">
      <div className="container">
        <div className="studio-footer-grid">
          <div className="footer-intro">
            <Brand />
            <p>Aplikasi web, basis data, dan dokumentasi teknis untuk bisnis dan proyek akademik.</p>
          </div>
          <nav aria-label="Layanan">
            <h2>Layanan</h2>
            <Link to="/paket">Paket dan harga</Link>
            <Link to="/simulasi">Simulasi biaya</Link>
            <Link to="/portofolio">Portofolio</Link>
            <Link to="/alur-sop">Alur kerja</Link>
            <Link to="/pesan">Mulai proyek <ArrowUpRight size={16} aria-hidden="true"/></Link>
          </nav>
          <nav aria-label="Bantuan">
            <h2>Bantuan</h2>
            <Link to="/tentang">Tentang kami</Link>
            <Link to="/panduan">Panduan pemesanan</Link>
            <Link to="/glosarium">Glosarium teknis</Link>
            <Link to="/artikel">Artikel dan tips</Link>
            <Link to="/faq">Pertanyaan umum</Link>
            <Link to="/eksklusi-server">Hosting dan server</Link>
            <Link to="/ketentuan">Ketentuan dan privasi</Link>
          </nav>
          <div className="footer-contact">
            <h2>Kontak</h2>
            <a href={"https://wa.me/" + BUSINESS_INFO.waNumber} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon/>
              <span>WhatsApp <strong>{BUSINESS_INFO.phoneDisplay}</strong></span>
              <ArrowUpRight size={17} aria-hidden="true"/>
            </a>
            <CopyButton text={BUSINESS_INFO.phoneDisplay.replace(/\D/g,"")} message="Nomor WhatsApp disalin">Salin nomor</CopyButton>
            <p><Clock3 size={17} aria-hidden="true"/>08.00&ndash;22.00 WIB</p>
          </div>
        </div>
        <div className="studio-footer-base">
          <span>&copy; {currentYear} Aksara Tech</span>
          <a href="#" onClick={returnToTop}>Kembali ke atas <ArrowUp size={17} aria-hidden="true"/></a>
        </div>
      </div>
    </footer>
  );
}
