// Drawn on a 24-unit grid. Secondary shapes inherit the surrounding UI colour.
// Compact metadata, controls, and section headings share one optical scale.
function draw({ size = 24, strokeWidth, ...props }, outline, wash) {
  const side = size <= 16 ? 16 : size <= 18 ? 18 : size <= 21 ? 20 : size <= 26 ? 24 : size;
  const weight = side <= 24 ? 2 : (strokeWidth ?? 1.75);
  return (
    <svg width={side} height={side} viewBox="0 0 24 24" aria-hidden="true"
      fill="none" stroke="currentColor" strokeWidth={weight}
      strokeLinecap="round" strokeLinejoin="round" {...props}>
      {wash && <path d={wash} stroke="none" fill="currentColor" opacity=".15"/>}
      <path d={outline}/>
    </svg>
  );
}

// Direction and controls
export const ArrowRight = props => draw(props, "M3 12h17m-7-7 7 7-7 7");
export const ArrowLeft = props => draw(props, "M21 12H4m7 7-7-7 7-7");
export const ArrowUp = props => draw(props, "M12 21V4m-7 7 7-7 7 7");
export const ArrowDown = props => draw(props, "M12 3v17m7-7-7 7-7-7");
export const ArrowUpRight = props => draw(props, "M5 19 19 5M7 5h12v12");
export const ChevronDown = props => draw(props, "m5 9 7 7 7-7");
export const ChevronRight = props => draw(props, "m9 5 7 7-7 7");
export const ChevronUp = props => draw(props, "m5 15 7-7 7 7");
export const Plus = props => draw(props, "M5 12h14M12 5v14");
export const Minus = props => draw(props, "M5 12h14");
export const X = props => draw(props, "M5 5l14 14M19 5 5 19");
export const Check = props => draw(props, "m3.5 12.5 5.2 5.2L20.5 6");
export const ExternalLink = props => draw(props, "M13 3h8v8m0-8L10 14M8 5H5q-2 0-2 2v12q0 2 2 2h12q2 0 2-2v-3");
export const List = props => draw(props, "M9 5h12M9 12h12M9 19h12M3 5h1m-1 7h1m-1 7h1");
export const LayoutGrid = props => draw(props, "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z","M3 3h7v7H3zM14 14h7v7h-7z");
export const Search = props => draw(props, "M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0ZM16 16l5.5 5.5","M18 10.5a7.5 7.5 0 0 1-15 0Z");
export const Loader2 = props => draw(props, "M12 2A10 10 0 1 1 2 12M3 8l.2-.5");
export const Play = props => draw(props, "M6 3.5 21 12 6 20.5Z","M6 3.5 21 12 6 20.5Z");
export const Star = props => draw(props, "m12 2 3.1 6.4 7 1-5 5 .9 7-6-3.3-6 3.3.9-7-5-5 7-1Z");

// Time, trust and feedback
const ring = "M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0Z";
export const CheckCircle2 = props => draw(props, ring+"m-15 0 3.5 3.5 6.5-7",ring);
export const CheckCircle = CheckCircle2;
export const AlertCircle = props => draw(props, ring+"M12 7v6m0 4v.1",ring);
export const Info = props => draw(props, ring+"M11 11h1v6m-1.5 0h3M12 7v.1",ring);
export const AlertTriangle = props => draw(props, "M10.5 4q1.5-2.7 3 0l8.3 14.4Q23 21 20 21H4q-3 0-1.8-2.6ZM12 9v5m0 3v.1","M12 3 22 20H2Z");
export const Clock = props => draw(props, ring+"M12 6v6l4 2.5","M12 2v10l8.4 5.4A10 10 0 0 0 12 2");
export const Clock3 = Clock;
export const History = props => draw(props, "M3 4v6h6M3 10a9.2 9.2 0 1 1 1 7M12 7v5l4 2","M12 3v9l8 4a9 9 0 0 0-8-13");
export const RefreshCw = props => draw(props, "M3 10a9.3 9.3 0 0 1 17-3l1 2m0-6v6h-6M21 14a9.3 9.3 0 0 1-17 3l-1-2m0 6v-6h6");
export const RotateCcw = props => draw(props, "M3 4v6h6M3 10a9.1 9.1 0 1 1 1 7");
export const ShieldCheck = props => draw(props, "M12 2q4 3 9 3v6q0 7-9 11-9-4-9-11V5q5 0 9-3ZM8 12l2.6 2.6 5.7-6","M12 2q4 3 9 3v6q0 7-9 11Z");
export const Lock = props => draw(props, "M7 10V7a5 5 0 0 1 10 0v3M6 10h12q2 0 2 2v7q0 2-2 2H6q-2 0-2-2v-7q0-2 2-2ZM12 14v3","M4 10h16v11H4Z");
export const KeyRound = props => draw(props, "M10 10a6.2 6.2 0 1 1 4 4l-3 3H8v3H3v-3ZM16 7h.5", "M10 10a6.2 6.2 0 1 1 4 4Z");
export const Calendar = props => draw(props, "M3 5h18v16H3ZM3 10h18M8 3v4m8-4v4M7 15h2m3 0h2","M3 5h18v5H3Z");

// Briefs and transactions
const page = "M5 2h10l5 5v15H5ZM14 2v6h6";
const fold = "M14 2v6h6Z";
export const FileText = props => draw(props, page+"M9 12h7m-7 4h5",fold);
export const FileCheck = props => draw(props, page+"M9 15l2.3 2.2L16 12",fold);
export const FileCheck2 = FileCheck;
export const FileCode2 = props => draw(props, page+"M10 12l-2.5 3 2.5 3m5-6 2.5 3-2.5 3",fold);
export const FileSpreadsheet = props => draw(props, page+"M9 12h7v6H9Zm0 3h7m-3.5-3v6",fold);
export const Files = props => draw(props, "M8 2h9l4 4v12H8ZM3 6v16h13M12 9h5m-5 4h3","M3 6h5v12h8v4H3Z");
export const Copy = props => draw(props, "M9 8h10q2 0 2 2v9q0 2-2 2H9q-2 0-2-2v-9q0-2 2-2ZM3 16V3h13","M7 8h14v13H7Z");
export const Printer = props => draw(props, "M6 8V3h12v5M6 17H2V8h20v9h-4M6 14h12v7H6Zm11-3h1","M2 8h20v6H2Z");
export const Wallet = props => draw(props, "M3 9q0-2 2-2h15v5m0 5v4H5q-2 0-2-2V7q0-1 2-1.5L16 2v5m6 5h-6a2.5 2.5 0 0 0 0 5h6Z","M3 7h17v14H3Z");
export const CreditCard = props => draw(props, "M3 4h18q1 0 1 2v12q0 2-2 2H4q-2 0-2-2V6q0-2 1-2ZM2 9h20M6 15h4","M2 5h20v4H2Z");
export const Calculator = props => draw(props, "M5 2h14v20H5ZM5 9h14M9 13h.3m3.7 0h2m-6 4h.3m3.7 0h2","M5 2h14v7H5Z");
export const ShoppingCart = props => draw(props, "M2 4h3l3 12h11l3-9H6M9 20h.5m8.5 0h.5","M6 7h16l-3 9H8Z");
export const Building = props => draw(props, "M2 22h20M4 22V5l10-3v20m0-13 6 2v11M8 9h2m-2 4h2m-2 4h2","M14 9l6 2v11h-6Z");

// Communication and editing
export const MessageCircle = props => draw(props, "M12 3C6 3 2 6.4 2 11.5q0 4 3.5 6.5L4 22l6-2q12 1 12-8.5C22 6.4 18 3 12 3ZM8 11.5h.1m3.9 0h.1m3.9 0h.1","M4 22l2-5 13 1-9 2Z");
export const Send = props => draw(props, "M2 10 22 2l-8 20-3-9ZM11 13 22 2","M11 13 22 2l-8 20Z");
export const Phone = props => draw(props, "M3 4l5-2 3 6-3 3q2 4 6 5l2-3 6 3-2 5C10 23 1 14 3 4Z");
export const Share2 = props => draw(props, "M8 11l8-5m-8 7 8 5M8 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0ZM22 5a3 3 0 1 1-6 0 3 3 0 1 1 6 0Zm0 14a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z");
export const Edit3 = props => draw(props, "M3 21l1-5L17 3l4 4L8 20ZM14 6l4 4m-5 11h8","M3 21l1-5L17 3l4 4L8 20Z");
export const Trash2 = props => draw(props, "M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7","M5 6h14l-1 15H6Z");
export const Eye = props => draw(props, "M2 12Q12-3 22 12 12 27 2 12ZM15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z");
export const Save = props => draw(props, "M3 3h14l4 4v14H3ZM8 3v5h7V3M7 21v-8h10v8","M7 13h10v8H7Z");
export const LogOut = props => draw(props, "M10 3H3v18h7M9 12h13m-5-5 5 5-5 5");
export const FolderPlus = props => draw(props, "M2 5h8l3 3h9v12H2ZM12 11v6m-3-3h6","M2 8h20v12H2Z");

// Software and infrastructure
export const Code2 = props => draw(props, "M7 6 1.8 12 7 18M17 6l5.2 6-5.2 6M14 3l-4 18");
export const CodeXml = Code2;
export const Layers = props => draw(props, "M2 8l10-5 10 5-10 5ZM2 12l10 5 10-5M2 16l10 5 10-5","M2 8l10-5 10 5-10 5Z");
export const Server = props => draw(props, "M3 4h18v7H3ZM3 14h18v7H3ZM7 7.5h.2m5 0H17M7 17.5h.2m5 0H17","M3 14h18v7H3Z");
export const Database = props => draw(props, "M3 6a9 3.5 0 1 1 18 0 9 3.5 0 1 1-18 0Zm0 0v12c0 5 18 5 18 0V6M3 12c0 5 18 5 18 0","M3 6a9 3.5 0 1 1 18 0 9 3.5 0 1 1-18 0Z");
export const Terminal = props => draw(props, "M2 4h20v16H2ZM6 9l3 3-3 3m6 0h5","M2 4h20v16H2Z");
export const Activity = props => draw(props, "M1 13h5l4-10 4 18 4-10 2 2h3");
export const GitBranch = props => draw(props, "M6 3v12m3 3q10 0 10-9M9 18a3 3 0 1 1-6 0 3 3 0 1 1 6 0ZM22 6a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z");
export const GitCommit = props => draw(props, "M1 12h6m10 0h6M7 12a5 5 0 1 1 10 0 5 5 0 1 1-10 0Z");
export const Globe = props => draw(props, ring+"M2 12h20M12 2q-9 10 0 20 9-10 0-20",ring);
const sky = "M6 18C0 18 0 9 6 9 8 1 19 3 19 10c5 1 4 8-1 8";
export const Cloud = props => draw(props, sky+"Z",sky);
export const CloudUpload = props => draw(props, sky+"M12 22V11m-4 4 4-4 4 4",sky);
export const CloudOff = props => draw(props, "M2 2l20 20M6 9C0 9 0 18 6 18h8M9 5q9-4 10 5 5 1 3 6");
export const WifiOff = props => draw(props, "M2 2l20 20M2 8l3-2m5-1q6-1 12 3M5 12l3-2m7 0 4 2M8 16q3-2 6-1m-2 5v.1");
export const Smartphone = props => draw(props, "M6 2h12v20H6ZM11 18h2","M6 2h12v13H6Z");
export const Laptop = props => draw(props, "M4 16V4h16v12M4 16h16l2 4H2Z","M4 4h16v12H4Z");
export const Wrench = props => draw(props, "M12 9Q10 2 17 2l-2 5 2 2 5-2q0 7-7 6L6 22l-4-4Z");
export const Puzzle = props => draw(props, "M3 5h6a3 3 0 1 1 6 0h4v6a3 3 0 1 1 0 6v4h-6a3 3 0 1 0-6 0H3Z");
