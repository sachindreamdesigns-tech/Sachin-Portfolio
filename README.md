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
npm run build
npm run preview    # serves dist/ at http://localhost:4173
```

## Where things live

| Path | What it holds |
| --- | --- |
| `src/data.js` | All the copy: profile, projects, experience, services, FAQ, tech stack. Edit text here. |
| `src/components/` | One file per section (Stage: hero, services and about me around the flip card; Featured; Results; Faq; LabTeaser; Contact) plus Nav, Footer, Cursor, ThemeToggle, ui.jsx (RollText, Count, Accordion, HiBubble, icons), the Lab page and the X-ray. |
| `src/lab/` | The four working demos on the Lab page, and `lab.css` for their styles. |
| `src/pages/` | Home, About (`/about`), Projects (`/projects`) and the case study page (`/projects/:slug`). The Lab is at `/lab`. |
| `src/router.jsx` | A small router built on the History API, with view transitions where the browser supports them. |
| `src/styles.css` | Every style, with design tokens (light and dark) at the top. |
| `src/anim.js` | GSAP setup and `useAppear`, the scroll-in reveal for anything marked `data-appear`. |
| `public/work/` | Project screens as WebP, 1600 px wide. |
| `public/fonts/` | Self-hosted Archivo and B612 Mono. |
| `api/contact.js` | Vercel function that sends the contact form through Resend. |

## Add a project

1. Export the screens at 1600 px wide as WebP into `public/work/`.
2. Add an entry to `projects` in `src/data.js`, using `img(name, width, height, alt)` for each image. Write real alt text.
3. Add `featured: true` to show it as one of the four tiles under Selected work; the others appear when "View all projects" is opened. The case page is built automatically.

## Contact form

The form posts to `/api/contact`, which only runs on Vercel (or under `vercel dev`). Set these environment variables in the Vercel project:

- `RESEND_API_KEY`: an API key from resend.com
- `CONTACT_TO`: the address that receives messages

## Deploy

Push to the branch Vercel watches. `vercel.json` rewrites every route to `index.html` so case study URLs work on refresh.
