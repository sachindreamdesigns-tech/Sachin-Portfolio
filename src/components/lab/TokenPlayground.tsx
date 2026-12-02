"use client";

import { useState, type CSSProperties } from "react";

const SWATCHES = [
  { name: "Blue", hex: "#2563EB" },
  { name: "Amber", hex: "#D97706" },
  { name: "Emerald", hex: "#059669" },
  { name: "Rose", hex: "#E11D48" },
  { name: "Ink", hex: "#16181B" },
];

/**
 * Change a design token and watch a small UI and its CSS update together.
 * The specimen card keeps its own type scale and colours on purpose: it demonstrates
 * someone else's design tokens, not the exhibition's, so its sizes are not site tokens.
 */
export function TokenPlayground() {
  const [primary, setPrimary] = useState(SWATCHES[0].hex);
  const [radius, setRadius] = useState(14);
  const [space, setSpace] = useState(16);
  const [dark, setDark] = useState(false);
  const [copied, setCopied] = useState(false);

  const css = `:root {
  --color-primary: ${primary};
  --radius: ${radius}px;
  --space: ${space}px;
  --surface: ${dark ? "#0F172A" : "#FFFFFF"};
  --text: ${dark ? "#F8FAFC" : "#0F172A"};
}`;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(css);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {}
  };

  const vars = {
    "--p": primary,
    "--r": `${radius}px`,
    "--s": `${space}px`,
    "--surface": dark ? "#0F172A" : "#FFFFFF",
    "--t": dark ? "#F8FAFC" : "#0F172A",
    "--m": dark ? "#94A3B8" : "#5B6472",
    "--l": dark ? "#1E293B" : "#E2E5EA",
  } as CSSProperties;

  return (
    <div className="station grid lg:grid-cols-[300px_1fr]">
      <div className="grid content-start gap-6 border-b-[1.5px] border-ink p-6 lg:border-b-0 lg:border-r-[1.5px]">
        <fieldset>
          <legend className="text-meta font-medium">Primary colour</legend>
          <div className="mt-3 flex gap-3">
            {SWATCHES.map((s) => (
              <button
                key={s.hex}
                type="button"
                className="size-9 rounded-full transition-transform duration-200 ease-out hover:scale-110 aria-pressed:outline-2 aria-pressed:outline-offset-[3px] aria-pressed:outline-ink"
                style={{ background: s.hex }}
                onClick={() => setPrimary(s.hex)}
                aria-label={s.name}
                aria-pressed={primary === s.hex}
              />
            ))}
          </div>
        </fieldset>
        <label className="grid gap-2 text-meta font-medium">
          <span className="flex justify-between">
            Corner radius <span className="tnum">{radius}px</span>
          </span>
          <input className="range" type="range" min={0} max={28} value={radius} onChange={(e) => setRadius(+e.target.value)} />
        </label>
        <label className="grid gap-2 text-meta font-medium">
          <span className="flex justify-between">
            Spacing <span className="tnum">{space}px</span>
          </span>
          <input className="range" type="range" min={8} max={28} step={2} value={space} onChange={(e) => setSpace(+e.target.value)} />
        </label>
        <label className="flex min-h-11 cursor-pointer items-center gap-3 text-meta font-medium">
          <input type="checkbox" className="size-5 accent-ink" checked={dark} onChange={(e) => setDark(e.target.checked)} />
          Dark surface
        </label>
      </div>

      <div className="grid place-items-center bg-floor/50 px-6 py-12" style={vars}>
        <div
          className="grid w-full max-w-[400px] shadow-[0_20px_50px_-20px_rgb(0_0_0/0.45)] transition-[background-color,color,border-radius,padding,gap] duration-300"
          style={{
            background: "var(--surface)",
            color: "var(--t)",
            border: "1px solid var(--l)",
            borderRadius: "var(--r)",
            padding: "calc(var(--s) * 1.5)",
            gap: "var(--s)",
          }}
        >
          <div className="flex items-center justify-between">
            <span
              className="rounded-full px-2.5 py-1 text-[0.8125rem] font-bold"
              style={{ background: "color-mix(in srgb, var(--p) 10%, transparent)", color: "color-mix(in srgb, var(--p) 80%, var(--t))" }}
            >
              New
            </span>
            <span className="text-[0.875rem]" style={{ color: "var(--m)" }}>
              Order #2048
            </span>
          </div>
          <h3 className="text-[1.2rem] font-bold">Transfer ₹25,000 to Priya</h3>
          <p className="text-[0.9375rem]" style={{ color: "var(--m)" }}>
            Arrives in about 2 minutes. No fees today.
          </p>
          <label className="grid gap-1.5 text-[0.875rem] font-semibold">
            Note
            <input
              placeholder="Rent for November"
              className="bg-transparent font-normal placeholder:text-[var(--m)]"
              style={{
                padding: "calc(var(--s) * 0.7) var(--s)",
                borderRadius: "calc(var(--r) * 0.7)",
                border: "1.5px solid var(--l)",
                color: "var(--t)",
              }}
            />
          </label>
          <div className="flex justify-end gap-2.5">
            <button
              type="button"
              className="text-[0.9375rem] font-semibold"
              style={{ padding: "calc(var(--s) * 0.7) calc(var(--s) * 1.2)", borderRadius: "calc(var(--r) * 0.8)", border: "1.5px solid var(--l)" }}
            >
              Cancel
            </button>
            <button
              type="button"
              className="text-[0.9375rem] font-semibold text-white"
              style={{ padding: "calc(var(--s) * 0.7) calc(var(--s) * 1.2)", borderRadius: "calc(var(--r) * 0.8)", background: "var(--p)" }}
            >
              Send money
            </button>
          </div>
        </div>
      </div>

      <div className="border-t-[1.5px] border-ink bg-ink text-wall lg:col-span-2">
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-2.5 text-meta">
          <span>tokens.css</span>
          <button type="button" onClick={copy} className="btn btn--outline min-h-9 py-1.5 text-meta" aria-live="polite">
            {copied ? "Copied" : "Copy"}
          </button>
        </div>
        <pre className="overflow-x-auto px-5 py-4 font-mono text-[0.875rem] leading-relaxed">
          <code>{css}</code>
        </pre>
      </div>
    </div>
  );
}
