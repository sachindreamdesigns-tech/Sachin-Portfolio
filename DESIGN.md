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
A 1120px column. Home: hero (name, "Product" and "Designer" either side of the photo card), what I can do (accordion), about me (stats, contact, socials), featured projects (stacking cards), clients and results, FAQ, from the lab, let's work together (photo and form), accent footer. Cards and images have a 20px radius; buttons and fields are pills.

## Motion
GSAP and ScrollTrigger (`src/anim.js`); everything is skipped under reduced motion.
- Load: the photo card swings up flat, the words either side fade in, the "Hi" badge pops.
- The photo card stays on screen through the hero, "What I can do" and "About me": it slides right and turns over to a work screenshot, then turns back, tilted (scrubbed to scroll, wide screens only).
- The "Hi" badge turns over to a waving hand and back, on a loop.
- Nav: a floating pill that folds into an "Available for work" badge when scrolling down and opens again when scrolling up, on hover, or from the keyboard. Link text rolls up to a second copy on hover.
- Featured projects stack: each card sticks below the nav and shrinks to 80% as the next slides over it.
- Stats and results count up from zero once, when they come into view. The numbers are real.
- Sections rise and fade in as they arrive (`data-appear`, opacity only so they stay focusable).
- Accordion rows open with a height transition; the open row turns accent and its chevron flips.
- Cursor: a small accent dot trails the pointer and grows into a "view" button over project cards (mouse only).

## Content rules
No invented clients, quotes, numbers or logos. Where the template has client testimonials, the site shows real clients and measured results; where it has blog posts, it shows the lab demos. Education (Don Bosco, Designerrs) is listed under Education, never Experience.
