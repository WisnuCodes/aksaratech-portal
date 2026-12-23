import CopyButton from "./CopyButton";
import WhatsAppIcon from "../atoms/WhatsAppIcon";

export default function ShareActions({ label, text, path }) {
  const url = window.location.origin + path;
  return (
    <div className="share-actions" role="group" aria-label={label}>
      <span>{label}</span>
      <a data-action="contact" target="_blank" rel="noopener noreferrer"
        href={"https://wa.me/?text=" + encodeURIComponent(text + "\n" + url)}><WhatsAppIcon/>WhatsApp</a>
      <CopyButton data-action="secondary" text={url} message="Tautan disalin">Salin tautan</CopyButton>
    </div>
  );
}
