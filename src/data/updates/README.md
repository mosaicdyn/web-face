# CS2 updates editorial snapshot

`updates.json` is the unchanged 50-entry snapshot migrated from `_build/data/updates.json` at web-face `e3b60d1`. It contains the site's own summaries of Valve's CS2 Steam announcements with explicit announcement IDs, dates and source attribution.

Maintain the newest 50 entries in descending calendar-date order and preserve each post's Steam `gid`. `parseUpdates()` validates dates, IDs, ordering and required text; it does not verify the factual accuracy of a summary or query Steam. Build dates never overwrite editorial dates. Adding an entry intentionally changes the page's latest-update answer and month/entry anchors through the shared data model.
