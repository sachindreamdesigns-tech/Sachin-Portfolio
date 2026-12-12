# DESIGN.md: Sachin M portfolio

## Idea
"Kanasu, built to spec." Kanasu (ಕನಸು) means dream in Kannada: the pencil drawing of the view from Sachin's bench. The spec is the engineering side: an Electronics degree, regulated pharma software, and React that ships. The page puts both on the desk: a pile of real project prints with the drawing on top, set under a name as wide as the page.

The memorable thing is the pile. Click it, and the top print slides off and tucks in at the back, dealing through the drawing and five real projects.

## Audience and goal
Hiring managers and design leads (UAE, Netherlands, Luxembourg, remote roles), mostly on a laptop, comparing several portfolios. The one action: open a case study, then get in touch or download the resume.

## References (outside web templates)
- Engineering drawing practice: revision triangles on the experience rows, a yellow highlighter on checked results, narrow annotation lettering.
- Prints on a drafting table: the hero pile, each print tilted by hand, with real shadows.
- Bengaluru: marigold, the garland flower, is the signal colour. ಕನಸು signs off the footer.
- GMP batch records from the pharma work: nothing is silently edited (the audit-trail demo).

## Type
- Archivo variable (width 62–125, weight 100–900), one family, three widths. Display: width 125, weight 800–850, tight tracking. Text: width 100. Labels: width 75, weight 500, sentence case.
- B612 Mono only for real code (the X-ray). Noto Serif Kannada only for ಕನಸು (three-glyph subset).
- Scale: `--step--1` to `--step-6`, fluid between 360 and 1440 px. The name in the hero is sized in container units so it always fills the line.

## Colour: four fields
Sections are colour blocks in a deliberate rhythm: ink hero, paper work, cobalt "How I work", paper experience, ink about, paper lab, marigold contact, ink footer. Each field sets the same role tokens (`--bg`, `--text`, `--muted`, `--line`, `--border`, `--mark`, `--cta`, `--ind`), so every component works on every field.

| Field | bg | text | muted | contrast (text / muted) |
|---|---|---|---|---|
| Paper | 0.975 0.006 250 | 0.24 0.06 268 | 0.46 0.04 262 | 15.4 / 6.6 |
| Ink | 0.22 0.06 268 | 0.97 0.01 250 | 0.80 0.03 255 | 16.0 / 9.3 |
| Cobalt | 0.46 0.17 264 | 0.985 0.005 250 | 0.90 0.04 260 | 7.1 / 5.5 |
| Marigold | 0.84 0.16 82 | 0.24 0.06 268 | 0.36 0.06 268 | 10.0 / 6.6 |
| Dark-theme paper | 0.17 0.03 268 | 0.95 0.01 250 | 0.78 0.03 255 | 16.6 / 9.6 |

- Marigold is a fill, never text on paper (1.5:1). Ink text on marigold is 10:1.
- Primary action: marigold on ink and cobalt, ink on paper and marigold.
- Red pencil (`--mark`) means focus, error or a review mark, nothing else.
- Prints in the hero stay paper in both themes: they are physical objects.

## Space, radius, depth
Spacing 4–128 px (`--s-1` … `--s-10`). Radius 3 px everywhere. One shadow (`--lift`) for things that sit on the page like paper: prints, screenshots, the photo, the contact card. Nothing else casts a shadow.

## Motion
Durations 120 ms (press) to 260 ms (hover, toggles, tabs), 420–520 ms for moves across the page; `--ease-out` for entrances, `--ease-in` for exits. Movement uses transform and opacity, with two clip-path reveals (X-ray lens, theme switch) and one variable-font axis (the weight of the letters in the name).

- **Page load:** the letters of the name rise out of their baseline one after another, the intro lifts in and the prints are dealt onto the pile. On the first visit of a session the drawing then plots itself and gets a red-pencil "Me".
- **The name and the pile follow the pointer:** each letter thins as the pointer passes over it (Archivo's weight axis, 850 to 230), and the pile leans towards the pointer in 3D. Mouse only, eased every frame, stops when settled.
- **Scrolling away from the hero:** the name sinks back into its baseline and the pile fans apart.
- **The pile:** click or press Enter to deal the next print; hover fans it out slightly.
- **The work deck:** on screens at least 861 × 700 px, the four featured projects are prints in the four colour fields. They stick under the nav and pile up as you scroll, each one shrinking and darkening as the next slides over it (Work.jsx sets `--p`).
- **Reveals (`data-reveal`, motion.jsx):** headings rise word by word out of their baseline, results get a highlighter swiped on, revision triangles are stamped on, the figures in About rise one after another, case-study rules are drawn before their text, and ಕನಸು rises out of the footer. They only hide content under `.js-motion`, which is set only when motion is allowed. Whole blocks never fade up.
- **X-ray:** the first time it is in view the lens sweeps across the card once, to show it can be moved. Any input stops it.
- **Reading progress:** a marigold line along the top of the nav.
- **Shared-element transitions:** a project screenshot on the home page grows into the case study's hero image (View Transitions API), and the "Next project" image does the same.
- **Theme switch:** the new theme develops outwards from the toggle.
- **Scroll:** featured screenshots drift 3% inside their frames as they pass (CSS scroll-driven animation, linear because it maps to scroll position). No scroll-triggered entrances.
- **Micro-interactions:** sliding underline in the nav and lab tabs; buttons press to 97%; secondary buttons fill with ink; short links draw a heavier line; screenshots zoom slightly on hover; revision triangles turn red pencil; switches settle with a small overshoot; copy and send confirm with a drawn tick.
- **Reduced motion:** everything is in its final state; no movement.

## Voice
Plain, first person, specific. Name the industry, the regulation, the number. "In pharma software you can't overwrite a number." No rhetorical questions, no banned words (see the design bible, 10.2).

## Never
Inter or system fonts alone, an accent word in italic serif, gradients as decoration, glassmorphism, bento grids, skill bars, invented numbers or testimonials, AI-generated imagery, a custom cursor, scrambled text, logo marquees, fade-up on every section, preloaders.
