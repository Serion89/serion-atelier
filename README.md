# The Compiler's Atelier

Live: https://serion-atelier.pages.dev

Personal site of Sahil Bhatt (Serion89): Salivo, its self-hosted compiler, the Kiln backend and the tools around them.

- A full-screen entrance with staged type and gentle scroll motion.
- Seven works with discipline filters and accent-insensitive search.
- A skills section where each skill links to the works that use it.
- A pinned scroll section that walks the seven compiler passes, counters and benchmark bars from BENCHMARKS.md.
- A work viewer (native `<dialog>`) with zoom buttons, wheel zoom, pointer panning and keyboard control (arrows pan, `+` / `-` zoom, `0` resets).
- A three-stage bootstrap table (C1, C2, C3) with arrow-key tabs.
- A light study: move a lamp over code to read margin notes, by pointer, touch or slider.
- Optional ambient hum synthesized with Web Audio. Off until you turn it on.
- Mobile menu, focus kept inside dialogs, Escape closes them, reduced motion respected.

Stack: React 19, TypeScript, Vite, Tailwind CSS v4, Motion. Fonts are bundled from Fontsource. There is no backend and no runtime request to another site.

## Run

```sh
npm install
npm run dev       # dev server
npm run build     # type check, then build to dist/
npm run preview   # serve dist/
```

## Edit the content

Works live in `src/data.ts`. Each work's drawing is an SVG motif in `src/components/Plate.tsx`, keyed by the work's `id`.

## Deploy

Live at https://serion-atelier.pages.dev (Cloudflare Pages).

```sh
npm run build
npx wrangler pages deploy dist --project-name serion-atelier --branch main
```
