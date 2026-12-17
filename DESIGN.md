# Design

The layout, type and motion are modelled on a portfolio template the owner chose; the content is all Sachin's own. No template code, images or text are used.

## Type
Modelled on the type of arvonix.framer.website, chosen by the owner.
- Display and text: Host Grotesk (variable). Headings 500, uppercase, -0.05em, line-height 0.95–1: page titles 120px, section titles 60px; the hero words 600 at up to 80px so "DESIGNER" fits beside the card. Uppercase rows (accordion, career rows, buttons) 500 at -0.02em. Body 400 at -0.01em, 18px for lead paragraphs, 14–16px elsewhere.
- Labels: Geist Mono (variable) 500, 12px, uppercase, +0.04em: nav, contact pill, tags, stat and contact labels, dates, service numbers, process stops, footer labels.
- The featured work band keeps its own type (see Motion).

## Colour
- Light: white page, #f4f4f4 cards and fields, #303030 text.
- Dark (the switch at the bottom of the screen, remembered per visitor): #141414 page, #1f1f1f cards, #ececec text.
- Accent #5e67e6: numbers, open accordion rows, tags, outline buttons, the "Hi" badge and the footer.

## Layout
A 1120px column. Home: hero (name, "Product" and "Designer" either side of the photo card), what I can do (accordion), about me (stats, contact, socials; sized to its content), where I've worked (an ink band: the career drawn to scale on a time ruler, then one column per company, oldest first like the ruler), featured work (folder cards, below), clients and results, how a project runs, FAQ (replaced by kind words once there are real quotes), toolbox, from the lab, let's work together (photo and form), accent footer. About page: heading and intro on the left, the section's list on the right (`side` in `frontend/src/lib/classes.ts`); home keeps the right-hand column free for the card. "My journey in design" on the About page repeats the ruler, then lists every role newest first with its points and the projects as tags. The ruler reads its dates from each job's `period` in `frontend/src/content/career.ts`, so it grows on its own; keep periods written as "Aug 2021 – Dec 2023" or "Dec 2025 – now". Cards and images have a 20px radius; buttons and fields are pills. The hero card, the About page photo and the contact photo each take a different portrait from `portraits` in `frontend/src/content/profile.ts`, shuffled per visit (`frontend/src/content/portraits.ts`); the nav avatar keeps `profile.photo`.

## Icons
Phosphor, regular weight (`react-icons/pi`), for every interface and social icon; bold only for the ↗ arrows on the cursor and project cards, which sit on small filled circles. Tool logos on the About page are Simple Icons (`react-icons/si`) in the text colour; Spline has no Simple Icons mark, so it uses Phosphor's cube. The "Hi" badge hand is Font Awesome's open hand (`react-icons/fa6`), because Phosphor's hands hide the thumb and show four digits. No hand-drawn icon SVGs.

## Motion
GSAP and ScrollTrigger (`frontend/src/lib/motion.ts`); everything is skipped under reduced motion.
- Load: the photo card swings up flat, the words either side fade in, the "Hi" badge pops.
- The photo card stays on screen through the hero, "What I can do" and "About me": it slides right and turns over to a photo of my work-from-home desk (`public/about/desk.webp`), then turns back, tilted (scrubbed to scroll, wide screens only).
- The "Hi" badge turns over to a waving hand and back, on a loop.
- Nav: a floating pill that folds into an "Available for work" badge when scrolling down and opens again when scrolling up, on hover, or from the keyboard. Link text rolls up to a second copy on hover.
- Featured work (home): a deck of six folder cards on a bright blue band. Each card sticks below the nav and the next slides over it; every card's tab lands in its own slot of a dashed tab row, so the row fills as you scroll, and the covered card dims. Pictures sit tilted ±2.4° and straighten on hover; a round badge's ring of text turns slowly. This section has its own palette (blue #2b36f2, lime, orange, cream, navy, lilac) and type (Bricolage Grotesque, Instrument Serif italic for the last word of each title, DM Mono for labels), modelled on a second template the owner chose.
- The Projects page keeps stacking cards that shrink to 80% as the next slides over.
- Outline buttons: an accent dot just outside the bottom-left corner swells to fill the button and the text turns white. The nav's Contact pill fills the same way from its bottom edge.
- Nav links roll up, with a slight 3D turn, to an accent-coloured copy.
- Stats and results count up from zero once, when they come into view. The numbers are real.
- Sections rise and fade in as they arrive (`data-appear`, opacity only so they stay focusable).
- What I can do (home): all four services open, written in by scroll: each title fills from faint to full colour, its rule draws across, the skills slide in as chips, and the row in the reading line gets an accent number. The About page keeps the accordion.
- Accordion rows open with a height transition; the open row turns accent and its chevron flips.
- How a project runs: a dashed wavy line through five stops, filled in accent up to the "Me" dot. Drag the dot along the line (it snaps to the nearest stop), click a stop, or use the arrow keys; the panel below swaps with a short rise and fade. Modelled on a third template the owner chose (the process section of tidy-nectarine).
- Kind words: quote pins shaped like comment bubbles over a photo of me at the office (`public/about/team.webp`), placed so no pin or card covers my face; one card open at a time, the first open to start. Shows only when `kindWords` in `frontend/src/content/home.ts` has real quotes; until then the FAQ sits in its place.
- Time ruler: the career bars draw out from the left, one after another, when the ruler scrolls into view.
- Toolbox: skills as bubbles on an accent band. They fall in when the band comes into view, bump and roll, and can be picked up and thrown (own small physics loop in `frontend/src/features/home/toolbox-physics.ts`; sleeps when settled or off screen). Reduced motion lays them out already settled and still.
- Cursor: a small accent dot trails the pointer, grows into a "view" button over project and lab cards, and blends (colour-burn) over outline buttons (mouse only).

## Code
- Tailwind only. Every token lives in `frontend/src/index.css`: `@theme static` for colours, fonts, sizes, radii, easing and spacing; `:root` and `[data-theme=dark]` for the light and dark roles (`bg`, `surface`, `text`, `muted`, `line`, `border`). It is the one CSS file; components use utility classes.
- Breakpoints are max-width variants named after the width they stop at: `to-999:`, `to-899:` … `to-380:`.
- Repeated class strings (`wrap`, `block`, `monoLabel`, `side`) sit in `frontend/src/lib/classes.ts`. Join classes with `cn`, which knows the custom theme keys, so a later class wins over an earlier one.

## Content rules
No invented clients, quotes, numbers or logos. Where the template has client testimonials, the site shows real clients and measured results; where it has blog posts, it shows the lab demos. Education (Don Bosco, Designerrs) is listed under Education, never Experience. Testimonials are the person's own words, edited for spelling and grammar only; the playful line above each one is the site's voice and sits outside the quotation marks.
