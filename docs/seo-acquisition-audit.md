# Organic search and app acquisition audit

Reviewed on 10 December 2026. A player searching for a Mirage Window smoke can already watch three RushB throws. Give that player one shareable page with the three starting positions, then a way to revisit the chosen throw on their phone during practice. Pilot this on three search intents before expanding the catalog.

## What a player and a crawler see today

- The [production sitemap](https://therushb.com/sitemap.xml) returned 56 URLs after the Polish release. All returned HTTP 200, a self-referencing canonical and one H1. There were 30 English URLs and 26 Polish URLs. All 52 pages with a translated counterpart exposed English, Polish and x-default alternates. The [robots file](https://therushb.com/robots.txt) permits crawling and an unknown URL returned 404. These checks establish accessibility. Index coverage, query volume, rankings and store conversion require owner analytics.
- The [free snapshot](../src/data/lineups/lineups-free.json) contains 401 throws across seven maps, including 121 on Dust2, 91 on Mirage and 71 on Inferno. The map pages expose their throws in HTML. The [lineup card](../src/sections/lineups/LineupCard.astro) links to an MP4. The [dialog script](../src/scripts/video-dialog.ts) sets the video source when the player clicks. Individual throws have no dedicated watch page.
- In an earlier production Chrome check on the same day, at a 390 × 844 viewport, the first store button on [Mirage](https://therushb.com/lineups/mirage/) began 361 CSS pixels from the top, the first video link at 1,853 and the Window smoke from T Spawn heading at 4,986. These are layout measurements from one viewport before the Polish release. Repeat them on the new page alongside field performance data.
- The [store buttons](../src/components/download/StoreButtons.astro) and [mobile redirect](../src/scripts/download.ts) open generic store destinations. The shared [desktop QR](../src/data/download-qr.json) points to ME-QR. The website loses the selected throw at this step. A QR impression shows that the code was displayed. An open from a QR link measures a different action.

## Pages to pilot

| Query                             | Existing material | Page and internal links                                                                                                           |
| --------------------------------- | ----------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| mirage window smoke from t spawn  | Three variants    | Group all three on one page. Help players recognize the start that matches their spawn. Link from the Mirage hub and smoke guide. |
| dust2 xbox smoke from t spawn     | Two variants      | Compare their start and aim frames, then show the result. Link from the Dust2 hub.                                                |
| inferno coffins smoke from banana | One throw         | Show the Banana start, aim reference and landing at Coffins. Link from the Inferno hub.                                           |

These are editorial candidates supported by the catalog. Prioritize them with non-brand query and landing-page data from Search Console. The Polish site is already live. Evaluate demand for language players actually use, such as “smoke na okno Mirage,” and review the terminology with a Polish-speaking player.

For the first page, try the title **Mirage Window Smoke from T Spawn — 3 CS2 Lineups**. Put a recognizable start frame and playable demonstration near the top. Label the start, aim and landing frames. Explain one common miss, and add a last-tested date only after reproducing the throw in the game. Existing search results illustrate the level of detail players can already get from [GetReplay](https://getreplay.gg/en/articles/cs2-mirage-window-smokes) and [DK Nades](https://dknades.com/en/guides/all-window-smokes-mirage).

Give each pilot a stable URL, canonical, prominent video in the initial HTML, crawlable thumbnail and accurate VideoObject properties. Keep working links from the map hubs and add a first practice throw after the copyable config in the [practice guide](https://therushb.com/guides/cs2-practice-commands/). Extend the [sitemap generator](../src/pages/sitemap.xml.ts) and its [output checks](../scripts/validate-output.mjs) to cover the published pages and locale alternates. Verify the rendered page and video indexing in Search Console. [Google video search guidance](https://developers.google.com/search/docs/appearance/video)

## From watching to practicing

Offer “Open this throw in RushB” after the demonstration when that action works on a real device. Pair the desktop example with a QR that preserves the throw, so the player can leave CS2 running on their main screen. The [web lineup model](../src/lib/content/lineups.ts) contains positions, technique and video filename. Coordinate a verified mapping to each free mobile item before promising a direct open. Check both installed and fresh installs on iOS and Android, through onboarding and from a desktop QR. Keep a usable store fallback.

Match the first store screenshot to the experience on the landing page. Test a Mirage-specific Google Play listing and group campaign reporting by topic where volume permits. [Google Play custom store listings](https://support.google.com/googleplay/android-developer/answer/9867158?hl=en) · [App Store campaign links](https://developer.apple.com/help/app-store-connect-analytics/acquisition/campaign-links)

## Measurement and rollout

Use **new players opening the intended free throw within 24 hours per 100 organic landing sessions** as the pilot outcome. Report absolute counts, attribution coverage, and desktop QR separately from mobile clicks. Use aggregate cohorts where the store cannot attribute individual users. Compare favorites and day-seven returns to learn whether the new players keep practicing.

1. **Week 1.** Export up to 90 days of Search Console data. Separate brand queries, language, country, device and landing page. Record initial impressions, clicks and CTR per cluster. Baseline outbound clicks, installs and first useful opens where available. Record missing instrumentation.
2. **Weeks 2–4.** Ship the three pages and links after editorial checks. Track video starts, store clicks and QR opens separately. Verify at least one full journey to the intended throw on each mobile platform. Check HTML without JavaScript, store fallback, language links, sitemap and viewport layout.
3. **Month 2.** Compare each pilot with comparable map pages from the date it was indexed. If impressions grow but clicks lag, inspect search intent and title. If watches grow but installs lag, inspect the CTA and store listing. If installs grow but useful opens lag, inspect the handoff and onboarding.
4. **Month 3.** Expand the clusters that show both non-brand search demand and activated players. After a map update, retest affected throws and link to them from the [patch notes](https://therushb.com/updates/). Offer coaches and creators a useful page with original visuals they can cite. Repeat the pilot in another language when local query and activation data justify it.
