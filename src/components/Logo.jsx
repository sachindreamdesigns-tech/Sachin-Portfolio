// Sachin's mark: a chamfered S cut by a single red-pencil stroke.
const PTS = "155,50 75,50 50,75 75,100 125,100 150,125 125,150 45,150";
const CUT = { x1: 8, y1: 145, x2: 192, y2: 64 };

export default function Logo({ className = "" }) {
  return (
    <svg className={`logo ${className}`} viewBox="0 0 200 200" aria-hidden="true">
      <polyline points={PTS} fill="none" className="logo__ink" strokeWidth="24" strokeLinejoin="miter" />
      <line {...CUT} className="logo__gap" strokeWidth="14" />
      <line {...CUT} className="logo__cut" strokeWidth="6" />
    </svg>
  );
}
