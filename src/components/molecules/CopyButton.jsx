import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "../atoms/StudioIcons";
import { notify } from "../../utils/notify";

export default function CopyButton({ text, message, children, ...props }) {
  const [copied, setCopied] = useState(0);
  const busy = useRef(false);
  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(0), 2200);
    return () => clearTimeout(timer);
  }, [copied]);

  async function copy() {
    if (busy.current) return;
    busy.current = true;
    try {
      await navigator.clipboard.writeText(typeof text === "function" ? text() : text);
      setCopied(n => n + 1);
      notify(message);
    } catch {
      setCopied(0);
      notify("Tidak bisa menyalin. Pilih teks dan salin secara manual.", true);
    } finally {
      busy.current = false;
    }
  }

  return (
    <button {...props} type="button" onClick={copy} className="copy-control">
      {copied ? <Check key={copied} size={18} className="copy-check"/> : <Copy size={18}/>}
      <span>{copied ? "Tersalin" : children}</span>
    </button>
  );
}
