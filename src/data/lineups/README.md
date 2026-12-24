# Public lineup snapshot

`lineups-free.json` is the unchanged public snapshot migrated from `_build/data/lineups_free.json` at web-face `e3b60d1`.

It contains only the **free** lineups of the seven editorial map routes, with cleaned position names, readable throw techniques and CDN filenames. Pro lineups are counted (`total`) but their videos are not included.

The original source is the app data table export, sheet **New Nades Schema**, version **1.0.44**: join `landing_start_association` with `nades`, `start_position` and `landing_position`, keeping `is_free` rows. Refresh from an explicitly authorized sanitized export; this repository does not query private app data or production APIs during build.

The exported row order and duplicate rows are preserved intentionally for compatibility. `free` counts throws; presentation groups rows with the same start and landing spots within each side/type. `parseLineupSnapshot()` verifies counts, enums, the reviewed HTTPS CDN and safe MP4 filenames. Add a new map route deliberately in `MAP_ORDER` with content/route tests.

Lineups stay free-only. Paid tactics follow a separate metadata-only contract described in `../tactics/README.md`, and setups the one in `../setups/README.md`.
