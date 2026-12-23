import { useId } from "react";

/** Text with a tapered pen stroke underneath, drawn left to right and back. Styles live in home.css. */
export default function PenMark({ children }) {
  const id = useId();
  return (
    <em className="hero-mark">{children}<svg viewBox="0 0 300 26" preserveAspectRatio="none" aria-hidden="true">
      <mask id={id + "go"} maskUnits="userSpaceOnUse" x="0" y="-4" width="300" height="34"><path d="M0 16C70 7 170 4 300 8" pathLength="1"/></mask>
      <mask id={id + "back"} maskUnits="userSpaceOnUse" x="0" y="-4" width="300" height="34"><path d="M300 8C215 10 130 15 50 24" pathLength="1"/></mask>
      <path mask={`url(#${id}go)`} d="M2 17C60 6 170 0 295 5Q300 7 295 10C180 7 80 12 8 20Q1 21 2 17Z"/>
      <path mask={`url(#${id}back)`} d="M296 6C215 8 130 13 55 23.5Q51 25 56 25C135 18 215 14 295 10Q299 8 296 6Z"/>
    </svg></em>
  );
}
