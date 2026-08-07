# Huynh Le Hoan — Portfolio

A personal developer portfolio built with **React 19 + Vite + Tailwind CSS v4 + Framer Motion**.

## Features

- Dark / Light mode toggle (persisted, respects system preference on first visit)
- English / Vietnamese language toggle (persisted)
- Typing animation in the hero, scroll-reveal animations, hover micro-interactions
- Projects grid with category filter (All / Fullstack / AI / QA / UX) + live search
- A dedicated **UX case study page** for StudySync (`/projects/studysync`), with
  screenshots pulled from the original research deck — personas, pain points,
  IA, wireframes, before/after usability-testing mockups, accessibility notes
- Skills grouped by category
- About section with quick facts
- Technical notes (blog) teaser section
- Contact form with client-side validation (name / email / subject / message) + a
  standalone email subscribe widget
- Fully responsive, keyboard-focus-visible, respects `prefers-reduced-motion`

## Getting started

```bash
npm install
npm run dev       # start local dev server (usually http://localhost:5173)
npm run build     # production build -> dist/
npm run preview   # preview the production build locally
```

## Project structure

```
src/
  components/       UI sections (Header, Hero, Skills, Projects, About, Blog, Contact, Footer)
  components/icons  Custom brand SVG icons (GitHub, LinkedIn — not bundled in lucide-react)
  context/          ThemeContext (dark/light) and LangContext (en/vi)
  data/content.js   All copy, projects, skills, and blog data — EDIT THIS FILE to update content
  hooks/            useTypewriter hook for the hero animation
public/
  cv/               Downloadable CV (swap Huynh_Le_Hoan_CV.pdf with your latest version)
```

## Things to customize before publishing

1. **CV file** — replace `public/cv/Huynh_Le_Hoan_CV.pdf` with the version you want visitors to download.
2. **Avatar photo** — the About section currently uses an "HLH" placeholder block
   (`src/components/About.jsx`). Swap it for a real photo when you have one.
3. **Project cover images** — project cards currently use a gradient + initials
   placeholder (`src/components/ProjectCard.jsx`, `gradients` map). Add real
   screenshots to `public/projects/` and reference them per project in
   `src/data/content.js` if you'd like.
4. **Live demo links** — several full-stack projects (MindCare, Cosmetics
   E-Commerce, ZaloForEdu) only have a source-code link for now. Add a `demo`
   URL to the project's `links` object in `src/data/content.js` once you have
   one deployed.
5. **Contact form backend** — the form currently simulates a submission
   (`src/components/Contact.jsx`, see the comment inside `handleSubmit`).
   Wire it up to a real endpoint (e.g. Formspree, a small Express/serverless
   function, EmailJS) when you're ready to receive real messages.

## Routing

This is a client-side routed SPA (`react-router-dom`). The home page lives at
`/`, and the StudySync case study lives at `/projects/studysync`. Static hosts
need a fallback so a direct visit or refresh on `/projects/studysync` doesn't
404 — this repo already includes:

- `public/_redirects` for Netlify
- `vercel.json` for Vercel

GitHub Pages needs an extra trick (a `404.html` that redirects to `index.html`)
since it doesn't support rewrites natively — see the `spa-github-pages` project
if you deploy there.

## Deploying

This is a static Vite build — it deploys as-is to Vercel, Netlify, GitHub
Pages, or Cloudflare Pages. Build command: `npm run build`, output directory: `dist`.
