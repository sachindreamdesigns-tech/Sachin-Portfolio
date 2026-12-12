# Design

The layout, type and motion are modelled on a portfolio template the owner chose; the content is all Sachin's own. No template code, images or text are used.

## Type
- Display: Antonio (variable), bold, uppercase. Page titles 120px, section titles 60px, list and accordion rows 26–32px.
- Text: Inter (variable), light (300), 18px for lead paragraphs, 14–16px elsewhere.

## Colour
- Light: white page, #f4f4f4 cards and fields, #303030 text.
- Dark (the switch at the bottom of the screen, remembered per visitor): #141414 page, #1f1f1f cards, #ececec text.
- Accent #5e67e6: numbers, open accordion rows, tags, outline buttons, the "Hi" badge and the footer.

## Layout
A 1120px column. Home: hero (name, "Product" and "Designer" either side of the photo card), what I can do (accordion), about me (stats, contact, socials), featured work (folder cards, below), clients and results, FAQ, from the lab, let's work together (photo and form), accent footer. Cards and images have a 20px radius; buttons and fields are pills.

## Motion
GSAP and ScrollTrigger (`src/anim.js`); everything is skipped under reduced motion.
- Load: the photo card swings up flat, the words either side fade in, the "Hi" badge pops.
- The photo card stays on screen through the hero, "What I can do" and "About me": it slides right and turns over to a work screenshot, then turns back, tilted (scrubbed to scroll, wide screens only).
- The "Hi" badge turns over to a waving hand and back, on a loop.
- Nav: a floating pill that folds into an "Available for work" badge when scrolling down and opens again when scrolling up, on hover, or from the keyboard. Link text rolls up to a second copy on hover.
- Featured work (home): a deck of six folder cards on a bright blue band. Each card sticks below the nav and the next slides over it; every card's tab lands in its own slot of a dashed tab row, so the row fills as you scroll, and the covered card dims. Pictures sit tilted ±2.4° and straighten on hover; a round badge's ring of text turns slowly. This section has its own palette (blue #2b36f2, lime, orange, cream, navy, lilac) and type (Bricolage Grotesque, Instrument Serif italic for the last word of each title, DM Mono for labels), modelled on a second template the owner chose.
- The Projects page keeps stacking cards that shrink to 80% as the next slides over.
- Outline buttons: an accent dot just outside the bottom-left corner swells to fill the button and the text turns white. The nav's Contact pill fills the same way from its bottom edge.
- Nav links roll up, with a slight 3D turn, to an accent-coloured copy.
- Stats and results count up from zero once, when they come into view. The numbers are real.
- Sections rise and fade in as they arrive (`data-appear`, opacity only so they stay focusable).
- Accordion rows open with a height transition; the open row turns accent and its chevron flips.
- Cursor: a small accent dot trails the pointer, grows into a "view" button over project and lab cards, and blends (colour-burn) over outline buttons (mouse only).

## Content rules
No invented clients, quotes, numbers or logos. Where the template has client testimonials, the site shows real clients and measured results; where it has blog posts, it shows the lab demos. Education (Don Bosco, Designerrs) is listed under Education, never Experience.
