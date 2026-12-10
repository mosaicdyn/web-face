# RushB public website

Static Astro website for `therushb.com`: marketing, free lineups, guides, tools, support and legal/store documents. Content renders into HTML at build time; small independent browser modules enhance interactions.

## Run locally

Use Node **22.23.4** from `.node-version` and npm. With fnm:

```sh
fnm use --install-if-missing
npm ci
npm run dev
```

For the exact publishing artifact, including legacy `.html` URLs and real 404 responses:

```sh
npm run build
npm run preview
```

Open `http://127.0.0.1:4321`. Use `/download/?stay=1` to inspect the landing on mobile without its store redirect. Contact forms retain the live Formspree endpoint: do not send synthetic messages manually; tests intercept it.

## Validate

```sh
npm run validate
npx playwright install chromium firefox webkit
npm run test:e2e
npm run build:pages
npm run check:pages
```

`validate` checks formatting, Astro/TypeScript, domain/content unit tests, build, all 33 original routes/anchors, metadata/JSON-LD, local references, legal text, destinations and protected files. E2E uses the built output on port 4322 with intercepted external writes/media/store navigation.

`build:pages` also refreshes the generated root publishing snapshot. It does not commit, push or deploy. `check:pages` compares that snapshot byte-for-byte with `dist`. GitHub Pages publishes the root of `main` (verified 2026-11-29), so regenerate and commit this snapshot with source changes. Merging a PR into `main` can publish the website; validation CI does not change the publishing source.

## Where to edit

| Location                                            | Responsibility                                                            |
| --------------------------------------------------- | ------------------------------------------------------------------------- |
| `src/pages`, `src/layouts`                          | Route composition and shared document/page shells                         |
| `src/components`                                    | Navigation, device composition, forms, content/media primitives           |
| `src/sections`                                      | Homepage, lineup, update and tool sections                                |
| `src/content`                                       | Semantic feature/article/legal bodies; legal wording needs owner approval |
| `src/data/pages`                                    | Typed metadata, FAQs and hero configuration                               |
| `src/data/lineups`, `src/data/updates`              | Validated public snapshots and provenance                                 |
| `src/data/site.ts`, `navigation.ts`, `sitemap.json` | Shared destinations, navigation, indexable routes/dates                   |
| `src/lib`                                           | Pure domain logic, validation and metadata serialization                  |
| `src/scripts`                                       | Independent browser enhancements and motion modules                       |
| `src/styles`                                        | Tokens, base, component/page styles and responsive enhancements           |
| `src/assets`                                        | Grouped artwork, screenshots, fonts and licenses                          |
| `src/data/assets.json`                              | Source-to-public asset compatibility mapping                              |
| `public`                                            | Stable domain/store files and generated compatibility assets              |
| `tests`                                             | Unit/e2e scenarios, compatibility baseline and visual audit tooling       |

Do not hand-edit root HTML, `_astro`, root `assets`, `licenses` or `sitemap.xml`: these are generated publishing files listed in `docs/generated-files.json`. `dist`, generated `public/assets`, test results and node_modules are ignored. The old Python generator and standalone CSS/JS sources have been replaced.

Read [architecture](docs/architecture.md), [font provenance](docs/fonts.md), [footer artwork](docs/footer-asset.md) and [verification](docs/verification.md). The active workspace OpenSpec change is `structure-web-face-foundation`.

## Release boundary

Validation CI has read-only repository permissions and no deployment step. Domain/DNS, hosting settings, commits, pushes, publication, real support messages and service changes require separate authorization. A push can trigger the existing host even though this workflow only validates.

## Languages

The source builds complete English, Polish, Ukrainian and Brazilian Portuguese visitor flows. English URLs remain unchanged; `/pl/`, `/uk/` and `/pt-br/` contain the localized counterparts with a compact native language dropdown. Legal documents remain English and are labeled accordingly. See [localization architecture and maintenance](docs/localization.md).
