---
version: 1
slug: "src-app-page-tsx"
primary_target: "src/app/page.tsx"
related_targets: ["src/app/work/[slug]/page.tsx"]
---

## Scope

Home page (`src/app/page.tsx`) and the case study route (`src/app/work/[slug]/page.tsx`). Visitor mode: Experience; the work leads from the first viewport.

## Audience and job

Hiring managers and design leads shortlisting a product designer who ships React. They arrive from a resume or LinkedIn, on a laptop, comparing candidates. Action: open a case study, then email or download the resume. Proof: real project screens, stated metrics, the live Lab demos. Constraints: NDA projects never show screens; no invented testimonials or metrics.

## Direction contract

THESIS: The portfolio is a retrospective exhibition of Sachin's work. Each project hangs in its own painted room with a museum label, and the visitor walks room to room. It refuses the category default of a giant-name hero over a thumbnail grid.

OWN-WORLD: Cool gallery-white title wall (#ECEBE7) and graphite ink (#16181B); each project room is painted one deep museum colour (Prussian, oxide, verdigris, claret, ochre, ultramarine, slate and graphite for the NDA rooms). Concrete floor strip. One grotesk (Switzer) cut as vinyl wall lettering at extreme scale; small tombstone labels on paper-white cards; a floor-plan nav with a "you are here" room. Screens hang framed, under a picture light. No gradients, glass, or icon tiles.

STORY: Within one screen the visitor learns who Sachin is (designs and builds, regulated pharma, fintech, enterprise) and sees the first work hung. Scrolling walks through eight rooms; a click walks up to a work and opens its case study. The interactive room proves the code claim; the chronology gives the career; the information desk gets the email or the resume.

FIRST VIEWPORT: Left 7/12: "Designed and built." in vinyl type, about 14vw, two lines, left-aligned, with a 2-line intro and "Start in room 1". Right 5/12: room 1's Prussian wall bleeding off the right edge, the Money Transfer screen hung large under a picture light, its tombstone label below-left. Floor plan and "Catalogue (PDF)" top right. Concrete floor along the bottom.

FORM: The Exhibition, position 7 of 7 on the grounded list; seed:de4b8643df9070cf

SIGNATURE INTERACTION: Clicking a hung work morphs it (shared-element view transition) into the case study's hero, as if walking up to it; scrolling between rooms repaints the wall colour.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## Unresolved

- Case studies have only screens and short texts; deeper process material must come from Sachin.
