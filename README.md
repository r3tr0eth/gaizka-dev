# gaizka/dev

Personal brand site for Gaizka Jimenez — Senior Mobile & AI Engineer based in Bangkok.

Built from a Claude Design handoff. Static site, no build step.

## Structure

- `index.html` — main landing page
- `Blog.html` — field notes / writing
- `styles/` — design tokens + site + blog styles
- `src/` — content data + JSX sources (components, app roots)
- `dist/` — compiled JS (checked in; regenerate with `npm run build`)

React loads from jsDelivr CDN. JSX is precompiled at build time with esbuild — no in-browser Babel.

## Local

```bash
npm install
npm run build
npm start        # http://localhost:8000
```

## Deploy

Auto-deployed on Vercel from `main`.
