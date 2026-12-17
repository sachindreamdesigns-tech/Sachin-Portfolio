# Sachin M, portfolio

The portfolio of Sachin M, product designer and frontend developer. DESIGN.md explains the visual system: four colour fields, one type family, and a pile of project prints in the hero.

## Run it locally

You need Node 20.19 or newer (Vite 7 requires it).

```bash
npm install
npm run dev        # http://localhost:5173
```

To check a production build:

```bash
npm run build      # writes frontend/dist
npm run preview    # serves it at http://localhost:4173
```

Before pushing:

```bash
npm run typecheck  # strict TypeScript, frontend and backend
npm run lint       # ESLint, including a 400-line limit per file
```

## Where things live

The repo has three parts. `shared/` holds the Zod schemas both sides use, so the form, the API and the GitHub data are checked against the same shapes.

| Path | What it holds |
| --- | --- |
| `frontend/src/content/` | All the copy: profile and portraits, projects, career, home sections. Edit text here. |
| `frontend/src/routes/` | TanStack Router file routes: Home, `/about`, `/projects`, `/projects/$slug`, `/lab`. Old URLs (`/work`, `/contact`, `/experience`) redirect in `__root.tsx`. |
| `frontend/src/features/` | One folder per page or section: home, about, projects, contact, services, lab. |
| `frontend/src/components/` | Pieces used across pages (Nav, Footer, Cursor, ThemeToggle, headings, tags), and `ui/` for the shadcn-style primitives built on Radix. |
| `frontend/src/lib/` | `cn`, shared class strings, GSAP setup and `useAppear` (the scroll-in reveal for anything marked `data-appear`). |
| `frontend/src/index.css` | Tailwind setup and every design token, light and dark. The only CSS file. |
| `frontend/public/` | Project screens (`work/`, WebP, 1600 px wide), photos, the CV and the favicon. |
| `backend/` | The contact handler and the Resend call. |
| `api/contact.ts` | The Vercel function; it re-exports `backend/contact.ts`. |
| `shared/schemas/` | Zod schemas for the contact request and response, and the GitHub repos list. |

## Add a project

1. Export the screens at 1600 px wide as WebP into `frontend/public/work/`.
2. Add an entry to `projects` in `frontend/src/content/projects.ts`, using `img(name, width, height, alt)` for each image. Write real alt text.
3. Add `featured: true` to show it as one of the four tiles under Selected work; the others appear when "View all projects" is opened. The case page is built automatically.

## Contact form

The form posts to `/api/contact`, which only runs on Vercel (or under `vercel dev`). Set these environment variables in the Vercel project:

- `RESEND_API_KEY`: an API key from resend.com
- `CONTACT_TO`: the address that receives messages

## Deploy

Push to the branch Vercel watches. `vercel.json` runs `npm run build`, serves `frontend/dist`, and rewrites every route to `index.html` so case study URLs work on refresh.
