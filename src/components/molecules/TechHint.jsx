import { useId, useState } from "react";
import { Info } from "../atoms/StudioIcons";

const glossary = {
  "addon-srs-sdd": "SRS merinci kebutuhan aplikasi. SDD menjelaskan rancangan teknis untuk memenuhi kebutuhan tersebut.",
  "addon-uml": "UML adalah cara menggambarkan hubungan antarbagian sistem dan alur kerjanya melalui diagram.",
  "addon-seo": "SEO membantu mesin pencari memahami isi dan struktur halaman website.",
  "addon-mysql-crud": "CRUD mencakup empat tindakan pada data, yaitu menambah, membaca, mengubah, dan menghapus.",
  "addon-auth-multi-role": "Hak akses berbeda untuk setiap peran. Misalnya, staf dapat mengubah stok dan pemilik dapat melihat laporan.",
  "addon-payment-gateway": "Layanan yang memproses pembayaran dan memberi tahu aplikasi ketika transaksi berhasil."
};

export default function TechHint({ term }) {
  const id = useId();
  const [visible,setVisible] = useState(false);
  if (!glossary[term]) return null;
  return (
    <span className="tech-hint" onPointerEnter={e=>{if(e.pointerType==="mouse") setVisible(true)}}
      onPointerLeave={()=>setVisible(false)} onBlur={()=>setVisible(false)}
      onKeyDown={e=>{if(e.key==="Escape") setVisible(false)}}>
      <button type="button" aria-label="Penjelasan istilah" aria-describedby={id}
        onFocus={()=>setVisible(true)} onClick={()=>setVisible(true)}><Info size={18}/></button>
      <span id={id} role="tooltip" hidden={!visible}>{glossary[term]}</span>
    </span>
  );
}
