/**
 * Prefix an internal path with the site's base path, so links work both at the
 * domain root and under a subpath such as GitHub Pages' /city-action-lab/.
 */
export function url(path: string) {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}${path}` || '/';
}
