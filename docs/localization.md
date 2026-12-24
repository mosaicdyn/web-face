# Website localization

The website builds 111 static HTML pages: the 33 established English paths and 26 nonlegal counterparts in each additional language. Locale URLs determine language; there is no runtime translation API, device/IP redirect, stored preference requirement or English-body fallback beneath another language’s canonical URL.

| Locale / document language | Native name        | URL prefix | Formatting / Open Graph tag |
| -------------------------- | ------------------ | ---------- | --------------------------- |
| `en`                       | English            | unprefixed | `en-US` / `en_US`           |
| `pl`                       | Polski             | `/pl/`     | `pl-PL` / `pl_PL`           |
| `uk`                       | Українська         | `/uk/`     | `uk-UA` / `uk_UA`           |
| `pt-BR`                    | Português (Brasil) | `/pt-br/`  | `pt-BR` / `pt_BR`           |

Mobile registers `uk` and `pt-BR` independently of `pt-PT`; the website retains those identities and native names. Regional matching is case-insensitive, accepts underscores and resolves supported regionless languages (`uk-UA` → `uk`). Unsupported `pt`, `pt-PT` and `pt-AO` use the documented English fallback. The website does not share app preference storage or accounts.

## Source ownership

```text
src/i18n/
  config.ts                 locale identities, parsing, path-language detection
  routing.ts                page availability, equivalent paths, SSG parameters
  contracts.ts              typed topic shapes; English defines UI keys
  format.ts                 number/date/list/plural mechanics
  url-context.ts            pure safe hash/query composition
  interface.ts, messages.ts, views.ts, calculator.ts, ...
                            exhaustive topic registries/accessors
  locales/<locale>/
    interface.ts            navigation, homepage, forms and conversion copy
    messages.ts             interaction/accessibility feedback
    views.ts                home/contact/download metadata
    calculator.ts           field labels and grammatical result templates
    vocabulary.ts           reviewed CS2 labels, techniques, tags and quantities
    lineups.ts, sections.ts  content-section and lineup sentence templates
    media.ts                screenshot alternatives and decorative word labels
    pages/                  translated metadata: features/guides/maps/tools/updates
    provenance.json         reviewed English source digests
  content/page-copy.ts       shared structural page-translation validation
  pages.ts                  validated server-only metadata registry
  build/source-review.ts    Node-only source review assertions
src/content/
  <locale>/index.ts          exhaustive authored body map for each language
  registry.ts               server-only body selection
```

English metadata/prose stays at the canonical existing `src/data/pages` and `src/content/{features,guides}` paths. The English body map at `src/content/en/index.ts` references those originals. Translated prose lives in `src/content/{pl,uk,pt-BR}/{features,guides}`. The page dispatcher renders bodies without owning their import tables or translations.

Each topic accessor owns a `Record<Locale, TopicContract>`; components and browser scripts consume those narrow accessors. Adding a language makes missing topic/body registrations compile-time errors. There is no aggregate browser import of every page/body/catalog. Browser interaction modules depend on browser-safe config, relevant messages/calculator text and pure helpers; an import-graph test rejects server route/page/content catalogs, canonical data snapshots and Node provenance utilities.

`createPageTranslator` shares breadcrumb-target, FAQ-count, statistics-count and screenshot-completeness checks across translated metadata. It copies explicit presentation fields and preserves source slug/body/date/article identity; temporary `statsLabels` inputs do not leak into output models. Locale metadata uses the same feature/guide/map/tool/update layout. Page facts, IDs, dates, commands and artwork identities remain shared.

## Content and source review

`src/data/updates/updates.<locale>.json` holds 50 editorial overlays per translated language, keyed by immutable announcement IDs and tied to the canonical `JSON.stringify(source)` SHA-256. The server-side loader validates an explicitly supplied locale, exact IDs, field/count coverage and source explanation presence. Original update/free-lineup snapshots remain byte-identical; the 401 free throws, callouts, grouping, enums and media paths stay shared. No live ingestion or inference is part of website rendering.

`scripts/check-localization.mjs` runs before development/build. Every translated locale manifest must cover all 27 current English sources: 19 canonical article/metadata files and eight English topic catalogs. Missing, extra or changed sources fail the build until their translations have actually been reviewed. The original 19 hashes survive the architecture move unchanged; the eight UI/topic entries extend coverage to homepage, feedback and other interface changes. Review utilities receive the project root explicitly and never enter browser code. Hashes establish source identity, not language or legal approval.

## Routing and interaction

`routing.ts` maps stable page identities to actual available URLs. Ordinary slugs stay unchanged; contact maps `/contact-us.html` to `<prefix>/contact/`, and download to `<prefix>/download/`. The same locale configuration supplies SSG parameters, selector destinations, canonical/alternate metadata and sitemap availability. Every complete language set has self-canonicals, reciprocal alternates and English x-default. Sitemap dates remain editorial; the current artifact has 116 entries (108 historical plus four languages for each of `/tactics/mirage/` and `/setups/mirage/` from `src/data/editorial-routes.ts`).

The compact native `details`/`summary` dropdown uses native full-language links, current-state indication and a globe/code/chevron trigger. It works without JavaScript. The DOM adapter separately owns idempotent link initialization and disclosure keyboard/focus/outside behavior; Escape restores trigger focus. `url-context.ts` recomposes links from their immutable native href, forwarding only current valid fragments, five allowlisted UTM fields and `stay=1`. Oversized/control-containing values and malformed fragments are discarded. Native download links already include `stay=1`; static links cannot forward arbitrary runtime URL context without scripts.

Approved legal/store documents remain English, explicitly labeled in each locale; unavailable translations never gain fabricated URLs. The global noindex 404 provides recovery links in all four languages. Command/code literals, media/store/QR destinations, app access and contact submission guarantees remain unchanged.

## Copy, formatting and artwork

`format.ts` owns locale mechanics; each language owns its nouns, address and sentence grammar. Calculator arithmetic remains in `lib/elo`. Quantity templates preserve reviewed Polish cardinal forms, Ukrainian one/few/many/other forms and Brazilian singular/plural wording. Recognizable CS2 callouts and Single/Combo identifiers stay stable. Use native, concise phrasing and the app’s terminology where appropriate; do not mechanically copy awkward source wording or change source claims/dates.

Screenshots retain the original English app UI, identified in translated alternative text. Canonical screenshot file identities/validation live in `data/screenshot-assets.ts`; localized alternatives are keyed by file identity rather than parallel array positions. Decorative words use localized presentation SVG alongside separate readable semantic headings. Ukrainian uses the bundled Manrope Cyrillic face and display weight 800; other languages retain Archivo Black. See [font ownership](fonts.md).

## Updating or adding a language

1. Change canonical English intentionally, then review every affected translation/body/metadata record before updating its source digest. Never change raw snapshots merely to satisfy localization checks.
2. Register the locale’s native name, canonical ID, formatting tag and explicit URL prefix in `config.ts`.
3. Supply the same eight topic modules under `locales/<locale>`, the five metadata families/presentation/index, authored prose/body map and a genuinely reviewed source manifest. Supply the complete immutable-ID update overlay.
4. Register the language in exhaustive topic/metadata/body/update registries; use compiler failures to identify missing owners. Preserve any explicit English-only document exception.
5. Extend route/count assertions and meaningful locale/browser scenarios. Review glyphs, text expansion, plurals, commands, URLs, errors and no-JavaScript behavior. Run the pinned Node 22.23.4 commands below.

```sh
npm run validate
npm run test:e2e
npm run build:pages
npm run check:pages
```

`build:pages` alone regenerates the root compatibility artifact; do not edit generated HTML. Actual results and snapshot identities belong in [verification](verification.md) and OpenSpec tasks. Owner language acceptance, physical-device/assistive-technology testing and deployed SEO/header/404 checks remain separate release evidence. Git delivery, merge, publishing and hosting changes retain their authorization gates.
