import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/cn";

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
const label = "text-sm font-semibold [font-stretch:100%]";
const cardButton = "min-h-11 cursor-pointer rounded-(--r) border-[1.5px] px-4 font-semibold";

function Range({ name, value, min, max, step, onChange }: { name: string; value: number; min: number; max: number; step: number; onChange: (v: number) => void }) {
  return (
    <label className="grid gap-1">
      <span className={cn(label, "flex justify-between")}>
        {name} <b>{value} px</b>
      </span>
      <input type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(+e.target.value)} className="m-0.5 min-h-8 accent-text" />
    </label>
  );
}

export function TokenPlayground() {
  const [primary, setPrimary] = useState(SWATCHES[0] as (typeof SWATCHES)[number]);
  const [radius, setRadius] = useState(4);
  const [space, setSpace] = useState(16);
  const [mode, setMode] = useState<keyof typeof SURFACES>("light");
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
    try {
      await navigator.clipboard.writeText(css);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // clipboard blocked; the CSS is still there to select by hand
    }
  };

  return (
    <div className="grid grid-cols-[minmax(14rem,1fr)_minmax(0,2fr)] gap-8 to-860:grid-cols-1">
      <div className="grid content-start gap-4">
        <fieldset>
          <legend className={cn(label, "mb-2 px-0.5")}>Accent</legend>
          <div className="flex gap-2">
            {SWATCHES.map((sw) => (
              <button
                key={sw.name}
                type="button"
                style={{ background: sw.value }}
                onClick={() => setPrimary(sw)}
                aria-label={sw.name}
                aria-pressed={primary === sw}
                title={sw.name}
                className="size-9 cursor-pointer rounded-full border-2 border-bg outline-[1.5px] outline-border outline-solid aria-pressed:outline-[2.5px] aria-pressed:outline-text"
              />
            ))}
          </div>
        </fieldset>
        <Range name="Corner radius" value={radius} min={0} max={16} step={2} onChange={setRadius} />
        <Range name="Spacing" value={space} min={8} max={32} step={4} onChange={setSpace} />
        <label className="inline-flex min-h-11 cursor-pointer items-center gap-3">
          <Switch checked={mode === "dark"} onCheckedChange={(v) => setMode(v ? "dark" : "light")} />
          <span className="font-semibold">Dark surface</span>
        </label>
      </div>

      <div
        style={{ "--p": primary.value, "--r": `${radius}px`, "--s": `${space}px`, "--surface": s.surface, "--t": s.text, "--m": s.muted, "--l": s.line }}
        className="grid place-items-center border border-border bg-[linear-gradient(var(--line)_1px,transparent_1px),linear-gradient(90deg,var(--line)_1px,transparent_1px)] bg-[length:24px_24px] px-6 py-12"
      >
        <div className="grid w-[min(100%,24rem)] gap-[calc(var(--s)*0.6)] rounded-(--r) border border-(--l) bg-(--surface) p-(--s) text-(--t)">
          <p className="text-sm text-(--m)">Transfer #2048</p>
          <p className="text-lg font-[650]">Send ₹25,000 to Priya</p>
          <p className="text-sm text-(--m)">Arrives in about 2 minutes. No fee.</p>
          <label className={cn(label, "grid gap-1 text-(--t)")}>
            Note
            <input
              placeholder="Rent for November"
              className="min-h-11 w-full rounded-[calc(var(--r)*0.75)] border-[1.5px] border-(--l) bg-(--surface) px-3 py-2 text-(--t)"
            />
          </label>
          <div className="mt-[calc(var(--s)*0.4)] flex justify-end gap-2">
            <button type="button" className={cn(cardButton, "border-(--l) bg-transparent text-(--t)")}>
              Cancel
            </button>
            <button type="button" className={cn(cardButton, "border-(--p) bg-(--p) text-white")}>
              Send money
            </button>
          </div>
        </div>
      </div>

      <div className="col-span-full border border-border">
        <div className="flex items-center justify-between border-b border-line px-4 py-2 text-sm">
          <span>tokens.css</span>
          <Button variant="lab" size="small" type="button" onClick={copy}>
            {copied ? "Copied" : "Copy CSS"}
          </Button>
        </div>
        <pre className="m-0 overflow-x-auto p-4 font-mono text-[0.9rem] leading-[1.7] font-normal">
          <code className="font-[monospace]">{css}</code>
        </pre>
      </div>
    </div>
  );
}
