# SEO publication

This repository delegates routine publication to the **SEO publication** workflow. The owner authorized this lane for the Claude SEO worker on `mosaicdyn/web-face`. It applies to PRs by DenysTool (GitHub ID 179248966) from a branch in this repository named `seo/YYYYMMDD-topic-slug` into `main`. Other work follows the normal review process.

## Instructions for the SEO worker

1. Start from fresh `origin/main`. Finish one publication before starting another. Use the existing templates. Keep the public catalog and all four languages consistent. Never infer a video's free status from CDN availability. Keep private exports and app-only content out of the website and PR.
2. Run `npm ci`, `npm run build:pages`, `npm run validate`, `npm run test:e2e` and `npm run check:pages` with the pinned Node version. Check the changed pages and links in all locales. Commit only the intended source and its generated output.
3. Check the committed diff with `node scripts/seo/check.mjs origin/main HEAD` from a trusted checkout of main with dependencies installed. Read the first word of the result. The GitHub workflow repeats this check independently. A local result never grants merge permission.
4. Push the topic branch and open a ready PR. Keep evidence, query rationale and translations in the PR. Watch validation, then the publication workflow and the Pages result. A completed validation alone does not establish publication. Never merge directly, self-approve, enable GitHub auto-merge or change the checks to obtain a pass.
5. **Telegram is for decisions only.** For routine work, do not send a review card, merge buttons, follow-up questions or a success message. For review, send one short Ukrainian message with the PR link, the actual risk, the proposed decision and what needs approval. Deduplicate by PR and decision. Recheck that the PR is open before sending or acting on a callback. Do not send another message after a routine retry.

| Result                                            | Worker action                                                                                                                                                                                                                                                         |
| ------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `eligible`                                        | Wait for GitHub to merge and verify Pages. No manual review request.                                                                                                                                                                                                  |
| `refresh`, CI failure, missing output or conflict | Refresh from main, resolve routine overlaps by regenerating output, rerun checks and push to the same PR. Never force-push or overwrite another author's work. Retry a transient failure once. Escalate only a persistent release blocker or a real product decision. |
| `review` or a material product question           | The PR touches a protected file. Keep it open and explain the decision once. Keep independent content in a separate PR where feasible.                                                                                                                                |
| Draft, hold or changes requested                  | Respect the hold. Do not remove a label, dismiss feedback, close or recreate the PR to bypass review.                                                                                                                                                                 |

When the external scheduler has its own Telegram sender, its operator must apply the same rules there. GitHub cannot suppress messages sent independently by that service.

## What can publish

- Existing static guide and gameplay copy, translations, limited semantic markup, internal links and matching title, description, FAQ and editorial dates. Keep code, article identity, original publication dates and external links intact.
- Additional maps on the reviewed tactics or solo setup templates. Append only public metadata to the existing snapshot, plain-text summaries in EN, PL, UK and pt-BR, the path in `src/data/editorial-routes.ts` and the dated sitemap entry. Use an empty `freeDuo` for new maps. Supply all four generated pages. Keep prior maps and the reviewed source revision intact. Record editorial notes in the PR.
- Generated HTML, sitemap, output manifest and locale source hashes must match the build. The policy reads Git objects and the normal validation workflow proves parity with the generated site.

A new package, package update, lockfile, CI, tests, policy, deployment, scripts, templates, shared components, layout, client behavior, data contract, origin, video, paid access decision, legal or store text, attribution, home page, redirects, indexing rules, removal or unknown file is unusual. Avoid mixing these with routine copy. The next section says which of them are published and which wait. GitHub requests Andre-Nimchuk on a waiting PR after validation. It leaves human approvals and merges to the normal review process.

## Published first, looked at later

The owner decided on 2 January 2027 that SEO PRs are published without waiting for a review. When validation is green, a PR with an unusual change from the list above is merged too, and the log names the reason. The worker reports every merged PR in the SEO chat, so Andre-Nimchuk can look at it later and revert it with the Revert button.

Only the files in `scripts/seo/protected.mjs` still wait for a person: this release guard, CI, packages, configuration, domain files and the legal sources. A PR that adds a new page stays a draft until the owner approves the page. After that yes, mark it ready and push a commit with the trailer `Page-approved: owner`; without the trailer the guard does not merge a new page. Never add the trailer before the owner has answered. To hold a single PR, make it a draft, request a reviewer or add a `hold` label.

## Operations

The release workflow uses code from the default branch, separate read and write jobs, no candidate execution in either job and no PR artifacts or shared package cache. It requires a successful pull request run of `validate.yml`, the matching head, base, author and branch, and a clean GitHub merge state. A changed main requires another validation. The merge call pins the head SHA. GitHub's REST merge operation has no equivalent precondition for the base, so keep one active publication at a time.

GitHub Pages serves `main` at `/`. The workflow explicitly [requests a Pages build](https://docs.github.com/en/rest/pages/pages#request-a-github-pages-build) because [workflow token pushes do not trigger branch publication](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site). Check the reported commit against the Pages build. If publication fails after a merge, inspect the latest build and retry publication of the reviewed main revision. Do not re-merge the PR.

Use a draft or request a reviewer to hold one PR before validation finishes. Set the repository Actions variable `SEO_AUTO_MERGE_DISABLED` to `true` to pause new runs, and cancel active publication jobs if necessary. Clear the variable to resume. Revert an unwanted release through a reviewed revert PR with regenerated output and fresh checks. No rule here restricts direct writes by other repository maintainers.
