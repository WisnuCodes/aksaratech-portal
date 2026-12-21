import { Link } from "react-router-dom";
import { ArrowUpRight, Server } from "../atoms/StudioIcons";
import { SERVER_EXCLUSIONS } from "../../data/catalogData";

export default function ServerExclusionBanner() {
  return (
    <section id="eksklusi-server" className="studio-band hosting">
      <div className="container split-band">
        <div>
          <Server size={32}/>
          <h2>Hosting dan domain</h2>
          <p>Harga paket mencakup pengembangan aplikasi. Anda memilih penyedia dan mengelola infrastruktur sendiri.</p>
          <Link to="/eksklusi-server">Baca batasan layanan <ArrowUpRight/></Link>
        </div>
        <div>
          <h3>Di luar cakupan paket</h3>
          <ul>{SERVER_EXCLUSIONS.map(item => <li key={item}>{item}</li>)}</ul>
        </div>
      </div>
    </section>
  );
}
