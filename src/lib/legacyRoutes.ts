/**
 * The old site had separate routes. Map them to sections of the single page so
 * existing links (/projects, /experience, /contact) keep working.
 */
const LEGACY: Record<string, string> = {
  "/projects": "#work",
  "/experience": "#experience",
  "/contact": "#contact",
};

export function resolveLegacyRoute() {
  const path = window.location.pathname.replace(/\/$/, "");
  const hash = LEGACY[path];
  if (hash) window.history.replaceState(null, "", `/${hash}`);
}
