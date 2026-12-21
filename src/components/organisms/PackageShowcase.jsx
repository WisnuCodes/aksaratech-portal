import { Link } from "react-router-dom";
import { ArrowUpRight, ChevronDown, Clock } from "../atoms/StudioIcons";
import { PACKAGES } from "../../data/catalogData";
import { formatRupiah } from "../../utils/documentEngine";

export default function PackageShowcase({ onSelectPackage }) {
  return (
    <section id="paket" className="studio-band">
      <div className="container">
        <div className="band-heading">
          <h2>Paket <span>layanan</span></h2>
          <Link to="/paket">Bandingkan semua paket <ArrowUpRight/></Link>
        </div>
        <div className="offer-list">
          {PACKAGES.map(pkg => (
            <details key={pkg.id} className="offer">
              <summary>
                <span className="offer-no">0{pkg.number}</span>
                <strong>{pkg.name}</strong>
                <small><Clock size={16}/>{pkg.minDays}–{pkg.maxDays} hari kerja</small>
                <b>{formatRupiah(pkg.minPrice)}{pkg.minPrice !== pkg.maxPrice && " – " + formatRupiah(pkg.maxPrice)}</b>
                <ChevronDown/>
              </summary>
              <div className="offer-details">
                <div>
                  <p>{pkg.description}</p>
                  <p>{pkg.systemType}</p>
                  <Link className="choose-offer" to="/pesan" onClick={() => onSelectPackage?.(pkg.id)}>Pilih paket {pkg.number} <ArrowUpRight/></Link>
                </div>
                <div>
                  <h3>Fitur utama</h3>
                  <ul>{(pkg.features || pkg.sections || []).map(feature => <li key={feature}>{feature}</li>)}</ul>
                </div>
                <div>
                  <h3>Yang Anda terima</h3>
                  <ul>{pkg.deliverables?.map(item => <li key={item}>{item}</li>)}</ul>
                  <p>{pkg.docsSummary}</p>
                </div>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
