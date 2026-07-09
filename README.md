# Aditya Verma — Portfolio (Next.js)

Full-stack portfolio site built with **Next.js 14 (App Router)**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**.

## Run it locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Build for production

```bash
npm run build
npm start
```

## Deploy on Vercel

1. Push this folder to a GitHub repo.
2. Import the repo at vercel.com/new.
3. Framework preset: **Next.js** (auto-detected). No env vars needed.
4. Deploy — this can replace your existing `portfolio-zeta-six-50` project, or be a new one.

## What's inside

- `app/` — App Router pages, layout, global styles
- `components/` — all sections (Hero, About, Experience, Skills, Projects, Contact) plus interactive pieces:
  - `StackVisual.tsx` — the exploded MERN + GenAI stack in the hero (click a layer to see what it does)
  - `CommandPalette.tsx` — press **⌘K / Ctrl+K** anywhere to jump to a section or open contact links
  - `ScrollProgress.tsx` — top progress bar tied to scroll position
  - `ProjectCard.tsx` — mouse-tracking 3D tilt on hover
  - `Projects.tsx` — filterable project grid (All / MERN / Frontend / GenAI)
  - `Contact.tsx` — validated contact form that opens a pre-filled email
- `lib/data.ts` — **all editable content lives here**: roles, experience, skills, projects, contact info. Change the text here rather than digging through components.

## Known placeholders to update

- Internship dates in `lib/data.ts` (`experience` array) — currently just labeled "INTERNSHIP"
- Project descriptions and live/code links in `lib/data.ts` (`projects` array) — written as best-effort placeholders
- The profile photo and LinkedIn handle currently reference "Aditya Verma" — update `contactInfo.linkedin` in `lib/data.ts` and swap the photo in `components/About.tsx`
