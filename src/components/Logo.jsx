import React, { useId } from "react";

// Sachin's mark: a geometric S with a diagonal cut through its spine and two corner flags.
// data-state: "hidden" (nothing) → "draw" (thin outline draws in) → "final" (bold, cut, flags).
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
      <path className="s" mask={`url(#cut${id})`} pathLength="1" d="M80 26 H46 A12 12 0 0 0 46 50 H54 A12 12 0 0 1 54 74 H20" />
      <path className="flag" d="M80 19 H93 L80 32 Z" />
      <path className="flag" d="M20 81 H7 L20 68 Z" />
    </svg>
  );
}
