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

const strokes = {
  down: "m5 7 5 5 5-5",
  next: "M3 10h13m-5-5 5 5-5 5",
  project: "M4 16 16 4M6 4h10v10",
  menu: "M2 5h16M2 10h16M8 15h10",
  close: "m4 4 12 12M4 16 16 4"
};

export function NavMark({ name, size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" aria-hidden="true" fill="none"
      stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d={strokes[name]}/>
    </svg>
  );
}
