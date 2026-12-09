# Rahul Ghosh — Portfolio

A white, archival portfolio for software, visual direction, and motion. Built with Next.js App Router, React, TypeScript, and Tailwind CSS. Profile content lives in `src/data/portfolio.ts` and project notes in `src/data/case-studies.ts`; original media lives in `public/media`.

## Local development

Use Node.js 22 LTS and npm.

```sh
npm ci
npm run dev -- --port 3000
```

Open http://localhost:3000. Search opens with Command/Ctrl + K. In search, type to filter, use Up/Down to select, and Enter to open. Engineering entries navigate to `/work/[id]`; visual entries open the media viewer. Tab reaches each link and control. Escape closes either dialog and returns focus. The viewer supports Left/Right navigation; native video controls retain their keyboard shortcuts.

## Verify a release

```sh
npm run typecheck
npm run build
python3 -m http.server 3000 --directory out
```

The build exports the site to `out/`; preview it with the Python 3 command above at http://localhost:3000. `npm run start` uses `next start`, which cannot serve this static export. Stop the development server before previewing on the same port. Leave `NEXT_PUBLIC_BASE_PATH` unset for this root-path preview. Check desktop and mobile layouts, both portfolio views, project links, search, the visual viewer, keyboard focus, and video playback. `next.config.ts` disables Next.js image optimization for static hosting; optimize source media before adding large assets. The archival viewer has native video controls; the table includes a muted loop. Motion respects the reduced-motion preference.

## GitHub Pages deployment

The repository uses a static export (`output: "export"` in [next.config.ts](next.config.ts)). The [deployment workflow](.github/workflows/deploy.yml) builds with Node.js 22 and npm, uploads `out/`, and deploys to GitHub Pages on pushes to `main` or a manual workflow run. Pull requests do not trigger this workflow.

The workflow supplies these build-time settings:

| Variable | Value | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_BASE_PATH` | `/html-css-js-portfolio-Rahul` | Serves routes and assets beneath the repository path on GitHub Pages. |
| `NEXT_PUBLIC_SITE_URL` | `https://rahulghosh2005.github.io/html-css-js-portfolio-Rahul` | Sets the absolute metadata base for sharing links. |

For a different static host, serve `out/` and set the base path and public URL to match that host before building. Rebuild after changing either value; the exported files contain the build-time paths.

No API keys or backend services are required. Google fonts are fetched during the build, so the build environment needs network access. Generated output, dependencies, and local environment files are ignored by Git.
