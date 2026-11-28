# henrynn.github.io

Source of [henrynn.github.io](https://henrynn.github.io): writing and project index for AI agents, voice and vision on Azure.

- Built with [Astro](https://astro.build), deployed to GitHub Pages by `.github/workflows/deploy.yml` on every push to `main`.
- Posts live in `src/content/writing/` as Markdown. Required front matter: `title`, `summary`, `date`, `lang` (`zh` or `en`), `topic`.
- Topic hubs and selected work are edited in `src/data/site.ts`.

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs to dist/
```
