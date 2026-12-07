# Technical verification

Baseline: `e3b60d1edce587a53a07e861c47f5dae08071d06`, 2026-11-29. Evidence describes the feature-branch artifact before release. The workspace OpenSpec change tracks acceptance separately.

## Checks

- Node 22.23.4; Astro 7.4.13; TypeScript 5.9.3; lockfile install.
- 17 domain/content/asset unit cases passed during integration.
- Astro/TypeScript check: zero errors, warnings or hints after integration.
- Build/output validator: all 33 exact routes, original anchors, one H1, no duplicate IDs, local paths/fragments, metadata/JSON-LD, substantive legal text, external destinations, protected QR/domain/store files and raw content snapshots pass.
- Browser tests run the real built artifact, intercepting external form/media/store boundaries. Initial full run found guide inline-command overflow, a WebKit submit-event cancellation, inherited dark-theme heading colors and two test assumptions; each was corrected and relevant regression scenarios rerun.
- Final full suite: **111/111 passed** across Chromium, Firefox and WebKit, including all routes, 320–1920 px/breakpoint checks, short landscape, 640 CSS-pixel zoom-equivalent reflow, native no-JS/blocked-script fallbacks, forms, calculator, copy, video, motion and accessibility scans. No serious/critical axe findings in the scanned representative flows.
- A separate clean directory without node_modules/dist passed `npm ci`, check, 17 unit cases, build/output validation and root artifact parity. All 98 output files match the main artifact byte-for-byte.
- Final `npm audit --audit-level=low`: **0 vulnerabilities**. `npm run check:pages`: **98/98 publishing files match dist**.
- Independent code/output review verified unchanged 23-page metadata and all six legal bodies, JSON-LD and non-font destinations; two discovered validation/share-metadata gaps were fixed.

## Visual and performance profile

`tests/visual/audit.mjs` compares the original isolated static snapshot on port 8080 with built output on port 4321. It captures 390/1440 px full pages for home, map, guide, calculator, contact, legal, updates and download. Three fresh Chromium contexts per case provide local unthrottled medians for LCP/CLS/load/request/transfer/JS data. Reduced motion makes screenshots deterministic and avoids testing animation timing as visual parity.

Artifacts and raw measurements are generated under ignored `artifacts/visual-audit`. These are loopback laboratory observations, not field Core Web Vitals or proof of mobile hardware performance. Main homepage composition, palette, screenshots, typography and layered artwork are retained. Intentional changes include readable labels, live footer text, the shared contact/legal shell, field/status feedback and responsive inline-command wrapping.

`tests/visual/catalog.mjs` additionally captured **132 full-page images**, covering all 33 baseline URLs at 390/1440 px before and after (`artifacts/page-catalog`). The full browser report is generated at `playwright-report/index.html`.

The three-run local mobile medians observed homepage LCP 188 → 52 ms and CLS ~0.001 → ~0.001. These are unthrottled shared-workstation observations, not production performance promises. Font loading succeeded in all 32 measured cases; no lineup video requests occurred before action and no page errors were recorded. These captures precede the final motion refinements; their artifact identity is retained separately from the final suite. Complete medians and artifact identity are in [verification.json](verification.json).

JavaScript payload changes are deliberate: map 7,716 → 6,695 bytes, guide 6,723 → 6,404, calculator 9,135 → 8,583. Homepage grows 6,723 → 8,203 bytes for reliable forms, motion pause and progressive navigation. Legal pages use only the 524-byte lamp enhancement; download uses a 1,014-byte routing module; 404 requires no JavaScript. The 127,546-byte footer repair loads lazily for semantic text extraction; the large PNG generator master is not shipped. Self-hosted English font delivery is 43,136 bytes. Resource Timing transfer totals can treat cross-origin font/cache data differently, so they are not a complete network-byte comparison.

## Coverage limits and release

- Chromium/Firefox/WebKit test browser engines and emulated viewport sizes; physical iOS/Android testing, assistive-technology user testing and production field metrics remain release evidence to obtain.
- No real support messages, store navigation or media writes were performed. Local mocks are test-only and absent from shipping source.
- GitHub Pages was verified read-only: legacy publishing from `main` at `/`, custom domain `therushb.com`, HTTPS enforced. No domain/DNS/hosting setting was changed. The root snapshot preserves this delivery layout; `dist` remains the complete artifact.
- Feature-branch commits, push and PR creation are authorized. Merging into `main` can publish through the existing Pages setup. Production HTTP cache/security headers and 404 behavior require checks after release.

## Final review fixes

The lamp retains its original flicker keyframes/delays/durations. Regression coverage preserves darkness through the 0.55 s delay, lit no-JS/reduced-motion fallback, and activation when a short or resized viewport cannot expose the original 35% threshold. Hover/focus pause works without inline-style conflicts; reduced-motion player rows allow keyboard scrolling through all original chips and hide presentation clones. Reduced-motion fill text appears immediately at full contrast in WebKit.

Build preparation now removes retired generated assets/licenses after validating all inputs. Sitemap validation requires the original URL/date set and rejects invalid calendar dates. Header breakpoints moved out of update-page styles; redundant declarations and workstation-specific provenance paths were removed. Independent read-only review found no remaining blocking defects. The final full 111-case suite, 17 unit cases, type check, output contracts and 98-file parity pass for the final artifact recorded in verification.json.

The first Linux CI run exposed a WebKit/axe difference for inherited lineup technique labels (110 passed, one accessibility scan failed). Labels now own explicit color/font-size declarations and the scan checks their computed style before running axe. The unchanged accessibility rules remain enabled; the full local 111-case suite and clean-directory build/parity pass for this follow-up. Effective Linux CI results are recorded in the PR checks.

## Owner design correction (2026-11-29)

Both added animation-control buttons and their unused CSS/listeners were removed. Hover/focus pause, reduced-motion scrolling and offscreen suspension remain. The supplied replacement QR decodes to `https://q.me-qr.com/00i23ocl`; its exact 29×29 grid was converted to SVG with a four-module white quiet zone at the shared existing asset URL. Native macOS Vision decoded the source image and SVG rasterizations at 62, 72, 112, 128, 132, 192, 220 and 370 pixels to the same destination. No tracking URL was opened. Source/asset hashes and the narrow protected-file exception are recorded in `src/data/download-qr.json`.

## QR replacement (2026-12-07)

The owner-supplied `QR Code.svg` now replaces the shared download asset byte-for-byte and decodes to `https://q.me-qr.com/l/rushb`. Source, dist and root publishing copies have the same SHA-256 recorded in `src/data/download-qr.json`. Existing component sizing and white padding are retained.

Native macOS Vision decoded SVG rasterizations at 62, 72, 112, 128, 132, 192, 220, 300 and 600 pixels, plus actual built-page QR screenshots from the homepage (128 px), AI Coach hero (72 px), CTA band (132 px) and download page (220 px), to the same destination. Desktop and mobile homepage previews were inspected. No tracking URL was opened.

Formatting, Astro/TypeScript, all 17 unit cases, the 33-route build/output validator and 98-file root/dist parity passed. All nine affected browser cases passed across Chromium, Firefox and WebKit: every baseline route and its local images, the download stay/no-JavaScript variants and intercepted mobile store navigation. The full browser suite remains part of PR CI.
