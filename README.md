# paulbarbaste.com

Personal site of Paul Barbaste. Astro (static output) with React islands, Tailwind CSS and components from [React Bits](https://reactbits.dev).

- English at `/`, French at `/fr/`, one page per project under `/projects/<slug>/`.
- All text lives in `src/data/content.ts`.
- Deployed to GitHub Pages by `.github/workflows/deploy.yml` on every push to `main`.

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs dist/
```
