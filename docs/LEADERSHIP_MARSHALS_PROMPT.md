# Leadership Lessons, Volume 11: Napoleon's Marshals

**Status (30 November 2026):** chosen by the user as Volume 11, with the instruction to cover all twenty-six marshals. The plan below (readiness, the sources found, how "all of them" is covered, the phases, the question and a draft curriculum) was approved the same day. Phase P has begun: batch P1 adds profiles of Moncey, Jourdan, Augereau, Bernadotte, Brune, Mortier and Bessières, the rest of the 1804 active list (139 → 146), each from Dunn-Pattison and the 1911 _Britannica_, with their disagreements kept (`1a513d1`). Batch P2 adds the four honorary marshals, Kellermann, Lefebvre, Pérignon and Sérurier (146 → 150); the 1911 _Britannica_ has no entry for Pérignon, whose second source is Robert and Cougny's _Dictionnaire des parlementaires français_. That batch is `7ca9339`. Batch P3 adds the six later creations, Victor, Macdonald, Oudinot, Suchet, Gouvion Saint-Cyr and Poniatowski (150 → 156), which completes Phase P: every one of the twenty-six marshals has a profile. That batch is `4d39a63`. Phase S has begun: batch S1 adds studies of Gross Beeren, the Katzbach and Dennewitz (185 → 188 engagements), each from six or more sources read, chiefly Petre (1912), Keefe (1994–95), the memoirs of Macdonald and Oudinot and the 1911 _Britannica_; the profiles of Oudinot, Macdonald, Ney, Bernadotte, Blücher and Gneisenau link them. That batch is `1fbb047`. Batch S2 adds the second battle of Zurich (25–26 September 1799) under a new campaign, the Swiss campaign of 1799 (188 → 189), from Masséna’s memoirs (in French), Clausewitz (in German), the 1911 _Britannica_ and Dunn-Pattison; the profiles of Masséna, Soult, Mortier and Oudinot link it. That completes the four recommended studies of Phase S (`193b433`). Phase 0 is done and awaits approval: `docs/LEADERSHIP_EVIDENCE_MARSHALS.md` grades the fifteen planned lessons, folds the lessons on the Guard and the cavalry and on Berthier into others to leave thirteen (0–12), traces the sayings in the traps table, proposes a counter-case for each lesson and a pilot (lessons 0, 7 and 10), and recommends the route `/leadership/napoleons-marshals/` with all twenty-six marshals in `alsoCommanderSlugs`. The volume is scaffolded unlisted at `data/leadership/napoleons-marshals.ts`, and `lib/validation.ts` rejects the untraced and unattributed sayings. Phase 0 was approved with route B and is `72d05b9`. The pilot (batch M1) lists the volume at `/leadership/napoleons-marshals/` as in progress with lessons 0, 7 and 10: how to read the marshals, the autumn of 1813 and the Hundred Days, after reading Las Cases’s _Memorial_ and Grant’s preface for lesson 0 and the Encyclopedia Virginia entry on Lee for lesson 10; that batch is `f266c2c`. Batch M2 adds lessons 1–3 in curriculum order: the batons of 1804, the Republic’s generals and under his eye (`1419f87`). Batch M3 adds lessons 4–6: alone at Auerstedt, Zurich and Genoa, and Spain without a master (`6e871d0`). Batch M4 adds the last four, a marshal of another cause, Fontainebleau, the trial of Marshal Ney and the ledger, which answers the volume’s question; the volume is complete with thirteen lessons, and every one of the twenty-six marshals is named in at least one. That batch is `d74a27f`. Phase 3, step 1 is done: the volume is integrated across the site without new code, checked on the built site, and its README feature line is added; step 2, the comparison batch T10, is done: the volume is the eleventh column of `/leadership/compare/`, with seventeen entries under eleven problems, including a new fourteenth problem, commanding through others; two planned placements were not confirmed (presence and settlement), where the volume is named among those with no lesson. That batch is `8166132`. Phase 4 is planned below; its first step revises the profiles of Berthier, Murat, Masséna and Soult from the volume’s reading (`ea638c5`), and its second those of Lannes, Ney, Davout, Marmont and Grouchy, which completes the revision of the nine older profiles (`d1f5237`); step 3 adds the three decision exercises, which completes Phase 4 and awaits approval. The draft curriculum below is superseded by the evidence pass where they differ.

## Why this volume

The first volume (`data/leadership/napoleon.ts`) looked at the marshals from Napoleon's side: the corps system (`delegate-the-fight`, with Lannes), the personal staff (`a-headquarters-built-for-one-mind`, with Berthier), a command that hung on one mind (`the-bottleneck`, with Grouchy and Soult) and who could refuse him (`who-can-tell-you-no`, with Davout and Soult). Yi's `beyond-his-province` used Grouchy as its counter-case. This volume turns the view around. It is the first shared volume about subordinates as a group: twenty-six men given the same rank by the same master, who rose from the ranks, the old royal army and a foreign princely house, and who ended as kings, exiles, a victim of a mob, a man shot by firing squad and peers of the Bourbon restoration.

It must add, not repeat:

- **Subordinate command as a career.** What a corps commander needed and what an army commander needed, and why so many who had the first lacked the second.
- **Independent command without the master.** Spain, Portugal and the autumn of 1813, where marshals commanded alone or beside rival marshals, against Wellington and the Allied armies.
- **Loyalty as a decision.** 1814 (the abdication at Fontainebleau, Marmont's corps at Essonnes), 1815 (who rallied to Napoleon and who stayed with the king), Bernadotte and Murat turning against him, Poniatowski's Polish cause.
- **A record written against them.** Napoleon at St Helena blamed Grouchy, Ney and Marmont; the marshals answered in memoirs, and their families and rivals answered the memoirs.

## Covering all twenty-six

A twelve-to-fourteen-lesson volume cannot give each marshal a lesson, and twenty-six short biographies would not test anything. Proposed:

1. **Every marshal gets a profile.** Nine exist; seventeen are new (Phase P below). Each is written from its own sources read, as the earlier profile batches were.
2. **Every marshal appears in at least one lesson**, named in its `people` field so the lesson and the profile link each other. The coverage table at the end of this file assigns each marshal to the lessons that would carry him; the evidence pass checks it against what is read.
3. **Lessons stay thematic**, each built on two to four episodes with linked studies, as the template requires.

## Readiness

The marshals in the order of their creation (1804 active list, 1804 honorary list, later creations). "Studies" lists the catalog's engagement studies whose research text names him, found by a text search; profiled marshals' linked studies are their `battleSlugs`.

| Marshal           | Baton          | Profile                                 | Studies that name him                                                                           |
| ----------------- | -------------- | --------------------------------------- | ----------------------------------------------------------------------------------------------- |
| Berthier          | 1804           | `louis-alexandre-berthier`              | lodi, marengo, eckmuhl, wagram, borodino                                                        |
| Murat             | 1804           | `joachim-murat`                         | 9 linked; 14 name him                                                                           |
| Moncey            | 1804           | `bon-adrien-jeannot-de-moncey` (P1)     | none (one campaign narrative)                                                                   |
| Jourdan           | 1804           | `jean-baptiste-jourdan` (P1)            | talavera-1809, salamanca-1812, vitoria-1813                                                     |
| Masséna           | 1804           | `andre-massena`                         | 9 linked; 10 name him                                                                           |
| Augereau          | 1804           | `pierre-francois-charles-augereau` (P1) | montenotte, castiglione, arcole, jena-auerstedt, eylau                                          |
| Bernadotte        | 1804           | `jean-baptiste-bernadotte` (P1)         | ulm, austerlitz, jena-auerstedt, friedland, wagram, dresden, leipzig                            |
| Soult             | 1804           | `jean-de-dieu-soult`                    | 7 linked; 10 name him                                                                           |
| Brune             | 1804           | `guillaume-marie-anne-brune` (P1)       | none                                                                                            |
| Lannes            | 1804           | `jean-lannes`                           | 9 linked; 10 name him                                                                           |
| Mortier           | 1804           | `edouard-mortier` (P1)                  | friedland, talavera-1809, maloyaroslavets, la-rothiere, six-days-campaign, laon, arcis-sur-aube |
| Ney               | 1804           | `michel-ney`                            | 14 linked; 15 name him                                                                          |
| Davout            | 1804           | `louis-nicolas-davout`                  | 8 linked; 9 name him                                                                            |
| Bessières         | 1804           | `jean-baptiste-bessieres` (P1)          | aspern-essling, borodino                                                                        |
| Kellermann        | 1804, honorary | `francois-christophe-kellermann` (P2)   | none (the Kellermann at Marengo is his son)                                                     |
| Lefebvre          | 1804, honorary | `francois-joseph-lefebvre` (P2)         | eckmuhl (the Lefebvre at Acre is to check)                                                      |
| Pérignon          | 1804, honorary | `dominique-catherine-de-perignon` (P2)  | none                                                                                            |
| Sérurier          | 1804, honorary | `jean-mathieu-philibert-serurier` (P2)  | montenotte, lodi, castiglione                                                                   |
| Victor            | 1808           | `claude-victor-perrin` (P3)             | marengo, friedland, talavera-1809, berezina, dresden, la-rothiere                               |
| Macdonald         | 1809           | `jacques-etienne-macdonald` (P3)        | wagram, lutzen-1813, dresden, leipzig, hanau, laon, arcis-sur-aube                              |
| Oudinot           | 1809           | `nicolas-charles-oudinot` (P3)          | friedland, eckmuhl, wagram, berezina, dresden, laon, arcis-sur-aube                             |
| Marmont           | 1809           | `auguste-de-marmont`                    | 10 linked; 11 name him                                                                          |
| Suchet            | 1811           | `louis-gabriel-suchet` (P3)             | vitoria-1813 (in passing)                                                                       |
| Gouvion Saint-Cyr | 1812           | `laurent-de-gouvion-saint-cyr` (P3)     | castiglione, dresden, leipzig                                                                   |
| Poniatowski       | 1813           | `jozef-poniatowski` (P3)                | borodino, leipzig                                                                               |
| Grouchy           | 1815           | `emmanuel-de-grouchy`                   | eylau, friedland, ligny (Waterloo names him)                                                    |

Batons are dated from Dunn-Pattison's introduction (Victor "in 1808"; Macdonald, Oudinot and Marmont "after Wagram"); each profile checks its date against a second source.

**What the catalog lacks:** Moncey, Brune, Pérignon and Kellermann (as marshal) appear in no study; Suchet, the most successful marshal in Spain, only in passing. The 1813 defeats in independent command (Gross Beeren, the Katzbach, Dennewitz), Masséna's Zurich and the sieges of Saragossa have no studies. The catalog's 42 Napoleonic studies are otherwise strong on the marshals in Napoleon's own battles.

## Sources found (checked 30 November 2026)

Opened in this session; each must still be read for what it is cited for.

| Source                                                                                                                | Where                                                                                                                          | Covers                                                                                                                                                                                                                                                                   |
| --------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| R. P. Dunn-Pattison, _Napoleon's Marshals_ (London: Methuen, 1909)                                                    | Internet Archive `napoleonsmarshal00dunnuoft` (text downloaded); also `cu31924024333795`                                       | A chapter on each of the twenty-six, and an introduction on the creation of 1804 and the later batons. Hostile to Napoleon and written for a British reader; its quotations of Napoleon carry no references and must be traced before use                                |
| Major John M. Keefe, _Failure in Independent Tactical Command: Napoleon's Marshals in 1813_ (SAMS monograph, 1994–95) | Internet Archive `DTIC_ADA293453`, approved for public release (US government work)                                            | Oudinot at Gross Beeren, Macdonald at the Katzbach, Ney at Dennewitz. Argues from Napoleon's correspondence of 10 August – 8 September 1813 that guidance was adequate and that the failure was one of command and control: small staffs and the step from corps to army |
| _Recollections of Marshal Macdonald_, ed. Camille Rousset (English, 1892–93)                                          | Internet Archive `recollectionsofm00macduoft`                                                                                  | Macdonald's own account, including the Katzbach and Fontainebleau                                                                                                                                                                                                        |
| _Memoirs of Marshal Oudinot_, compiled by the Duchesse de Reggio (English, 1896)                                      | Internet Archive `memoirsofmarshal00oudiuoft`                                                                                  | Oudinot's career through his wife's compilation; Gross Beeren, the Berezina                                                                                                                                                                                              |
| _Memoirs of Marshal Ney, published by his family_ (English, 1833–34)                                                  | Internet Archive `memoirsofmarshal00neymuoft`, `vol1memoirsofmar00bulo`, `vol2memoirsofmar00bulo`                              | Ney's early career, as his family chose to present it; coverage of the later years to check                                                                                                                                                                              |
| Marmont, _Mémoires du duc de Raguse_ (French, 1857), nine volumes                                                     | Internet Archive `mmoiresdumar02marmuoft` and others                                                                           | Marmont's defence of Essonnes and Portugal. Answered in the same year by Laurent's _Réfutation des Mémoires du maréchal Marmont_ (`rfutationdesmmo01laurgoog`) and by Prince Napoléon's observations (`bub_gb_pR3Vl7ca7OEC`)                                             |
| _Mémoires de Masséna_, ed. General Koch (French, 1848–50)                                                             | Internet Archive `mmoiresdemassen03massgoog` and others                                                                        | Masséna's campaigns from his papers, including Zurich and Genoa                                                                                                                                                                                                          |
| _Mémoires du maréchal de Grouchy_ (French, 1873)                                                                      | Internet Archive `mmoiresdumarcha04grougoog` and others                                                                        | Grouchy's and his family's case on 1815                                                                                                                                                                                                                                  |
| _The Memoirs of Baron de Marbot_ (English, 1892)                                                                      | Internet Archive `memoirsofbaronde01marbuoft`                                                                                  | An aide-de-camp to Augereau, Lannes, Murat and Masséna; vivid and unreliable, to be used as a witness with a stake                                                                                                                                                       |
| _1911 Encyclopædia Britannica_ on Wikisource                                                                          | Entries confirmed for Moncey, Brune and Bessières and already used for Grouchy; the others' page titles to find in the browser | One short neutral entry per marshal, a second source for the profiles                                                                                                                                                                                                    |
| Fondation Napoléon biographies                                                                                        | Already the profile source for seven marshals                                                                                  | To check for the other seventeen                                                                                                                                                                                                                                         |

Not yet found: Napoleon's _Correspondance_ for August–September 1813 (Keefe's evidence; the published volumes are on the Internet Archive and Gallica), Suchet's _Mémoires_ on Aragon, Gouvion Saint-Cyr's memoirs, Davout's correspondence, the record of Ney's trial, and F. Loraine Petre's campaign histories (1900s, public domain) as a modern-method narrative of 1813. Project Gutenberg was in maintenance again. Delderfield (1962–66), Macdonell (1934), Young (1973) and later books are in copyright and are not used.

## Phases

1. **Phase P: profiles (seventeen new; the catalog goes from 139 to 156 profiles).** Before the studies, so the studies and the evidence pass can link every marshal. Three batches, each from Dunn-Pattison's chapter plus a second source read (the 1911 _Britannica_, the Fondation Napoléon, or a memoir):
   - P1, the rest of the 1804 active list: Moncey, Jourdan, Augereau, Bernadotte, Brune, Mortier, Bessières.
   - P2, the 1804 honorary list: Kellermann, Lefebvre, Pérignon, Sérurier.
   - P3, the later creations: Victor, Macdonald, Oudinot, Suchet, Gouvion Saint-Cyr, Poniatowski.
     A profile links only the studies whose text names him in a role worth linking. The nine existing profiles are revised in Phase 4, from the volume's reading.
2. **Phase S: studies.** Recommended four, each from four or more sources read (dates and commands below are from memory and are to be confirmed by the reading):
   - **Gross Beeren** (23 August 1813), Oudinot; **the Katzbach** (26 August 1813), Macdonald; **Dennewitz** (6 September 1813), Ney. All three join the campaign "German campaign of 1813". Sources: Keefe, Napoleon's correspondence, Macdonald's and Oudinot's memoirs, Dunn-Pattison, Petre if found, and the Prussian and Swedish side from a source read (Blücher's and Bülow's commands; Bernadotte commanded the Army of the North at Gross Beeren and Dennewitz).
   - **Zurich** (25–26 September 1799), Masséna: the marshals' best independent victory before the Empire, as the counter-case to 1813. A new campaign in the war `french-revolutionary`, provisionally "Swiss campaign of 1799". Sources: Masséna's _Mémoires_, Dunn-Pattison, the 1911 _Britannica_, and the Swiss and Russian side from a source read.
   - _Optional:_ **Saragossa** (1808–1809; Moncey, Lannes, Mortier) under the Peninsular War, and **Valmy** (1792; Kellermann), each only if four sources can be read. Without them Moncey, Brune, Pérignon and Kellermann enter the lessons through their profiles and the 1814–1815 lessons rather than through a study.
3. **Phase 0: the evidence pass.** `docs/LEADERSHIP_EVIDENCE_MARSHALS.md`: grade each lesson, trace the sayings, check the coverage table, and settle the curriculum. Scaffold `data/leadership/napoleons-marshals.ts` unlisted, as a shared volume (`commanderSlug` and `alsoCommanderSlugs`, as Grant and Lee and Hannibal and Scipio are).
4. **Pilot and batches** of two to four lessons, with full checks and approval before each commit.
5. **Phase 3:** integration, README feature line and a comparison batch (T10) adding the volume to `/leadership/compare/`, with an eleventh column.
   Planned in detail in the Phase 3 plan below, after the volume was completed (`d74a27f`).
6. **Phase 4:** revision of the nine older marshal profiles from the volume's reading, and decision exercises (candidates: Grouchy on the morning of 18 June 1815, Davout at Auerstedt, Marmont at Essonnes, Masséna before the Lines of Torres Vedras). Planned in detail in the Phase 4 plan below.

### Phase 3 plan (1 December 2026)

Two commits, as for the Yi volume (`29c238c`, then batch T9 `814d7cc`), each shown for approval first.

**Step 1, integration (done; no new code).** Checked on the built site: the Leadership Lessons hub lists the volume as complete, with no in-progress note, and its card fits at 375 pixels; `/leadership/napoleons-marshals/` shows thirteen lessons in six parts and the strength-and-shadow table (fourteen rows with the header); all twenty-six marshals' profiles link the volume; the thirteen counter-case profiles link back to their lessons (Grant, Parmenion, Scharnhorst, Longstreet, Blücher, Archduke Charles, Wellington, Gneisenau, Masinissa, Hindenburg, Lee, Prince Regent Alexander and Napoleon); the twenty-seven linked engagement studies link their lessons; search finds the lessons; and the sitemap lists all fourteen routes. No defect was found. The README feature line and the release row for `d74a27f` are added.

**Step 2, comparison batch T10.** The volume becomes the eleventh column of `/leadership/compare/`. Every placement below is to be confirmed against the lesson's own claim and text when the note is written; each affected note gains a marshals passage and a closing condition drawn only from the linked lessons.

| Problem                       | Marshals lessons                                 | Why                                                                                                                                         |
| ----------------------------- | ------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------- |
| Reading the record            | `how-to-read-the-marshals`, `alone-at-auerstedt` | Napoleon's verdicts against the marshals' memoirs; a victory played down in the bulletins                                                   |
| Taking over an organisation   | `the-republics-generals`                         | Bonaparte inheriting the Republic's older generals in 1796, and honouring the past while giving the commands to others                      |
| Rebuilding after defeat       | none                                             | No lesson's claim is about rebuilding; Suchet in Aragon is an episode, not a claim                                                          |
| Presence and shared risk      | `under-his-eye`                                  | What the chief's presence did for his subordinates, and what it hid; to confirm against the problem's question, which is about sharing risk |
| Reading the enemy             | `the-autumn-of-1813`                             | The allies' Trachenberg plan read Napoleon's system and fought his lieutenants                                                              |
| Who can tell you no           | `fontainebleau`                                  | The marshals telling Napoleon to stop, together and to his face                                                                             |
| The government at home        | `zurich-and-genoa`, `spain-without-a-master`     | Masséna refusing the Directors' plan, and the archduke recalled by his court; Spain directed from Paris                                     |
| When to stop, when to persist | `fontainebleau`, `zurich-and-genoa`              | Ending the war in 1814; holding Genoa one more week                                                                                         |
| What cannot be replaced       | `the-hundred-days`                               | 1815 fought without Berthier                                                                                                                |
| Succession                    | `fontainebleau`, `the-hundred-days`              | The abdication for his son; the marshals' twenty-six answers when the chief fell and returned                                               |
| Allies and coalitions         | `a-marshal-of-another-cause`                     | Bernadotte and Poniatowski, partners whose first loyalty lay elsewhere                                                                      |
| Victory and settlement        | `the-trial-of-marshal-ney`, or none              | The restored monarchy's settlement made an example of Ney; to confirm, or name the volume among those with no lesson                        |
| Who pays                      | `the-ledger`                                     | The ledger's second column                                                                                                                  |

That is seventeen entries under twelve problems if all are confirmed.

**Proposed new fourteenth problem: "Commanding through others"**, asking: what does a leader's way of directing subordinates make them able to do without him? It is the marshals volume's question, and five other volumes have a lesson on it:

- the marshals: `under-his-eye`, `alone-at-auerstedt`, `the-autumn-of-1813`;
- Napoleon: `delegate-the-fight` (the corps and its commanders);
- Wellington: `a-short-leash` (subordinates he did not trust);
- Caesar: `lieutenants` (delegation and its failures);
- Grant and Lee: `the-divided-army` (Lee's trust in Jackson);
- Slim: `the-subordinate-with-a-patron` (Wingate);
- the other volumes to be checked in the batch, and named as having no lesson where none is found.

**The grid.** With eleven volumes, the last row above 1200 pixels holds two columns of three, which needs no change; the rule that spans a lone tenth column no longer applies and can be removed. Between 760 and 1200 pixels, two columns would leave the eleventh alone on its row; recommended: there, a lone last column spans the row and lays out its cards two across, as the tenth did above 1200 pixels. The heading becomes "The same problem, eleven records", and the page's description names the marshals. Tests count the new column, cards and problem; a source-audit section records the placements, and the commit carries the README row for the Step 1 commit.

### Phase 4 plan (1 December 2026)

Three commits, as for the Yi volume (`d8b5c26`, `9ba6b34`, `f7fb9f6`), each shown for approval first. Every fact comes from sources read and audited for the volume, or read in the batch and recorded; no troop, casualty or loss figures.

**Step 1, four older profiles revised (done, `ea638c5`).** Berthier, Murat, Masséna and Soult had profiles written for the Napoleon volume or earlier, before Dunn-Pattison was read. Each is rewritten from his Dunn-Pattison chapter (I, II, III and V), read in full for this step, and from what the volume's lessons found, keeping the linked source (the Fondation Napoléon, or Garnier's entry in the _Dictionnaire Napoléon_ for Soult) and its disagreements with Dunn-Pattison: Berthier's orders of April 1809 and the bridge at Leipzig; Murat's failures in mixed command and his dealings of 1813–1814; Masséna at Zurich, his plunder and Clausewitz's verdict; Soult's wait at Austerlitz, Oporto and the staff of 1815. Masséna gains a link to Marengo (Genoa), and Soult to Talavera and Badajoz, whose studies give them a part.

**Step 2, the other five (done).** Lannes, Ney, Davout, Marmont and Grouchy, from Dunn-Pattison's chapters VI, VII, VIII, X and XX and the lessons that discuss them at length (`under-his-eye`, `alone-at-auerstedt`, `the-autumn-of-1813`, `fontainebleau`, `the-hundred-days`, `the-trial-of-marshal-ney`).

**Step 3, three Decision Room exercises (done)** (48 → 51), each told as the commander knew it, with one historical option and two counterfactuals, the historical one placed in a different position each time:

| Exercise                                  | Study         | The decision                                                                                                                                                                | Sources (read for the volume)                                                                                |
| ----------------------------------------- | ------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| Masséna before Zurich, September 1799     | `zurich-1799` | Strike Korsakov before Suvorov arrives (historical); hold the Albis and wait for the allies to move; or turn first against Suvorov in the mountains                         | Koch's _Mémoires de Masséna_ (in French); Clausewitz (in German); Dunn-Pattison, ch. III; the Zurich study   |
| Macdonald on the Katzbach, 26 August 1813 | `katzbach`    | Advance across the flooded rivers on Blücher as ordered, with divisions detached (historical); hold the line of the Katzbach; or concentrate the whole army before crossing | Macdonald's _Recollections_; Petre (1912), ch. XV; Keefe; the Katzbach study                                 |
| Grouchy on the morning of 18 June 1815    | `waterloo`    | Keep to his orders and march on Wavre (historical); march to the sound of the guns, as Gérard urged; or divide his force between the two                                    | Dunn-Pattison, ch. XX; the 1911 _Britannica_ on Grouchy; Las Cases's account of Waterloo; the Waterloo study |

Three candidates in the phase list are replaced. Davout at Auerstedt is already in the Decision Room (`stand-at-auerstedt`). Masséna before the lines of Torres Vedras would retell the study that `relieve-ciudad-rodrigo` already uses from Wellington's side, and Masséna's memoirs of 1810 have not been read. Marmont at Essonnes was a political choice at no battle, and no study fits it; it stays in `fontainebleau`.

## The question that organises the volume

> **Why did men who won under Napoleon's eye so often fail out of it: their talent, his system, or the problems he handed them — and how much of the answer was written by Napoleon himself?**

The candidate answers, each with its witnesses:

- **Talent:** they were brave tacticians, chosen for loyalty and courage, not for judgement (Napoleon at St Helena; Dunn-Pattison on the "fortunate mediocrities").
- **The system:** he kept the plan to himself, gave orders not intentions, and built no staff below his own, so they were never trained for army command (Keefe's command-and-control argument; the first volume's headquarters lesson).
- **The problem:** independent commands came where the war was hardest — Spain, Portugal, 1813 — against Wellington and the Allied armies with Bernadotte, his former marshal, among them.
- **The record:** St Helena blamed the marshals; their memoirs blamed him and each other.

Test the premise. Davout at Auerstedt and Hamburg, Masséna at Zurich and Genoa, and Suchet in Aragon succeeded out of his sight. Ney, Murat and Lannes are remembered for courage under his eye. Do not choose in advance.

A second thread runs beside it: **what did a marshal owe Napoleon, and what did Napoleon owe the marshals?** It is answered in Part IV, by 1814 and 1815.

## Traps to trace, not repeat

| Saying or story                                                                                | Problem to resolve                                                                                                                          |
| ---------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| "Every soldier carries a marshal's baton in his knapsack"                                      | Dunn-Pattison calls it a popular saying of the army. Find who first printed it, or ban it                                                   |
| Napoleon's speech to the marshals that their title gave rank at court but no authority         | Dunn-Pattison quotes it without a reference. Trace it or do not quote it                                                                    |
| Masséna's grunt at being "one of fourteen"                                                     | Dunn-Pattison again; trace it                                                                                                               |
| Ney "the bravest of the brave"                                                                 | Who said it, when, and in what words                                                                                                        |
| Grouchy's failure to march to the sound of the guns                                            | Gérard's advice, the timing and wording of the orders, Grouchy's and Napoleon's versions; the first volume and Yi's lesson already touch it |
| Napoleon's verdicts at St Helena (Ney, Murat, Grouchy, Masséna "the spoiled child of victory") | From Las Cases, Gourgaud, Montholon or O'Meara: each with its compiler and his stake, or not at all                                         |
| Marmont the traitor ("raguser")                                                                | The word, the events at Essonnes on 4–5 April 1814, Marmont's own defence and its refuters                                                  |
| Ney's last words and the firing squad                                                          | Several versions; give one with its source or none                                                                                          |
| Bernadotte as traitor or as Swedish statesman                                                  | Both sides with their stakes                                                                                                                |
| Davout as the "Iron Marshal"                                                                   | A later nickname; find its source                                                                                                           |
| Any ranking of the marshals                                                                    | No ratings, as for every volume                                                                                                             |

**Claims you must not use:** retrospective diagnoses (Ney after Russia, Murat's moods, Berthier's last days); the popular-psychology list in the Napoleon prompt; casualty or army figures as fact; any statement of what a marshal thought or felt that his own or a witness's words do not record.

## Draft curriculum (a research plan, not a source)

Fourteen lessons in five parts, to be settled by the evidence pass. Slugs are provisional.

**Orientation**

0. `how-to-read-the-marshals` — Memoirs, refutations and St Helena: who wrote the marshals' record and against whom (Marmont and his refuters, Macdonald, Oudinot's widow, Ney's family, Grouchy's son, Marbot, Napoleon's companions).

**Part I: Making a marshal**

1. `the-batons-of-1804` — Why these eighteen, why honorary batons for four old generals, and what the rank did and did not give (all of the first creation).
2. `the-republic-s-generals` — Valmy, Fleurus, Italy: the older soldiers who taught the army before Napoleon commanded it (Kellermann, Jourdan, Sérurier, Pérignon, Lefebvre, Moncey, Brune, Augereau).

**Part II: Under his eye**

3. `the-corps-commander` — What Napoleon asked of a corps and of the man leading it, built on `delegate-the-fight` (Davout, Lannes, Soult, Ney, Bernadotte, Mortier).
4. `alone-at-auerstedt` — Davout's corps against the main Prussian army while Bernadotte's stayed out of both battles: initiative and its absence on the same day.
5. `the-guard-and-the-cavalry` — Murat and Bessières: the reserve cavalry, the Guard held back at Borodino, courage as a method.
6. `the-man-beside-him` — Berthier, and 1815 without him (Soult as chief of staff), built on `a-headquarters-built-for-one-mind`.

**Part III: Out of his sight**

7. `zurich-and-genoa` — Masséna in independent command in 1799–1800, the counter-case the volume needs early.
8. `spain-without-a-master` — Marshals beside each other in the Peninsula: Soult, Victor, Jourdan with King Joseph, Ney under Masséna in Portugal, Marmont, Mortier, Lannes at Saragossa, and Suchet in Aragon as the exception.
9. `the-autumn-of-1813` — Gross Beeren, the Katzbach and Dennewitz (Oudinot, Macdonald, Ney), with Gouvion Saint-Cyr at Dresden: Keefe's argument tested.
10. `a-marshal-of-another-cause` — Poniatowski and Bernadotte: a Polish prince's cause and a French marshal who became Sweden's crown prince and fought him.

**Part IV: The reckoning**

11. `fontainebleau` — April 1814: the marshals who told him to abdicate (Ney, Macdonald, Oudinot, Lefebvre, Moncey), Marmont at Essonnes, Augereau at Lyon, Murat's treaty with Austria.
12. `the-hundred-days` — Who rallied and who did not (Davout, Soult, Suchet, Grouchy, Brune, Mortier; Marmont, Victor, Macdonald, Oudinot with the king; Murat's own war; Berthier's death), and Grouchy's day at Wavre.
13. `the-trial-of-marshal-ney` — The court martial that would not judge him (Moncey's refusal, the marshals on the bench), the Chamber of Peers, and what his comrades did; Brune's and Murat's deaths the same year.

**What remains**

14. `the-ledger` — Answers the question and invites the reader to argue the opposite.

### Coverage

Every marshal is named in at least one lesson's `people` field; this table is to check against the evidence pass.

| Marshal    | Lessons         | Marshal           | Lessons   |
| ---------- | --------------- | ----------------- | --------- |
| Berthier   | 1, 6, 12        | Bessières         | 1, 5      |
| Murat      | 1, 5, 11–13     | Kellermann        | 1, 2      |
| Moncey     | 1, 2, 11, 13    | Lefebvre          | 1, 2, 11  |
| Jourdan    | 2, 8            | Pérignon          | 1, 2, 13  |
| Masséna    | 1, 7, 8         | Sérurier          | 1, 2      |
| Augereau   | 1, 2, 11        | Victor            | 8, 12, 13 |
| Bernadotte | 1, 4, 10        | Macdonald         | 0, 9, 11  |
| Soult      | 3, 6, 8, 12     | Oudinot           | 0, 9, 11  |
| Brune      | 1, 2, 12, 13    | Marmont           | 0, 8, 11  |
| Lannes     | 3, 8            | Suchet            | 8, 12     |
| Mortier    | 3, 8, 12        | Gouvion Saint-Cyr | 0, 9      |
| Ney        | 3, 8, 9, 11, 13 | Poniatowski       | 10        |
| Davout     | 3, 4, 12        | Grouchy           | 0, 12     |

Several of these placements rest on memory of the period (Moncey and the court martial, the marshals at Fontainebleau, who rallied in 1815) and must be confirmed by reading before they are written.

## Rules

The earlier volumes' rules hold (`docs/LEADERSHIP_VOLUME_TEMPLATE.md`, `docs/LEADERSHIP_YI_PROMPT.md`): read `AGENTS.md` first; cite only what was read in the session and record it in `docs/SOURCE_AUDIT.md`; paraphrase French sources in your own words and name the language; no invented quotations, figures, ratings, diagnoses or management-book voice; conditional claims with a failed case from the catalog in every lesson; judge by what was knowable; keep the human cost in view, including the soldiers, the Spanish and Russian civilians and the prisoners; even-handed witnesses with their stakes; batches of two to four with the full checks, the diff shown and approval before each commit, and no push without the user's go-ahead.
