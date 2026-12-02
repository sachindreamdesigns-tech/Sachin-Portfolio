"use client";

import { useState } from "react";

/** The email, set large. Click to copy, with a clear confirmation. */
export function CopyEmail({ email }: { email: string }) {
  const [done, setDone] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      window.location.href = `mailto:${email}`;
      return;
    }
    setDone(true);
    setTimeout(() => setDone(false), 1800);
  };
  return (
    <button type="button" onClick={copy} className="group block text-left">
      <span className="block break-all text-title font-semibold underline decoration-[1.5px] underline-offset-[0.18em] transition-colors group-hover:decoration-transparent">
        {email}
      </span>
      <span className="mt-2 block text-meta text-ink-soft" aria-live="polite">
        {done ? "Copied to your clipboard" : "Click to copy the address"}
      </span>
    </button>
  );
}
