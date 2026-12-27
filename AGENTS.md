# RushB Public Website

Astro SSG + TypeScript for the public domain, contact details and store/legal pages. Start with Git status, `src/data/site.ts`, `public/CNAME`, the owning source component and affected legal/store variants. Read `docs/architecture.md` for source ownership.

- Edit authored files in `src` and stable files in `public`; root HTML/assets/`_astro` are generated output. Preserve shared navigation, app URLs, original routes/anchors and store verification files unless explicitly in scope. Check all affected visitors, viewport sizes and links.
- Track the authoritative legal copy, store variant and approval when terms or privacy text changes. Do not derive policy or change its claims from a design screenshot.
- Use Node from `.node-version`, `npm ci`, `npm run validate` and affected `npm run test:e2e` scenarios. Preview source with `npm run dev`; preview exact built `.html`/404 behavior with `npm run build` then `npm run preview`. Refresh root compatibility output with `npm run build:pages`; run `npm run check:pages` before delivery.
- Keep form/media/store tests intercepted locally; never send test messages to production. Maintain raw public-data provenance and substantive legal text. External endpoints do not grant paid access.
- Keep browser modules independent and progressive: content and navigation remain usable without JavaScript, animations honor reduced motion. Reuse components/tokens and keep pure domain logic out of DOM code.
- Check unknown hosting assumptions before treating them as facts. Validation CI does not deploy; verify the remote publishing source before release.
- Publishing, domain/DNS, external service changes, commits and pushes require explicit authorization.

## Scheduled SEO publishing

The owner authorizes the scheduled Claude SEO worker to commit and push its dated SEO topic branch and open a PR under [SEO publication](docs/seo-publication.md). Read that procedure before starting. Only the trusted GitHub workflow may automatically merge and publish eligible PRs. Keep routine work silent in Telegram. Request a decision only for material risks or persistent release blockers. Never bypass a hold, a failed check or the normal review process for other changes.
