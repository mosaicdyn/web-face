# Public setups snapshot

`setups.json` lists app setups for the maps that have a `/setups/<map>/` page. It is taken from the app data table exports of 2026-12-18, sheets **Setups** (solo and duo).

## Contract

Setups follow the owner's decision of 2026-12-21 (content option “B”), the same as `../tactics/README.md`:

- **Solo setups are paid** (the export has no free flag for them). The website lists only name, side, position and the spot they are played from, with one sentence written for the website (`summaries.<locale>.json`). App text, required grenades, throw details, video and file names stay in the app. `parseSetupSnapshot()` rejects any other field.
- **Duo setups are published only when the export marks them `is_free = 1`** and their video opens on the reviewed CDN. They keep their video path (`Duo/` or `Retakes/`). Paid duo setups are not listed.

`parseSetupSummaries()` requires every locale to cover exactly the listed setups with plain text of at most 200 characters.

## Editorial notes

- Spelling fixed for the website: “Agression” → “Aggression” (solo ids 1, 6, 7, 9), “Flesh” → “Flash” (duo id 1).
- The export keeps the player's spot in the name, for example “(Con Player)”. The website shows it as a separate label; “A/B Site Player” repeats the position and is left out.
- Add a map deliberately: add its rows, summaries in all four languages, its route in `src/data/editorial-routes.ts` and its entry in `src/data/sitemap.json`.
