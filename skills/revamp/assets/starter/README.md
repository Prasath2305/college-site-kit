# College website concept

A static Next.js site for Vercel. No database and no environment variables.

```bash
npm install
npm run dev      # http://localhost:3000
```

- Facts, courses, fees and contact details: `src/data/site.ts`
- Colours: the first lines of `src/app/globals.css`
- Where each fact came from: `docs/facts.md`
- Rules for changes: `CLAUDE.md`

Before publishing a change: `npm run check`, `npm run build`, `npm run shots`, then look at the pictures in `shots/`. Pushing to `main` publishes it.

The site is hidden from search engines and says it is a concept while `concept` is `true` in `src/data/site.ts`.
