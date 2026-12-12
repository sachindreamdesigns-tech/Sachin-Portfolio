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
- Load: the name rises out of its line; the hero image opens upwards from a clip and settles from 125% scale.
- Section titles rise out of their line as they come into view (`data-reveal`).
- Parallax: hero image, portrait and case-study images move slower than the page (`Parallax`).
- Work tiles: the title row sticks under the nav while the picture scrolls; on hover the picture zooms 5% and the year and sector fade in.
- The line of large type slides sideways with scroll (`Strip`).
- Nav, footer and buttons: letters roll up to a second copy on hover (`Roll`).
- Client cells lighten on hover; experience rows open with a height transition and the + turns into ×.
- Case studies: the screenshot grows from the home page into the case page (View Transitions API).
- Reduced motion: no parallax, no reveals, no transitions.

## Never
Invented clients, numbers or logos; text set in images; content hidden without JS.
