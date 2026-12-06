import { useState } from "react";

// Change a few design tokens and watch a component and its CSS follow.
const SWATCHES = [
  { name: "Prussian", value: "oklch(0.42 0.12 258)" },
  { name: "Red pencil", value: "oklch(0.53 0.19 28)" },
  { name: "Moss", value: "oklch(0.5 0.1 150)" },
  { name: "Ochre", value: "oklch(0.54 0.12 70)" },
  { name: "Graphite", value: "oklch(0.35 0.01 250)" },
];
const SURFACES = {
  light: { surface: "oklch(0.99 0.003 240)", text: "oklch(0.25 0.03 255)", muted: "oklch(0.48 0.03 255)", line: "oklch(0.86 0.01 250)" },
  dark: { surface: "oklch(0.24 0.02 255)", text: "oklch(0.96 0.01 240)", muted: "oklch(0.78 0.02 245)", line: "oklch(0.38 0.02 255)" },
};

export default function TokenPlayground() {
  const [primary, setPrimary] = useState(SWATCHES[0]);
  const [radius, setRadius] = useState(4);
  const [space, setSpace] = useState(16);
  const [mode, setMode] = useState("light");
  const [copied, setCopied] = useState(false);
  const s = SURFACES[mode];

  const css = `:root {
  --color-accent: ${primary.value};
  --color-surface: ${s.surface};
  --color-text: ${s.text};
  --radius: ${radius}px;
  --space: ${space}px;
}`;

  const copy = async () => {
    try { await navigator.clipboard.writeText(css); setCopied(true); setTimeout(() => setCopied(false), 1600); } catch {}
  };

  return (
    <div className="tp">
      <div className="tp__controls">
        <fieldset>
          <legend>Accent</legend>
          <div className="tp__swatches">
            {SWATCHES.map((sw) => (
              <button key={sw.name} type="button" className="tp__swatch" style={{ background: sw.value }} onClick={() => setPrimary(sw)} aria-label={sw.name} aria-pressed={primary === sw} title={sw.name} />
            ))}
          </div>
        </fieldset>
        <label className="tp__range">
          <span>Corner radius <b className="num">{radius} px</b></span>
          <input type="range" min="0" max="16" step="2" value={radius} onChange={(e) => setRadius(+e.target.value)} />
        </label>
        <label className="tp__range">
          <span>Spacing <b className="num">{space} px</b></span>
          <input type="range" min="8" max="32" step="4" value={space} onChange={(e) => setSpace(+e.target.value)} />
        </label>
        <label className="switch">
          <input type="checkbox" role="switch" checked={mode === "dark"} onChange={(e) => setMode(e.target.checked ? "dark" : "light")} />
          <span className="switch__label">Dark surface</span>
        </label>
      </div>

      <div className="tp__stage" style={{ "--p": primary.value, "--r": `${radius}px`, "--s": `${space}px`, "--surface": s.surface, "--t": s.text, "--m": s.muted, "--l": s.line }}>
        <div className="tp-card">
          <p className="tp-card__meta">Transfer #2048</p>
          <p className="tp-card__title">Send ₹25,000 to Priya</p>
          <p className="tp-card__meta">Arrives in about 2 minutes. No fee.</p>
          <label className="tp-card__field">Note<input placeholder="Rent for November" /></label>
          <div className="tp-card__actions">
            <button type="button" className="tp-btn tp-btn--quiet">Cancel</button>
            <button type="button" className="tp-btn">Send money</button>
          </div>
        </div>
      </div>

      <div className="tp__code">
        <div className="tp__code-head">
          <span>tokens.css</span>
          <button type="button" className="btn btn--small" onClick={copy}>{copied ? "Copied" : "Copy CSS"}</button>
        </div>
        <pre><code>{css}</code></pre>
      </div>
    </div>
  );
}
