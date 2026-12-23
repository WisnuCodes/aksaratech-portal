import { moveFrame } from "../../utils/motion";
import { notify } from "../../utils/notify";
import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Laptop, Smartphone, LayoutGrid, RotateCcw, ExternalLink, X, ArrowDown } from "../atoms/StudioIcons";
import { concepts, preset, describeDesign } from "../../data/designs";
import { PACKAGES } from "../../data/catalogData";
import "./design-studio.css";

import Artwork from "./ConceptArt";

const fields = { Gaya:"style", Tema:"theme", Huruf:"font", Tombol:"shape" };
const colors = ["#936143","#186452","#254ed5","#903467","#18233a"];
function ink(hex) {
  const [r,g,b] = hex.slice(1).match(/../g).map(v => (parseInt(v,16)/255)**2.2);
  return .2126*r+.7152*g+.0722*b > .18 ? "#050505" : "#fff";
}

export function DesignStudio({ value, onChange, children }) {
  const [device,setDevice] = useState("Desktop");
  const dialog = useRef(null);
  const gallery = useRef(null);
  const [dialogOpen,setDialogOpen] = useState(false);
  const [explore,setExplore] = useState(false);
  const [detail, setDetail] = useState(null);
  const design = value || preset();
  const {index, style, color, theme} = design;
  const project = concepts[index];
  const change = patch => onChange({...design,...patch});

  const portfolio = Boolean(children);
  function selectConcept(i) {
    onChange(preset(i));
    setExplore(false);
    setDetail(null);
  }
  const projects = (
    <div className="design-projects" role="group" aria-label="Contoh konsep">
      {concepts.map((item,i)=><button key={item.name} type="button" aria-pressed={i===index}
        onClick={()=>selectConcept(i)}>
        <span>{item.name}<small>{item.type}</small></span>
        {i===index && <Check size={18}/>}
      </button>)}
    </div>
  );

  return (
    <div className="design-studio">
      {portfolio && (
        <>
          <div ref={gallery} className="concept-gallery" role="group" aria-label="Pilih konsep desain">
            {concepts.map((item,i)=>(
              <button key={item.name} type="button" className="reveal-item" aria-pressed={i===index}
                onClick={()=>{if (i!==index) moveFrame(gallery.current, ".concept-frame", () => selectConcept(i))}}>
                {i===index && <i className="concept-frame"/>}
                <span className="project-thumb" style={{"--accent":item.color}}><Artwork index={i}/></span>
                <span>{item.name}<small>{item.type}</small></span>
              </button>
            ))}
          </div>
          {preview(false)}
        </>
      )}
      <div className="design-controls">
        {portfolio ? (
          <div className="preferences-heading" id="preferensi">
            <h2>Sesuaikan desain</h2>
            <button type="button" onClick={()=>selectConcept(index)}><RotateCcw size={16}/>Atur ulang</button>
          </div>
        ) : projects}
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
        {children}
      </div>
      {!portfolio && preview(false)}
      <dialog onClose={()=>setDialogOpen(false)} className="concept-full" aria-label="Pratinjau desain" ref={dialog}>
        {dialogOpen && preview(true)}
      </dialog>
    </div>
  );

  function preview(large) {
    return (
      <div className="design-stage">
        <div className="device-picker">
          <span aria-live="polite">{portfolio ? project.name : "Demo konsep"}</span>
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

export default function Portfolio({ onSelectPackage, initialIndex = 0 }) {
  const [design,setDesign] = useState(()=>preset(initialIndex));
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
    <section id="portofolio" className="container portfolio" aria-label="Portofolio desain">
      <DesignStudio value={design} onChange={setDesign}>
        <div className="design-apply">
          <span>Rekomendasi paket <b>{pkg.shortName}</b></span>
          <a data-action="secondary" download="preferensi-aksara.txt" href={"data:text/plain;charset=utf-8," + encodeURIComponent(
            "Aksara Tech – Preferensi desain\n" + describeDesign(design) + "\nPaket " + pkg.shortName
          )}><ArrowDown size={17}/> Unduh preferensi</a>
          <button data-action="primary" type="button" onClick={apply}>Gunakan desain ini <ArrowUpRight size={17}/></button>
        </div>
        {error && <p role="alert">Izinkan penyimpanan di browser untuk membawa pilihan ke formulir.</p>}
      </DesignStudio>
    </section>
  );
}
