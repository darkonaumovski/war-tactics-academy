# Verification record

## Zoom and reflow (2 December 2026)

WCAG 2.1 asks that content can be used at 320 CSS pixels wide, the width of a 1280-pixel window at 400% zoom, without scrolling in two directions (1.4.10 Reflow), except for parts such as data tables and maps that need two dimensions, and that text can be enlarged to 200% (1.4.4), here checked as page zoom at 640 pixels. The existing checks covered a phone width of 375 pixels on a few pages.

An audit of one page of every kind (thirty-two, including the advanced lessons, the comparison pages, the search and My collection) found two failures at 320 pixels and none at 640. A sweep of all 813 pages in the sitemap then found thirteen more. Three causes, each fixed at the source:

| Where                                                           | Cause                                                                                                                    | Fix                                               |
| --------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------- |
| All eleven Leadership volume pages (+302 px)                    | The strengths-and-shadows table stacks its rows below 760 px, but kept the site-wide 600 px minimum width for tables     | The minimum width is removed where the rows stack |
| The atlas (+7 px)                                               | The place list stays in two columns below 760 px, and at 320 px a long name such as Halicarnassus is wider than a column | One column below 480 px                           |
| Eleven battle studies and two decision exercises (+2 to +57 px) | The replay’s five or six phase tabs share one row, and a tab cannot shrink below its longest word                        | Below 480 px the tabs wrap, three to a row        |

After the fixes, all 813 pages show no sideways scrolling at 320 or at 640 pixels. Tables elsewhere already scroll inside their own box. A new end-to-end test loads one page of every kind, with Dyrrhachium for six replay phases, at both widths and fails on any sideways scrolling; run against the earlier build it reported the atlas and the Marshals volume, as it should. Screen-reader testing remains to be done by a person.

## Search index as a separate file (2 December 2026)

The search page carried its whole index inside the page: with no query it showed only a prompt, but the records were still serialised into the HTML and the page data, 449 KB of HTML (127 KB gzipped) and a 417 KB payload for client-side navigation. The records are now built by `lib/search-records.ts` and published at build time as `/search-index.json`, which the search component fetches once per visit when a search starts, or as soon as the search box is focused, and keeps for later searches.

| Built file                              | Before | After  | Gzipped before | Gzipped after |
| --------------------------------------- | ------ | ------ | -------------- | ------------- |
| Search page HTML                        | 449 KB | 21 KB  | 127 KB         | 4.9 KB        |
| Search page payload (client navigation) | 417 KB | 5.8 KB | —              | —             |
| Search index (fetched on first search)  | —      | 411 KB | —              | 120 KB        |

The index is larger than the 262 KB measured on 13 November because the site has grown since, above all by the advanced lessons. Search results are unchanged, since the records are built by the same code. A unit test checks that the index covers every battle, commander, war, campaign, collection, course and lesson, and Leadership volume and lesson exactly once; the end-to-end search tests passed, and one now checks that the index is not requested until a search starts. In the browser, a search for Grouchy made one request for the index and listed five results with his profile first.

## Splitting the stylesheet: tried and not kept (2 December 2026)

Lighthouse lists the single stylesheet (70.7 KB, 16.5 KB gzipped) as render-blocking on every page, and a count of the classes in each page’s HTML showed that a page uses at most 22–53% of it, the battle catalog about a third and the atlas a quarter. The split was made mechanically: every rule whose classes were all used by exactly one component file, outside the components every page renders, moved with its phone and light-theme variants and in its original order into a stylesheet beside that component, which imported it. That moved 41 KB, half the stylesheet, into seventeen files.

The result was checked before it was measured. Computed styles of every element were recorded on thirty-one pages in both themes at desktop and phone widths, including an answered quiz, a revealed model answer, a decision exercise and an open menu: 124 page states. Two recordings of the old build were identical, and the new build matched them on every element. A second check navigated round the main sections twice by the sidebar, so that every split stylesheet stayed loaded, and found the same eight differences, all in content that navigation itself adds, on the old build as on the new. The unit and end-to-end suites passed.

It was then measured, alternating the two builds served with gzip, three phone runs per page:

| Page           | First paint (s) | Performance | CSS loaded (gzipped)             |
| -------------- | --------------- | ----------- | -------------------------------- |
| Battle catalog | 2.1 → 2.4       | 80 → 75     | 16.5 KB in 1 file → 13.1 KB in 4 |
| Home           | 1.8 → 2.2       | 86 → 82     | 16.5 KB in 1 → 13.5 KB in 3      |
| Academy lesson | 1.2 → 1.5       | 91 → 89     | 16.5 KB in 1 → 12.5 KB in 3      |
| Waterloo study | 1.7 → 1.8       | 85 → 82     | 16.5 KB in 1 → 13.1 KB in 4      |
| Atlas          | 2.3 → 2.3       | 81 → 83     | 16.5 KB in 1 → 11.5 KB in 2      |

Each extra render-blocking request cost more on a simulated phone connection than the few kilobytes it saved. Turbopack’s experimental `cssChunking: "graph"` setting, which is meant to balance bytes against requests, produced the same files. The split was reverted; the stylesheet stays whole. A smaller render-blocking cost would need either fewer rules overall or styles scoped by CSS Modules and chunked per route, which is a larger change.

## Link-preview images (2 December 2026)

Shared links had titles and descriptions but no image. Every detail page now has its own 1200×630 preview image, and every other page shares a site image: 800 PNG files in all, generated at build time from the catalog, commander, learning and Leadership data, in the site’s colours with the page’s kind, title and one line of detail.

Two problems were found on the way. The `opengraph-image` file convention, tried first, exports images as files named `opengraph-image` with no extension, which GitHub Pages would serve as generic downloads; the images are therefore produced by one static route handler at `/og/<page path>.png`, and the page metadata points to them. And `next/og` accepts only TTF, OTF or WOFF fonts, while the site’s own fonts are WOFF2; the images use the Geist font bundled with `next/og` instead, after a check of its character map found every character of all 930 titles covered, so the build downloads nothing.

The build takes about 75 seconds with the images, and they add 44 MB to the export. The longest title, the Marshals volume’s 102 characters, was checked in the rendered image and wraps to three lines. Unit tests check that every detail page maps to its own image and every other page to the site image, that no path repeats and that titles and details stay within 110 characters; the end-to-end metadata test checks the `og:image` and large Twitter card tags on a battle page and that its image is served as `image/png`.

## Advanced studies in the Academy (1 December 2026)

The advanced learning levels planned in `docs/ACADEMY_ADVANCED_LEVELS_PROMPT.md` were built in five phases (A1 to A5, commits `638aeae`, `8d6842b`, `c8785da`, `b5ab6e1` and this one): an Advanced studies section in the Academy with three courses and eighteen lessons. Weighing the Witnesses has six lessons of source criticism; Fourteen Decisions, 1796–1815, embeds the Napoleon collection’s fourteen decision exercises in five lessons; Reading Across the Volumes sets the comparison page’s fourteen problems as seven seminars. Each lesson asks for a written answer, saved in the browser and in the progress file, and then shows a model answer and three to five criteria; nothing is scored.

Two more sequence courses followed on approval: Ten Decisions: Rome, 217 BCE – 9 CE, and Ten Decisions: the First World War, 1914–1918, each taking its collection’s ten exercises in five lessons. Their bridges and debriefs were written from the exercises’ own text and the linked Leadership lessons’ claims, their study notes were checked against the study texts (terms the studies do not contain, such as Masinissa at Zama or Roye at Amiens, were left out of the notes), and four sentences that went beyond the sources were rewritten.

The second proposal followed: an answer box under the seminar prompt of each course lesson that has one (41) and of every Leadership lesson (145), saved in the same field as the advanced answers under the lesson’s own progress key. Saving does not complete the lesson, an answer can be deleted, and no model answer is offered, since none has been written; the prompt’s existing guidance stays beside it.

How the content was checked. Before each batch, the passages it would draw on were read and listed in the plan (the "Passages" tables). Every model answer, bridge and debrief was then compared sentence by sentence with those passages, and sentences that went beyond them were rewritten: among others, Lloyd George’s verdict on Haig, the date of Haig’s “one continuous battle” despatch, the motives given for Murray’s and Cao Cao’s figures, Macdonald’s command in 1813, and two comparisons of Slim, Haig and Grant. The “look for” notes on study pages in Fourteen Decisions were checked against the study texts, and three that the studies did not support were rewritten.

How the structure is tested. The course schema allows the advanced format only for courses marked Advanced and requires their readings, written task and three to five criteria. Unit tests check that every linked page exists, that model answers draw only on the lesson’s own readings and embedded exercises, that Fourteen Decisions uses each of the Napoleon collection’s exercises once in date order, that Reading Across the Volumes pairs all fourteen problems, that comparison-page anchors name real problems, and that every advanced lesson is linked from at least one other page. End-to-end tests write, save, compare, reload and download an answer, decide two embedded exercises independently on one page, follow a model answer to its comparison note, and follow the links back from a Leadership lesson, the comparison page, a campaign page and a decision exercise; one lesson of each path is in the accessibility checks.

## Phone performance on the live site, and catalog and atlas hydration (1 December 2026)

### Live measurement

Lighthouse 13.5.0 ran against the deployed site (commit `ec451d2`) with Playwright's Chromium: three runs per page in its mobile mode (a mid-range phone on simulated slow 4G), of which the table gives the median, and one in its desktop mode. Lighthouse's CPU benchmark stayed between about 1,870 and 2,200. The earlier figures are the 2 November repeat after the prefetch fixes (commit `4da3776`), which were single runs.

| Page                | Mobile performance | Largest paint, mobile (s) | Total blocking time, mobile (ms) | Page weight, mobile (KB) | Desktop performance |
| ------------------- | -----------------: | ------------------------: | -------------------------------: | -----------------------: | ------------------: |
| Home                |            52 → 78 |                       3.4 |                              500 |                844 → 483 |             97 → 72 |
| Battle catalog      |            39 → 70 |                       3.5 |                              796 |              1,041 → 513 |             88 → 94 |
| Waterloo study      |            87 → 91 |                       2.9 |                              211 |                458 → 412 |            99 → 100 |
| Atlas               |            56 → 81 |                       3.8 |                              280 |                913 → 560 |            98 → 100 |
| Napoleon profile    |            91 → 94 |                       2.8 |                              111 |                412 → 383 |           100 → 100 |
| Napoleon collection |            93 → 93 |                       3.0 |                              145 |                475 → 452 |           100 → 100 |
| Academy             |            93 → 96 |                       2.7 |                              113 |                343 → 346 |           100 → 100 |

Accessibility, best practices and SEO were 100 on every page. The payload work of November (see the sections below) is now visible on the live site: the battle catalog, the atlas and the home page gained 25–31 points on phones and lost 40–50% of their weight.

The home page's desktop score is the exception. Three desktop runs gave 71, 72 and 73, with about 770 ms of blocking time in one task. A trace shows the page's main thread waiting during that task while the GPU process ran a single job of about 770 ms at the first paint; Lighthouse's headless Chrome draws with a software GPU. Locally the same audit is bimodal, with blocking time of either about 50–150 ms or about 450–650 ms in five runs, and removing the two inline map noise filters, the noise layer of the cards' shared map background, or both, did not change that (medians 78, 79, 79 and 79). The 97 of 2 November was most likely a run in the fast mode; the maps were not changed.

### What limits the largest paint

In every trace the largest element is painted at the first paint: the page's heading or summary paragraph, or the first engagement card on the catalog. The simulated largest paint comes about 1.5 s after the simulated first paint because Lighthouse's phone simulation counts every request made before that paint: the two preloaded fonts (85 KB), the fonts the stylesheet then asks for (50–170 KB, depending on the characters on the page) and about 230 KB of JavaScript, all requested in parallel with the 16 KB stylesheet, the only render-blocking file.

Three changes were tried against local builds served with gzip, three runs per page alternating between builds:

- **No font preloads.** Worse on every page: the first paint came later (Waterloo 1.7 → 2.1 s, home 1.8 → 2.3 s) and the late font swap shifted layout (Waterloo's layout shift 0 → 0.12, home's mobile score 85 → 65). The font setup in `app/fonts.ts` is kept as it is.
- **Motion's animation features loaded on demand.** Turbopack kept Motion's core in the initial chunks and only split it differently; initial JavaScript on the Waterloo study rose from 229 to 234 KB gzipped. Not kept.
- **Inlined CSS** (`experimental.inlineCss`) was not tried: the Next.js documentation recommends it for small atomic stylesheets, it is experimental, and it writes the stylesheet twice into every page (as a `<style>` tag and in the page data), here about 70 KB raw each time.

### Catalog and atlas hydration

The battle catalog and the atlas read their URL parameters (`?war=`, `?battle=` and the rest) with `useSearchParams` inside a Suspense boundary whose fallback was the whole prerendered view. In a prerendered route that hook makes everything up to the nearest Suspense boundary render in the browser, so React discarded the prerendered cards and map and built them again even when the address had no parameters: on the catalog, 408 KB of HTML sat inside that boundary, and on the atlas 113 KB. On a simulated phone the rebuild was two long tasks of 200–400 ms on the catalog.

Each view now receives its parameters from a small reader component, the only thing inside the boundary (43 characters of HTML), so the prerendered view is hydrated instead of rebuilt; a filtered or focused address still applies once the page has hydrated, as before. The prerendered HTML of both pages is unchanged in content and size.

| Local build, mobile median | Performance | Total blocking time (ms) |
| -------------------------- | ----------: | -----------------------: |
| Battle catalog             |     75 → 77 |                410 → 329 |
| Atlas                      |     80 → 81 |                208 → 145 |
| Home (unchanged)           |     87 → 83 |                155 → 217 |
| Waterloo study (unchanged) |     86 → 87 |                214 → 165 |
| Academy (unchanged)        |     90 → 91 |                139 → 111 |

The unchanged pages show the variation between runs. Splitting the catalog's cards into Suspense groups of 24, so that React could hydrate them in separate tasks, was tried and dropped: the static prerender wrote each group as a deferred segment moved into place by an inline script, which would leave the grid empty without JavaScript.

All 176 unit tests, lint and type checks passed, and the Playwright suite passed in Chromium (98 of 98), including the tests for filters in the address, shared list links, links from war and commander pages to the filtered catalog, and engagement pages locating their atlas marker. In the browser, `/battles/?war=napoleonic&view=list` listed the 34 Napoleonic engagements and `/atlas/?battle=myeongnyang` opened on Myeongnyang, with no console errors.

Still open: the catalog still hydrates every card at once (189 when measured) (two tasks of about 230 ms on a simulated phone); the 16 KB stylesheet could be split by route, for which Lighthouse estimates 150–300 ms on the catalog and the atlas; and field data (Core Web Vitals from real readers) would show whether the simulated largest paint matches what readers see.

## Battle-card maps (13 November 2026)

Every battle card drew the same decorative map inline, a gradient, a grid, twenty-four contours, ninety trees, rivers, a marker, a compass and a noise filter, differing only in its place labels. Each copy was about 7 KB and was written twice, in the HTML and in the page data. The shared artwork is now one background in the stylesheet (`.card-map`, built from the same layers as `components/cartography.tsx`), downloaded once and cached across pages; each card writes only its labels, in a small SVG laid over it, so the era tints and tilts still apply to the whole map. The stylesheet grew by about 5 KB.

| Built page       | Before   | After  | Gzipped before | Gzipped after |
| ---------------- | -------- | ------ | -------------- | ------------- |
| Battle catalog   | 1,120 KB | 421 KB | 65 KB          | 53 KB         |
| Home             | 263 KB   | 230 KB | 68 KB          | 65 KB         |
| First World War  | 722 KB   | 391 KB | 56 KB          | 43 KB         |
| Second World War | 588 KB   | 334 KB | 53 KB          | 41 KB         |
| Napoleonic Wars  | 518 KB   | 265 KB | 41 KB          | 31 KB         |

All 133 unit and 89 end-to-end tests passed. In the browser the 30 cards of the First World War page carry the background, the era filter and tilt, and their labels, and the battle catalog's cards were compared with the live site's: the same contours, marker, compass and label positions. The labels are now drawn above the noise texture rather than beneath it, a difference not visible at card size. The large maps on the home page and the battle pages still draw the full artwork inline.

## Source lists: library and war pages (13 November 2026)

The library page (820 KB) and the largest war pages (the First World War's 825 KB) were not sending whole records to the browser: they are server-rendered. Their weight came from long source lists. Every link in the shared source list and in the war bibliography drew its own inline arrow icon, and a server-rendered element is written twice, once as HTML and once in the page data React uses to hydrate. The library's 527 links carried 1,054 copies of the same icon. The arrow is now drawn once by CSS (a masked `::after` on `.sources li > a`), at the same size, spacing and colour.

| Built page                               | Before | After  | Gzipped before | Gzipped after |
| ---------------------------------------- | ------ | ------ | -------------- | ------------- |
| Library                                  | 820 KB | 416 KB | 87 KB          | 80 KB         |
| First World War                          | 825 KB | 722 KB | —              | 56 KB         |
| Second World War                         | 692 KB | 588 KB | —              | 53 KB         |
| French Revolutionary and Napoleonic Wars | 586 KB | 518 KB | —              | 41 KB         |

Repeated icons compress well, so the gzipped saving is smaller than the raw one; the browser still parses the full size. Every study and profile page lost its few icons too (Waterloo 100 → 97 KB). All 133 unit and 89 end-to-end tests passed, and the arrow's computed size, spacing and colour were checked in the browser. What remains on the war pages is mostly their engagement cards: each card draws its own small map, about 7 KB per card written twice, so the First World War's 30 cards take about 210 KB of HTML and as much again in page data.

## Commander list and comparison weight (13 November 2026)

The built commander list had grown to 437 KB (115 KB gzipped) as profiles were added, because its client catalog received every commander's full record: chronology, principal commands, assessments, engagement links and source. The cards and filters read only the name, state, years, era, role, approach, command role and titles. The page now receives a projection of those fields (`commanderListing` in `lib/projections.ts`); each profile page still receives its full record.

| Built page              | Before | After  |
| ----------------------- | ------ | ------ |
| Commander list          | 437 KB | 167 KB |
| Commander list, gzipped | 115 KB | 34 KB  |
| Comparison              | 368 KB | 238 KB |
| Comparison, gzipped     | 106 KB | 72 KB  |

The home page, the battle catalog and the search page were unchanged. All 133 unit and 89 end-to-end tests passed in Chromium, and the era, command-role and text filters were checked in the browser, including a search that matches only a commander's titles. The comparison page, which can show any two commanders, then received every full record. It now receives a second projection (`commanderComparison`) with the fields its table shows, leaving out each commander's chronology, summary, era and engagement links. All thirteen rows were checked in the browser for two pairs of commanders.

## Search page weight (13 November 2026)

The built search page had grown to 601 KB (125 KB gzipped) as the Leadership Lessons volumes were added. Measuring the export showed two parts: 318 KB of HTML, because with no query the page prerendered every one of its 493 records as a result, and 280 KB of serialised records that the browser filters (battles 74 KB, course lessons 58 KB of full lesson text, commanders 43 KB, leadership lessons 24 KB, campaigns 18 KB). No end-to-end test relied on the empty-query list.

Two changes, with no change to which records a query finds: the page now shows a short prompt instead of results until there is a query or a type filter (a type alone still lists its records), and battle records no longer repeat their name and summary inside their keywords, since those are already the record's title and text.

| Built page         | Before | After  |
| ------------------ | ------ | ------ |
| Search, total      | 601 KB | 277 KB |
| HTML               | 318 KB | 14 KB  |
| Serialised records | 280 KB | 262 KB |
| Search, gzipped    | 125 KB | 79 KB  |

The home page, the battle catalog and the commander list were unchanged. All 133 unit and 89 end-to-end tests passed in Chromium, including a new test for the empty-search prompt and for browsing by type. Moving the records to a separate file loaded on the first search was proposed and not done.

## Phone performance on a local build (9 November 2026)

Lighthouse 13.5.0 ran in its default mobile mode (a mid-range phone on simulated slow 4G) with Playwright's Chromium against three local builds: the export of commit `59995ab`, a build with only the data changes, and the final build. A temporary local server applied gzip, as GitHub Pages does, and served route payloads under the names Linux builds use. Each page was audited three times per build, and the table gives the median. Lighthouse's CPU benchmark stayed between about 1,600 and 2,240 across the runs. These are lab results from one computer and are not comparable with the live-site tables below; the changes have not yet been measured on the live site.

| Page           | Performance  | Largest paint (s) | Total blocking time (ms) | Page weight (KB)  |
| -------------- | ------------ | ----------------- | ------------------------ | ----------------- |
| Home           | 58 → 88 → 90 | 6.5 → 3.6 → 3.6   | 409 → 99 → 90            | 1,026 → 460 → 456 |
| Battle catalog | 41 → 68 → 79 | 8.6 → 4.0 → 3.8   | 810 → 674 → 323          | 1,400 → 534 → 497 |
| Atlas          | 60 → 81 → 81 | 7.1 → 4.1 → 4.1   | 269 → 213 → 202          | 1,101 → 533 → 533 |
| Waterloo study | 86 → 89 → 91 | 3.9 → 3.5 → 3.4   | 155 → 77 → 89            | 546 → 381 → 381   |

Each cell reads baseline → data changes → final build. The Waterloo study was not edited directly and serves as a control; it improved because the narrative bundle described below no longer loads on it.

- **Page data.** The battle catalog passed the whole catalog to a client component, and the home page and the atlas passed every engagement with its full study. Each client view now receives only the fields it reads (`lib/projections.ts`). A unit test keeps study and narrative text out of those projections and bounds their size. Catalog HTML fell from 3,916 KB to 1,093 KB (770 KB to 64 KB gzipped), home from 1,851 KB to 257 KB (481 KB to 65 KB), and the atlas from 1,712 KB to 152 KB (465 KB to 52 KB).
- **JavaScript.** Client components imported the era list from `data/catalog.ts`, which put every campaign narrative in a 468 KB chunk (155 KB gzipped) loaded by every page that uses those components. The list now lives in `data/eras.ts`, the chunk is gone, and total JavaScript fell from 1,950 KB to 1,453 KB. A unit test stops client components importing the full data modules.
- **Catalog rendering.** The decorative map on each card drew 114 separate strokes; each repeated layer is now one path, taking the catalog from 24,764 DOM elements to 9,080. Cards use `content-visibility: auto`, so off-screen cards skip layout and paint. Main-thread work on the catalog fell from 4.2 s to 2.0 s.
- **Appearance.** Screenshots of the catalog, home and a war page at phone and desktop widths were compared with the baseline. War pages are identical; elsewhere most differences are antialiasing of at most 3 of 255 levels per channel. On the desktop catalog, card contents can move by up to one pixel, because each card now lays out independently on fractional column widths.

Unit tests (105), lint and type checks passed. The Playwright suite passed in Chromium (60 of 60) and Firefox (60 of 60). In WebKit the first run passed 59 of 60: the mobile navigation test timed out waiting for hydration while another process was rebuilding `out/`. Against an isolated build of these changes on `59995ab`, WebKit passed 60 of 60 and that test passed eight repeats out of eight. The largest paint on phones is now limited mainly by font loading and render-blocking CSS, which were not changed.

## Lighthouse on the live site (2 November 2026)

Lighthouse 13.5.0 was run against the deployed site (commit `c11ccf5`) with Playwright's Chromium, once per page in its mobile mode (a mid-range phone on simulated slow 4G) and once in its desktop mode. These are single lab runs, so scores move by a few points between runs.

| Page                | Mobile performance | Desktop performance | Accessibility | Best practices | SEO |
| ------------------- | -----------------: | ------------------: | ------------: | -------------: | --: |
| Home                |                 56 |                  98 |           100 |             96 | 100 |
| Battle catalog      |                 38 |                  89 |            98 |             96 | 100 |
| Waterloo study      |                 67 |                 100 |            98 |             96 | 100 |
| Atlas               |                 60 |                  99 |            98 |             96 | 100 |
| Napoleon profile    |                 88 |                 100 |           100 |             96 | 100 |
| Napoleon collection |                 88 |                 100 |           100 |             96 | 100 |
| Academy             |                 89 |                 100 |           100 |             96 | 100 |

Findings and fixes:

- Every page downloaded about 1.3 MB of other routes' data, prefetched by the sidebar and breadcrumb links as soon as they appeared (the battle catalog, home and atlas pages alone came to more than 1.1 MB). On a slow phone this competed with the page being opened: the Waterloo study's summary paragraph, its largest element, rendered at 10.8 s in the simulation. Shell and breadcrumb links, and links elsewhere to the catalog, the atlas and the home page, now prefetch only when the reader hovers, focuses or touches them, following the hover-triggered pattern in the Next.js documentation; the global search form no longer prefetches `/search`. A local check after the change found none of those three routes prefetched on any of the seven pages.
- With no icon declared, browsers requested `/favicon.ico` from the domain root, outside the project path, and got a 404; this was the only best-practices deduction. The site now declares `app/icon.svg`, the logo's swords mark, linked under the base path.
- Battle cards, the atlas selection card and the replay's phase title were `<h3>` headings directly after the page's `<h1>`. The catalog grid now has a visually hidden “Engagements” heading, and the other two are `<h2>`, styled as before.
- Still open: the battle catalog spends about 6.5 s of main-thread time on a simulated phone rendering 127 cards and carries its full catalog data. GitHub Pages' 10-minute cache lifetime cannot be changed from the site.

After the fixes were deployed (commit `4da3776`), the same audits were run again. A first repeat ran while the computer was busy (Lighthouse's CPU benchmark averaged 921, against 1895 for the baseline) and is not used; the second averaged 1825 and is comparable.

| Page                | Mobile performance | Desktop performance | Accessibility | Best practices | Page weight (mobile) |
| ------------------- | -----------------: | ------------------: | ------------: | -------------: | -------------------: |
| Home                |            56 → 52 |             98 → 97 |     100 → 100 |       96 → 100 |       2,244 → 844 KB |
| Battle catalog      |            38 → 39 |             89 → 88 |      98 → 100 |       96 → 100 |     2,486 → 1,041 KB |
| Waterloo study      |            67 → 87 |            100 → 99 |      98 → 100 |       96 → 100 |       1,903 → 458 KB |
| Atlas               |            60 → 56 |             99 → 98 |      98 → 100 |       96 → 100 |       2,323 → 913 KB |
| Napoleon profile    |            88 → 91 |           100 → 100 |     100 → 100 |       96 → 100 |       1,853 → 412 KB |
| Napoleon collection |            88 → 93 |           100 → 100 |     100 → 100 |       96 → 100 |       1,919 → 475 KB |
| Academy             |            89 → 93 |           100 → 100 |     100 → 100 |       96 → 100 |       1,831 → 343 KB |

Page weight fell by 58–81% on every page, and accessibility and best practices reached 100 everywhere. The Waterloo study's largest element now renders at 3.5 s on a simulated phone, against 10.8 s. The home page, the atlas and the battle catalog are unchanged within the variation between runs: their mobile cost comes from their own data and rendering (the atlas and its preview on the home page, and the catalog's 127 cards), not from prefetching, and is the next performance work.

## Final pass of the battle expansion (31 October 2026)

Date: 31 October 2026 (Europe/Warsaw). Environment: Windows, Node 24.20.0. This record covers the final pass (Stage G) after the battle expansion: 127 engagements and studies, 106 commanders, 33 wars, 79 campaigns, six collections, ten courses and fifteen exercises.

| Check                                     | Result                                                                                                                                                    |
| ----------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `npm run lint`                            | Passed, no warnings or errors                                                                                                                             |
| `npm run typecheck`                       | Passed, strict TypeScript                                                                                                                                 |
| `npm test`                                | 79 passed, 0 failed, 10 test files                                                                                                                        |
| `npm run db:seed`                         | Passed: 127 engagements, 106 commanders, 127 studies, 10 courses, 15 exercises, 9 media records                                                           |
| `npm run build`                           | Passed; 441 pages, the not-found page and `sitemap.xml`; `out/` is about 105 MB                                                                           |
| Internal links in the static export       | 444 HTML files, 13,746 root-relative links, every target present in `out/`                                                                                |
| Collection, campaign and commander pages  | All 194 opened in Chromium (both indexes, 6 collections, 79 campaigns, 106 commanders and the comparison): HTTP 200, a heading, no page or console errors |
| Full Playwright run against static export | **180 passed, 0 failed, 0 skipped** in 13.6 minutes; 60 each in Chromium, Firefox and WebKit                                                              |

The crawl and the full run used `scripts/serve-static.mjs` on the exported files. Each page also requested route prefetch payloads that 404 locally: a Windows build writes them as `battles/__next.battles/__PAGE__.txt`, while the client asks for `battles/__next.battles.__PAGE__.txt`. The deploy workflow builds on Linux, and the live site serves the requested name with HTTP 200, so readers are not affected.

Getting to a clean run took three test changes, none in the site. The first full run failed two of 180 tests. In Firefox, the search test checked results for `?type=Battle` before the page had applied the type from the URL, so the prerendered list (all types) still held Otto von Below's profile, whose text names the Monastir offensive; the test now waits for the type select to show "Battle". In WebKit, the test that opens every study's timeline ran out of its fixed 180-second budget: with 127 studies WebKit needs about two seconds each. The budget now scales with the number of studies (four seconds each). A second run, slowed by the computer going to sleep, and a third timed out in axe scans: axe takes 23 to 52 seconds on the 127-card catalog in every engine, close to the 45-second test limit, and longer on a study page while the other worker runs the timeline test. The accessibility scans now have 90 seconds. No scan reported a violation in any run.

A fresh database built from the migrations and seed holds 127 `Battle`, 106 `Commander`, 33 `War`, 79 `Campaign`, 523 `BattlePhase`, 15 `HistoricalDecision`, 45 `DecisionOption`, 10 `LearningCourse`, 51 `Lesson`, 51 `QuizQuestion`, 106 `CommanderSource`, 494 `BattleSource`, 425 `LessonSource`, 462 `HistoricalSource` and 368 `MediaResource` rows (9 curated media records and 359 linked readings). The working database has three more `HistoricalSource` rows and one more `MediaResource` row, left by replaced links (see below).

The sections below are the record of 24 October 2026, kept for its defects and history.

## Typography and motion update (24 October 2026)

Date: 24 October 2026 (Europe/Warsaw). Environment: Windows, Node 24.20.0, npm 11.19.0. Local servers were bound to loopback. The site is published to GitHub Pages by the deploy workflow; this record covers local verification of the typography and motion update before it is pushed.

### Completed checks

| Check                                                  | Result                                                                                                     |
| ------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------- |
| `npm run lint`                                         | Passed, no warnings or errors                                                                              |
| `npm run typecheck`                                    | Passed, strict TypeScript                                                                                  |
| `npm test`                                             | 41 passed, 0 failed, 8 test files                                                                          |
| `npm run build`                                        | Passed; 171 prerendered pages plus `sitemap.xml` from file-based routes                                    |
| Build with `BASE_PATH` and `SITE_URL` for GitHub Pages | Passed; canonical, Open Graph and sitemap URLs use `https://darkonaumovski.github.io/war-tactics-academy/` |
| `npm run db:setup`                                     | Passed; both checked-in migrations applied (`initial`, `course_ordinal`) and catalog populated             |
| Repeated `npm run db:seed`                             | Passed; no duplicate catalog records; the renamed campaign's old record removed                            |
| Full Playwright run against static export              | **135 passed, 0 failed, 0 skipped** in 5.6 minutes                                                         |
| Chromium / Firefox / WebKit                            | 45 passed each                                                                                             |
| Motion-sensitive tests, 4 repeats per engine           | 36 of 36 passed                                                                                            |
| Preloaded fonts / home page JavaScript                 | 2 files, 84 KB / 258 KB gzipped (223 KB before Motion)                                                     |

The browser runs built the static export and served it with `scripts/serve-static.mjs`, the same files that are deployed. The suite has 45 scenarios per engine (135 in total). No retries were configured and nothing was skipped.

The first full run with Motion failed two WebKit accessibility tests: a home section stayed transparent after the test scrolled quickly through the page. WebKit evaluated intersections too infrequently to see a block that was passed in one step, which a visitor jumping with the End key could also hit. The reveal now also checks on scroll whether a block has entered or been passed, and a test jumps straight to the end to cover this. A repeat run then exposed a test-only race (the scroll pass finished before hydration), so the audit helper repeats its scroll pass until every section is visible. After both changes, the full suite passed 135 of 135 and the motion-sensitive tests passed 36 of 36 repeated runs.

The original edition recorded 24 unit and 84 browser tests. Later updates recorded 33 unit and 102 browser tests, 38 unit and 114 browser tests, the static-export conversion, and 41 unit and 120 browser tests after the route restructure. This record reflects self-hosted typography and Motion animations.

### Database verification

Read-only SQLite queries after repeated setup confirmed:

| Entity              |                                            Count |
| ------------------- | -----------------------------------------------: |
| Battle / engagement |                                               29 |
| Commander           |                                               44 |
| War                 |                                               23 |
| Campaign            |                                               29 |
| BattlePhase         |                                               32 |
| HistoricalDecision  |                                                6 |
| DecisionOption      |                                               18 |
| LearningCourse      |                                                4 |
| Lesson              |                                               21 |
| QuizQuestion        |                                               21 |
| CommanderSource     |                                               44 |
| BattleSource        |                                               27 |
| LessonSource        |                                              109 |
| HistoricalSource    |                                               89 |
| MediaResource       | 37 (9 curated media records, 28 linked readings) |

`HistoricalSource` and `MediaResource` still contain rows for the three replaced source links. The seed upserts content and does not delete obsolete records, but it now replaces each battle's, commander's and lesson's source joins, so no join points at a replaced link. A fresh database contains only current sources.

### Important commands executed

```text
npm view next version
npm view react version
npm view prisma version
npm install --no-fund
npm exec prisma -- validate
npm exec prisma -- migrate dev --name initial
npm run db:generate
npm run db:setup
npm run db:seed
npm run lint
npm run typecheck
npm test
npm run test:e2e:chromium
npm exec playwright -- install firefox webkit
npm run test:e2e -- --project=firefox --project=webkit
npm run build
npm start
npm run test:e2e
node scripts/capture-preview.mjs
```

Stabilization update (extended courses and media library):

```text
npx prisma migrate dev --name course-ordinal --create-only
npm run db:setup
npm run db:seed
npm run lint
npm run typecheck
npm test
npm run build
npx playwright test --project=chromium
npm start
PLAYWRIGHT_BASE_URL=http://127.0.0.1:3000 npx playwright test
```

Content-depth update:

```text
npm run db:seed
npm run lint
npm run typecheck
npm test
npm run build
npx playwright test --project=chromium
npm start
PLAYWRIGHT_BASE_URL=http://127.0.0.1:3000 npx playwright test
PLAYWRIGHT_BASE_URL=http://127.0.0.1:3000 npx playwright test --project=webkit -g "no browser runtime errors" --repeat-each=5
PLAYWRIGHT_BASE_URL=http://127.0.0.1:3000 npx playwright test --project=webkit
```

Static export for GitHub Pages:

```text
npm run lint
npm run typecheck
npm test
npm run build
MSYS_NO_PATHCONV=1 BASE_PATH=/war-tactics-academy/ npm run build
MSYS_NO_PATHCONV=1 BASE_PATH=/war-tactics-academy/ PORT=3100 node scripts/serve-static.mjs
npx playwright test --project=chromium
npx playwright test
npx playwright test -g "no browser runtime errors" --repeat-each=4
```

Windows commands used the `npm.cmd` shim. Source files were formatted with Prettier. The Sites dependency helper initially failed to launch npm correctly on this Windows host; direct npm installation succeeded. Prisma's relative CLI database path was corrected to resolve against the workspace root. Restricted-shell user lookup prevented tsx from starting, so authorized local execution was used. An approval-review usage limit interrupted one diagnostic during the first session; it was successfully resumed after the user requested continuation.

### Defects found and fixed

- Streamed invalid-slug pages returned HTTP 200: removed the early root loading boundary and retained inline navigation feedback. Tests assert the actual 404 status and the custom page.
- The sidebar's theme switch could fall below a short viewport: made the sidebar scrollable and kept its children from shrinking.
- Small gold labels had insufficient contrast: increased their contrast in both themes.
- The logo accessible name did not include its full visible text: use its natural text alternative.
- Interactive atlas markers were nested within an image role: the SVG now has a group role with named keyboard controls.
- WebKit accepted early search input before React handlers attached: controlled catalog inputs remain disabled until hydration.
- WebKit skipped the skip-navigation anchor by default: explicitly set a zero tab index.
- The light palette had low-contrast primary button text, and animated color changes briefly produced low-contrast links: corrected the button color and removed text/background color transitions.
- Malformed fractional progress values could index a nonexistent scenario option: local persistence accepts only nonnegative integer progress values.

Found while completing the extended courses and media library:

- The two new courses were in the source data but not in the database, because it had not been re-seeded. Course order also depended on SQLite insertion order. Added a `LearningCourse.ordinal` column (migration `course_ordinal`), seeded it, and ordered the catalog query by it.
- The media library, portraits and seminar prompts had no styles. Added styles that match the existing panels in both themes and at mobile widths.
- Media cards labeled related records with raw slugs such as "normandy". They now show the record names, and the result count uses the singular for one resource.
- The commander profile note claimed "dated milestones" that no profile has. Restored the accurate editorial-status wording.
- Lesson pages used the generic site title. Metadata now resolves lesson titles.
- Unused optional fields (commander/war/campaign details, per-section source references, extra perspective fields) had types and schemas but no data or rendering. They were removed until content and UI exist for them.
- Lesson-specific readings were not stored in `LessonSource`, and media records were not in `MediaResource`. The seed now writes both and validates courses with a Zod schema.
- Next.js warned about smooth scrolling on `<html>` during route transitions. The root element now sets `data-scroll-behavior="smooth"`.

Found while deepening the historical content:

- A full check of all 88 source URLs found the dead National Archives Waterloo page (HTTP 410) and two dead commander sources (HTTP 404). They were replaced with verified pages; see the source audit.
- The Cannae study described the Cambridge excerpt as covering the preceding campaign. Reading it showed it introduces Livy and his text, so the note was corrected.
- Seeding left source joins for replaced links in place. The seed now replaces each record's source joins.
- War, campaign and exercise pages used the generic site title. Metadata now resolves their names.
- The Zod commander and research schemas would have silently stripped the new fields during seeding. They now validate them.

Found while converting to a static export for GitHub Pages:

- The global search box and the search page used plain HTML forms with action "/search", which ignore the base path and would have sent visitors to the wrong site under /war-tactics-academy/. Both now use next/form, which applies the base path.
- Request-time query strings cannot be rendered statically. Search and battle filters now read them in the browser, and the video tab moved to its own page.
- The portrait-fallback test blocked the Next image optimizer, which a static site does not use. It now blocks the archive host directly.

Found while restructuring the routes:

- The seed updated only the JSON payload of existing engagements, so a changed name, kind or campaign never reached the relational columns. It now updates them too.
- Renaming a campaign left its old record in the database, where it would have produced an empty campaign page. The seed now deletes campaigns that are no longer in the data.
- Generated route types in .next/ still referenced the removed catch-all route and failed type checking until regenerated.

Found while adding typography and motion:

- next/font preloads every listed subset, so the first configuration preloaded six font files (221 KB). The generated CSS declares all unicode ranges regardless, so only Latin is now preloaded (two files, 84 KB) and other ranges load when a page uses them.
- next/font rejects options passed through a shared variable; each family now lists its options literally.
- Scroll reveals could leave a section hidden after a fast jump in WebKit; reveals now also trigger once a section has been scrolled past.
- The preview screenshot script takes full-page captures without scrolling, which would show unrevealed sections as blank; it now emulates reduced motion.

### Screenshots and reports

- `docs/screenshots/home-desktop-viewport.png` — desktop first screen.
- `docs/screenshots/home-mobile-viewport.png` — mobile first screen.
- `docs/screenshots/home-desktop.png` — full desktop homepage.
- `docs/screenshots/home-mobile.png` — full mobile homepage.
- `docs/screenshots/waterloo-desktop.png` — full detailed study.
- `playwright-report/index.html` — latest HTML test report.
- `test-results/results.json` — latest machine-readable browser results.

Screenshots were captured from the production build and visually inspected. Temporary preview servers were stopped after verification; use `npm run dev` or `npm start` to restart locally. The screenshots remain available without a running server.

### Practical limits

Automated checks do not establish full WCAG conformance, scholarly consensus or a Lighthouse score. No screen-reader certification, production load test or deployment claim is made. See the source audits and roadmap for editorial, media and curriculum limitations.
