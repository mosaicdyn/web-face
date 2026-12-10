# Website localization

English is the unprefixed default. Polish uses `/pl/`; all 26 nonlegal pages have complete Polish counterparts. The existing 33 paths remain available, so the build produces 59 HTML pages. The six approved legal/store documents remain English by the owner's decision; Polish links explicitly say “po angielsku”. The global noindex 404 provides English and Polish recovery links.

## Ownership and rendering

- `src/i18n/routes.ts` is the locale configuration and exact page-identity map. Contact maps `/contact-us.html` to `/pl/contact/`; ordinary content keeps its stable slug, and download maps to `/pl/download/`. Unavailable legal translations do not acquire fabricated URLs.
- `src/i18n/interface.ts`, `messages.ts`, `views.ts` and `calculator.ts` own typed interface, feedback, view metadata and formatting/message catalogs. Components derive locale from the static URL; browser modules read the rendered document language. There is no mutable global locale, runtime translation API or DOM-wide text replacement.
- English page metadata remains in `src/data/pages`. `src/i18n/pl` adds presentation overlays using the same route IDs, source dates, screenshot identities and counts. The body dispatcher is exhaustive by locale. Long Polish prose lives in `src/content/pl`, reusing structural components and literal command blocks.
- `src/data/updates/updates.pl.json` contains 50 editorial translations keyed by immutable Steam announcement IDs and tied to the canonical English snapshot digest. Build validation rejects stale, missing, extra, blank or structurally mismatched entries. Original update/free-lineup snapshots stay byte-identical; the 401 free throws, callouts, grouping, enum keys and media links remain shared.
- `src/i18n/pl/provenance.json` records the reviewed English article/metadata source hashes. The build fails if a source changes without a paired translation review. `src/i18n/review.ts` is build-only and never becomes a browser service. Source hashes support maintenance; they do not replace language review or establish approval of legal/gameplay claims.

The selector is a compact native disclosure (`details`/`summary`) with a globe, the current language code and a chevron. Its dropdown contains native English/Polski links and marks the current language. It sits in the header action row, remains available in compact/mobile headers, and works without JavaScript. Escape restores focus; outside click/focus dismisses the enhanced panel. The URL always wins; there is no forced browser-language redirect or storage requirement. A small enhancement forwards the current valid fragment and allowlisted campaign parameters on activation/hash changes. Native download selector links explicitly use `stay=1`; arbitrary current queries/fragments cannot be forwarded by static links without JavaScript.

Each complete pair has self-canonical, reciprocal language alternates, an English x-default, localized metadata and structured data. The sitemap derives availability from the same registry and retains editorial dates and existing exclusions. The output validator retains all original English route/anchor/legal/asset/data guarantees and checks every new locale path, local link, command block, alternate and sitemap entry.

## Copy and terminology

Use natural, concise Polish rather than English sentence structure. The working glossary is “rzuty granatów”, “granaty dymne / błyskowe / odłamkowe”, “mołotowy”, “ustawienia”, “bindy” and “trener AI”. Recognizable CS2 callouts and Single/Combo identifiers remain stable; explain specialist terms when context needs it. Counted labels use Polish cardinal forms (including 21/22/25, 101/102/112 and Dust II's 243 rzuty), and numbers/dates use pl-PL. Calculator arithmetic is shared; translated templates only present its results.

Existing screenshot pixels remain the original app UI, with Polish alternative text. The homepage's decorative word art uses localized presentation SVG while keeping semantic headings separately readable. Marketing/gameplay facts, dates, source links, ratings and player names are translated from the existing approved source, without inventing new claims or refreshing their dates.

Implementation and independent cross-review were performed by agents. Owner language/content review and real-device/deployed checks remain separate acceptance steps; no human philologist certification is claimed.

## Updating content or adding another language

1. Change the canonical English source intentionally and identify every affected presentation/catalog/body. Update the translation in the same change, preserving route IDs, facts, command literals and anchors. Review meaning, inflection, protected tokens and long-copy layout.
2. After actual review, update only the affected provenance hashes. A changed update snapshot needs a revised complete overlay bound to its new digest; never edit the canonical raw snapshot merely to make localization checks pass.
3. For a new language, add its locale/tag/prefix to `localeConfig` and supply every exhaustive interface/view/calculator/page/body/screenshot/update catalog. Create its authored long prose and source-review manifest. Register only actually available page/document pairs; review any exceptional route explicitly. The route generator, alternates and sitemap use the registry rather than guessed string-prefix replacements.
4. Extend meaningful locale scenarios and inspect fonts, text expansion, navigation, forms, calculator, clipboard, media and download behavior. Keep external form/store/media requests intercepted. Do not treat dictionary parity or successful compilation as language-quality acceptance.

Use Node 22.23.4 and the existing commands:

```sh
npm run validate
npm run test:e2e
npm run build:pages
npm run check:pages
```

`build:pages` regenerates the root publishing snapshot; do not hand-edit generated HTML. Publishing, merge, store/legal changes and hosting configuration retain their existing authorization gates.
