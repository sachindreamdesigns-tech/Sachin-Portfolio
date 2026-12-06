// Kanasu (ಕನಸು, "dream"): the view from the bench, as a line drawing.
// Every stroke has pathLength 1 so CSS can plot it in order, using --i.
export function Blueprint() {
  const skyline = "160,280 175,280 175,262 192,262 192,255 222,255 222,270 250,270 250,262 300,262 300,272 328,272 328,248 340,248 340,268 400,268 400,258 440,258 440,270 520,270 520,262 568,262 568,248 578,248 578,264 640,264 640,258 678,258 678,262 688,262 688,270 760,270 760,262 840,262 840,268 900,268 900,258 975,258 975,266 1000,266";
  const s = (i) => ({ pathLength: 1, style: { "--i": i } });
  return (
    <svg className="plot" viewBox="0 0 1000 567" preserveAspectRatio="xMidYMid meet" role="img" aria-labelledby="kanasu-title">
      <title id="kanasu-title">Line drawing: a boy on a park bench beside a boombox, looking over the city towards the hills at sunset.</title>
      <circle cx="733" cy="218" r="14" {...s(0)} />
      <circle cx="733" cy="218" r="30" className="plot__dash" {...s(1)} />
      <path className="plot__dash" d="M690 218 H776 M733 175 V262" {...s(1)} />
      <polyline points="80,205 150,215 235,200 300,215 360,208 430,222 520,228 620,232 700,228 800,215 880,220 950,210 1000,205" {...s(2)} />
      <polyline points="160,250 400,247 600,246 800,246 1000,250" {...s(3)} />
      <polyline points={skyline} className="plot__thin" {...s(4)} />
      <path d="M0 385 C10 330 8 260 28 200 C40 160 70 120 120 90 M28 200 C60 175 120 150 190 140 M60 150 C90 110 150 70 230 50" {...s(5)} />
      <path d="M0 40 C60 10 140 0 220 8 C300 15 380 0 440 20 C420 60 380 80 330 95 C260 120 200 160 140 185" className="plot__thin" {...s(6)} />
      <path d="M40 330 a30 30 0 0 1 10 -55 a35 35 0 0 1 55 -30 a32 32 0 0 1 52 28 a28 28 0 0 1 -4 52 a30 30 0 0 1 -50 18 a30 30 0 0 1 -63 -13 Z" {...s(6)} />
      <polyline points="0,392 120,385 245,380 760,380 1000,388" {...s(7)} />
      <path d="M0 372 L240 368 M760 378 L1000 382" className="plot__thin" {...s(7)} />
      <rect x="245" y="362" width="500" height="30" rx="3" {...s(8)} />
      <rect x="245" y="397" width="500" height="27" rx="3" {...s(9)} />
      <rect x="252" y="452" width="503" height="26" rx="3" {...s(10)} />
      <path d="M286 362 V452 M706 362 V452" {...s(11)} />
      <rect x="278" y="478" width="24" height="67" {...s(12)} />
      <rect x="697" y="478" width="26" height="67" {...s(12)} />
      <circle cx="474" cy="272" r="32" {...s(13)} />
      <path d="M312 356 C360 345 400 320 430 312 L520 312 C560 320 600 345 640 354" {...s(14)} />
      <path d="M418 312 C412 360 412 420 418 455 M532 312 C540 360 542 420 540 455" {...s(15)} />
      <path d="M458 478 V515 M512 478 V515" {...s(16)} />
      <rect x="572" y="392" width="142" height="70" rx="4" {...s(17)} />
      <circle cx="596" cy="438" r="18" {...s(18)} />
      <circle cx="690" cy="438" r="18" {...s(18)} />
      <path d="M582 392 V372 H700 V392" {...s(18)} />
      <path d="M940 316 V412" {...s(19)} />
      <circle cx="940" cy="310" r="7" {...s(19)} />
      {/* Red pencil, added after the drawing: a loose loop round the figure and a note. */}
      <g className="plot__mark" aria-hidden="true">
        <path d="M508 248 C520 280 500 318 468 318 C432 318 420 290 424 266 C428 236 456 222 482 224 C504 226 516 238 514 256" {...s(38)} />
        <path d="M512 238 L582 156" {...s(41)} />
        <text x="590" y="152" className="plot__note">Me</text>
      </g>
      <g className="plot__dim" style={{ "--i": 20 }}>
        <path d="M245 515 H755 M245 507 V523 M755 507 V523" />
        <text x="500" y="540">Bench 1.8 m</text>
        <text x="733" y="160">Sun 18:42</text>
        <text x="880" y="240">Horizon</text>
      </g>
    </svg>
  );
}
