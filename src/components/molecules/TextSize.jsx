import { useState, useRef } from "react";
import { X } from "../atoms/StudioIcons";
import { notify } from "../../utils/notify";

export default function TextSize() {
  const panel = useRef(null);
  const [size,setSize] = useState(()=>document.documentElement.dataset.textSize || "100");

  function change(next) {
    setSize(next);
    document.documentElement.setAttribute("data-text-size", next);
    try {
      localStorage.setItem("aksara-text-size",next);
    } catch {
      notify("Ukuran teks hanya berlaku selama halaman ini terbuka.");
    }
  }

  return <>
    <button type="button" className="text-control" aria-label="Atur ukuran teks" title="Ukuran teks"
      aria-haspopup="dialog" onClick={()=>{
        panel.current.showModal();
        panel.current.querySelector("input:checked").focus();
      }}>Aa</button>
    <dialog ref={panel} className="text-dialog" aria-labelledby="text-size-title"
      onClick={event=>{if(event.target===panel.current) panel.current.close()}}>
      <div>
        <button type="button" className="text-control" aria-label="Tutup pengaturan teks"
          onClick={()=>panel.current.close()}><X size={19}/></button>
        <h2 id="text-size-title">Ukuran teks</h2>
        <p>Sesuaikan ukuran tulisan di seluruh situs.</p>
        <fieldset aria-label="Persentase ukuran teks">
          {["100","112","125","150"].map(value=>
            <label key={value}>
              <input type="radio" name="text-size" checked={size===value} onChange={()=>change(value)}/>
              {value}%
            </label>
          )}
        </fieldset>
        <button data-action="primary" className="site-project" type="button" onClick={()=>panel.current.close()}>Selesai</button>
      </div>
    </dialog>
  </>;
}
