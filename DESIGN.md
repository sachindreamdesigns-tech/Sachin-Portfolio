---
name: Sachin M — The Exhibition
description: A product designer's portfolio staged as a retrospective exhibition. Each project hangs in its own painted room.
colors:
  wall: "#ECEBE7"
  ink: "#16181B"
  ink-soft: "#55585D"
  floor: "#D3CFC7"
  label: "#F6F6F3"
  wall-text: "#F2F0EA"
  wall-text-soft: "rgb(242 240 234 / 0.8)"
  room-prussian: "#1F3A5F"
  room-oxide: "#8A3B2A"
  room-slate: "#4A4D52"
  room-verdigris: "#335A4E"
  room-claret: "#5A1F2E"
  room-graphite: "#3B4048"
  room-ochre: "#6B4913"
  room-ultramarine: "#2B3BA8"
  error: "#B42318"
  ok: "#0B6B3A"
typography:
  display-wall:
    fontFamily: "Switzer, ui-sans-serif, sans-serif"
    fontSize: "clamp(4.25rem, 21.5vw, 13.5rem)"
    fontWeight: 600
    lineHeight: 0.84
    letterSpacing: "-0.055em"
  display-beside:
    fontFamily: "Switzer, ui-sans-serif, sans-serif"
    fontSize: "clamp(4.25rem, 12.4vw, 13.5rem)"
    fontWeight: 600
    lineHeight: 0.84
    letterSpacing: "-0.055em"
  heading-wall:
    fontFamily: "Switzer, ui-sans-serif, sans-serif"
    fontSize: "clamp(2.5rem, 5.6vw, 5.25rem)"
    fontWeight: 600
    lineHeight: 0.94
    letterSpacing: "-0.045em"
  room-number:
    fontFamily: "Switzer, ui-sans-serif, sans-serif"
    fontSize: "clamp(3.5rem, 7vw, 6.5rem)"
    fontWeight: 600
    lineHeight: 0.9
    letterSpacing: "-0.05em"
  title:
    fontFamily: "Switzer, ui-sans-serif, sans-serif"
    fontSize: "clamp(1.5rem, 2.4vw, 2.25rem)"
    fontWeight: 600
    lineHeight: 1.05
    letterSpacing: "-0.03em"
  lead:
    fontFamily: "Switzer, ui-sans-serif, sans-serif"
    fontSize: "clamp(1.125rem, 1.45vw, 1.375rem)"
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: "-0.01em"
  body:
    fontFamily: "Switzer, ui-sans-serif, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "0em"
  ui:
    fontFamily: "Switzer, ui-sans-serif, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: "0em"
  micro:
    fontFamily: "Switzer, ui-sans-serif, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: "0em"
  label:
    fontFamily: "Switzer, ui-sans-serif, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: "0em"
rounded:
  none: "0px"
  hairline: "2px"
spacing:
  xs: "8px"
  sm: "16px"
  md: "24px"
  lg: "48px"
  xl: "96px"
  room: "clamp(96px, 14vh, 160px)"
  margin: "clamp(20px, 3.9vw, 56px)"
components:
  tombstone-label:
    backgroundColor: "{colors.label}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "16px 18px"
    width: "260px"
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.wall}"
    typography: "{typography.label}"
    rounded: "{rounded.hairline}"
    padding: "12px 18px"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.hairline}"
    padding: "10px 16px"
  frame:
    backgroundColor: "{colors.label}"
    padding: "clamp(6px, 0.7vw, 12px)"
    rounded: "{rounded.none}"
---

# Sachin M — The Exhibition

## Overview

**Concept.** The portfolio is a retrospective exhibition: *Designed and built*, works 2021 to now. The visitor enters at a title wall, walks through eight painted rooms (one per project), touches the exhibits in the interactive room (the Lab), reads the chronology (career), and leaves via the information desk (contact). A click on a hung work walks up to it: the screen morphs into the case study.

- **Brand essence:** provenance. Every work is shown with where it came from, what it is made of, and what it did.
- **Visual tension:** monumental vinyl lettering against small, exact museum labels; a quiet white title wall against deep, saturated rooms.
- **Signature moment:** the work-to-case-study morph, and the wall repainting as you cross from one room to the next.
- **Technical ambition:** native View Transitions for shared-element morphs across routes; GSAP ScrollTrigger scrubbing the wall colour between rooms; Lenis for weighted scroll. No WebGL: the subject is screens, and 3D would not show them better.

**Why it fits.** Hiring managers want the work, fast, with context. An exhibition is literally a format for showing work with context: the label answers *what, when, for whom, made with what, and what happened*. It also gives honest homes to awkward truths: NDA projects hang as empty frames labelled "Not on view", which a grid of thumbnails cannot express.

**Validated against the references** (studied 2026-12-02 in a real browser; Locomotive's site blocked automated browsers, so it is judged from its published work):

| Studio | What we take (discipline, not clothes) | What we refuse |
|---|---|---|
| Studio Freight | The work is the first screen; one line of type beside it | Their thumbnail wall |
| AREA 17 | One grotesk at monumental size, plain sentences, no ornament | Cycling client names, video hero |
| Locomotive | Weighted smooth scroll, type that fills the viewport, case pages that open from the work | Their playful cursor and loaders |
| Active Theory | WebGL only when it is the product | WebGL here at all |
| Awwwards SOTD | One signature interaction, executed perfectly | Effect collections |

## Colors

Strategy: **contextual / full palette.** The neutral world (wall, ink, floor, label) is restrained; colour commits at room scale. Each room wall owns 100% of its viewport, so colour is never an accent sprinkled on a neutral page.

- `wall` #ECEBE7: cool gallery white for the title wall, chronology, interactive room and information desk. Not cream.
- `ink` #16181B: all text on light walls (14.9:1 on wall). `ink-soft` #55585D for secondary text (6.0:1).
- `floor` #D3CFC7: the concrete strip under the title wall and rooms.
- `label` #F6F6F3: tombstone labels and frame mats.
- Room walls, one per project, all ≥ 4.8:1 with `wall-text-soft` (wall text at 80%, so it takes the room's tint) and ≥ 5.3:1 with `wall-text`:
  - Money Transfer Platform: `room-prussian` #1F3A5F
  - Property Snagging Tool: `room-oxide` #8A3B2A
  - Investigation AI (NDA): `room-slate` #4A4D52
  - Eldercare & Aid App: `room-verdigris` #335A4E
  - Football Simulation Game: `room-claret` #5A1F2E
  - Data Observability Platform (NDA): `room-graphite` #3B4048
  - Dine-in App with 3D & AI: `room-ochre` #6B4913
  - Launchpad Landing Page: `room-ultramarine` #2B3BA8
- One theme only: a daylit gallery. The scene is a hiring manager at a desk during working hours; rooms supply the dark moments.
- Text selection: ink on room colour of the current room; focus ring: 2px `ink` on light walls, 2px `wall-text` on rooms, 3px offset.

## Typography

One family: **Switzer** (Indian Type Foundry, variable 100–900 with italics), self-hosted woff2 under the ITF Free Font License. A neo-grotesk is what museum vinyl lettering is cut in; the identity comes from scale and setting, not from a novelty face.

- `display-wall`: the title wall below 1024px, where it spans the full width (21.5vw, so "Designed" fills the measure). `display-beside`: the same at 12.4vw from 1024px, where the title wall is 60% wide beside room 1. 600 weight, 0.84 leading, −0.055em tracking. Lines broken by hand ("Designed / and built.").
- `heading-wall`: section titles on walls (Interactive room, Chronology, Information desk).
- `room-number`: the big numeral in each room's corner. Tabular figures.
- `title`: work titles on labels at large size and case-study section heads.
- `lead`, `body`: case-study wall texts; measure 60–68ch.
- `label` (Tailwind `text-meta`): tombstone details and metadata, 14px. `ui` (15px): nav links and signs. `micro` (13px): the sign's second line only. Nothing functional below 13px.
- Utility names: `text-display`, `text-display-beside`, `text-heading`, `text-room`, `text-title`, `text-lead`, `text-body`, `text-ui`, `text-meta`, `text-micro`. Size tokens never share a name with a colour token (`wall`, `label` are colours).
- Scale contrast on the title wall: ~13:1 against body.
- Rules: sentence case everywhere; no all-caps tracked labels; no italic accent words; `text-wrap: balance` on headings, `pretty` on paragraphs; real dashes and quotes; tabular numerals for years and metrics.

## Layout

- **Grid:** 12 columns, gutter 24px, outer margin `clamp(20px, 3.9vw, 56px)`. Max content width 1600px; rooms are full-bleed.
- **Title wall (first viewport):** columns 1–7 carry the display lettering, intro and visit line, left-aligned. Columns 8–12 are room 1, bleeding off the right edge, with the first work hung and its label. Floor strip along the bottom.
- **Rooms:** each room is one viewport tall (`min-height: 100svh`). The work hangs off-centre (alternating sides room to room: right, left, right…), 52–60% of viewport width on desktop. The label sits beside the work at eye level, on the inner side. Room number in the outer bottom corner. Wall text (one-sentence summary) above the label.
- **NDA rooms:** an empty frame (1.5px outline, no image) at the same size, holding one label-paper notice: "Temporarily off view." and the reason ("Under NDA, still in progress."). Said once; the tombstone does not repeat it.
- **Interactive room:** light wall, heading "Please touch", four stations (tabs) with the live demos at full width.
- **Chronology:** a two-column wall: years in `room-number` style on the left, entries right; the portrait hangs small beside the heading.
- **Information desk:** email in `heading-wall` size as the primary action, form on the right, links below; colophon footer.
- **Case study (`/work/[slug]`):** the hero is the same framed work, now hung large on its room's wall (full width minus margins). Facts row as a long tombstone. Sections as wall texts (heading left 4 cols, text right 7 cols). Secondary screens hung in sequence. "Next room" at the end.
- **Breakpoints:** ≥1200 desktop as above; 768–1199 tablet: work 80% width, label below the work; <768 phone: everything single column, work full width minus margins, label under it, floor plan collapses into a "Rooms" sheet.
- More space above a heading than below it, always.

## Elevation & Depth

Physical, not decorative: depth only where a real gallery has it.

- Shadow tokens (CSS custom properties in `globals.css`): `--shadow-hung` `0 30px 50px -22px rgb(0 0 0 / .55), 0 2px 6px rgb(0 0 0 / .32)`; `--shadow-hung-lifted` on hover/focus, with a 4px lift; `--shadow-label` `0 1px 2px rgb(0 0 0 / .18)`; `--shadow-sign` for the wayfinding signs; `--shadow-floor` the inset edge of the concrete strip.
- Picture light: a soft warm radial (`rgb(255 240 214 / .2)` to transparent) that fades out inside its own box (no hard edges), on hung works in the rooms only; brightens on hover. Not used on case-study heroes.
- Room wall edge: an inset shadow where a room meets the white title wall.
- Nothing else casts shadows. No glass, no blur panels.

## Shapes

Gallery architecture is rectilinear: 0px radius on walls, frames, labels and cards. Buttons and inputs get a 2px hairline radius so they read as controls. The floor-plan nav is drawn from rectangles.

## Components

- **Floor plan (nav):** top-right on desktop, on a label-paper sign. Drawn as a plan: an entrance cell (32×24) then eight contiguous 24×24 rooms sharing 1.5px ink walls. Each room is tinted with its paint (22% into label paper); the current room fills with its full wall colour, the entrance fills with ink. The cells are a mouse shortcut (out of the tab order); keyboard users have the text links. Text links beside it: Work, Interactive room, Chronology, Contact, and "Catalogue (PDF)" for the resume. On phones: "Rooms" button opens a full-screen plan sheet.
- **Hung work:** framed screen (label-white mat, `frame` padding) with shadow and picture light. The whole frame is the link to the case study; "View the case" appears on the label on hover/focus.
- **Tombstone label:** title (600), year, medium (role and platform), client, result line (metric if stated). Paper-white card, ink text.
- **Room number:** large numeral plus the word "Room", outer bottom corner.
- **Station tabs (Lab):** numbered stations 1–4 (the numbering is real: it is a sequence of stations), underline indicator, arrow-key navigation, tabpanels.
- **Buttons:** `button-primary` (ink fill) for the single primary action per screen; `button-outline` otherwise. Press: scale 0.97.
- **Form fields:** labels above fields (no floating labels), 1px ink bottom border, 2px on focus, errors in plain words under the field.

## Motion

Motion tells the visitor where they are in the building. Nothing moves for decoration.

- **Easing:** `--ease-out: cubic-bezier(.16, 1, .3, 1)` (expo out) for entrances; `--ease-in-out: cubic-bezier(.87, 0, .13, 1)` for movement across the screen. No `ease`/`linear` except colour scrubs tied to scroll.
- **Load choreography (≤ 1.1s, plays once, never blocks):** 0ms structure visible; 80–520ms display lines rise from their masks (90ms stagger); 360ms intro and visit line fade up 8px; 520ms room 1's wall wipes in from the right (clip-path); 700ms the work drops into place 10px and the picture light warms; 900ms label slides out from the wall.
- **Room crossing (signature):** a GSAP ScrollTrigger per room scrubs the page canvas colour from the previous wall to the next across the threshold; the floor plan's current room updates. The work in each room hangs (10px drop + light) once when it reaches 60% of the viewport.
- **Walk up to a work (signature):** React `<ViewTransition name="work-{slug}" share="morph">` on the framed work and on the case hero; 520ms morph with `--ease-in-out`, a 2px mid-flight blur to hide interpolation. Back navigation reverses it.
- **Hover:** frame lifts 4px, shadow deepens, picture light brightens (200ms `--ease-out`). Links underline from the left. All hover motion behind `(hover: hover) and (pointer: fine)`.
- **Smooth scroll:** Lenis, lerp 0.1, native on touch devices.
- **Reduced motion:** no Lenis, no scrubs, no morph; rooms are flat colour sections; everything is visible at rest. Content never depends on animation to appear.
- **Native cursor.** No custom cursor, no text scramble, no magnetic buttons, no marquee.

## Do's and Don'ts

**Do**
- Hang the real screens large; let the work carry the room.
- Keep every label factual: title, year, role, client, result. Same order every room.
- Use the room colour for the whole wall, never as an accent.
- Show NDA work as an empty frame with an honest label.
- Keep one primary action per screen.

**Don't**
- Don't use gradients, glass panels, glows, grain, or icon tiles.
- Don't put all-caps tracked eyebrows above headings, italic accent words, or arrows appended to every link.
- Don't pun on museum vocabulary in body copy; the structure carries the metaphor, the copy stays plain.
- Don't animate on scroll anything except the wall colour and a work hanging once.
- Don't invent metrics, testimonials, process artifacts, or screens.
