import { notify } from "../../utils/notify";
import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Laptop, Smartphone, LayoutGrid, ExternalLink, X, ArrowDown } from "../atoms/StudioIcons";
import { concepts, preset, describeDesign } from "../../data/designs";
import { PACKAGES } from "../../data/catalogData";
import "./design-studio.css";

function Artwork({ index }) {
  return (
    <svg viewBox="0 0 300 260" aria-hidden="true" className="concept-art">
      <rect width="300" height="260" fill="currentColor"/>
      <circle cx="215" cy="73" r="46" fill="#ffdc91"/>
      {index===3 ? <>
        <circle cx="150" cy="130" r="115" fill="#ffe6b7"/>
        <circle cx="150" cy="130" r="96" fill="#fff8e7" stroke="#783924" strokeWidth="2"/>
        {Array.from({length:10},(_,i)=><g key={i} transform={`rotate(${i*36} 150 130)`}>
          <ellipse cx="150" cy="83" rx="22" ry="40" fill={i%2?"#225448":"#7d9c51"} transform="rotate(27 150 83)"/>
          <circle cx="147" cy="68" r="11" fill="#e3562d"/>
          <path d="M145 117l13-23" stroke="#ffda83" strokeWidth="8"/>
        </g>)}
        <circle cx="150" cy="130" r="28" fill="#ffbc42"/>
      </> : index===4 ? <>
        {[0,1,2].map(i=><g key={i} transform={`translate(${40+i*11} ${167-i*51}) rotate(${i===1?5:-5} 96 26)`}>
          <path d="M190 0H25a26 26 0 0 0 0 52h165" fill="#fff3d6" stroke={["#122f66","#fa874a","#ffce46"][i]} strokeWidth="10"/>
          <path d="M30 18h145M30 31h128" stroke="#daba91" strokeWidth="3"/>
          <path d="M43 26h24v48L55 63 43 74Z" fill="#e56345"/>
        </g>)}
      </> : index===5 ? <>
        <circle cx="150" cy="130" r="106" fill="#d5f2de"/>
        <path d="M150 199Q46 125 91 82q30-30 59 6 29-36 59-6 45 43-59 117" fill="#ee705a"/>
        <path d="M38 134h77l14-27 20 56 21-46 11 17h81" stroke="#fffdf7" strokeWidth="8" fill="none" strokeLinejoin="round"/>
      </> : index === 0 ? <>
        <path d="M0 143 109 90 300 148v112H0" fill="#473935"/>
        <path d="M18 109 180 51l120 46v114H18Z" fill="#f3dfc1"/>
        <path d="M180 51v160h120V97Z" fill="#c19373"/>
        <path d="M18 147l162-32v96H18Z" fill="#263033"/>
        <path d="M180 115l120 26v70H180Z" fill="#5c4235"/>
        {Array.from({length:10},(_,i)=><path key={i} d={`M${190+i*11} ${118+i*2.4}V211`} stroke="#bb8962" strokeWidth="4"/>)}
        <path d="M45 142v69m40-78v78m44-87v87" stroke="#d9b691" strokeWidth="4"/>
        <path d="M0 210h300v50H0Z" fill="#b7c9bf"/>
        <path d="M0 211h300l-95 49H0Z" fill="#e8d5b8"/>
        <path d="M0 228h122M0 240h90" stroke="#b8a48b" strokeWidth="3"/>
        <path d="M0 250Q0 181 24 152L15 227Q23 184 59 175L21 245Z" fill="#163f32"/>
      </> : index === 1 ? <>
        <ellipse cx="152" cy="225" rx="107" ry="14" fill="#10221f" opacity=".35"/>
        {[0,1].map(i=><g key={i} transform={i?"translate(128 33) rotate(8 60 96)":"translate(47 61) rotate(-9 60 80) scale(.88)"}>
          <path d="M7 0h106v32l7 152H0L7 32Z" fill={i?"#ffdc97":"#132f27"}/>
          <path d="M7 15h106M7 24h106" stroke="#9d7d55" strokeWidth="2"/>
          <circle cx="60" cy="94" r="42" fill={i?"#203b32":"#fff1ce"}/>
          <path d="M45 114Q20 62 78 71q-2 52-33 43M45 114l33-43" fill="none" stroke={i?"#fff1ce":"#203b32"} strokeWidth="5"/>
          <path d="M27 155h66m-50 10h34" stroke="#ae8155" strokeWidth="4"/>
        </g>)}
      </> : <>
        <path d="M0 134 64 78l64 65 91-84 81 68v133H0" fill="#bddaf0"/>
        <path d="m0 180 114-129 82 99 42-45 62 53v102H0" fill="#365899"/>
        <path d="m72 98 42-47 39 47-33-16-12 16-9-14Z" fill="#fff5da"/>
        <path d="M0 135q89 67 171 32t129-19v112H0" fill="#5a9572"/>
        <path d="M0 191q135 59 300-32v101H0" fill="#153f42"/>
        <path d="M94 260q2-23 61-37t9-27q-30-10 41-27-52 17-34 22 75 19-5 41-26 8-34 28" fill="#ffcd76"/>
      </>}
    </svg>
  );
}

const fields = { Gaya:"style", Tema:"theme", Huruf:"font", Tombol:"shape" };
const colors = ["#936143","#186452","#254ed5","#903467","#18233a"];
function ink(hex) {
  const [r,g,b] = hex.slice(1).match(/../g).map(v => (parseInt(v,16)/255)**2.2);
  return .2126*r+.7152*g+.0722*b > .18 ? "#050505" : "#fff";
}

export function DesignStudio({ value, onChange }) {
  const [device,setDevice] = useState("Desktop");
  const dialog = useRef(null);
  const [dialogOpen,setDialogOpen] = useState(false);
  const [explore,setExplore] = useState(false);
  const [detail, setDetail] = useState(null);
  const design = value || preset();
  const {index, style, color, theme} = design;
  const project = concepts[index];
  const change = patch => onChange({...design,...patch});

  return (
    <div className="design-studio">
      <div className="design-controls">
        <div className="design-projects" role="group" aria-label="Contoh konsep">
          {concepts.map((item,i)=><button key={item.name} type="button" aria-pressed={i===index}
            onClick={()=>{onChange(preset(i));setExplore(false);setDetail(null);}}>
            <span>{item.name}<small>{item.type}</small></span>{i===index && <Check size={18}/>}
          </button>)}
        </div>
        {Object.entries({Gaya:["Editorial","Minimalis","Tegas"],Tema:["Terang","Gelap"],Huruf:["Otomatis","Serif","Sans"],Tombol:["Otomatis","Bulat","Kotak"]}).map(([label,options])=>
          <div className="design-row" key={label} role="group" aria-label={label}>
            <b>{label}</b>
            {options.map(option=><button key={option} type="button" aria-pressed={option===(design[fields[label]] || "Otomatis")}
              onClick={()=>change({[fields[label]]:option})}>{option}</button>)}
          </div>)}
        <div className="design-row swatches">
          <b>Warna</b>
          {colors.map(c=><button type="button" key={c} aria-label={"Warna "+c} aria-pressed={c===color}
            style={{"--swatch":c}} onClick={()=>change({color:c})}>{c===color && <Check size={16}/>}</button>)}
          <input type="color" title="Warna khusus" aria-label="Warna khusus" value={color} onChange={e=>change({color:e.target.value})}/>
        </div>
      </div>
      {preview(false)}
      <dialog onClose={()=>setDialogOpen(false)} className="concept-full" aria-label="Pratinjau desain" ref={dialog}>
        {dialogOpen && preview(true)}
      </dialog>
    </div>
  );

  function preview(large) {
    return (
      <div className="design-stage">
        <div className="device-picker">
          <span>Demo konsep</span>
          {[["Desktop",Laptop],["Tablet",LayoutGrid],["Ponsel",Smartphone]].map(([label,Icon])=>
            <button key={label} type="button" title={label} aria-label={label} aria-pressed={device===label}
              onClick={()=>setDevice(label)}><Icon size={18}/></button>)}
          <button type="button" aria-label={large?"Tutup pratinjau":"Perbesar pratinjau"}
            onClick={()=>{if(large) dialog.current.close(); else {setDialogOpen(true);dialog.current.showModal()}}}>
            {large?<X size={18}/>:<ExternalLink size={18}/>}
          </button>
        </div>
        <div className="concept-canvas" data-device={device} data-font={design.font} data-shape={design.shape} data-style={style} data-theme={theme}
          style={{"--accent":color,"--contrast":ink(color)}}>
          <div className="concept-bar"><strong>{project.name}</strong><i/><i/><i/></div>
          <div key={index} className="concept-content">
            <div>
              {!explore ? <strong>{project.title}</strong> : <ol>
                {project.items.map((item,i)=><li key={item}>
                  <button type="button" aria-expanded={detail===i}
                    onClick={()=>setDetail(detail===i ? null : i)}>{item}<ArrowDown size={15}/></button>
                  {detail===i && <div className="concept-desc">{project.details[i]}</div>}
                </li>)}
              </ol>}
              <button type="button" onClick={()=>{setExplore(!explore);setDetail(null)}}>
                {explore ? <><ArrowLeft size={15}/> Kembali</> : <>{project.action}<ArrowRight size={15}/></>}
              </button>
            </div>
            <Artwork index={index}/>
          </div>
        </div>
      </div>
    );
  }
}

export default function Portfolio({ onSelectPackage }) {
  const [design,setDesign] = useState(preset);
  const [error,setError] = useState(false);
  const navigate = useNavigate();
  const pkg = PACKAGES.find(p=>p.id===concepts[design.index].packageId);
  function apply() {
    try {
      const key = "aksara_order_brief_v1";
      const draft = JSON.parse(localStorage.getItem(key)||"{}");
      localStorage.setItem(key,JSON.stringify({...draft,designPreference:design,selectedPackageId:pkg.id}));
    } catch {
      setError(true);
      return;
    }
    onSelectPackage?.(pkg.id);
    notify("Desain dan paket tersimpan di perangkat ini.");
    navigate("/pesan");
  }
  return (
    <section id="portofolio" className="studio-band portfolio">
      <div className="container">
        <h2>Portofolio <span>interaktif</span></h2>
        <p>Jelajahi enam demo website. Atur tampilan, lalu coba di layar desktop, tablet, atau ponsel.</p>
        <DesignStudio value={design} onChange={setDesign}/>
        <div className="design-apply">
          <span>Paket yang sesuai <b>{pkg.shortName}</b></span>
          <a download="preferensi-aksara.txt" href={"data:text/plain;charset=utf-8," + encodeURIComponent(
            "Aksara Tech ? Preferensi desain\n" + describeDesign(design) + "\nPaket " + pkg.shortName
          )}><ArrowDown size={17}/> Unduh preferensi</a>
          <button type="button" onClick={apply}>Gunakan desain dan paket <ArrowUpRight size={17}/></button>
        </div>
        {error && <p role="alert">Izinkan penyimpanan di browser untuk membawa pilihan ke formulir.</p>}
      </div>
    </section>
  );
}
