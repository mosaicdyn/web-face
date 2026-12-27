# Public setups snapshot

`setups.json` lists app setups for the maps that have a `/setups/<map>/` page. It is taken from the app data table exports of 2026-12-18, sheets **Setups** (solo and duo).

## Contract

Setups follow the owner's decision of 2026-12-21 (content option “B”), the same as `../tactics/README.md`:

- **Solo setups use the same listing format regardless of access.** Each row contains only ID, name, side, position and the spot it is played from. The website adds one original sentence per locale (`summaries.<locale>.json`). App text, required grenades, throw details, video and file names stay in the app. `parseSetupSnapshot()` rejects any other row field.
- **Duo videos require confirmation that the catalog marks the setup as free** and that the video opens on the reviewed CDN (`Duo/` or `Retakes/`). Paid duo setups are excluded.

`parseSetupSummaries()` requires every locale to cover exactly the listed setups with plain text of at most 200 characters.

## Mirage catalog check

The publication review compared the snapshot IDs with `rush-b-backend` at `598a73f17ad4898e7f22af217103abdf7a59ce26`. In `data/solo_gen_data.csv`, IDs 4 and 13 have `is_free=True` and the other 19 have `is_free=False`. In `data/duo_gen_data.csv`, IDs 1 and 16 both have `is_free=True` and their `general_video_url` filenames match the published videos. This records the catalog at that revision. The app controls current access.

The parser checks the CDN and path format. The regression test in `tests/unit/setups.test.ts` pins the reviewed map, ID and video path across all published maps. Before changing that list, verify the catalog flags and filenames, record the source revision here and request human review.

## Editorial notes

- Spelling fixed for the website: “Agression” → “Aggression” (solo ids 1, 6, 7, 9), “Flesh” → “Flash” (duo id 1).
- The export keeps the player's spot in the name, for example “(Con Player)”. The website shows it as a separate label; “A/B Site Player” repeats the position and is left out.
- Add a map deliberately: add its rows, summaries in all four languages, its route in `src/data/editorial-routes.ts` and its entry in `src/data/sitemap.json`.
