// Internal links go through u() so the site works both under a sub-path
// (GitHub Pages: /glossin-website/) and at the root of a custom domain.
const BASE = import.meta.env.BASE_URL.replace(/\/$/, "");

export function u(path: string): string {
  if (!path.startsWith("/")) return path;
  return `${BASE}${path}` || "/";
}

/** The current path without the base, for highlighting the current page. */
export function stripBase(pathname: string): string {
  const p = BASE && pathname.startsWith(BASE) ? pathname.slice(BASE.length) : pathname;
  return p.replace(/\/$/, "") || "/";
}
