import CopyButton from "../components/molecules/CopyButton";
import { useEffect, useState } from "react";
import { Link, useLocation, useParams } from "react-router-dom";
import { getHttpError } from "../data/httpErrorCatalog";
import { BUSINESS_INFO } from "../data/catalogData";
import "./error-page.css";

import {
  ArrowLeft, ChevronDown, RefreshCw, WifiOff,
  AlertCircle, KeyRound, CreditCard, Lock, ArrowRight, FileText, Globe, Clock,
  GitBranch, Trash2, List, FileCheck, CloudUpload, ExternalLink, Files, Calculator,
  MessageCircle, Send, FileCode2, Database, Layers, History, ArrowUp, Activity,
  ShieldCheck, Server, Puzzle, CloudOff, Wrench, Clock3, CodeXml, Terminal,
  Save, RotateCcw, Plus, ArrowDown
} from "../components/atoms/StudioIcons";

function Teapot() {
  return <path d="M22 36h37v12q0 12-18 12T22 48V36l-9-8 3 17 6 3m37-10q18-9 9 6l-9 5M27 31h27m-14-6h2" fill="none" stroke="white" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"/>;
}

const symbols = {
  400:AlertCircle, 401:KeyRound, 402:CreditCard, 403:Lock, 405:ArrowRight,
  406:FileText, 407:Globe, 408:Clock, 409:GitBranch, 410:Trash2, 411:List,
  412:FileCheck, 413:CloudUpload, 414:ExternalLink, 415:Files, 416:Calculator,
  417:MessageCircle, 418:Teapot, 421:Send, 422:FileCode2, 423:Database, 424:Layers, 425:History,
  426:ArrowUp, 428:RefreshCw, 429:Activity, 431:CodeXml, 451:ShieldCheck,
  500:Server, 501:Puzzle, 502:CloudOff, 503:Wrench, 504:Clock3, 505:Terminal,
  506:ArrowDown, 507:Save, 508:RotateCcw, 510:Plus, 511:WifiOff
};

function StatusDrawing({code}) {
  const SymbolIcon = symbols[code] || AlertCircle;
  return (
    <g strokeLinejoin="round">
      <rect x="54" y="39" width="372" height="143" rx="20" fill="#123b96"/>
      <rect x="54" y="31" width="372" height="143" rx="20" fill="#f8fbff" stroke="#8bb5ff" strokeWidth="2"/>
      <path d="M54 65h372" stroke="#bdd3f7" strokeWidth="2"/>
      {[76,91,106].map(x=><circle key={x} cx={x} cy="49" r="4" fill={x===76?"#ffbe1a":"#a6c4fb"}/>)}
      <path d="M322 49h80" stroke="#c1d6fb" strokeWidth="8" strokeLinecap="round"/>
      <text x="87" y="151" fontSize="92" fontWeight="780" letterSpacing="-4" fill="#1655e6">{code}</text>
      <g transform="translate(302 79)">
        <rect width="82" height="82" rx="18" fill={code>=500?"#102650":"#1655e6"}/>
        <SymbolIcon x="17" y="17" size={48} color="white" strokeWidth={1.65}/>
        <circle cx="76" cy="5" r="12" fill="#ffca32" stroke="white" strokeWidth="3"/>
      </g>
    </g>
  );
}

const messages = {
  404: ["Halaman tidak ditemukan", "Tautan ini mungkin sudah berubah atau alamatnya kurang tepat. Periksa kembali alamatnya atau kembali ke beranda."],
  500: ["Terjadi kesalahan", "Kami belum bisa menampilkan halaman ini. Coba muat ulang atau hubungi kami jika masalah berlanjut."],
  503: ["Layanan sementara tidak tersedia", "Situs sedang dalam pemeliharaan atau menerima banyak permintaan. Silakan coba lagi beberapa saat lagi."]
};

function ErrorArtwork({ code }) {
  return (
    <svg viewBox="0 0 480 210" className="error-art" role="img" aria-label={`Error ${code}`}>
      <defs>
        <pattern id="error-grid" width="16" height="16" patternUnits="userSpaceOnUse">
          <circle cx="8" cy="8" r="1.25" fill="#b3cbf4"/>
        </pattern>
        <path id="digit-four" fillRule="evenodd" d="M0 84 57 0H96V80H112V106H96V132H64V106H0ZM33 80H64V34Z"/>
      </defs>
      <rect x="8" y="10" width="464" height="190" fill="url(#error-grid)"/>
      <path d="M32 105h416" stroke="#a6bfe9" strokeDasharray="5 6"/>
      <path d="M42 46h18m-9-9v18m354 109h18m-9-9v18" stroke="#1759e8" strokeWidth="4" strokeLinecap="round"/>
      <path d="M421 22q2 15 16 17-14 2-16 17-2-15-16-17 14-2 16-17ZM61 152q2 10 12 12-10 2-12 12-2-10-12-12 10-2 12-12Z" fill="#ffbd16"/>
      {code === 404 ? (
        <>
          {[44,37].map((y,i) => (
            <g key={y} fill={i ? "#2063f6" : "#123fba"}>
              <use href="#digit-four" x="44" y={y}/>
              <use href="#digit-four" x="321" y={y}/>
            </g>
          ))}
          <path d="m277 142 40 40" stroke="#112c63" strokeWidth="22" strokeLinecap="round"/>
          <path d="m290 155 28 28" stroke="#ffca32" strokeWidth="23" strokeLinecap="round"/>
          <circle cx="227" cy="103" r="62" fill="#cee1ff" stroke="#123fba" strokeWidth="15"/>
          <circle cx="227" cy="98" r="62" fill="#eaf3ff" stroke="#2063f6" strokeWidth="14"/>
          <path d="M176 80a54 54 0 0 1 86-23l-86 59a54 54 0 0 1 0-36Z" fill="#d7e8ff"/>
          <path d="M271 33q1 16 17 17-16 1-17 17-1-16-17-17 16-1 17-17Z" fill="#ffca32" stroke="#fcfdff" strokeWidth="2"/>
          <path d="M186 89q6-28 33-33" fill="none" stroke="#fff" strokeWidth="8" strokeLinecap="round"/>
          <g fill="#102e69">
            <rect x="207" y="84" width="7" height="14" rx="3.5"/>
            <rect x="240" y="84" width="7" height="14" rx="3.5"/>
          </g>
          <path d="M214 121q13-12 26 0" stroke="#102e69" strokeWidth="5" fill="none" strokeLinecap="round"/>
        </>
      ) : (
        <StatusDrawing code={code}/>
      )}
    </svg>
  );
}

export default function ErrorPage({ defaultCode = 404, customError = null, onReset = null }) {
  const location = useLocation();
  const { code } = useParams();
  const error = getHttpError(code || new URLSearchParams(location.search).get("code") || defaultCode);
  const [title, description] = messages[error.code] || [error.name, error.shortDesc];
  const [online, setOnline] = useState(() => navigator.onLine);
  const [timestamp] = useState(() => new Date());
  const day = timestamp.toISOString().slice(0,10).replaceAll("-", "");
  const suffix = ((location.pathname.length * 31 + error.code * 17) % 9999).toString(16).toUpperCase().padStart(4,"0");
  const incidentId = `INC-AT-${day}-${error.code}-${suffix}`;
  const localTimeWIB = timestamp.toLocaleTimeString("id-ID", {timeZone:"Asia/Jakarta"}) + " WIB";
  const networkState = online ? "Online" : "Offline";
  const message = `Halo Aksara Tech, saya mengalami kendala ${error.code} (${error.name}) di ${location.pathname}. ID insiden ${incidentId}, ${localTimeWIB}, ${networkState}. Mohon bantuannya.`;

  useEffect(() => {
    const update = () => setOnline(navigator.onLine);
    window.addEventListener("online", update);
    window.addEventListener("offline", update);
    return () => {
      window.removeEventListener("online", update);
      window.removeEventListener("offline", update);
    };
  }, []);

  function logText() {
    return JSON.stringify({
      incidentId, httpStatus: error.code, errorName: error.name, category: error.category,
      rfcSpec: error.rfcSpec, targetEndpoint: location.pathname, timestamp: timestamp.toISOString(),
      localTimeWIB, networkState, causes: error.possibleCauses, actions: error.recommendedActions
    }, null, 2);
  }

  return (
    <div className="error-page">
      <header>
        <Link to="/" onClick={onReset || undefined} aria-label="Beranda Aksara Tech" className="error-brand">
          <img src="/brand-icon.webp" alt="" width="50" height="29"/>
          <span>AKSARA <b>TECH</b></span>
        </Link>
        <a className="error-support" href={`https://wa.me/${BUSINESS_INFO.waNumber}?text=${encodeURIComponent(message)}`}
          target="_blank" rel="noopener noreferrer" aria-label="Bantuan WhatsApp">
          <MessageCircle size={18}/>Bantuan <span>WhatsApp</span>
        </a>
      </header>
      <section className="error-content" aria-labelledby="error-title">
        <ErrorArtwork code={error.code}/>
        <h1 id="error-title">{title}</h1>
        <p>{description}</p>
        {!online && <p className="error-offline" role="status"><WifiOff size={18}/>Periksa koneksi internet Anda.</p>}
        <div className="error-actions">
          <Link data-action="primary" to="/" onClick={onReset || undefined}><ArrowLeft size={18}/>Kembali ke beranda</Link>
          <button data-action="secondary" onClick={onReset || (() => window.location.reload())}><RefreshCw size={17}/>Muat ulang</button>
        </div>
        <details className="error-details">
          <summary>Detail teknis <ChevronDown size={17}/></summary>
          <div>
            <p>{customError ? String(customError.message || customError) : error.technicalDetail}</p>
            <dl>
              <dt>Status</dt><dd>HTTP {error.code} · {error.name}</dd>
              <dt>Alamat</dt><dd>{location.pathname}</dd>
              <dt>ID insiden</dt><dd>{incidentId}</dd>
              <dt>Koneksi</dt><dd>{networkState} · {localTimeWIB}</dd>
              <dt>Referensi</dt><dd>{error.rfcSpec}</dd>
            </dl>
            <CopyButton text={logText} message="Log disalin">Salin log</CopyButton>
          </div>
        </details>
      </section>
    </div>
  );
}
