// Prefixes files served from /public with the deploy sub-path (e.g. GitHub Pages
// project sites live at /<repo>/). Empty locally, so `npm run dev` is unchanged.
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function asset(path: string): string {
  return `${BASE_PATH}${path}`;
}
