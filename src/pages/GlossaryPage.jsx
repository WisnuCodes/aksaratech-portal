import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Search, X, ArrowUpRight, Globe, Server, FileText, Layers, LayoutGrid, ChevronDown } from "../components/atoms/StudioIcons";
import { entries } from "../data/glossary";
import { ServiceIntro } from "./ServiceGuide";
import "./glossary.css";

const topics = { Semua: LayoutGrid, Web: Globe, Sistem: Server, Dokumentasi: FileText, Proyek: Layers };

function GlossaryArtwork() {
  return (
    <svg className="flow-art" viewBox="0 0 340 196" fill="none" aria-hidden="true">
      <pattern id="term-dots" width="14" height="14" patternUnits="userSpaceOnUse">
        <circle cx="6" cy="6" r="1.2" fill="#abcaff"/>
      </pattern>
      <rect width="340" height="196" fill="url(#term-dots)"/>
      <g transform="rotate(-9 147 95)">
        <rect x="76" y="19" width="145" height="156" rx="14" fill="#12397d"/>
        <rect x="80" y="140" width="139" height="29" rx="10" fill="#fbfdff"/>
        <path d="M93 157h123" stroke="#c7daff" strokeWidth="4"/>
        <path d="M165 151h22v36l-11-8-11 8z" fill="#ffc82f"/>
        <path d="M76 155V31q0-15 15-15h119q11 0 11 11v112q0 12-11 12H90q-14 0-14 10z" fill="#1655e6"/>
        <path d="M95 16v135" stroke="#4d88ff" strokeWidth="4"/>
        <path d="M115 92l15-40 15 40m-24-13h18m15-7h9m10-20h24l-24 40h24" stroke="#fff" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M116 115h64" stroke="#91bbff" strokeWidth="6" strokeLinecap="round"/>
      </g>
      <path d="M253 130l35 38" stroke="#102c60" strokeWidth="19" strokeLinecap="round"/>
      <circle cx="227" cy="105" r="42" fill="#e9f3ff" stroke="#123473" strokeWidth="8"/>
      <circle cx="227" cy="105" r="35" stroke="white" strokeWidth="6"/>
      <path d="M212 96h30m-30 10h22m-22 10h27" stroke="#4980f6" strokeWidth="5" strokeLinecap="round"/>
      <path d="M262 140l19 20" stroke="#ffc532" strokeWidth="19"/>
      <path d="M30 74h18m-9-9v18M263 34h18m-9-9v18" stroke="#1655e6" strokeWidth="3"/>
    </svg>
  );
}

const normalize = text => text.toLowerCase().replace(/[^a-z0-9]+/g," ").trim();

export default function GlossaryPage() {
  const [query,setQuery] = useState("");
  const [topic,setTopic] = useState("Semua");
  const input = useRef(null);
  const search = normalize(query);
  const words = search.split(" ");
  const matches = entries.filter(({name,alias,description,example}) => {
    const text = normalize([name, alias, description, example].join(" "));
    return words.every(word => text.includes(word));
  });
  const results = matches.filter(entry => topic==="Semua" || topic===entry.category);
  if (search) {
    const score = entry => [entry.name,entry.alias].some(text=>normalize(text)===search) ? 0 :
      normalize(entry.name+" "+entry.alias).includes(search) ? 1 : 2;
    results.sort((a,b)=>score(a)-score(b));
  }

  function clear() {
    setQuery("");
    input.current.focus();
  }

  function selectTopic(value) {
    setTopic(value);
    if (input.current.getBoundingClientRect().top < 96) {
      input.current.scrollIntoView({ block: "start" });
    }
  }

  return (
    <div className="service-guide">
      <ServiceIntro breadcrumb="Glosarium teknis" title={<>Glosarium <span>teknis</span></>}
        intro={<>Kenali istilah dalam <Link to="/paket">paket layanan</Link> dan dokumen proyek. Buka contoh penggunaan untuk melihat penerapannya dalam aplikasi.</>}
        artwork={<GlossaryArtwork/>}/>
      <section className="container dictionary" aria-label="Daftar istilah">
        <div className="dictionary-search" role="search">
          <Search size={22}/>
          <input ref={input} id="cari-istilah" type="search" aria-label="Cari istilah atau arti"
            placeholder="Cari API, SRS, atau hosting"
            value={query} onChange={event=>setQuery(event.target.value)}/>
          {query && <button type="button" aria-label="Hapus pencarian" onClick={clear}><X size={18}/></button>}
        </div>
        <div className="dictionary-tools" role="group" aria-label="Kategori istilah">
          <h2>Kategori</h2>
          {Object.entries(topics).map(([t,Icon])=>
            <button type="button" key={t} aria-pressed={topic===t} onClick={()=>selectTopic(t)}>
              <Icon size={19}/>{t}<span>{t==="Semua" ? matches.length : matches.filter(e=>e.category===t).length}</span>
            </button>)}
        </div>
        <div className="term-list">
          <div className="term-heading">
            <h2>{topic==="Semua" ? "Semua istilah" : topic}</h2>
            <span role="status">{results.length} istilah</span>
          </div>
          {results.length ? results.map(entry=>
            <article key={entry.name}>
              <div className="term-heading">
                <h3>{entry.name}</h3>
                <small>{entry.category}</small>
              </div>
              <span className="term-alias">{entry.alias}</span>
              <p>{entry.description}</p>
              <details>
                <summary>Contoh penggunaan <ChevronDown size={16}/></summary>
                <p>{entry.example}</p>
              </details>
            </article>) :
            <div className="dictionary-empty">
              <img src="/empty-search.svg" alt="" width="158" height="109"/>
              <h3>Istilah belum ditemukan</h3>
              <p>Coba kata yang lebih singkat atau cari di semua kategori.</p>
              <button data-action="secondary" onClick={()=>{setTopic("Semua");clear()}}>Tampilkan semua istilah</button>
            </div>}
          <Link data-action="secondary" to="/faq">Pertanyaan umum <ArrowUpRight size={18}/></Link>
        </div>
      </section>
    </div>
  );
}
