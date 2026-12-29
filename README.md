# Huynh Le Hoan, portfolio

Personal portfolio built with React 19, Vite and Tailwind CSS v4. English and Vietnamese, light and dark.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # output in dist/
npm run lint
```

## Where to edit

- `src/data/content.js`: text, projects, experience, skills
- `src/data/*CaseStudy.js`: case studies
- `public/projects/`: project images
- `public/cv/Huynh_Le_Hoan_CV.pdf`: the CV visitors download (keep the file name)
- `src/index.css`: colors and fonts

A project with `featured: true` gets a large panel. Leave a link key out when there is no public link.

## Contact form

1. Create a form at formspree.io and copy the ID at the end of its URL.
2. Add `VITE_FORMSPREE_ID` to the environment variables of the host (or `.env.local` when developing).
3. Deploy again.

Without the ID, the form opens the visitor's email app with the message filled in.

## Test this page

The panel in the hero runs the checks in `src/lib/checks.js` against the live page: matching translations,
email validation, images, alt text, contrast, overflow and the CV file. A failing check shows as failed.
