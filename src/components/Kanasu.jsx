import React from "react";

// Kanasu (ಕನಸು, "dream"): the view from the bench. The blueprint is traced over the background
// image in its own coordinates (1000 × 567), so when the picture develops the lines sit on it.
export const W = 1000, H = 567;

export function Blueprint() {
  const skyline = "160,280 175,280 175,262 192,262 192,255 222,255 222,270 250,270 250,262 300,262 300,272 328,272 328,248 340,248 340,268 400,268 400,258 440,258 440,270 520,270 520,262 568,262 568,248 578,248 578,264 640,264 640,258 678,258 678,262 688,262 688,270 760,270 760,262 840,262 840,268 900,268 900,258 975,258 975,266 1000,266";
  return (
    <svg className="kz__bpsvg" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      {/* sun and its reflection, with construction lines */}
      <circle cx="733" cy="218" r="14" style={{ "--i": 0 }} />
      <circle cx="733" cy="218" r="30" className="kz__dash" style={{ "--i": 1 }} />
      <path className="kz__dash" d="M690 218 H776 M733 175 V262" style={{ "--i": 1 }} />
      {/* mountains and the bay */}
      <polyline points="80,205 150,215 235,200 300,215 360,208 430,222 520,228 620,232 700,228 800,215 880,220 950,210 1000,205" style={{ "--i": 2 }} />
      <polyline points="160,250 400,247 600,246 800,246 1000,250" style={{ "--i": 3 }} />
      <polyline points={skyline} className="kz__thin" style={{ "--i": 4 }} />
      {/* the tree over the bench, and the cherry tree */}
      <path d="M0 385 C10 330 8 260 28 200 C40 160 70 120 120 90 M28 200 C60 175 120 150 190 140 M60 150 C90 110 150 70 230 50" style={{ "--i": 5 }} />
      <path d="M0 40 C60 10 140 0 220 8 C300 15 380 0 440 20 C420 60 380 80 330 95 C260 120 200 160 140 185" className="kz__thin" style={{ "--i": 6 }} />
      <path d="M40 330 a30 30 0 0 1 10 -55 a35 35 0 0 1 55 -30 a32 32 0 0 1 52 28 a28 28 0 0 1 -4 52 a30 30 0 0 1 -50 18 a30 30 0 0 1 -63 -13 Z" style={{ "--i": 6 }} />
      {/* the meadow and the fence */}
      <polyline points="0,392 120,385 245,380 760,380 1000,388" style={{ "--i": 7 }} />
      <path d="M0 372 L240 368 M760 378 L1000 382" className="kz__thin" style={{ "--i": 7 }} />
      {/* the bench */}
      <rect x="245" y="362" width="500" height="30" rx="3" style={{ "--i": 8 }} />
      <rect x="245" y="397" width="500" height="27" rx="3" style={{ "--i": 9 }} />
      <rect x="252" y="452" width="503" height="26" rx="3" style={{ "--i": 10 }} />
      <path d="M286 362 V452 M706 362 V452" style={{ "--i": 11 }} />
      <rect x="278" y="478" width="24" height="67" style={{ "--i": 12 }} />
      <rect x="697" y="478" width="26" height="67" style={{ "--i": 12 }} />
      {/* the boy */}
      <circle cx="474" cy="272" r="32" style={{ "--i": 13 }} />
      <path d="M312 356 C360 345 400 320 430 312 L520 312 C560 320 600 345 640 354" style={{ "--i": 14 }} />
      <path d="M418 312 C412 360 412 420 418 455 M532 312 C540 360 542 420 540 455" style={{ "--i": 15 }} />
      <path d="M458 478 V515 M512 478 V515" style={{ "--i": 16 }} />
      {/* the boombox */}
      <rect x="572" y="392" width="142" height="70" rx="4" style={{ "--i": 17 }} />
      <circle cx="596" cy="438" r="18" style={{ "--i": 18 }} />
      <circle cx="690" cy="438" r="18" style={{ "--i": 18 }} />
      <path d="M582 392 V372 H700 V392" style={{ "--i": 18 }} />
      {/* the lamp */}
      <path d="M940 316 V412" style={{ "--i": 19 }} />
      <circle cx="940" cy="310" r="7" style={{ "--i": 19 }} />
      <g className="kz__dim" style={{ "--i": 20 }}>
        <path d="M245 500 H755 M245 494 V506 M755 494 V506" />
        <text x="500" y="514">Bench · 1.8 m</text>
        <text x="733" y="168">Sun · 18:42</text>
        <text x="880" y="240">Horizon</text>
      </g>
    </svg>
  );
}
