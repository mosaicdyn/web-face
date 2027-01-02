# Public tactics snapshot

`tactics.json` lists the **public facts** of app tactics for the maps that have a `/tactics/<map>/` page: id, side, name, round types and the FACEIT tag. It is taken from the app data table export, sheet **Tactics**, version **1.1.10** (exported 2026-12-18).

## Contract change: paid tactics are listed, not shown

Tactics have no free tier in the app. Until now the website showed paid content only as counts (`src/data/lineups/README.md`). By the owner's decision of 2026-12-21 (content option “B”), a paid tactic may appear on the website as a **listing** only:

- name, map, side, round types and FACEIT tag from this snapshot;
- one sentence written for the website (`summaries.<locale>.json`), not copied from the app;
- a visible way into the app on the same page.

The app's breakdown text, player roles, utility counts, video and file names stay in the app. `parseTacticSnapshot()` accepts only the five public fields and rejects anything else (for example `text`, `file` or `url`); `parseTacticSummaries()` requires every locale to cover exactly the listed tactics with plain text of at most 200 characters.

## Editorial notes

- Rows are excluded when the export contradicts itself. Version 1.1.10, id 197 (“Slow A execute (Mouz)”) is filed under Mirage CT but its video and text describe an Overpass T execute, so it is not listed.
- The app name of id 19 contains a Cyrillic “С” in “Сombo”; the website uses the Latin spelling.
- Inferno ids 227 (“Drop Palace”) and 230 (“3B+Push Palace”) are not listed: the export places them on Inferno, but Inferno has no Palace position. Add them once the table names the right position.
- Inferno ids 22 and 36 have no round type in the export. Their file code (`_p_`) marks a pistol round, as it does on every Mirage, Inferno and Dust 2 row that has round types, so they are listed as pistol.
- Spelling fixed for the website: id 35 “Tripple” → “Triple”, id 52 “Explossion” → “Explosion”, id 36 a missing space before “(Vitality)”.
- Ancient id 84 has no round type in the export. Its file code (`_f_`) and its text mark a force round, so it is listed as force.
- Spelling fixed for the website: id 184 “Tripple” → “Triple”.
- Add a map deliberately: add its rows, summaries in all four languages, its route in `src/data/editorial-routes.ts` and its entry in `src/data/sitemap.json`.
