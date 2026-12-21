import { useLocation } from "react-router-dom";

export default function PageSkeleton() {
  const {pathname} = useLocation();
  const layout = pathname === "/paket" ? "cards" : pathname === "/pesan" ? "form" : "guide";
  return (
    <div className="route-skeleton container" data-layout={layout} role="status" aria-label="Memuat halaman">
      <div aria-hidden="true"><i/><i/><i/></div>
      <section aria-hidden="true">
        {Array.from({length:layout==="cards" ? 3 : 2},(_,index)=>
          <div key={index}><i/><i/><i/><i/></div>
        )}
      </section>
    </div>
  );
}
