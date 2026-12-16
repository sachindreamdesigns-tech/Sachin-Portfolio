// Class lists shared by many sections. Anything used once lives on its element.

// The centred column: 1120px of content plus a 24px gutter each side.
export const wrap = "mx-auto w-full max-w-[1168px] px-6";

// A section's top space; the last section on a page gets the same below it.
export const block = "pt-section last:pb-section";

// Labels, nav and meta in Geist Mono.
export const monoLabel = "font-mono text-xs font-medium tracking-[0.04em] uppercase";

// Pages with no photo card: heading and intro on the left, the section's list on the right.
export const side = "grid grid-cols-[minmax(0,5fr)_minmax(0,7fr)] grid-rows-[auto_1fr] items-start gap-x-16 to-899:grid-cols-[minmax(0,40rem)] to-899:grid-rows-none";
export const sideTitle = "col-[1] row-[1] text-balance to-899:row-auto";
export const sideLead = "col-[1] row-[2] to-899:row-auto";
export const sideBody = "col-[2] [grid-row:1/span_2] mt-3 to-899:col-[1] to-899:[grid-row:auto] to-899:mt-8";

// The first section of an inner page clears the fixed nav.
export const pageHead = "pt-[calc(var(--nav-h)+64px)]";

// Display type for card and row titles.
export const cardTitle = "font-display text-[length:clamp(1.5rem,2.2vw,2rem)] leading-[1.25] font-medium tracking-[-0.02em] uppercase";
