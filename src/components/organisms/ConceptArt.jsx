export default function Artwork({ index }) {
  return (
    <svg viewBox="0 0 300 260" aria-hidden="true" className="concept-art">
      <rect width="300" height="260" fill="currentColor"/>
      <circle cx="215" cy="73" r="46" fill="#ffdc91"/>
      {index===3 ? <>
        <circle cx="150" cy="130" r="115" fill="#ffe6b7"/>
        <circle cx="150" cy="130" r="96" fill="#fff8e7" stroke="#783924" strokeWidth="2"/>
        {Array.from({length:10},(_,i)=><g key={i} transform={`rotate(${i*36} 150 130)`}>
          <ellipse cx="150" cy="83" rx="22" ry="40" fill={i%2?"#225448":"#7d9c51"} transform="rotate(27 150 83)"/>
          <circle cx="147" cy="68" r="11" fill="#e3562d"/>
          <path d="M145 117l13-23" stroke="#ffda83" strokeWidth="8"/>
        </g>)}
        <circle cx="150" cy="130" r="28" fill="#ffbc42"/>
      </> : index===4 ? <>
        {[0,1,2].map(i=><g key={i} transform={`translate(${40+i*11} ${167-i*51}) rotate(${i===1?5:-5} 96 26)`}>
          <path d="M190 0H25a26 26 0 0 0 0 52h165" fill="#fff3d6" stroke={["#122f66","#fa874a","#ffce46"][i]} strokeWidth="10"/>
          <path d="M30 18h145M30 31h128" stroke="#daba91" strokeWidth="3"/>
          <path d="M43 26h24v48L55 63 43 74Z" fill="#e56345"/>
        </g>)}
      </> : index===5 ? <>
        <circle cx="150" cy="130" r="106" fill="#d5f2de"/>
        <path d="M150 199Q46 125 91 82q30-30 59 6 29-36 59-6 45 43-59 117" fill="#ee705a"/>
        <path d="M38 134h77l14-27 20 56 21-46 11 17h81" stroke="#fffdf7" strokeWidth="8" fill="none" strokeLinejoin="round"/>
      </> : index === 0 ? <>
        <path d="M0 143 109 90 300 148v112H0" fill="#473935"/>
        <path d="M18 109 180 51l120 46v114H18Z" fill="#f3dfc1"/>
        <path d="M180 51v160h120V97Z" fill="#c19373"/>
        <path d="M18 147l162-32v96H18Z" fill="#263033"/>
        <path d="M180 115l120 26v70H180Z" fill="#5c4235"/>
        {Array.from({length:10},(_,i)=><path key={i} d={`M${190+i*11} ${118+i*2.4}V211`} stroke="#bb8962" strokeWidth="4"/>)}
        <path d="M45 142v69m40-78v78m44-87v87" stroke="#d9b691" strokeWidth="4"/>
        <path d="M0 210h300v50H0Z" fill="#b7c9bf"/>
        <path d="M0 211h300l-95 49H0Z" fill="#e8d5b8"/>
        <path d="M0 228h122M0 240h90" stroke="#b8a48b" strokeWidth="3"/>
        <path d="M0 250Q0 181 24 152L15 227Q23 184 59 175L21 245Z" fill="#163f32"/>
      </> : index === 1 ? <>
        <ellipse cx="152" cy="225" rx="107" ry="14" fill="#10221f" opacity=".35"/>
        {[0,1].map(i=><g key={i} transform={i?"translate(128 33) rotate(8 60 96)":"translate(47 61) rotate(-9 60 80) scale(.88)"}>
          <path d="M7 0h106v32l7 152H0L7 32Z" fill={i?"#ffdc97":"#132f27"}/>
          <path d="M7 15h106M7 24h106" stroke="#9d7d55" strokeWidth="2"/>
          <circle cx="60" cy="94" r="42" fill={i?"#203b32":"#fff1ce"}/>
          <path d="M45 114Q20 62 78 71q-2 52-33 43M45 114l33-43" fill="none" stroke={i?"#fff1ce":"#203b32"} strokeWidth="5"/>
          <path d="M27 155h66m-50 10h34" stroke="#ae8155" strokeWidth="4"/>
        </g>)}
      </> : <>
        <path d="M0 134 64 78l64 65 91-84 81 68v133H0" fill="#bddaf0"/>
        <path d="m0 180 114-129 82 99 42-45 62 53v102H0" fill="#365899"/>
        <path d="m72 98 42-47 39 47-33-16-12 16-9-14Z" fill="#fff5da"/>
        <path d="M0 135q89 67 171 32t129-19v112H0" fill="#5a9572"/>
        <path d="M0 191q135 59 300-32v101H0" fill="#153f42"/>
        <path d="M94 260q2-23 61-37t9-27q-30-10 41-27-52 17-34 22 75 19-5 41-26 8-34 28" fill="#ffcd76"/>
      </>}
    </svg>
  );
}
