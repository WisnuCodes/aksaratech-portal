import { CodeXml, FileText, ShoppingCart, Send, Building, Database, FileCheck, Terminal } from "../components/atoms/StudioIcons";

export default function PackagePreview({ number }) {
  const Emblem = [Send, ShoppingCart, Building, Database, FileCheck, Terminal][number - 1];
  return (
    <svg viewBox="0 0 320 118" aria-hidden="true" className="catalog-art">
      <path d="M30 78h13m-6.5-6.5v13M279 24h9m-4.5-4.5v9" stroke="#679af8" strokeWidth="2"/>
      <g transform="translate(54 14)">
        <rect x="5" y="6" width="200" height="110" rx="9" fill="#c3d7ff"/>
        <rect width="200" height="110" rx="9" fill="#fcfdff" stroke="#98b8f8"/>
        <path d="M0 18H200" stroke="#c7dcff"/>
        {[11,19,27].map(x => <circle key={x} cx={x} cy="9" r="2" fill={x===11?"#ffbf28":"#aac6f8"}/>)}
        <g fill="#195ce8">
          {number === 1 && <>
            <path d="M14 37h78v8H14zm0 13h56v8H14zm0 20h38v13H14z"/>
            <rect x="108" y="28" width="80" height="67" rx="5" fill="#e3eeff"/>
            <circle cx="161" cy="48" r="12" fill="#ffca32"/>
            <path d="M108 91l32-42 20 25 12-13 16 22v12h-80z"/>
          </>}
          {number === 2 && <>
            <rect x="12" y="26" width="176" height="11" rx="5" fill="#e3eeff"/>
            {[12,73,134].map((x,i) => <g key={x} transform={`translate(${x} 44)`}>
              <rect width="54" height="39" rx="4" fill="#dfebff"/>
              <path d="M17 13h20l2 19H15z" fill={i===1?"#ffc431":"#2b70ff"}/>
              <path d="M22 16v-5a5 5 0 0 1 10 0v5" stroke="#17438a" fill="none"/>
              <rect y="45" width="38" height="4" rx="2"/>
            </g>)}
          </>}
          {number === 3 && <>
            <rect x="12" y="28" width="176" height="55" rx="4"/>
            <path fill="#fbfdff" d="M23 45h72v6H23zm0 12h50v5H23z"/>
            <path fill="#99bfff" d="M113 83V52l22-9v40zm26 0V39l24-9v53z"/>
            <path fill="#ffd04a" d="M163 83V48l15 7v28z"/>
            <path fill="#a8c5ff" d="M12 91h49v5H12zm62 0h49v5H74zm62 0h49v5h-49z"/>
          </>}
          {number === 4 && <>
            <rect x="14" y="30" width="76" height="64" rx="5" fill="#e0edff"/>
            <ShoppingCart x="33" y="44" color="#1655e6" size={36} fill="none"/>
            <path d="M105 34h78v7h-78zm0 15h51v5h-51zm0 12h64v5h-64z"/>
            <rect x="105" y="76" width="63" height="15" rx="4" fill="#ffca32"/>
          </>}
          {number===5 && <>
            <path d="M12 28h49v72H12z"/>
            <FileText x="24" y="39" color="#fbfdff" fill="none"/>
            {[28,51,74].map(y => <g key={y} transform={`translate(74 ${y})`}>
              <rect width="112" height="17" rx="3" fill="#dfebff"/>
              <circle cx="10" cy="8" r="4" fill={y===51?"#ffbf28":"#195ce8"}/>
              <rect x="22" y="6" width="66" height="4" rx="2" fill="#8ab1fb"/>
            </g>)}
          </>}
          {number===6 && <>
            <CodeXml x="18" y="34" size={55} color="#1655e6" fill="none"/>
            {[68,44,79,53,32].map((w,i) => <rect key={w} x={i%2?108:95} y={34+i*12} width={w} height="6" rx="3" fill={i===2?"#ffbf28":"#80aaff"}/>)}
          </>}
        </g>
      </g>
      {Emblem && <g transform="translate(256 78) rotate(10)">
        <rect x="-25" y="-21" width="50" height="50" rx="13" fill="#123778"/>
        <rect x="-25" y="-25" width="50" height="50" rx="13" fill="#1a5ae9" stroke="#fcfdff" strokeWidth="2"/>
        <Emblem x="-14" y="-14" size={28} color="#fcfdff"/>
        <circle cx="19" cy="-19" r="5" fill="#ffca32" stroke="#fcfdff" strokeWidth="1.5"/>
      </g>}
    </svg>
  );
}
