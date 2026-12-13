# Rahul Ghosh — Portfolio

A white, archival portfolio for software, visual direction, and motion. Built with Next.js App Router, React, TypeScript, and Tailwind CSS. Profile content lives in `src/data/portfolio.ts` and project notes in `src/data/case-studies.ts`; original media lives in `public/media`.

## Local development

Use Node.js 22 LTS and npm.

```sh
npm ci
npm run dev -- --port 3000
```

Open http://localhost:3000. Search opens with Command/Ctrl + K. In search, type to filter, use Up/Down to select, and Enter to open. Engineering entries navigate to `/work/[id]`; visual entries open the media viewer. Tab reaches each link and control. Escape closes either dialog and returns focus. The viewer supports Left/Right navigation; native video controls retain their keyboard shortcuts.

## Try the camera demo

The **AI Powered Blob Tracker** requests webcam access when you choose **Connect Camera to Open**. Use `http://localhost:3000` for local development or an HTTPS deployment; an ordinary HTTP address on your local network may not expose the browser camera API. Allow camera access when prompted. The demo requests video only (`audio: false`). Choose **Close Camera** to stop its camera tracks.

Hand, face, and object identifiers load on demand from `cdn.jsdelivr.net` and `storage.googleapis.com`, so recognition needs network access even when the site runs locally. Once loaded, try holding your hands in frame or showing a double peace sign for the particle effect.

If the demo does not work:

- **“No camera API detected in this browser.”** Check that you are using localhost or HTTPS and a browser with webcam support.
- **“Camera access was declined or no camera was found on this device.”** Check the site's camera permission, the operating system's browser camera permission, and whether a camera is available; then try connecting again.
- **Live video without identifiers:** Check whether model downloads from the two hosts above are blocked or failing. The models request GPU acceleration, so also check browser graphics support. After resolving the issue, reload the page and reconnect. The “IDENTIFIERS ACTIVE” status alone does not guarantee every model loaded successfully.

These behaviors are implemented in [TouchDesignerLab.tsx](src/components/TouchDesignerLab.tsx).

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
