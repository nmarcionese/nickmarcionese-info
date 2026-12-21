# Nick Marcionese — Personal Portfolio

Rebuilt with **Vite**, **React**, **TypeScript**, and **Tailwind CSS v4**, configured for **Firebase Hosting**.

## Quick Start

```bash
npm install
npm run dev
```

## Updating Content

All portfolio copy, availability status, skills, work history, and projects live in a single typed file:

- `src/data/portfolio.ts` — edit profile info, bio, metrics, skills, experience timeline, and projects.
- `public/NickMarcionese_Resume.pdf` — replace this file to update the downloadable resume PDF.

## Build & Deploy (Firebase Hosting)

```bash
npm run build
firebase deploy
```

`firebase.json` is configured to serve the production output from `dist/`.
