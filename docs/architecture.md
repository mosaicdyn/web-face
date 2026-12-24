# Static website architecture

## Decision

The 2026-11-29 refactor adopts Astro **7.4.13**, TypeScript **5.9.3**, Node **22.23.4**, npm and ordinary CSS. Exact packages are locked. Astro 6 was evaluated against the existing runtime, then rejected after npm audit exposed unpatched advisories. The selected tree passed npm audit with zero findings. No client framework, server runtime, state library, CSS framework, animation package, CMS or production API was added.

Astro generates complete static HTML. TypeScript validates content and renders initial calculator output at build time; small modules enhance browser interactions. There is one authored source pipeline; root files are a generated publishing snapshot, not another editing surface.

## Dependency direction

```text
pages → layouts / sections → reusable components
                         ↘ typed data / pure lib
browser scripts → pure domain lib
styles → tokens + component/page declarations
grouped assets → compatibility manifest / Vite font imports
```

Layouts own the document shell and shared metadata/navigation. Routes choose the page family and content. `content/registry.ts` selects exhaustive per-locale authored body maps; `PageBody` only renders the selected body or shared map section. Long prose is semantic Astro markup rather than HTML strings in a page registry. Reviewed short rich text is limited to authored headings/FAQs/stat values and social SVG paths; it is never populated from untrusted runtime data. JSON-LD serialization escapes HTML delimiters.

Content validation rejects unknown slugs, duplicate routes, invalid dates, unreviewed media origins/path traversal, incorrect enums and mismatched counts. Public lineup rows remain free-only; paid totals are counts. Paid tactics are an explicit exception (owner decision 2026-12-21): `src/data/tactics` lists only their name, side, round types and FACEIT tag with an authored one-sentence summary per language; app text, roles, utility, video and file names are rejected by validation (see `src/data/tactics/README.md`). Solo setups in `src/data/setups` follow the same listing rule; duo setups appear there only when the app marks them free, with their video (see `src/data/setups/README.md`). Live ingestion is outside this change.

## Domain and browser behavior

`lib/elo` owns formula, levels, limits and formatting for both static and browser results. Errors are visible; configured gains/losses determine the actual break-even threshold.

Enhancements initialize only their own DOM and expose readiness markers. Navigation, links, forms, FAQ and content remain usable without scripts. Contact uses native constraints, accessible feedback, one in-flight request, timeout/retry and input preservation. Browser testing caught and fixed a WebKit-specific cancellation: rewriting identical submit text during field blur/change can cancel a click between pointerdown/up; state updates now avoid redundant DOM writes. Clipboard/video retain manual/link fallbacks. Player rows pause on hover or keyboard focus; continuous motion follows reduced-motion changes and avoids offscreen work. Visible animation-control buttons were removed at the owner’s request.

## Assets and composition

Artwork is grouped in `src/assets`: brand, icons, screenshots, features, decorations, download and scenes. `src/data/assets.json` maps these to existing public paths. `prepare-assets` generates ignored `public/assets` before dev/build. Fonts use relative CSS imports and Vite hashes; OFL notices are shipped separately. The owner-approved download QR uses one shared SVG at its existing public URL; `src/data/download-qr.json` records the supplied source-file hash, decoded destination and approved asset hash. The historical compatibility baseline remains unchanged.

Screenshots remain raster within independently styled DOM frames/stacks. Hero backgrounds, character, devices, lights, glows and content are separate layers. The footer preserves original artwork outside a narrowly clipped clean texture repair; the paragraph is live HTML. See the provenance notes for this bounded inpainting treatment.

Existing CSS was organized by component/page family to retain the design. Cross-component breakpoints live in `responsive.css`; progressive readiness, readability and reflow fixes live in `enhancements.css`. New styling belongs to its owning family.

## Exact output and publishing

Directory output preserves `/feature/index.html`. Seven historical contact/legal `.html` entry points would become `.html/index.html`; `finalize-output` converts only this explicit whitelist into literal files. Validation retains the exact original 33 routes/anchors and metadata and checks all added locale paths against the shared registry (111 HTML pages for EN/PL/UK/pt-BR). Routes added later are listed in `src/data/editorial-routes.ts`; they share the locale registry, need a dated `sitemap.json` entry and are checked for alternates, title and description length (119 HTML pages with `/tactics/mirage/` and `/setups/mirage/`). `404.html` stays noindex and is absent from the sitemap. Sitemap inclusion/dates are editorial data, never the current build time.

`dist` is the canonical deployable artifact. `stage-pages` mirrors only allowed generated files into the root for compatibility with the former static layout. Its manifest scopes stale-file removal. It performs no Git or remote actions. `check:pages` proves root/dist parity; source, dependencies and tests never enter `dist`.

Reviewed changes to the title, description or date of a historical page are listed in `src/data/metadata-revisions.json`. The baseline fixture is not edited; validation applies the listed values and still requires every other historical page to match it exactly. Legal pages cannot be revised this way.

GitHub Pages settings were verified read-only on 2026-11-29: legacy publishing from `main` at `/`, custom domain `therushb.com`, HTTPS enforced. The generated root snapshot preserves that delivery layout. A feature-branch push runs validation; merging its PR into `main` can publish the website. No hosting settings were changed. Rollback restores the previous generated artifact through a reviewed revert; there are no database/API migrations. Production HTTP headers and 404 behavior still require a post-release check.

## Verification boundary

`validate` checks formatting, Astro/TypeScript, domain/content tests and build/output contracts. E2E runs Chromium, Firefox and WebKit against the static artifact with intercepted external writes/media/store navigation. Axe and viewport/reflow checks complement manual visual review. Desktop WebKit is not proof of real-device coverage or production performance. Actual results and gaps belong in `docs/verification.md` and OpenSpec tasks.

## Localization

`i18n/config.ts` is browser-safe locale identity/parsing; `routing.ts` owns server-side page availability and equivalent URLs. All four languages use the same eight topic catalogs under `i18n/locales/<locale>`, with exhaustive topic contracts/registries. Formatting mechanics, grammatical templates, media labels, metadata construction and build-only provenance have distinct owners. Components contain no mixed-language dictionaries; browser interaction imports exclude routes, canonical data, page/body catalogs and Node review code.

English stays unprefixed; Polish, Ukrainian and Brazilian Portuguese use `/pl/`, `/uk/` and `/pt-br/`. Existing English legal documents remain authoritative and explicitly labeled. All 27 reviewed English article/metadata/UI source files are guarded for each translated locale. The extension and behavior-preserving refactor retain 111 static pages, original EN/protected contracts and four-language SEO. See [localization](localization.md) for the directory map, source ownership, maintenance and adding a language.
