import { Link } from "react-router-dom";
import { ChevronRight } from "../components/atoms/StudioIcons";
import OrderBriefForm from "../components/organisms/OrderBriefForm";
import "./order-brief.css";

export default function OrderBriefPage({ preselectedPackageId }) {
  return (
    <div id="beranda" className="order-brief-page">
      <div className="container">
        <nav aria-label="Lokasi halaman"><Link to="/">Beranda</Link><ChevronRight size={15}/>Mulai proyek</nav>
        <OrderBriefForm preselectedPackageId={preselectedPackageId}/>
      </div>
    </div>
  );
}
