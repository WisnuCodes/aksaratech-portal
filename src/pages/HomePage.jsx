import "./home.css";
import { Link } from "react-router-dom";
import HeroSection from "../components/organisms/HeroSection";
import Portfolio from "../components/organisms/DesignStudio";
import WhyChooseUsSection from "../components/organisms/WhyChooseUsSection";
import PackageShowcase from "../components/organisms/PackageShowcase";
import TestimonialsSection from "../components/organisms/TestimonialsSection";
import ServerExclusionBanner from "../components/organisms/ServerExclusionBanner";
import WorkflowSOP from "../components/organisms/WorkflowSOP";
import TechStackSection from "../components/organisms/TechStackSection";
import FAQSection from "../components/organisms/FAQSection";
import { FileText, MessageCircle } from "../components/atoms/StudioIcons";
import { BUSINESS_INFO } from "../data/catalogData";

export default function HomePage({ onSelectPackage }) {
  return (
    <div className="home-page" style={{ background: "var(--bg-page)" }}>
      <HeroSection />

      <WhyChooseUsSection />

      <Portfolio onSelectPackage={onSelectPackage} />

      <PackageShowcase onSelectPackage={onSelectPackage} />

      <TestimonialsSection />

      <WorkflowSOP />

      <ServerExclusionBanner />

      <TechStackSection />

      <FAQSection />

      <section className="studio-close">
        <div className="container">
          <h2>Proyek apa yang ingin Anda buat?</h2>
          <p>Ceritakan fitur yang Anda butuhkan dan kapan proyek harus selesai. Kami akan menyiapkan penawaran sesuai ruang lingkupnya.</p>
          <div className="studio-actions">
            <Link to="/pesan">Isi kebutuhan proyek</Link>
            <a href={"https://wa.me/" + BUSINESS_INFO.waNumber} target="_blank" rel="noopener noreferrer"><MessageCircle size={18}/> Konsultasi WhatsApp</a>
            <Link to="/paket"><FileText size={18}/> Bandingkan paket</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
