import { Link } from "react-router-dom";
import { ArrowUpRight, ChevronDown } from "../atoms/StudioIcons";
import { FAQS } from "../../data/catalogData";

export default function FAQSection() {
  return (
    <section id="faq" className="studio-band questions">
      <div className="container split-band">
        <div>
          <h2>Pertanyaan <span>umum</span></h2>
          <Link to="/faq">Buka pusat bantuan <ArrowUpRight/></Link>
        </div>
        <div>
          {FAQS.map(faq => (
            <details key={faq.q} name="studio-faq">
              <summary>{faq.q}<ChevronDown/></summary>
              <p>{faq.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
