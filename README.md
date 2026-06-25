# AdeoSpace

A self-hosted, Base44-free rebuild of the AdeoSpace consultancy site — a single-page
React app (Vite + Tailwind + Framer Motion). All content, imagery, animations, and the
four-phase / case-study / team interactions are reproduced from the original.

## Stack

- **Vite** + **React 18**
- **Tailwind CSS** (dark teal theme, Fraunces + Inter fonts)
- **Framer Motion** (scroll reveals, count-ups, 3D tilt cards, the expanding case-study panel)
- **lucide-react** icons

No Base44 SDK, no Base44 tracking/badge, no external auth — everything runs locally.

## Getting started

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build → dist/
npm run preview  # preview the production build
```

## Project structure

```
public/images/          all site imagery (downloaded locally)
src/
  data.js               all copy + content arrays in one place
  App.jsx               page composition (section order + wave dividers)
  index.css             theme tokens, fonts, marquee/shimmer keyframes
  components/           one file per section (Hero, Services, CaseStudies, Team, …)
  lib/
    useReveal.js        scroll-into-view hook + smooth-scroll helper
    submitContact.js    contact-form handler (Base44 replacement)
```

## Contact form

The original form wrote to Base44's `ContactSubmission` database. That dependency is
removed. The "Start a Conversation" form now POSTs to the clouvie-backend endpoint
(`https://backend.clouvie.com/api/adeospace/contact`, Laravel + Resend), which emails the
submission to **hello@adeospace.co.uk** and sends the visitor an auto-reply. A copy is
also kept in `localStorage` so nothing is ever silently lost. To point the form at a
different backend, copy `.env.example` to `.env` and set `VITE_CONTACT_ENDPOINT`.

## Notes

- The original Base44 app gated the site behind a login screen, but the published `/`
  route rendered this full landing page — which is what this rebuild reproduces.
- Images are served from `public/images`. To use a CDN instead, change the `img()` helper
  in `src/data.js`.
