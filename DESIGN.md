# DESIGN.md: Sachin M portfolio (studio layout)

## Idea
A dark studio portfolio built around very large condensed type and full-bleed work. The layout and interaction patterns follow a reference the client chose (a Framer photographer template). The code, copy, images and structure of content are Sachin's own: no template code, images, logos or text are reused.

## Audience and goal
Hiring managers and design leads (UAE, Netherlands, Luxembourg, remote). The one action: open a case study, then email.

## Type
- Display: Sofia Sans Extra Condensed (variable, OFL), weight 700–800, uppercase. Section titles are set with `Fit` (ui.jsx): measured and scaled to fill the page width exactly.
- Everything else: Martian Mono (variable, OFL). Labels are mono capitals in square brackets, `[ Intro ]`; separators use ▪.

## Colour
| Field | bg | text | muted |
|---|---|---|---|
| Black (most of the page) | #0e0e0e | #edeae3 | #8f8d87 |
| Cream (experience, design file in the lab) | #edeae3 | #0e0e0e | #5c5a55 |
Project titles on the work tiles take a tint picked from their screenshot (`TINT` in Work.jsx).

## Layout
Full width with a 16–24 px gutter. Order: name, hero image, intro (text, portrait, text), selected work tiles (wide, half, half, wide; "View all" adds the rest), a line of type that slides with scroll, clients grid, experience (cream), more about me, from the lab, let's talk, footer bar. Cells are separated by 1 px lines; no rounded cards, no shadows.

## Motion
Built with GSAP (ScrollTrigger, SplitText, `@gsap/react`) and Lenis, wired up in `src/anim.js`. Everything sits inside `gsap.matchMedia("(prefers-reduced-motion: no-preference)")` and is cleaned up by `useGSAP`.
- Smooth scroll: Lenis runs on GSAP's ticker so ScrollTrigger reads the same scroll position; hash links scroll through Lenis.
- Load (one timeline in `Hero`): the letters of the name rise and untilt out of a mask, the nav drops in, the hero image opens upwards from a clip and settles from 135% scale, then the caption appears. It plays once per page load.
- Scrolling away from the hero, the name sinks slowly behind the picture (scrubbed).
- Intro: each word brightens from 16% as it passes the middle of the screen; the portrait opens out from an inset clip (both scrubbed).
- Section titles (`Fit`): letters rise out of a mask one after another when they come into view.
- Parallax: hero image, portrait and case-study images move slower than the page (`Parallax`, scrubbed).
- Work tiles: each opens out from an inset clip while its picture zooms from 130% to 100% and the title rises (scrubbed). On hover the picture zooms 5% (the CSS `scale` property, so it composes with GSAP's transform).
- The line of large type pins in place and slides sideways as you scroll (`Strip`).
- Clients: cells stagger in across the grid.
- Experience: the cream panel widens to full bleed as it arrives; rows slide in one after another.
- About: figures roll up out of their cells character by character (the numbers are real, so there is no count-up); the list items and skills stagger in.
- Contact and the "About me" and "Download resume" buttons lean towards the pointer (`useMagnet`, fine pointers only).
- Nav, footer and buttons: letters roll up to a second copy on hover (`Roll`).
- Case studies: the screenshot grows from the home page into the case page (View Transitions API); the notes stagger in and later images open out from a clip.
- Reduced motion: no smooth scroll, no pin, no reveals, no parallax, no transitions; content is never hidden.

## Never
Invented clients, numbers or logos; text set in images; content hidden without JS.
