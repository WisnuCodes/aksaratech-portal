import WhatsAppIcon from "../components/atoms/WhatsAppIcon";
import "./home.css";
import PenMark from "../components/atoms/PenMark";
import { Link, useNavigate } from "react-router-dom";
import { warmPortfolio, openConcept } from "../utils/openConcept";
import HeroSection from "../components/organisms/HeroSection";
import ConceptArt from "../components/organisms/ConceptArt";
import { concepts } from "../data/designs";
import WhyChooseUsSection from "../components/organisms/WhyChooseUsSection";
import PackageShowcase from "../components/organisms/PackageShowcase";
import TestimonialsSection from "../components/organisms/TestimonialsSection";
import WorkflowSOP from "../components/organisms/WorkflowSOP";
import TechStackSection from "../components/organisms/TechStackSection";
import FAQSection from "../components/organisms/FAQSection";
import { ArrowUpRight } from "../components/atoms/StudioIcons";
import { BUSINESS_INFO } from "../data/catalogData";

function ConsultationArt() {
  return (
    <svg className="consultation-art" viewBox="0 0 320 180" fill="none" aria-hidden="true">
      <path d="M12 129C74 190 87 89 49 108S112 214 227 99" stroke="#79a9ff" strokeWidth="2" strokeDasharray="5 6"/>
      <g transform="rotate(-7 145 86)">
        <path d="M73 31h129q16 0 16 16v65q0 16-16 16h-80l-32 23v-23H73q-16 0-16-16V47q0-16 16-16" fill="#2362ef"/>
        <rect x="68" y="22" width="157" height="96" rx="16" fill="#f8fbff" stroke="#8eb5ff" strokeWidth="2"/>
        <path d="M89 47h52" stroke="#143c89" strokeWidth="9" strokeLinecap="round"/>
        <path d="M89 70h108M89 88h70" stroke="#a2bfff" strokeWidth="7" strokeLinecap="round"/>
      </g>
      <path d="m165 100 120-48-39 108-27-41-23 17 4-26Z" fill="#ffca32" stroke="#102650" strokeLinejoin="round" strokeWidth="4"/>
      <path d="m200 110 85-58-66 67-23 17Z" fill="#ffedac"/>
      <path d="m200 110-4 26 23-17Z" fill="#ef9517"/>
      <path d="M24 58h18m-9-9v18m226-44h14m-7-7v14m23 90h18m-9-9v18" stroke="#7aaaff" strokeWidth="3"/>
    </svg>
  );
}

export default function HomePage({ onSelectPackage }) {
  const navigate = useNavigate();
  return (
    <div className="home-page" style={{ background: "var(--bg-page)" }}>
      <HeroSection />

      <WhyChooseUsSection />

      <section className="studio-band concept-strip">
        <div className="container">
          <div className="band-heading">
            <h2>Contoh <span><PenMark>desain web</PenMark></span></h2>
            <Link to="/portofolio">Lihat semua konsep <ArrowUpRight size={18}/></Link>
          </div>
          <div className="concept-samples">
            {concepts.slice(0,3).map((item,index) =>
              <Link key={item.name} className="reveal-item" to={"/portofolio?konsep="+index}
                onPointerEnter={warmPortfolio} onFocus={warmPortfolio}
                onClick={event => openConcept(event, navigate, "/portofolio?konsep="+index)} style={{"--sample":item.color}}>
                <span className="sample-window" aria-hidden="true">
                  <span className="sample-bar"><i/><i/><i/></span>
                  <span className="sample-content">
                    <span>{item.title}</span>
                    <ConceptArt index={index}/>
                  </span>
                </span>
                <span className="sample-caption">
                  <span>{item.name}<small>{item.type}</small></span>
                  <ArrowUpRight size={18}/>
                </span>
              </Link>
            )}
          </div>
        </div>
      </section>

      <PackageShowcase onSelectPackage={onSelectPackage}/>

      <WorkflowSOP />

      <TestimonialsSection />

      <TechStackSection />

      <FAQSection />

      <section className="studio-close">
        <div className="container">
          <div>
            <h2>Proyek apa yang ingin Anda buat?</h2>
            <p>Ceritakan tujuan, fitur utama, dan target waktu Anda. Kami akan membantu memilih paket dan memperkirakan biayanya.</p>
            <div className="studio-actions">
              <Link data-action="accent" to="/pesan">Mulai proyek <ArrowUpRight size={18}/></Link>
              <a data-action="contact" href={"https://wa.me/" + BUSINESS_INFO.waNumber} target="_blank" rel="noopener noreferrer"><WhatsAppIcon/> Konsultasi WhatsApp</a>
            </div>
          </div>
          <ConsultationArt/>
        </div>
      </section>
    </div>
  );
}
