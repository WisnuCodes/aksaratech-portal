import { useState } from "react";
import { TECH_STACKS } from "../../data/catalogData";

const categories = {frontend:"Antarmuka", backend:"Backend", database:"Basis data", modeling:"Dokumentasi"};

export default function TechStackSection() {
  const [active, setActive] = useState("frontend");
  return (
    <section id="teknologi" className="studio-band">
      <div className="container">
        <h2>Teknologi <span>yang kami gunakan</span></h2>
        <div className="studio-filter" role="group" aria-label="Kategori teknologi">
          {Object.entries(categories).map(([key, label]) =>
            <button key={key} aria-pressed={key === active} onClick={() => setActive(key)}>{label}</button>
          )}
        </div>
        <div className="stack-list" aria-live="polite">
          {TECH_STACKS[active].map(item => (
            <div key={item.name}><h3>{item.name}</h3><p>{item.desc}</p></div>
          ))}
        </div>
      </div>
    </section>
  );
}
