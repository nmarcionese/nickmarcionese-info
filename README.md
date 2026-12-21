# Nick Marcionese — Personal Portfolio

Rebuilt with **Vite**, **React**, **TypeScript**, and **Tailwind CSS v4**, configured for **Firebase Hosting**.

## Quick Start

```bash
npm install
npm run dev
```

## Updating Content

All portfolio copy, systems, skills, work history, and blog / field notes live in two typed files:

- `src/data/portfolio.ts` — edit profile info, bio, metrics, agentic systems, skills, and experience timeline.
- `src/data/blog.ts` — add or update Field Notes and your work-PC Orchestrator / Rig Dispatch / Workflow upgrade log.
- `public/NickMarcionese_Resume.pdf` — replace this file to update the downloadable resume PDF.

## Build & Deploy (Firebase Hosting)

```bash
npm run build
firebase deploy
```

`firebase.json` is configured to serve the production output from `dist/`.
