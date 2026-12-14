# Rahul Ghosh — Portfolio

A white, archival portfolio for software, visual direction, and motion. Built with Next.js App Router, React, TypeScript, and Tailwind CSS. Profile content lives in `src/data/portfolio.ts` and project notes in `src/data/case-studies.ts`; original media lives in `public/media`.

## Local development

Use Node.js 22 LTS and npm.

```sh
npm ci
npm run dev -- --port 3000
```

Open http://localhost:3000. Search opens with Command/Ctrl + K. In search, type to filter, use Up/Down to select, and Enter to open. Engineering entries navigate to `/work/[id]`; visual entries open the media viewer. Tab reaches each link and control. Escape closes either dialog and returns focus. The viewer supports Left/Right navigation; native video controls retain their keyboard shortcuts.

## Try both colour modes

The homepage header offers **professional slop mode** (the default white palette) and **rahul slop mode** (bright colour blocks). Click either button, or Tab to it and press Enter or Space. The buttons expose their selected state through `aria-pressed` in the **Site colour mode** group. The choice is held in component state and resets to professional mode on a full page reload; it does not follow the operating system's light/dark preference.

When reviewing colour or typography changes, check both modes on desktop and mobile. Confirm that text, links, keyboard focus indicators, and selected project tabs remain distinguishable against their backgrounds. Switch back to professional mode and reload to check the default palette.

The controls live in [ColorModeToggle.tsx](src/components/ColorModeToggle.tsx), and the palette overrides use `html[data-color-mode="rahul-slop"]` in [globals.css](src/app/globals.css).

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
