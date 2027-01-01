# Mohamed Sallam portfolio

Next.js (App Router), GSAP + ScrollTrigger, Lenis, three.js, Framer Motion, Matter.js.

    npm install
    npm run dev        # http://localhost:3000
    npm run build      # production build, ready for Vercel
    npm run preview    # static copy in ./preview, for sharing only

## Add a project

1. Save three WebP files in `public/projects/`: the full-page screenshot up to 1440px wide, a `-strip` cropped to the top 1:3 at 900x2700, and a `-tex` of the same crop at 512x1536 for phones.
2. Add an entry to `src/data/projects.json`.

| Field | Meaning |
|---|---|
| `featured` | `true` shows it in the scrolling section on the home page. Every project shows on `/work`. |
| `featuredOrder` | Position among the featured projects, or `null` |
| `type` | Say what it sells or does, such as "Online supplements store". The site adds "on Salla" from `platform`. |
| `order` | Position, lowest first |
| `colors` | Background and text used when the project is on screen |
| `link` | `{ "url": null, "show": false }`. The link appears only when both are set. |

Personal details, experience and tools are in `src/data/profile.ts`.

## Colours

**To change a colour, edit `:root` in `src/app/colors.css`.** Everything else reads those six variables. The only exception is the tab icon, `src/app/icon.svg`.

The "Start a project" sentence and its answers live in `brief` in `src/data/profile.ts`.

`src/lib/theme.ts` holds five complete looks: `gold` (active, black and the accent from `colors.css`, now orange `#f97300`; the earlier yellow was `#ffbe0b`), `slate` (slate grey and yellow), `red` (black and red), `glass` (dark with blue, teal and amber) and `sun` (the original yellow and blue). Change `ACTIVE` in that file to switch, or set `NEXT_PUBLIC_SKIN`.

## Planned: /create-project

Not built yet. Pages read projects only through `src/lib/projects.ts`, and the `Project` type there lists every field the form needs (title, featured, summary, link or no link, and so on). To add the page, move the data to a database, change the functions in that file, and protect the route with a username and password checked on the server. Writing to the JSON file will not work on Vercel, because its file system is read-only.

## Page transition

`src/components/Shell.tsx` covers the page from the bottom, changes the route, then lifts. It does the job of Barba.js, which cannot be used here because it replaces DOM that React controls.
