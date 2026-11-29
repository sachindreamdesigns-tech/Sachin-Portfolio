import React from "react";

// Sachin's mark: three stacked layers. Two wireframes behind, one solid in front with an S cut out.
// Design becoming a built product. It draws itself in, and the layers fan out on hover.
export default function Logo({ className = "", show = true, title = "Sachin M" }) {
  return (
    <svg className={`logo ${show ? "is-in" : ""} ${className}`} viewBox="0 0 64 64" role="img" aria-label={title}>
      <rect className="l1 draw" x="4" y="4" width="38" height="38" rx="9" pathLength="1" />
      <rect className="l2 draw" x="12" y="12" width="38" height="38" rx="9" pathLength="1" />
      <g className="l3">
        <rect x="20" y="20" width="40" height="40" rx="9" />
        <path className="s" d="M48 32 C48 26 32 26 32 34 C32 42 48 38 48 46 C48 54 32 54 32 48" />
      </g>
    </svg>
  );
}
