// The only files that still need a person before an SEO PR is published.
const guard =
  /^(?:(?:\.github|scripts)\/|tests\/unit\/seo-)|^(?:package(?:-lock)?\.json|astro\.config\.mjs|tsconfig\.json|playwright\.config\.ts|AGENTS\.md|CLAUDE\.md|docs\/seo-publication\.md|\.[^/]+)$/;
const domain = /^(?:public\/)?(?:CNAME|app-ads\.txt|robots\.txt)$/;
const legal =
  /^src\/(?:content\/legal\/|pages\/(?:privacy|terms)|layouts\/LegalLayout)/;

export const isProtected = (path) =>
  guard.test(path) || domain.test(path) || legal.test(path);
