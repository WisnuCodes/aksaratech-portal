import { notify } from "../utils/notify";
import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowUpRight, Check, ChevronDown, Clock, Copy, CreditCard, Files,
  Layers, Lock, MessageCircle, RefreshCw, Search, Server, ShieldCheck, X
} from "../components/atoms/StudioIcons";
import { FAQS, BUSINESS_INFO } from "../data/catalogData";
import ServiceGuide from "./ServiceGuide";
import "./faq.css";

const topics = [
  ["all", "Semua topik", Layers],
  ["Infrastruktur", "Hosting dan domain", Server],
  ["Ketentuan", "Revisi", RefreshCw],
  ["Garansi", "Garansi", ShieldCheck],
  ["Timeline", "Waktu pengerjaan", Clock],
  ["Pembayaran", "Pembayaran", CreditCard],
  ["Keamanan", "Privasi data", Lock],
  ["Deliverables", "Serah terima", Files]
];

function whatsapp(question) {
  return "https://wa.me/" + BUSINESS_INFO.waNumber + "?text=" +
    encodeURIComponent("Halo Aksara Tech, " + question);
}

function HelpArtwork() {
  return (
    <svg className="flow-art" viewBox="0 0 340 196" aria-hidden="true">
      <pattern id="help-grid" width="14" height="14" patternUnits="userSpaceOnUse">
        <circle cx="7" cy="7" r="1.2" fill="#a4bff5"/>
      </pattern>
      <rect width="340" height="196" fill="url(#help-grid)"/>
      <g transform="rotate(-7 135 90)" color="#1949b8">
        <path id="help-bubble" d="M76 20h119q24 0 24 24v64q0 24-24 24h-80l-36 28v-28q-27 0-27-24V44q0-24 24-24Z" fill="currentColor" transform="translate(0 7)"/>
        <use href="#help-bubble" transform="translate(0 -7)" color="#1655e6"/>
        <path d="M64 58V44q0-12 12-12h24" stroke="#74a4ff" strokeWidth="4" strokeLinecap="round" fill="none"/>
        <path d="M114 61c0-27 44-27 44-2 0 16-22 15-22 30" fill="none" stroke="#fcfdff" strokeWidth="12" strokeLinecap="round"/>
        <circle cx="136" cy="110" r="7" fill="#ffce32"/>
      </g>
      <g transform="rotate(6 234 123)">
        <path d="M195 87h82q18 0 18 18v36q0 18-18 18v20l-27-20h-55q-18 0-18-18v-36q0-18 18-18Z" fill="#fcfdff" stroke="#9cbaf5" strokeWidth="2"/>
        {[212,236,260].map(x => <circle key={x} cx={x} cy="123" r="7" fill={x===260?"#ffbf21":"#2363ed"}/>)}
      </g>
      <path d="M266 25v26m-13-13h26M34 146v16m-8-8h16" stroke="#efb214" strokeWidth="5" strokeLinecap="round"/>
    </svg>
  );
}

function Answer({ faq }) {

  async function copyAnswer() {
    try {
      await navigator.clipboard.writeText([faq.q, faq.a, faq.takeaway || faq.highlight].join("\n\n"));
      notify("Jawaban disalin");
    } catch {
      notify("Pilih teks untuk menyalin", true);
    }
  }

  return (
    <div className="help-answer">
      <p>{faq.a}</p>
      {faq.takeaway && <p className="help-note"><Check size={18}/>{faq.takeaway}</p>}
      <div className="help-tools">
        <button onClick={copyAnswer} aria-live="polite"><Copy size={16}/>Salin jawaban</button>
        <a href={whatsapp(faq.q)} target="_blank" rel="noopener noreferrer">
          <MessageCircle size={17}/>Tanya via WhatsApp
        </a>
      </div>
    </div>
  );
}

function Contact() {
  return (
    <section className="flow-close">
      <div className="container">
        <div>
          <h2>Masih ada pertanyaan?</h2>
          <p className="help-hours">Tim kami siap membantu pukul 08.00–22.00 WIB.</p>
        </div>
        <div className="studio-actions">
          <a href={whatsapp("saya ingin berkonsultasi tentang kebutuhan proyek.")} target="_blank" rel="noopener noreferrer">
            <MessageCircle size={18}/>Konsultasi gratis
          </a>
          <Link to="/paket">Lihat paket <ArrowUpRight size={18}/></Link>
        </div>
      </div>
    </section>
  );
}

export default function FAQPage() {
  const [query, setQuery] = useState("");
  const [topic, setTopic] = useState("all");
  const [expanded, setExpanded] = useState([FAQS[0].id]);
  const input = useRef(null);

  const words = query.trim().toLowerCase().split(/\s+/);
  const results = FAQS.filter(faq => {
    if (topic !== "all" && faq.category !== topic) return false;
    const label = topics.find(([key]) => key === faq.category)?.[1];
    const text = [faq.q,faq.a,faq.badge,faq.takeaway,faq.highlight,label].join(" ").toLowerCase();
    return words.every(word => text.includes(word));
  });
  const allOpen = results.every(faq => expanded.includes(faq.id));

  function filter(nextTopic, nextQuery) {
    setTopic(nextTopic);
    setQuery(nextQuery);
    setExpanded(nextTopic === "all" && !nextQuery.trim() ? [FAQS[0].id] :
      FAQS.filter(faq => nextTopic === "all" || faq.category === nextTopic).map(faq => faq.id));
  }

  return (
    <ServiceGuide
      breadcrumb="FAQ"
      title={<>Pusat <span>bantuan</span></>}
      artwork={<HelpArtwork/>}
      closing={<Contact/>}
      headerControl={
        <div className="help-search" role="search">
          <Search size={20}/>
          <input ref={input} aria-label="Cari pertanyaan atau jawaban" type="search"
            placeholder="Cari pertanyaan atau topik" value={query}
            onChange={event => filter(topic,event.target.value)}/>
          {query && <button aria-label="Hapus pencarian" onClick={() => {filter(topic,""); input.current.focus();}}><X size={18}/></button>}
        </div>
      }
    >
      <section className="container help-layout" aria-label="Pertanyaan yang sering diajukan">
        <aside className="help-topics">
          <h2>Topik bantuan</h2>
          <div role="group" aria-label="Pilih topik">
            {topics.map(([key,label,Icon]) => (
              <button key={key} aria-pressed={topic === key} onClick={() => filter(key,query)}>
                <Icon size={19}/>{label}
              </button>
            ))}
          </div>
          <select aria-label="Pilih topik" value={topic} onChange={event => filter(event.target.value,query)}>
            {topics.map(([key,label]) => <option key={key} value={key}>{label}</option>)}
          </select>
        </aside>
        <div className="help-results">
          <div className="help-toolbar">
            <h2 aria-live="polite">{results.length} pertanyaan</h2>
            {results.length > 1 && <button onClick={() => setExpanded(allOpen ? [] : results.map(faq => faq.id))}>
              {allOpen ? "Tutup semua" : "Buka semua"}
            </button>}
          </div>
          {results.map(faq => {
            const open = expanded.includes(faq.id);
            return (
              <article key={faq.id}>
                <h3>
                  <button aria-expanded={open} aria-controls={faq.id}
                    onClick={() => setExpanded(open ? expanded.filter(id => id !== faq.id) : [...expanded,faq.id])}>
                    {faq.q}<ChevronDown size={20}/>
                  </button>
                </h3>
                <div id={faq.id} hidden={!open}>{open && <Answer faq={faq}/>}</div>
              </article>
            );
          })}
          {!results.length && <div className="help-empty" role="status">
            <img width="158" height="109" src="/empty-search.svg" alt=""/>
            <h3>Belum ada hasil yang cocok</h3>
            <p>Coba kata kunci lain atau cari di semua topik.</p>
            <button onClick={() => {filter("all",""); input.current.focus();}}>Tampilkan semua pertanyaan</button>
          </div>}
        </div>
      </section>
    </ServiceGuide>
  );
}
