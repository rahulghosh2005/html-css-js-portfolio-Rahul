# Rahul Ghosh — Portfolio

A white, archival portfolio for software, visual direction, and motion. Built with Next.js App Router, React, TypeScript, and Tailwind CSS. Profile content lives in `src/data/portfolio.ts` and project notes in `src/data/case-studies.ts`; original media lives in `public/media`.

## Editing portfolio content

| Content | Source |
| --- | --- |
| Contact links, project summaries used by search, visual archive entries, and experience | [src/data/portfolio.ts](src/data/portfolio.ts) |
| Work index and project detail pages | [src/data/case-studies.ts](src/data/case-studies.ts) |
| Images, video, and audio files | [public/media](public/media) |

When adding a searchable project, add its summary to `PROJECTS` and its detail entry to `CASE_STUDIES`. Keep the project's `id` equal to the case study's `slug`: search links to `/work/<id>`, while [the work route](src/app/work/[slug]/page.tsx) generates pages from case study slugs. For example, MUSE uses `muse` in both files. Keep titles, status, and descriptions consistent when updating an existing project. Image entries in `VISUAL_PLATES` also link to project notes using their `id`, so they need a matching case study.

Place new media in `public/media` and reference it with `asset("/media/filename.ext")`, following the existing data entries. The [asset helper](src/lib/asset.ts) adds the deployment base path; omit `public` from the URL. Give case study images descriptive `alt` text and a visible `caption`.

After editing, run the checks in “Verify a release” below and open the affected project from search, the work index, or the visual viewer to confirm that its route and media load.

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
npm run start -- --port 3000
```

Stop the development server before starting production on the same port. Check desktop and mobile layouts, both portfolio views, project links, search, the visual viewer, keyboard focus, and video playback. Image assets use Next.js optimization. The archival viewer has native video controls; the table includes a muted loop. Motion respects the reduced-motion preference.

## Prepare for Vercel

1. Review the content and media, then commit and push the project to your Git provider when ready. Generated output, dependencies, local environment files, and Vercel state are ignored.
2. Import that repository into Vercel. Select the **Next.js** preset with this directory as the project root. Use `npm ci` to install and `npm run build` to build; keep the preset output directory.
3. Set Node.js to 22.x. No API keys or backend services are required.
4. Optionally set `NEXT_PUBLIC_SITE_URL` to the real public origin, including `https://`, once assigned. This configures the metadata base without hardcoding a speculative domain. Set it separately for environments where appropriate, and rebuild after changing it.
5. Review the preview deployment, then assign the production domain and publish when ready.

GitHub is confirmed as `github.com/rahulghosh2005`. Yuunme links to its project archive until a preferred external brand URL is supplied. The supplied MNP title remains “Incoming” for Summer 2026; update the profile data when the final role wording is available.

Google fonts are fetched during the build, so the build environment needs network access. Use a normal Next.js deployment rather than static export to retain image optimization. This repository preparation does not itself deploy or publish anything.
