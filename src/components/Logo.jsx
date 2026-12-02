import React, { useId } from "react";

// Sachin's Fusion Mark: the Chamfer S built as a live vector path, sliced by a laser blade.
// variant "full": the animated mark (draws itself, anchor points appear, the blade slashes,
//   the halves slide apart and snap back). variant "small": the static mark for small sizes.
const PTS = "155,50 75,50 50,75 75,100 125,100 150,125 125,150 45,150";
const BLADE = { x1: 8, y1: 145, x2: 192, y2: 64 };

export default function Logo({ className = "", variant = "small", title = "Sachin M" }) {
  const id = useId().replace(/:/g, "");
  const a11y = { role: title ? "img" : "presentation", "aria-label": title || undefined, "aria-hidden": title ? undefined : true };

  if (variant === "small") {
    return (
      <svg className={`logo logo--small ${className}`} viewBox="0 0 200 200" {...a11y}>
        <polyline points={PTS} fill="none" className="fz-ink" strokeWidth="24" strokeLinejoin="miter" />
        <line {...BLADE} className="fz-gap" strokeWidth="14" />
        <line {...BLADE} className="fz-accent-stroke" strokeWidth="6" />
      </svg>
    );
  }

  return (
    <svg className={`logo logo--full ${className}`} viewBox="0 0 200 200" {...a11y}>
      <defs>
        <clipPath id={`t${id}`}><polygon points="-20,-20 220,-20 220,53.2 -20,158.2" /></clipPath>
        <clipPath id={`b${id}`}><polygon points="-20,157 220,52 220,220 -20,220" /></clipPath>
      </defs>
      <g className="fz-all">
        <g className="fz-top" clipPath={`url(#t${id})`}>
          <polyline className="fz-draw fz-ink" points={PTS} fill="none" strokeWidth="20" strokeLinejoin="miter" />
          <g className="fz-pt">
            <line x1="50" y1="75" x2="28" y2="53" className="fz-accent-stroke" strokeWidth="2.5" />
            <circle cx="28" cy="53" r="5" className="fz-accent" />
            <rect x="69" y="44" width="12" height="12" className="fz-anchor" strokeWidth="2.5" />
            <rect x="44" y="69" width="12" height="12" className="fz-anchor" strokeWidth="2.5" />
            <rect x="148" y="43" width="14" height="14" className="fz-accent" />
          </g>
        </g>
        <g className="fz-bot" clipPath={`url(#b${id})`}>
          <polyline className="fz-draw fz-ink" points={PTS} fill="none" strokeWidth="20" strokeLinejoin="miter" />
          <g className="fz-pt">
            <line x1="150" y1="125" x2="172" y2="147" className="fz-accent-stroke" strokeWidth="2.5" />
            <circle cx="172" cy="147" r="5" className="fz-accent" />
            <rect x="69" y="94" width="12" height="12" className="fz-anchor" strokeWidth="2.5" />
            <rect x="119" y="94" width="12" height="12" className="fz-anchor" strokeWidth="2.5" />
            <rect x="144" y="119" width="12" height="12" className="fz-anchor" strokeWidth="2.5" />
            <rect x="119" y="144" width="12" height="12" className="fz-anchor" strokeWidth="2.5" />
            <rect x="38" y="143" width="14" height="14" className="fz-accent" />
          </g>
        </g>
        <line className="fz-blade" {...BLADE} strokeWidth="2.5" strokeLinecap="round" />
      </g>
    </svg>
  );
}
