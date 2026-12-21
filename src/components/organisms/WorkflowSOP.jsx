import { Link } from "react-router-dom";
import { ArrowUpRight } from "../atoms/StudioIcons";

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
            <li key={title}><span>0{i+1}</span><h3>{title}</h3><p>{text}</p></li>
          ))}
        </ol>
      </div>
    </section>
  );
}
