/**
 * Routes added after the 33 historical routes in `compatibility.ts`. They use the same
 * locale prefixes, alternates and sitemap rules; each needs an entry in `sitemap.json`.
 */
export const editorialRoutes = [
  '/tactics/mirage/',
  '/tactics/inferno/',
  '/tactics/dust2/',
  '/setups/mirage/',
  '/tactics/ancient/',
  '/tactics/anubis/',
] as const;
