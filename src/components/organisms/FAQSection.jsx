import { Link } from "react-router-dom";
import { ArrowUpRight, ChevronDown } from "../atoms/StudioIcons";
import { FAQS } from "../../data/catalogData";

const featured = ["faq-hosting", "faq-waktu", "faq-pembayaran", "faq-revisi", "faq-garansi"]
  .map(id => FAQS.find(faq => faq.id === id)).filter(Boolean);

export default function FAQSection() {
  return (
    <section id="faq" className="studio-band questions">
      <div className="container split-band">
        <div>
          <h2>Pertanyaan <span>umum</span></h2>
          <Link to="/faq">Lihat semua pertanyaan <ArrowUpRight/></Link>
        </div>
        <div>
          {featured.map(faq => (
            <details key={faq.id} name="studio-faq">
              <summary>{faq.q}<ChevronDown/></summary>
              <div>{faq.id === "faq-hosting" ? (
                <p>Tidak. Anda mengelola domain, hosting, dan publikasi situs sendiri.{" "}
                  <Link to="/eksklusi-server">Lihat rincian layanan <ArrowUpRight/></Link>
                </p>
              ) : <p>{faq.a}</p>}</div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
