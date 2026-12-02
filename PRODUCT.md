# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Next.js (App Router) + TypeScript + Tailwind CSS, GSAP with ScrollTrigger for scroll choreography, Motion for component interactions. Deployed on Vercel. Built on branch `V3.0`, cut from `V2.0`; `V2.0` stays intact. (User's brief, 2026-12-02.)

## Users

Primary: design leads, heads of product and recruiters hiring a product designer who also ships frontend code, for roles in the UAE, the Netherlands, Luxembourg, or remote. They arrive from a resume, LinkedIn or a referral, usually on a laptop between other tasks, and decide in minutes whether to shortlist. Their job: judge craft, judge the thinking behind it, confirm the design-to-code claim, and find a way to get in touch.

## Product Purpose

A personal portfolio for Sachin M that gets him shortlisted. Success: a hiring manager understands within one screen who he is and what he does, sees real work within seconds, reads at least one case study, and contacts him or downloads the resume.

## Positioning

A product designer who builds his own designs in React, with five years in regulated domains (pharma under GAMP 5 / CSV / ALCOA+, fintech, enterprise). The site itself is the proof of the design-to-code claim: its craft and its live demos are evidence a design-only portfolio cannot offer.

## Operating Context

Visitors compare several candidates in one sitting, often with the resume PDF open alongside. Many skim on desktop; some open the link on a phone from LinkedIn. Case studies are read selectively. The contact path is email, the contact form (Vercel function + Resend), LinkedIn, or the resume download.

## Capabilities and Constraints

- Content source of truth: `src/data.js` (profile, experience, education, certifications, 8 projects).
- Two projects are under NDA with no screens (Investigation AI, Data Observability Platform); they must never show invented screens.
- Contact form posts to a Vercel serverless function using Resend; env vars `RESEND_API_KEY`, `CONTACT_TO`.
- Old URLs (`/work/<slug>`, `/about`, `/projects`, `/contact`, `/lab`, `/builder`) must keep landing somewhere sensible.
- Light and dark themes exist today; whether both survive is a design decision, not a constraint.
- Must respect `prefers-reduced-motion` and work by keyboard.

## Brand Commitments

- The Lab live demos stay: design token playground, UX made visible, the "no silent edits" audit-trail demo, and live GitHub repos. (User confirmed.)
- Name and voice: Sachin M; plain, first-person, specific. No invented praise.
- The S monogram, the Kanasu bench illustration and the kintsugi story are open to replacement. (User confirmed.)

## Evidence on Hand

- Copy and facts: `src/data.js`; resume `public/Sachin_Resume.pdf`.
- Portrait: `public/about/sachin.webp`. Illustrations: `public/kanasu/`, `public/doodles/`.
- Project screens: 11 images in `public/work/` covering 6 projects; NDA projects have none.
- Metrics stated by Sachin: +35% task completion (Money Transfer Platform), +40% user engagement (Property Snagging Tool), led 6 designers and cut design inconsistencies by 50% (Cognizant).
- Absent, must not be fabricated: testimonials, client logos, case-study process artifacts beyond the screens above, and how the metrics were measured.

## Product Principles

1. Work first: real projects must be reachable within seconds, not after a show.
2. Prove, don't claim: the design-to-code claim is demonstrated by the site's own build and the Lab, not asserted.
3. Regulated-domain rigour is the differentiator; let it show in precision, not in costume.
4. Every flourish must survive a hiring manager in a hurry: motion and craft never stand between the visitor and the work.

## Accessibility & Inclusion

WCAG 2.2 AA contrast, full keyboard access, visible focus, reduced-motion parity (all content reachable with motion off), readable on a phone.
