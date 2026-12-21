import { useEffect, useState } from "react";
import { AlertCircle, CheckCircle, X } from "../atoms/StudioIcons";

export default function Toast() {
  const [notice, setNotice] = useState(null);
  useEffect(() => {
    const receive = event => setNotice(event.detail);
    window.addEventListener("studio-notice", receive);
    return () => window.removeEventListener("studio-notice", receive);
  }, []);
  useEffect(() => {
    if (!notice) return;
    const timer = setTimeout(() => setNotice(null), 4200);
    return () => clearTimeout(timer);
  }, [notice]);
  const Icon = notice?.error ? AlertCircle : CheckCircle;
  return (
    <div className="studio-notices" role="status" aria-atomic="true">
      {notice && <div className="studio-toast" data-error={notice.error}>
        <Icon size={21}/><span>{notice.message}</span>
        <button type="button" aria-label="Tutup notifikasi" onClick={()=>setNotice(null)}><X size={17}/></button>
      </div>}
    </div>
  );
}
