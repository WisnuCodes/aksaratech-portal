import { useEffect, useRef, useState } from "react";
import { AlertCircle, CheckCircle, X } from "../atoms/StudioIcons";

function Notice({ message, error, dismiss }) {
  const element = useRef(null);
  const bar = useRef(null);
  useEffect(() => {
    const duration = error ? 7000 : 4400;
    const hover = matchMedia("(hover:hover)");
    let remaining = duration;
    let last = performance.now();
    const timer = setInterval(() => {
      const now = performance.now();
      const paused = document.hidden || element.current.matches(":focus-within")
        || (hover.matches && element.current.matches(":hover"));
      if (!paused) {
        remaining -= now - last;
        bar.current.style.transform = "scaleX(" + Math.max(0,remaining / duration) + ")";
        if (remaining <= 0) dismiss(null);
      }
      last = now;
    }, 80);
    return () => clearInterval(timer);
  }, [dismiss, error]);
  const Icon = error ? AlertCircle : CheckCircle;
  return (
    <div ref={element} className="studio-toast" data-error={error}>
      <Icon size={20}/><span>{message}</span>
      <button type="button" aria-label="Tutup notifikasi" onClick={()=>dismiss(null)}><X size={18}/></button>
      <i ref={bar} aria-hidden="true"/>
    </div>
  );
}

export default function Toast() {
  const [notice, setNotice] = useState(null);
  useEffect(() => {
    let serial = 0;
    const receive = event => setNotice({...event.detail, serial:++serial});
    window.addEventListener("studio-notice", receive);
    return () => window.removeEventListener("studio-notice", receive);
  }, []);
  return (
    <div className="studio-notices" role="status" aria-atomic="true">
      {notice && <Notice key={notice.serial} {...notice} dismiss={setNotice}/>}
    </div>
  );
}
