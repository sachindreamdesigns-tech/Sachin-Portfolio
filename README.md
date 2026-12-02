# Sachin M — The Exhibition

Portfolio V3. The work is shown as a retrospective: each project hangs in its own painted room, with a museum label, and clicking a work walks up to it (a shared-element view transition into the case study).

Built with Next.js 16 (App Router, Cache Components), TypeScript, Tailwind CSS 4, GSAP with ScrollTrigger, and Lenis. The design system and its reasoning are in [DESIGN.md](DESIGN.md); product facts and constraints are in [PRODUCT.md](PRODUCT.md).

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Edit the content

Everything a visitor reads lives in [`src/content/site.ts`](src/content/site.ts): profile, the eight projects (each with its room's wall colour), the chronology, skills and certifications. Project screens live in `public/work/` as WebP; add `width`, `height` and `alt` for each one in `site.ts`.

## Contact form

`POST /api/contact` sends messages through Resend. In Vercel → Project → Settings → Environment Variables, set:

- `RESEND_API_KEY` (required)
- `CONTACT_TO` (optional; defaults to the address in `src/app/api/contact/route.ts`)

## Old links

V2 URLs redirect: `/projects/<slug>` → `/work/<slug>`, and `/about`, `/experience`, `/lab`, `/contact`, `/builder` land on the matching part of the home page (see `next.config.ts`).

## Type

Set in Switzer by the Indian Type Foundry (Fontshare, ITF Free Font License), self-hosted from `src/app/fonts/`.
