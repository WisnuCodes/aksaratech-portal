import { Link } from "react-router-dom";
import { ArrowUpRight } from "../atoms/StudioIcons";

const blue = "#1655e6";
const ink = "#123574";
const gold = "#ffca32";
const paper = "#fcfdff";
const soft = "#a6c6ff";

const art = [
  <g key="paket">
    <rect x="22" y="34" width="62" height="78" rx="10" fill={paper} stroke="#92b7ff" strokeWidth="2" transform="rotate(-8 53 73)"/>
    <rect x="136" y="34" width="62" height="78" rx="10" fill={paper} stroke="#92b7ff" strokeWidth="2" transform="rotate(8 167 73)"/>
    <rect x="74" y="18" width="72" height="96" rx="12" fill={blue}/>
    <path d="M88 38h30" stroke={paper} strokeWidth="6" strokeLinecap="round"/>
    <path d="M88 56h44M88 70h32" stroke={soft} strokeWidth="5" strokeLinecap="round"/>
    <rect x="88" y="86" width="44" height="16" rx="6" fill={gold}/>
    <circle cx="146" cy="20" r="13" fill={gold} stroke={paper} strokeWidth="3"/>
    <path d="m140 20 4 4 8-8" stroke={ink} strokeWidth="3" fill="none" strokeLinecap="round"/>
  </g>,
  <g key="kebutuhan">
    <rect x="52" y="14" width="104" height="104" rx="12" fill={paper} stroke="#92b7ff" strokeWidth="2"/>
    <path d="M70 34h44" stroke={ink} strokeWidth="7" strokeLinecap="round"/>
    {[56, 76, 96].map((y, i) => <g key={y}>
      <rect x="70" y={y - 7} width="14" height="14" rx="4" fill={i < 2 ? blue : "#e2ecff"}/>
      {i < 2 && <path d={`m73 ${y} 3 3 5-6`} stroke={paper} strokeWidth="2.4" fill="none" strokeLinecap="round"/>}
      <path d={`M92 ${y}h${[46, 36, 40][i]}`} stroke={soft} strokeWidth="5" strokeLinecap="round"/>
    </g>)}
    <g transform="rotate(38 166 76)">
      <rect x="160" y="34" width="14" height="70" rx="4" fill={gold}/>
      <path d="M160 104h14l-7 14Z" fill={ink}/>
      <rect x="160" y="34" width="14" height="12" rx="4" fill={blue}/>
    </g>
  </g>,
  <g key="penawaran">
    <path d="M40 22h98q12 0 12 12v44q0 12-12 12H82l-22 18V90H40q-12 0-12-12V34q0-12 12-12Z" fill={blue}/>
    <path d="M46 42h56" stroke={paper} strokeWidth="6" strokeLinecap="round"/>
    <path d="M46 60h82M46 74h48" stroke={soft} strokeWidth="5" strokeLinecap="round"/>
    <rect x="108" y="54" width="86" height="56" rx="12" fill={paper} stroke="#92b7ff" strokeWidth="2"/>
    <path d="M122 72h28" stroke={soft} strokeWidth="5" strokeLinecap="round"/>
    <path d="M122 92h40" stroke={ink} strokeWidth="7" strokeLinecap="round"/>
    <circle cx="182" cy="54" r="14" fill={gold} stroke={paper} strokeWidth="3"/>
    <text x="182" y="58.5" textAnchor="middle" fontSize="12" fontWeight="800" fill={ink}>Rp</text>
  </g>,
  <g key="hasil">
    <rect x="26" y="18" width="150" height="98" rx="12" fill={paper} stroke="#92b7ff" strokeWidth="2"/>
    <path d="M26 38h150" stroke="#c6d8f4" strokeWidth="2"/>
    {[40, 52, 64].map(x => <circle key={x} cx={x} cy="28" r="4" fill={x === 40 ? gold : soft}/>)}
    <rect x="40" y="50" width="56" height="52" rx="8" fill={blue}/>
    <path d="m62 66-8 10 8 10m12-20 8 10-8 10" stroke={paper} strokeWidth="4.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M108 58h52M108 74h38M108 90h46" stroke={soft} strokeWidth="5" strokeLinecap="round"/>
    <circle cx="176" cy="104" r="20" fill={gold} stroke={paper} strokeWidth="4"/>
    <path d="m167 104 6 6 12-12" stroke={ink} strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
  </g>
];

const steps = [
  ["Pilih paket", "Bandingkan fitur, harga, dan waktu pengerjaan sesuai target proyek Anda."],
  ["Isi kebutuhan", "Tuliskan fitur yang Anda perlukan, referensi desain, dan dokumen pendukung."],
  ["Tinjau penawaran", "Kami mengirim rincian biaya dan jadwal melalui WhatsApp. Pengerjaan dimulai setelah verifikasi uang muka 50%."],
  ["Tinjau hasil", "Ajukan hingga tiga putaran revisi. Setelah pelunasan, Anda menerima berkas proyek dan garansi bug selama tujuh hari."]
];

export default function WorkflowSOP() {
  return (
    <section id="alur" className="studio-band">
      <div className="container">
        <div className="band-heading">
          <h2>Alur <span>pengerjaan</span></h2>
          <Link to="/alur-sop">Lihat prosedur lengkap <ArrowUpRight/></Link>
        </div>
        <ol className="process-line">
          {steps.map(([title, text], i) => (
            <li key={title} className="reveal-step">
              <svg className="process-link" viewBox="0 0 300 30" preserveAspectRatio="none" aria-hidden="true">
                <path d="M0 15C70-3 120-3 150 15s80 18 150 0"/>
              </svg>
              <svg className="process-art" viewBox="0 0 220 130" aria-hidden="true">{art[i]}</svg>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
