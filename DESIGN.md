# DESIGN.md — Sachin M portfolio

## Idea
The portfolio is a drawing set. Each section is a sheet, the hero copy sits in the cover sheet's title block, and the one thing people remember is the detail callout: a lens over a screen that shows the React underneath.

## Audience and goal
Hiring managers and design leads (UAE, Netherlands, Luxembourg, remote roles), mostly on a laptop, skimming between other portfolios. The one action: open a case study, then get in touch or download the resume.

## References
- Architectural and mechanical drawing sets: cover sheet, drawing index, title blocks, revision tables, numbered general notes. Gives the structure.
- ISO 7200 title blocks and ISO 3098 lettering: the narrow, even lettering used for annotations.
- Diazo whiteprints and cyanotype blueprints: light mode is Prussian ink on cool white paper, dark mode is the inverse, white line on Prussian blue.
- Red-pencil review markup on checked drawings: the single accent colour, used for focus, errors and review marks.
- GMP batch records from the pharma work: nothing is silently edited; every change has a reason (the audit-trail demo).

## Type
- Archivo (variable, Omnibus-Type), width 62–125, weight 100–900. Display: width 112–125, weight 700–800. Text: width 100, weight 400/600. Annotations: width 75, weight 500. One family, three widths.
- B612 Mono (Intactile/Airbus) only for real code.
- Noto Serif Kannada only for ಕನಸು, loaded as a three-glyph subset.
- Scale: ratio 1.333, base 17 px, fluid between 360 and 1440 px viewports (`--step--1` to `--step-5`).

## Colour (OKLCH, see src/styles.css)
| Role | Light (whiteprint) | Dark (cyanotype) |
|---|---|---|
| bg | 0.975 0.006 235 | 0.285 0.08 257 |
| surface | 0.945 0.011 235 | 0.325 0.08 257 |
| text | 0.29 0.075 258 (13.2:1) | 0.96 0.012 240 (12.9:1) |
| text-muted | 0.48 0.045 252 (6.1:1) | 0.80 0.035 245 (7.8:1) |
| line (hairlines) | 0.84 0.022 245 | 0.42 0.07 257 |
| border (inputs, ≥3:1) | 0.62 0.04 250 | 0.60 0.06 252 |
| accent (red pencil) | 0.53 0.19 28 (5.4:1) | 0.80 0.12 40 (7.4:1) |

Red means review, error or focus, nothing else. Primary buttons are solid ink (the text colour), so red never reads as "go".

## Space, radius, elevation
Spacing: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128 px (`--s-1` … `--s-10`).
Radius: 2 px on controls, 0 on sheets and tables. No shadows: depth comes from line weight, as on paper.

## Motion
- `--ease-out: cubic-bezier(0.2, 0.8, 0.2, 1)`, `--ease-in: cubic-bezier(0.4, 0, 1, 1)`. 120 ms press, 150–260 ms hover, toggles and tabs, 300–520 ms for moves across the page. Movement uses transform and opacity, with two documented exceptions that are clip-path reveals: the X-ray lens and the theme switch. Colour changes fade.
- Signature moment (first visit only): the name rises out of its baseline, the cover drawing plots itself line by line, then a red-pencil loop marks "Me" on the bench.
- Second moment: switching theme develops the new print outwards from the toggle (View Transitions API, clip-path circle).
- Micro-interactions, each answering an action:
  - Nav and lab tabs: one underline slides to the current sheet or tab (`useIndicator.js`).
  - Buttons press to 97%; secondary buttons fill with ink from the left on hover.
  - Short links draw a 2 px line over their 1 px underline.
  - Work schedule: a bar marks the row being viewed; the view crossfades to the new project.
  - Revisions: the triangle turns red pencil when you read that row.
  - X-ray lens glides between positions and grows slightly when the frame is in use.
  - Switches settle with a small overshoot; "Copy address" and a sent message confirm with a tick that draws.
- No scroll-triggered entrances, no loops, nothing autoplays after the cover.
- Reduced motion: everything is shown in its final state; no movement, no transitions.

## Voice
Plain, first person, specific. Name the industry, the regulation, the number. Example: "In pharma software you can't overwrite a number. Every change needs a reason, a name and a timestamp."

## Never
Inter or system fonts, an accent word in italic serif, sakura petals, Kintsugi metaphors, a custom cursor, scrambled text, logo marquees, fade-up on every section, preloaders, invented numbers, AI-generated imagery.
