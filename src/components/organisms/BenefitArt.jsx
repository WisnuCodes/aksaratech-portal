const blue = "#1655e6";
const ink = "#123574";
const gold = "#ffca32";
const paper = "#fcfdff";

function Document() {
  return <>
    <rect x="30" y="23" width="99" height="118" rx="10" fill={blue} transform="rotate(-10 80 82)"/>
    <rect x="49" y="12" width="105" height="126" rx="10" fill={paper} stroke="#92b7ff"/>
    <path d="M65 34h38" stroke={ink} strokeWidth="8"/>
    <path d="M65 52h70M65 65h51M65 78h67M65 91h38M65 104h24" stroke="#a6c6ff" strokeWidth="5"/>
  </>;
}

const illustrations = [
  <g key="editor">
    <rect x="17" y="21" width="174" height="116" rx="12" fill={ink}/>
    <path d="M17 45h174M51 45v91" stroke="#5075c2" strokeWidth="2"/>
    {[30,41,52].map(x=><circle key={x} cx={x} cy="33" r="3.5" fill={x===30?gold:"#96bcff"}/>)}
    <path d="M31 61h7m-7 14h7m-7 14h7m-7 14h7" stroke="#85aaf0" strokeWidth="4"/>
    <path d="M66 61h42m-29 15h22m-35 30h36" stroke="#7bcaff" strokeWidth="6"/>
    <path d="M122 61h29m-40 15h25M80 91h35" stroke={gold} strokeWidth="6"/>
    <rect x="119" y="85" width="87" height="58" rx="12" fill={blue} stroke={paper} strokeWidth="3"/>
    <path d="m143 104-10 10 10 10m38-20 10 10-10 10m-15-26-9 32" stroke="white" strokeWidth="5" fill="none"/>
  </g>,
  <g key="documents">
    <Document/>
    <path d="M155 80v24m-31 15v-15h62v15" stroke={ink} strokeWidth="5" fill="none"/>
    <rect x="134" y="66" width="42" height="25" rx="6" fill={gold}/>
    {[104,165].map(x=><rect key={x} x={x} y="116" width="41" height="25" rx="6" fill={blue} stroke={paper} strokeWidth="2"/>)}
  </g>,
  <g key="budget">
    <rect x="17" y="40" width="135" height="88" rx="14" fill={ink}/>
    <rect x="28" y="32" width="106" height="60" rx="7" fill={gold} transform="rotate(-12 81 62)"/>
    <rect x="17" y="53" width="135" height="82" rx="12" fill={blue}/>
    <path d="M31 65h86" stroke="#9bc4ff" strokeDasharray="4 6" strokeWidth="2"/>
    <rect x="78" y="81" width="64" height="27" rx="8" fill={ink}/><circle cx="93" cy="94" r="5" fill={gold}/>
    <g transform="rotate(8 161 80)">
      <rect x="121" y="18" width="79" height="114" rx="11" fill={paper} stroke="#87aeff" strokeWidth="2"/>
      <rect x="131" y="28" width="59" height="25" rx="5" fill={ink}/>
      <path d="M157 43h24" stroke="white" strokeWidth="4"/>
      {[0,1,2].map(row=>[0,1,2].map(col=><rect key={col} x={132+col*21} y={62+row*21} width="15" height="14" rx="3" fill={row+col===4?gold:blue}/>))}
    </g>
  </g>,
  <g key="revisions">
    <Document/>
    <circle cx="154" cy="100" r="42" fill={blue} stroke={paper} strokeWidth="3"/>
    <path d="M180 95a27 27 0 0 0-48-11l-3 5m0-15v15h15m-16 16a27 27 0 0 0 48 11l3-5m0 15v-15h-15" fill="none" stroke="white" strokeWidth="5"/>
    <path d="m144 101 7 7 13-16" fill="none" stroke={gold} strokeWidth="5"/>
  </g>,
  <g key="server">
    {[21,60,99].map(y=><g key={y} transform={"translate(20 "+y+")"}>
      <rect width="132" height="34" rx="7" fill={y===60?blue:ink}/>
      <path d="M14 17h42" stroke="#c3deff" strokeWidth="5"/>
      <circle cx="74" cy="17" r="4" fill={gold}/>
    </g>)}
    <g transform="translate(154 97)" stroke={paper} strokeWidth="3">
      <circle r="46" fill={blue}/>
      <ellipse rx="21" ry="46" fill="none"/>
      <path d="M-46 0h92M-39-23h78m-78 46h78M0-46v92"/>
    </g>
  </g>,
  <g key="privacy">
    <path d="M93 10Q70 28 31 32v42q0 49 62 73 62-24 62-73V32Q116 28 93 10Z" fill={ink}/>
    <path d="M93 23Q70 39 43 42v32q0 40 50 60 50-20 50-60V42Q116 39 93 23Z" fill={blue}/>
    <path d="m66 75 19 19 36-41" stroke={paper} strokeWidth="10" fill="none"/>
    <path d="M139 99V80a20 20 0 0 1 40 0v19" stroke="#aac8ff" strokeWidth="11" fill="none"/>
    <rect x="124" y="90" width="70" height="53" rx="10" fill={gold} stroke={paper} strokeWidth="2"/>
    <circle cx="159" cy="111" r="7" fill={ink}/><path d="M159 114v11" stroke={ink} strokeWidth="6"/>
  </g>
];

export default function BenefitArt({ index }) {
  return (
    <svg className="benefit-art" viewBox="0 0 220 160" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <ellipse cx="110" cy="145" rx="82" ry="6" fill="#e0ebff"/>
      {illustrations[index]}
    </svg>
  );
}
