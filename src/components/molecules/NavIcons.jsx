/* Original navigation artwork. Shapes use a single 32-unit grid. */
function Artwork({ size = 32, children }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 32 32" fill="none"
      className="nav-art" strokeLinecap="round" strokeLinejoin="round">
      {children}
    </svg>
  );
}

export function Questions({ size }) {
  return (
    <Artwork size={size}>
      <path fill="var(--art-depth)" d="M14 12h12a5 5 0 0 1 5 5v5a5 5 0 0 1-4 4.9V31l-6-4h-7a5 5 0 0 1-5-5v-5a5 5 0 0 1 5-5Z"/>
      <path fill="currentColor" stroke="var(--art-paper)" strokeWidth="1.5" d="M7 2h12a6 6 0 0 1 6 6v8a6 6 0 0 1-6 6h-8l-7 5v-5.8A6 6 0 0 1 1 16V8a6 6 0 0 1 6-6Z"/>
      <path stroke="white" strokeWidth="2.35" d="M10 9c.5-3.7 6.5-3.6 6.5.1 0 2.7-3.4 2.4-3.4 5"/>
      <circle cx="13.1" cy="17.7" r="1.45" fill="var(--art-gold)"/>
    </Artwork>
  );
}

export function Hosting({ size }) {
  return (
    <Artwork size={size}>
      <path fill="var(--art-depth)" d="M3 10.5 8 4a4 4 0 0 1 3.2-1.5h9.6A4 4 0 0 1 24 4l5 6.5v15H3Z"/>
      {[9,20].map(y => (
        <g key={y} transform={"translate(0 "+y+")"}>
          <rect x="1.5" width="29" height="10" rx="3.5" fill="currentColor" stroke="var(--art-paper)" strokeWidth="1.4"/>
          <path stroke="white" strokeWidth="1.8" d="M6.5 5H14"/>
          <circle cx="21" cy="5" r="1.3" fill="#a9cdff"/>
          <circle cx="25.5" cy="5" r="1.5" fill="var(--art-gold)"/>
        </g>
      ))}
    </Artwork>
  );
}

export function Terms({ size }) {
  return (
    <Artwork size={size}>
      <path fill="currentColor" d="M7 1h11l7 7v17a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V5a4 4 0 0 1 4-4Z"/>
      <path fill="#a9cdff" d="M18 1v5a2 2 0 0 0 2 2h5Z"/>
      <path stroke="white" strokeWidth="2" d="M8 9h5m-5 5h10M8 19h4"/>
      <path fill="var(--art-depth)" stroke="var(--art-paper)" strokeWidth="1.5" d="M23 13q4 3 8 3.5V21q0 6.4-8 10-8-3.6-8-10v-4.5Q19 16 23 13Z"/>
      <path stroke="var(--art-gold)" strokeWidth="2.1" d="m19.6 22 2.2 2.2 4.6-5"/>
    </Artwork>
  );
}

export function Home({ size }) {
  return (
    <Artwork size={size}>
      <path fill="currentColor" d="M4 14 16 4l12 10v12q0 3-3 3h-6V18h-6v11H7q-3 0-3-3Z"/>
      <path stroke="var(--art-depth)" strokeWidth="3" d="M2 14 16 2.5 30 14"/>
    </Artwork>
  );
}

export function Packages({ size }) {
  return (
    <Artwork size={size}>
      <path fill="var(--art-depth)" d="M1 21.5 16 14l15 7.5L16 30Z"/>
      <path fill="#91baff" stroke="var(--art-paper)" strokeWidth="1.5" d="M1 16 16 8l15 8-15 8Z"/>
      <path fill="currentColor" stroke="var(--art-paper)" strokeWidth="1.5" d="M1 10 16 2l15 8-15 8Z"/>
    </Artwork>
  );
}

export function Workflow({ size }) {
  return (
    <Artwork size={size}>
      <path stroke="var(--art-depth)" strokeWidth="3" d="M7 6h14a5 5 0 0 1 0 10H11a5 5 0 0 0 0 10h14"/>
      <circle cx="7" cy="6" r="5" fill="currentColor"/>
      <circle cx="25" cy="26" r="5" fill="currentColor"/>
      <circle cx="25" cy="26" r="2" fill="var(--art-gold)"/>
    </Artwork>
  );
}

export function Portfolio({ size }) {
  return (
    <Artwork size={size}>
      <rect x="2" y="4" width="24" height="20" rx="4" fill="var(--art-depth)" transform="rotate(-9 14 14)"/>
      <rect x="5" y="7" width="26" height="22" rx="4" fill="currentColor" stroke="var(--art-paper)" strokeWidth="1.5"/>
      <circle cx="24" cy="13.5" r="2.6" fill="var(--art-gold)"/>
      <path fill="#a9cdff" d="m14 25 9-8 5 5v3Z"/>
      <path fill="white" d="m9 21 6-7 9 11H9Z"/>
    </Artwork>
  );
}

export function Simulation({ size }) {
  return (
    <Artwork size={size}>
      <rect x="4" y="2" width="24" height="29" rx="4.5" fill="var(--art-depth)"/>
      <rect x="4" y="1" width="24" height="28" rx="4.5" fill="currentColor"/>
      <rect x="7.5" y="4.5" width="17" height="6" rx="1.5" fill="white"/>
      <path d="M16 8h5" stroke="var(--art-depth)" strokeWidth="1.8"/>
      <path d="M9 15h1m5 0h1m-7 5h1m5 0h1m-7 5h1m5 0h1" stroke="white" strokeWidth="3"/>
      <rect x="20" y="13.5" width="4" height="3" rx="1.5" fill="#a9cdff"/>
      <rect x="20" y="18.5" width="4" height="8" rx="1.5" fill="var(--art-gold)"/>
    </Artwork>
  );
}

export function OrderGuide({ size }) {
  return (
    <Artwork size={size}>
      <path fill="var(--art-depth)" d="M1 7q8-2 15 2 7-4 15-2v21q-8-2-15 2-7-4-15-2Z"/>
      <path fill="currentColor" d="M1 4q8-2 14 2v20q-6-4-14-2Zm30 0q-8-2-14 2v20q6-4 14-2Z"/>
      <path fill="var(--art-gold)" d="M22 3.8q2-1 5-.7V14l-2.5-2-2.5 2Z"/>
      <path stroke="white" strokeWidth="2" d="M5 10q3-.5 6 1m-6 4q3-.5 6 1m10 3q3-1.5 6-1"/>
    </Artwork>
  );
}

export function Glossary({ size }) {
  return (
    <Artwork size={size}>
      <rect x="2" y="2" width="22" height="27" rx="4" fill="var(--art-depth)"/>
      <rect x="4" y="23" width="18" height="3.5" rx="1.75" fill="white"/>
      <path fill="currentColor" d="M2 25V6q0-4 4-4h16q2 0 2 2v16q0 2-2 2H6q-3 0-4 3Z"/>
      <path d="m6 16 4-9 4 9m-6-3h4" stroke="white" strokeWidth="2"/>
      <path d="m24 24 5 5" stroke="var(--art-depth)" strokeWidth="4"/>
      <circle cx="21" cy="20" r="6.5" fill="var(--art-depth)" stroke="var(--art-paper)" strokeWidth="1.5"/>
      <circle cx="21" cy="20" r="3.6" fill="var(--art-gold)"/>
    </Artwork>
  );
}

export function Articles({ size }) {
  return (
    <Artwork size={size}>
      <rect x="6" y="4" width="24" height="25" rx="4" fill="var(--art-depth)"/>
      <rect x="2" y="2" width="24" height="25" rx="4" fill="currentColor"/>
      <rect x="6" y="6" width="16" height="7" rx="2" fill="var(--art-gold)"/>
      <path d="M6 17h16M6 22h10" stroke="white" strokeWidth="2"/>
    </Artwork>
  );
}

export function About({ size }) {
  return (
    <Artwork size={size}>
      <path fill="var(--art-depth)" d="m17 10 11 3q2 .5 2 3v13H17Z"/>
      <path fill="currentColor" d="M3 29V8q0-2 2-2.6L17 1.5q3-1 3 2V29Z"/>
      <path d="M8 11h1m5-2h1m-7 7h1m5-2h1m9 3h1m-1 5h1" stroke="white" strokeWidth="2.5"/>
      <path fill="var(--art-gold)" d="M9 29v-7q0-1 1-1h4q1 0 1 1v7Z"/>
      <path d="M2 29h28" stroke="var(--art-depth)" strokeWidth="2.5"/>
    </Artwork>
  );
}

const strokes = {
  down: "m5 7 5 5 5-5",
  next: "M3 10h13m-5-5 5 5-5 5",
  project: "M4 16 16 4M6 4h10v10",
  menu: "M2 5h16M2 10h16M8 15h10",
  close: "m4 4 12 12M4 16 16 4"
};

export function NavMark({ name, size = 18 }) {
  const side = size <= 18 ? 18 : 24;
  return (
    <svg width={side} height={side} viewBox="0 0 20 20" aria-hidden="true" fill="none"
      stroke="currentColor" strokeWidth="1.67" strokeLinecap="round" strokeLinejoin="round">
      <path d={strokes[name]}/>
    </svg>
  );
}
