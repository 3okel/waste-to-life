# Waste to Life

A cleaned and restructured React + Vite version of the uploaded project, prepared for GitHub and easy publishing.

## What was cleaned

- Rebuilt the project into a standard `src/` structure
- Separated pages, layout, hooks, data, and reusable components
- Removed the Base44-specific authentication wrapper so the site is easier to publish as a static project
- Added a GitHub Pages workflow
- Added a simplified dependency list for a cleaner repo

## Stack

- React
- Vite
- React Router
- Tailwind CSS
- Framer Motion
- Lucide React
- Recharts

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Publish on GitHub Pages

1. Push the project to a GitHub repository.
2. In GitHub, open **Settings > Pages**.
3. Set **Build and deployment** to **GitHub Actions**.
4. Push to the `main` branch.
5. The included workflow in `.github/workflows/deploy.yml` will build and deploy the site.

## Notes

- `vite.config.js` uses `base: './'` so the project works more safely on GitHub Pages.
- The original uploaded file looked like a full project pasted into one text file, including pages, UI parts, config files, and data. This cleaned version keeps the project idea and main content, but restructures it into a normal publishable repository.
