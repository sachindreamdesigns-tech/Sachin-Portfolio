import React, { useId } from "react";

// Sachin's mark: a geometric S built as one closed shape, with a diagonal cut and two corner flags.
// data-state: "hidden" (nothing) → "draw" (the outline traces the shape) → "final" (filled, cut, flags).
export default function Logo({ className = "", state = "final", title = "Sachin M" }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg className={`logo ${className}`} data-state={state} viewBox="0 0 100 100" role={title ? "img" : "presentation"} aria-label={title || undefined} aria-hidden={title ? undefined : true}>
      <defs>
        <mask id={`cut${id}`} maskUnits="userSpaceOnUse" x="0" y="0" width="100" height="100">
          <rect width="100" height="100" fill="#fff" />
          <line className="cut" x1="22" y1="30" x2="78" y2="70" stroke="#000" />
        </mask>
      </defs>
      <g mask={`url(#cut${id})`}>
        <path className="s" pathLength="1" d="M80 19 H46 A19 19 0 0 0 46 57 H54 A5 5 0 0 1 54 67 H20 V81 H54 A19 19 0 0 0 54 43 H46 A5 5 0 0 1 46 33 H80 Z" />
      </g>
      <path className="flag" d="M80 19 H93 L80 32 Z" />
      <path className="flag" d="M20 81 H7 L20 68 Z" />
    </svg>
  );
}
