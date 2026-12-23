# Battle diagram scan (Phase 0)

Scan of 12 December 2026. It prepares `docs/PRODUCT_ROADMAP.md`, Priority 1, item 3: "Develop battle-specific interpretive diagrams with documented geometry provenance; use georeferenced overlays only where source quality supports them. Preserve a text equivalent." Nothing on the site changes in this phase.

## What the site shows now

Every one of the 189 studies has a "Battlefield study" panel (`components/battle-map.tsx`) labelled "Conceptual schematic · not to scale". It draws the same picture for every battle: three blue and three red blocks over a decorative terrain (`components/cartography.tsx`, whose own label says it is "not a historical survey"), shifted a few pixels per phase, with one dashed arrow. Fifteen naval engagements get rounded blocks instead of square ones. The panel steps through the study's phases (four to six each: 133 studies have four, 54 have five, two have six), and its text, not its picture, carries the battle. The overlay's accessible label says so honestly: "formations and arrows are explanatory, not verified troop positions".

So the gap the roadmap names is real: no study has a picture of its own battle. What the site already has, and a diagram could build on:

- **Phases** written for every study, each with a title, a time and a description.
- **Sources** for every study, five for most, with section-level references.
- **Linked maps**: after the media round, 120 studies link at least one West Point atlas map, and the library holds period depictions for some.
- **A location** (latitude and longitude) for every engagement, used by the atlas.

## Where documented geometry can come from

A diagram can show three kinds of thing: terrain (rivers, coasts, heights, towns, roads), positions (where each force stood in a phase) and movements. Each needs a source that can be cited for it. Three kinds of source were checked.

**Period and scholarly plans in the public domain.** These are the best evidence for positions, because a named historian drew them and argued for them. All were found on the Internet Archive, with OCR text that lets their plans be located:

| Source                                                                                                                | Covers                         | Checked                                                                                                                                                                                                                                                                                                                                                                         |
| --------------------------------------------------------------------------------------------------------------------- | ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kromayer and Veith, _Schlachten-Atlas zur antiken Kriegsgeschichte_ (1922–29), 120 maps on 34 plates                  | Greek and Roman battles        | Item `kromayerveithschlachtenatlas`; its text discusses Marathon, the Granicus, Issus, Gaugamela, the Hydaspes, the Trebia, Trasimene, Cannae, Baecula, the Metaurus, Ilipa, Zama, Cynoscephalae, Pydna, Bibracte, the Sabis, Gergovia, Alesia, Ilerda, Dyrrhachium, Pharsalus, Munda, Actium, Tyre and Halicarnassus. The OCR is poor, so each plate must be confirmed by eye. |
| Kromayer and Veith, _Antike Schlachtfelder_ (from 1903)                                                               | The arguments behind the atlas | Several volumes, two marked public domain                                                                                                                                                                                                                                                                                                                                       |
| T. A. Dodge, _Alexander_ (1890), _Hannibal_ (1891), _Caesar_ (1892), _Gustavus Adolphus_ (1895), _Napoleon_ (1904–07) | Plans throughout               | _Hannibal_'s list of plans gives Cannae under a "First Theory" and a "Second Theory", each in two phases: the site's disputes can be drawn, not only described                                                                                                                                                                                                                  |
| W. Siborne, _The Waterloo Campaign, 1815_ (1894–1900 editions)                                                        | 1815                           | Several copies marked not in copyright                                                                                                                                                                                                                                                                                                                                          |
| _Atlas to Accompany the Official Records of the Union and Confederate Armies_ (1891–95)                               | The Civil War                  | Item `atlastoaccompany00unit`; a US government work                                                                                                                                                                                                                                                                                                                             |
| J. E. Edmonds, _Military Operations, France and Belgium, 1918_, maps volume                                           | The Western Front in 1918      | Item `dli.csl.7892`; the British official history                                                                                                                                                                                                                                                                                                                               |
| C. E. W. Bean, _The Story of ANZAC_ (1921, 1924)                                                                      | Gallipoli                      | Volumes 1 and 2; already cited by the Gallipoli study                                                                                                                                                                                                                                                                                                                           |
| The US Army's "Green Books" and the British official histories of the Second World War (Kirby on Burma)               | 1941–45                        | Already cited by about a dozen studies, through HyperWar and the Center of Military History                                                                                                                                                                                                                                                                                     |

Studies that already cite such a work: Oman's _Peninsular War_ (nine studies), Petre (four), Siborne (Waterloo), Dodge (Breitenfeld), the official histories (eight) and Kirby (seven).

**Modern staff maps.** The West Point atlases, linked for 120 studies, are the clearest modern reconstructions, but the Department of History asks that permission be sought to reprint them. Reading positions off them and redrawing them with a citation is not reprinting, but it leans on one modern interpretation per battle. They are best used as a cross-check on the public-domain plans, not as the only source.

**Base geography.** Natural Earth (public domain) is too coarse at battlefield scale. OpenStreetMap is detailed but modern: rivers have moved (the Aufidus at Cannae is the classic case) and its data carry an attribution licence (ODbL). For most battles the terrain should come from the same plan as the positions, so that the picture shows one historian's battlefield rather than a modern map with old positions laid over it.

## The evidence by collection

These are estimates for planning; each battle's evidence is confirmed in its batch.

| Collection                                              | Studies | Best plan source                                                                                                                   | Site certainty                                                                |
| ------------------------------------------------------- | ------- | ---------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| Alexander                                               | 12      | Dodge, Kromayer–Veith                                                                                                              | Most battle sites argued; the Hydaspes crossing and the Persian Gate disputed |
| Rome and Hannibal                                       | 27      | Dodge, Kromayer–Veith                                                                                                              | Several disputed: Cannae's bank, Zama, Trasimene, Teutoburg                   |
| Napoleon and Wellington                                 | 46      | Dodge, Oman, Petre, Siborne                                                                                                        | Secure                                                                        |
| Other (early modern, medieval, Asia, Africa, Civil War) | 44      | Mixed: the Official Records Atlas for the Civil War, Dodge for Breitenfeld; text only for most Asian, African and medieval battles | Mixed                                                                         |
| Serbian Front                                           | 14      | Austrian and Serbian official histories, not yet checked; West Point maps for nine                                                 | Secure, but plans not yet found in the public domain                          |
| First World War                                         | 16      | Edmonds, Bean                                                                                                                      | Secure                                                                        |
| Second World War                                        | 30      | US Army and British official histories                                                                                             | Secure                                                                        |

Roughly 120 studies have a public-domain plan, or one that is very likely to exist, and about 70 rest on texts alone: most Korean, Japanese, Indian, Mongol, Arab and African engagements, and the Serbian Front until its official histories are checked.

## A format for documented geometry

Each diagram would be a JSON file, `data/diagrams/<slug>.json`, validated by a schema in the way `lib/media.ts` validates the media library:

- **frame**: `schematic` (positions relative to one another, drawn to the plan's own layout, with a scale note) or, only where justified, `georeferenced` (longitude and latitude, with the base map credited).
- **sources**: each an index into the study's own `sources` or a new public-domain plan with title, URL and publisher, and a note of what it supplies (terrain, positions, movements).
- **terrain**: rivers, coasts, heights, towns and roads, each a path in frame coordinates with a label and a source.
- **phases**: one entry for each of the study's phases, in the same order. Each lists units (side, label, shape, position) and movements (path, side, label), and every unit and movement carries a source and a confidence level: **attested** (stated by an ancient or period source), **reconstructed** (drawn by a named modern historian from the sources) or **conjectural** (the diagram's own inference, kept to a minimum).
- **disputes**: where historians disagree on the ground, the alternatives, each with its source, so that the panel can switch between them, as Dodge does for Cannae.
- **text**: a short written equivalent for each phase, saying what the picture shows and how sure it is.

The tests would check that every unit, movement and terrain feature points to a real source, that a diagram's phases match its study's, that confidence values are valid and that every phase has its text.

The panel would draw the diagram where one exists: line style showing confidence (solid attested, dashed reconstructed, dotted conjectural), a legend, a "Diagram after …" line naming its plan, the dispute switch, and the text equivalent below the picture, readable without it. Battles without a diagram keep the present conceptual panel and its label.

## Recommendations

1. **Schematic frames first.** Draw diagrams in the frame of their plan, not on a modern map. Georeference only later and only for battles whose ground is certain and whose plan is surveyed (Waterloo, Gettysburg, the Normandy beaches), if at all.
2. **Public-domain plans as the evidence, West Point as the check.** Each diagram names the plan it follows; where a West Point map disagrees, the disagreement becomes a dispute or a note.
3. **Show disputes, don't hide them.** Cannae, Zama, Trasimene and the Hydaspes are taught better with two pictures than with one confident one.
4. **No diagrams from texts alone, for now.** The roughly 70 text-only engagements keep the conceptual panel until a plan is found; a source check for them comes last.

## Decisions for you

1. **West Point as a source.** Recommended: use its maps only as a cross-check, citing them where they confirm or contradict a plan, never as the sole basis of a diagram.
2. **Georeferencing.** Recommended: none in the first batches; decide after the pilots whether Waterloo or Gettysburg would gain from it.
3. **The conceptual panel.** Recommended: keep it for battles without a diagram, as now clearly labelled.

## Proposed batches

| Batch | Contents                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| ----- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| D0    | Code: the diagram schema, its tests, the renderer with confidence styles, legend, dispute switch and text equivalent. Three pilots of different kinds: Cannae (ancient, disputed: Polybius and Livy, Dodge's two theories, Kromayer–Veith), Waterloo (Napoleonic, secure: Siborne, and the three plans of the battle at The National Archives, MPH 1/387, which the study already cites) and Midway (naval: ship tracks, from the Naval History and Heritage Command's accounts and Nagumo's report, which the study already cites) |
| D1    | Hannibal and Scipio: the Trebia, Trasimene, the Metaurus, Ilipa, Zama, Cynoscephalae and Pydna (Dodge, Kromayer–Veith)                                                                                                                                                                                                                                                                                                                                                                                                              |
| D2    | Alexander: the Granicus, Issus, Gaugamela and the Hydaspes (Dodge, Kromayer–Veith)                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| D3    | Caesar: Bibracte, the Sabis, Gergovia, Alesia, Ilerda, Dyrrhachium, Pharsalus and Munda (Dodge, Kromayer–Veith)                                                                                                                                                                                                                                                                                                                                                                                                                     |
| D4–D6 | Napoleon's battles, in three batches by period (Dodge's _Napoleon_)                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| D7    | The Peninsula (Oman) and 1813–14 (Petre)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| D8    | The Civil War (the Official Records Atlas)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| D9    | The First World War (Edmonds, Bean)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| D10   | The Second World War (the US Army and British official histories)                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| D11   | A source check for the text-only engagements (Korea, Japan, India, the Mongols, the Middle East, Africa, the Serbian Front) before any diagrams                                                                                                                                                                                                                                                                                                                                                                                     |

After D0–D10 about 120 studies would have a battle-specific diagram, each tied to a named plan, with its uncertainties drawn rather than hidden.

## Progress

**Decisions taken (December 2026).** The three recommendations above were adopted: West Point maps are a cross-check only, there is no georeferencing for now, and battles without a diagram keep the conceptual panel.

**D0 done.** The format is `lib/diagrams.ts` (a zod schema in a 1000 × 600 frame; every terrain feature, unit and movement names its source, a locator and a confidence level, and may belong to one alternative of a dispute), the records are in `data/diagrams/`, and the renderer is `components/battle-diagram.tsx`, drawn by the battle panel in place of the schematic when a study has a diagram. Lines are solid where a source states the placement, dashed where a historian placed it and dotted where the diagram infers it; a legend says so, a switch shows the alternatives of a dispute, each phase carries a text equivalent, and "How this diagram was drawn" lists the sources. The three pilots:

- **Cannae**, after Dodge's plans (pp. 362, 368, 371) and Polybius 3.113–116, with Dodge's two theories of the Roman line as a dispute; Arnold's south-bank reading is described, not drawn. Kromayer–Veith was not needed for the pilot.
- **Waterloo**, after Siborne's four plans in the 1900 edition (¼ past 11, ¼ to 2, ¼ before 8 and 5 minutes past 8) and his account (pp. 375–583). The National Archives plans (MPH 1/387) were not viewed and are not cited by the diagram.
- **Midway**, after the charts "June 4th" and "June 5th" in the Office of Naval Intelligence's _Combat Narrative_ (1943) and Nagumo's report. The Naval History and Heritage Command pages the study cites carry no chart, so the ONI narrative, reproduced by HyperWar, was added as the diagram's source.

**D1 done.** Seven diagrams for Hannibal and Scipio, from plans read page by page:

- **The Trebia**, **the Metaurus**, **Ilipa** (Dodge's "Battle of Bæcula"), **Zama** and **Cynoscephalae** after Dodge's _Hannibal_ (plans at vol. 1 p. 268 and vol. 2 pp. 535, 554, 568, 599, 607 and 657) with his accounts; Ilipa adds Polybius 11.21–24 for the storm that saved the Carthaginian camp. The Metaurus is drawn on Dodge's map of the country between Ariminum and Ancona, since four of its five phases are marches, with the battle lines from his battle plan drawn larger than scale. The Trebia and Cynoscephalae are turned a quarter turn so that their long fields lie across the panel.
- **Pydna** after Kromayer and Veith's Schlachten-Atlas (Römische Abteilung Blatt 10, Karte 3), whose scan on the Internet Archive is the Heidelberg University Library copy, with Plutarch's _Aemilius_ 15–21. Dodge has no plan of Pydna, and the Toronto scan of Kromayer's _Antike Schlachtfelder_ II has its maps photographed folded.
- **Lake Trasimene** as a dispute, on Kromayer and Veith's 1 : 50,000 map (Blatt 4, Karte 2): the plain of Tuoro after the same plate's inset of Fuchs's reading, and Dodge's second plain between Passignano and Torricella after his plan (vol. 1 p. 301) and account. Kromayer and Veith's own reconstruction is not drawn.

The renderer now draws a north arrow only where the orientation is known, from a north point or from the places the plan shows (Ilipa, Zama and Cynoscephalae have neither). Dodge's list of illustrations is a page early for the Trebia (it gives 267; the plan is on 268) and Trasimene (300; the plan is on 301).

**D2 done.** Four diagrams for Alexander, all after Dodge's _Alexander_ (1890) and his accounts, which follow Arrian:

- **The Granicus** after his plan (vol. 1 p. 237), which has a north point; turned a quarter turn so that the river runs across the panel.
- **Issus** after his two plans, before the battle and of Alexander's manœuvre (vol. 1 pp. 305 and 311), the second fitted to the first by the river; drawn north up, as the sea on the west shows.
- **Gaugamela** after his four plans of "Arbela" (vol. 2 pp. 370, 376, 379 and 383), fitted to one another by the Persian line; the opening plan shows only the Macedonians, so the Persian line in the first phase is placed from the later plans.
- **The Hydaspes** on his map of the river after Cunningham (vol. 2 p. 546), with the battle from his separate plan (p. 556) drawn larger than the map's scale, as for the Metaurus.

**D3 done.** Eight diagrams for Caesar, all after Dodge's _Cæsar_ (1892) and his accounts, which follow the Commentaries:

- **Bibracte** on his map of the Helvetian campaign (p. 67), with the battle near Toulon-sur-Arroux from his separate plan (p. 75) drawn larger than the map's scale.
- **The Sabis** after his two plans of the battle (pp. 115 and 119), the second fitted to the first by the camps.
- **Gergovia** after his map of the town and its vicinity (p. 253), printed sideways and drawn upright.
- **Alesia** after his plan of the battle (p. 302), with Caesar's two lines traced in simplified form.
- **Ilerda** on his theatre map (p. 458), whose numbered positions his text explains.
- **Dyrrhachium** on his theatre map (p. 517), turned a quarter turn, with the lettered positions of his text.
- **Pharsalus** after the two panels of his plan "Armies at Pharsalus" (p. 561), before the battle and at the moment of contact.
- **Munda** after his plan (p. 721), which follows his argument that Munda lay near Corduba rather than at modern Monda.

**D4 done.** Napoleon's battles are split by period: D4 takes 1793–1797, D5 Egypt, Zürich, Marengo and 1805–1807, D6 1809–1815 (the Peninsula and 1813–14 stay in D7). D4 has seven diagrams, all after the first volume of Dodge's _Napoleon_ (1904) and his account in it; the scan used is the complete 1904 copy at the Internet Archive, since another lacks the Toulon map:

- **Toulon** on his map of the town and harbour (p. 155), with the forts and batteries his text names.
- **13 Vendémiaire** on his street plan "The Defeat of the Sections" (p. 173), with the guns where he marks them.
- **Montenotte** on his map of the whole campaign (p. 199), from Monte Legino to Cherasco.
- **Lodi** on his map "Placentia-Lodi Country" (p. 227), with the fight at the bridge from his separate plan (p. 229) drawn at the country map's scale.
- **Castiglione** on his map "Lonato-Castiglione Country" (p. 271), from Wurmser's descent to the battle of August 5; Medole is not on the map, so Wurmser's left is placed by the text.
- **Arcole** on his plan of the marshes and causeways (p. 361), over the three days.
- **Rivoli** on his plan of the plateau and the Austrian columns (p. 390); La Favorita, off the plan, is told in the text.

**D5 done.** Ten diagrams from Egypt to Friedland. The Egyptian and Swiss battles follow the first volume of Dodge's _Napoleon_ (1904); the rest follow the second volume, scanned from the complete 1904 copy at the Internet Archive:

- **The Pyramids** on his plan of the battle (vol. 1 p. 485), with the five division squares where he draws them.
- **Acre** on his plan of the siege (vol. 1 p. 535); Jaffa and Mount Tabor, off the plan, are shown only by the marches to and from them.
- **Aboukir** on his plan of the peninsula and the two Turkish lines (vol. 1 p. 557).
- **Zürich** on his plan of the Limmat crossing (vol. 1 p. 615); Suvorov's retreat through the Alps is told in the text.
- **Marengo** on his two plans, "The Defeat" (vol. 2 p. 59) and "The Victory" (p. 69), the second fitted to the first by Marengo, San Giuliano and Castel Ceriolo.
- **Ulm** on his map of the Ulm country (vol. 2 p. 199); the wheel from the Rhine lies off the map.
- **Austerlitz** on his plan of December 2 (vol. 2 p. 288), printed sideways and drawn upright.
- **Jena–Auerstedt** on his plan of both fields (vol. 2 p. 387), printed sideways; its crowded villages are placed approximately.
- **Eylau** on his plan of the morning of February 8 (vol. 2 p. 479).
- **Friedland** on his plan (vol. 2 p. 532), printed sideways.

The tests' example of a battle without a diagram is now Wagram (D6).

**D6 done.** Eight diagrams from 1809 to 1815. The 1809 and 1812 battles follow the third volume of Dodge's _Napoleon_ (1904) and Ligny the fourth, both scanned from complete 1904 copies at the Internet Archive:

- **Eckmühl** on his map "The Danube-Isar Country" (vol. 3 p. 156), printed sideways, from the Austrian invasion of Bavaria to Regensburg.
- **Aspern-Essling** on his plan of the battle (vol. 3 p. 257), with the bridges to Lobau and both days; the river's many channels are drawn as one.
- **Wagram** on his plan of 3 a.m., July 6 (vol. 3 p. 307); the positions of the evening of July 5 and the afternoon of the 6th are placed by his text on the same ground.
- **Smolensk** on his plan "Smolensk and Valutino" (vol. 3 p. 532), printed sideways; Krasnoi and the crossings at Rosasna lie off the plan.
- **Borodino** on his plan (vol. 3 p. 568), printed sideways.
- **Maloyaroslavets** on his map "Gshask-Moscow-Medyni Country" (vol. 3 p. 598), printed sideways, with the fight in the town from his separate plan (p. 632) drawn at the map's scale.
- **The Berezina** on his plan (vol. 3 p. 685); the bridges at Studianka are drawn as one crossing.
- **Ligny** on his fold-out plan (vol. 4, after p. 574); Charleroi and Wavre lie off the plan.

The tests' example of a battle without a diagram is now Salamanca (D7).

**D7, first part, done.** D7 has twenty battles, so it is delivered in two parts: the eight Peninsular battles here, and the twelve of 1813–14 next. In these studies the allies are the first faction, so they are side 0 and the French side 1. Bailén and Corunna follow Oman's maps in the first volume of his _History of the Peninsular War_ (1902, Project Gutenberg). The others follow the plans in the third volume of Dodge's _Napoleon_, and Burgos also follows Oman's account of the siege in his sixth volume (1922, Internet Archive):

- **Bailén** on Oman's map of the field at Dupont's third attack (facing p. 184); Andujar, Mengibar and La Carolina lie off the map.
- **Corunna** on Oman's map of January 16 (facing p. 584), which is taller than it is wide, so the frame runs from the town to the heights of Palavea.
- **Talavera** on Dodge's plan (vol. 3 p. 358); the Alberche and the crossing at Arzobispo lie off it.
- **Bussaco and Torres Vedras** on the part of Dodge's plan from Mortagoa to Penacova (vol. 3 p. 391); the Lines are told in the text.
- **Badajoz** on Dodge's plan of the town and its attacks (vol. 3 p. 415).
- **Salamanca** on Dodge's plan with the three allied positions (vol. 3 p. 716).
- **Burgos** on Dodge's plan of the citadel (vol. 3 p. 725), with his breaches A–C, and Oman's narrative (vol. 6 pp. 21–49).
- **Vitoria** on Dodge's plan of the basin (vol. 3 p. 743).

The tests' example of a battle without a diagram is now Lützen (the second part of D7).

**D7, second part, done.** Twelve diagrams for 1813–14, all after the plans in the fourth volume of Dodge's _Napoleon_ (1904, Internet Archive); Petre, named in the plan above, was not needed. In these studies the French are the first faction, side 0:

- **Lützen** on his plan (vol. 4 p. 35).
- **Bautzen** on his plan of May 21 (p. 75); the day of the Spree is told on the same ground.
- **Gross Beeren** on his plan (p. 135).
- **The Katzbach** on his plan (p. 140).
- **Dresden** on his plan of August 27 (p. 156), printed sideways; Kulm lies off it and is told in the text.
- **Dennewitz** on his plan (p. 184); Zahna lies off it.
- **Leipzig** on his plan of October 18 (p. 259), with the days of the 16th and 19th on the same ground.
- **Hanau** on his plan (p. 277).
- **La Rothière** on his plan (p. 349), with Brienne at its edge.
- **The Six Days** on his map "Montmirail-Etoges Country" (p. 373), printed sideways; Château-Thierry lies off it.
- **Laon** on his plan (p. 424); the Aisne and Craonne lie off it and are told in the text.
- **Arcis-sur-Aube** on his plan of March 21 (p. 448).

With D7 done, every Napoleonic study has a diagram. The tests' example of a battle without a diagram is now Hastings.

**D8, first part, done.** D8 has nine battles, so it is delivered in two parts: the five of 1862–63 here, and the four of 1864–65 next (the Wilderness, Spotsylvania, the Atlanta campaign and Petersburg). In these studies the United States is the first faction, side 0. The plans are the small maps in Dodge's _A Bird's-Eye View of Our Civil War_ (1897, Internet Archive); the Official Records Atlas, named in the plan above, was not used.

- **Fort Donelson** on his map of Forts Henry and Donelson (p. 27), with Grant's _Personal Memoirs_, chapters XXI–XXII.
- **Shiloh** on his map of April 6 and 7 (p. 44), with Grant's chapters XXIV–XXV. The attacks on Prentiss are marked as inferred.
- **Chancellorsville** on his map of May 3–5 (p. 130); Jackson's march and the Eleventh Corps come from the map of May 2 (p. 129), carried over through the Chancellor house.
- **Gettysburg** on his map of July 2–4 (p. 138), turned on its side so the town lies at the left. The first day comes from his map of July 1 (p. 136), shrunk into the strip beyond the town and marked as inferred.
- **Vicksburg** on his campaign map (p. 146), printed sideways.

Dodge is a secondary account by a Union veteran, and three of the five diagrams rest on him alone. Hastings remains the tests' example of a battle without a diagram.

**D8, second part, done.** Four diagrams for 1864–65, again mostly after the maps in Dodge's _Bird's-Eye View_, with the United States as side 0:

- **The Wilderness** on his map (p. 201), turned on its side so the Rapidan lies at the left, with Grant's _Personal Memoirs_, chapters L–LI.
- **Spotsylvania** on his map (p. 204), which dates each corps' positions, with Grant's chapters LI–LIV. Warren's march round to the left and Ewell's attack of May 19 are marked as inferred.
- **The Atlanta campaign** on the map "From Chattanooga to Atlanta" in Jacob D. Cox's _Atlanta_ (1882, p. 20, Internet Archive), because Dodge has no map of the whole campaign; also turned on its side. The positions at Marietta and Atlanta come from Dodge's maps (pp. 237 and 257), and Jonesboro from Cox (pp. 199–208). Cox commanded a Union division in the campaign.
- **Petersburg** on his map (p. 249), printed sideways, with Grant's chapter LVI for the crossing of the James, which lies off the map.

With D8 done, every Civil War study has a diagram.

**D9, first part, done.** D9 has sixteen studies, so it is delivered in two parts: the nine of 1914–16 here, and the seven of 1917–18 next (Caporetto, Passchendaele, Cambrai, Operation Michael, Amiens, Megiddo and the Meuse–Argonne). Edmonds and Bean, named in the plan above, cover neither the Eastern Front nor Verdun nor Jutland. One work covers all nine: John Buchan, _A History of the Great War_ (Boston, 1922, Internet Archive), whose folding maps draw the front lines with their dates. The first faction in each study is side 0: the Germans at Tannenberg, the Allies elsewhere.

- **Tannenberg** on his map of East Prussia (vol. I, facing p. 188). It shows the whole province, so the positions in the battle itself are marked as inferred. Buchan makes the blow on the Russian left a preliminary and the attack on the right the decisive one; the text says this is his reading.
- **The First Marne** on the western two thirds of his map (vol. I, facing p. 232).
- **First Ypres** on his map of West Flanders (vol. I, facing p. 352), turned on its side, with the line of November 1 from his map of the salient (facing p. 366).
- **Second Ypres** on his map (vol. II, facing p. 56), which draws the fronts of April 22, April 23 and May 12.
- **Gallipoli** on his map of the peninsula (vol. II, facing p. 32), turned on its side.
- **Verdun** on his map of the second stage (vol. III, facing p. 98), with the fronts of April and June 30; the fronts of February and December are inferred from the text.
- **Jutland** on his two track charts (vol. III, facing pp. 38 and 46), joined where the Iron Duke stands at 6.21 p.m. The tracks of the night are partly inferred.
- **The Somme** on his map (vol. III, facing p. 214), with the fronts of July 1, mid-July and November.
- **The Brusilov offensive** on his map (vol. III, facing p. 84), turned on its side, with the Russian front on June 4, June 23 and in August.

Buchan wrote for the general reader soon after the war, and his sympathies are with the Allies. Each of the nine rests on him alone, so a check against the official histories would be worth making later.

**D9, second part, done.** The seven studies of 1917–18 follow Buchan's folding maps as well, the third Ypres from volume III and the other six from volume IV. That completes D9: all sixteen studies in the batch now have a diagram.

- **Caporetto** on his map of the retreat to the Piave (facing p. 64), which dates the Austro-German lines from October 24 to November 12.
- **Passchendaele** on his map of the third Ypres (vol. III, facing p. 596), turned on its side, with the Allied fronts from June to December, Messines included.
- **Cambrai** on his map (facing p. 100), turned on its side, with the British lines of November 19 and 21 and December 7 and the German trench systems. The front just before the counter-stroke of November 30 is inferred from the text.
- **Operation Michael** on his map of the Somme retreat (facing p. 212), with the front on five dates from March 21 to April 5. The map ends just east of St. Quentin, so the German armies stand beside its edge in the order the text gives.
- **Amiens** on the south-west corner of his map of the British advance (facing p. 334). The lines of August 8 and 9 run through the villages his text names.
- **Megiddo** on his map of the advance to Damascus (facing p. 358), turned on its side.
- **The Meuse–Argonne** on his map of the American campaign (facing p. 374). It labels a line October 31 that his own text does not reach until November 1. The diagram follows the text, and the note under it says so.

As in the first part, each study rests on Buchan alone, and the same check against the official histories would be worth making.

**D10, first part, done.** Midway was a pilot in D0, which leaves twenty-nine Second World War studies. They are delivered in four parts:

1. Six land battles in the US official histories (here): Normandy, Market Garden, the Bulge, Guadalcanal, Iwo Jima and Okinawa.
2. Sea, air and desert: Pearl Harbor, the Coral Sea, Leyte Gulf, the Atlantic, the Battle of Britain, El Alamein and Gallabat.
3. Burma and Malaya, after Kirby's _The War Against Japan_: eight studies.
4. Poland, France and the Eastern Front: eight studies.

The maps and the texts of the first part were read on HyperWar (ibiblio), which carries the volumes whole. In all six the Allies are the first faction and so side 0.

- **Normandy** on two maps, joined where both show St. Lô and Caen: Harrison's _Cross-Channel Attack_ (map XXV) for the coast, and Blumenson's _Breakout and Pursuit_ (map 15) for the country to the south. The fit is approximate, and the note under the diagram says so.
- **Market Garden** on map V of MacDonald's _The Siegfried Line Campaign_, turned on its side.
- **The Bulge** on map I of Cole's _The Ardennes_. The lines inside the bulge come from his more detailed maps. Cole stops on January 2, so the last phase follows MacDonald's _The Last Offensive_.
- **Guadalcanal** on map IV of Miller's _Guadalcanal: The First Offensive_. The perimeter is small at this scale, and the ship tracks are inferred from the text.
- **Iwo Jima** on map XX of Bartley's _Iwo Jima: Amphibious Epic_, turned so that the long axis of the island lies across the frame.
- **Okinawa** on map 5 of Appleman and others, _Okinawa: The Last Battle_, turned on its side. It shows the south of the island only.

These are American official histories, so the German and Japanese positions are drawn as their authors understood them.

**D10, second part, done.** Seven studies at sea, in the air and in the desert. All seven base maps were read on HyperWar. As everywhere, side 0 is the first faction, so Japan is side 0 at Pearl Harbor and the Allies are side 0 in the other six.

- **Pearl Harbor** on the chart of the aircraft approach in Wallin's _Pearl Harbor: Why, How, Fleet Salvage and Final Appraisal_. It is a sketch without a scale.
- **The Coral Sea** on plate 14 of the _Reports of General MacArthur_, which has the tracks of both fleets. The wartime Combat Narrative gives the American side but did not yet know the Japanese one.
- **Leyte Gulf** on plate 60 of the same work, turned on its side.
- **The Atlantic** on the last of the five Atlantic maps in the official history of the Royal Air Force, with Roskill's _The War at Sea_. The battle filled an ocean for years, so the diagram shows where each stage was fought, not one action.
- **The Battle of Britain** on the RAF history's map of August 15, 1940, with Collier's _The Defence of the United Kingdom_. The raids of the other phases are typical lines of attack and are marked as inferred where no map gives them.
- **El Alamein** on the RAF history's map of October 23, turned on its side. The official history of the campaign (Playfair, vol. IV) is not on HyperWar, and the New Zealand one blocks automated reading, so the course of the battle follows Montgomery's own book of 1948. The note under the diagram says that this is his view of it.
- **Gallabat** on the sketch map in the Indian official history, kept as printed, with north to the lower left. The map shows the ground but no troops, so most of the movements are inferred from the text.

**D10, third part, done.** Eight studies from Malaya and Burma. The course of every action follows Kirby's _The War Against Japan_ (vols. I–IV, read on the Internet Archive). His large maps are folded shut in those scans, so the ground comes from other official histories. Japan is side 0 at Singapore, and the British Empire is side 0 in the seven Burma studies.

- **Malaya and Singapore** on two maps side by side: the RAF history's map of the peninsula and, about sixteen times larger, the Indian official history's map of Singapore Island. The last phase shows Operation Sook Ching, a massacre of civilians. Its lines show where men were taken, not a battle.
- **Burma 1942** on map 4 of Romanus and Sunderland's _Stilwell's Mission to China_, turned on its side.
- **First Arakan** on the three maps of Japanese dispositions in Madan's _The Arakan Operations_. They mark only the Japanese, so the British positions come from the text.
- **The Admin Box** on map 9 of _Stilwell's Command Problems_, with Madan's larger map for the routes of the columns.
- **Imphal and Kohima** on map 10 of the same book, turned on its side.
- **Operation Thursday** on the same map 10, north at the top. White City and Blackpool are not on it and are placed from the text.
- **Meiktila and Mandalay** and **Rangoon 1945** on map 12 of _Time Runs Out in CBI_. It gives the axis of each British division, and the Japanese positions are general ones taken from the text. The Rangoon diagram is turned on its side.

**D10, fourth part, done. D10 is complete.** Eight studies: Poland, France and the Eastern Front. All maps were read on HyperWar. Germany is side 0 in Poland, France and Barbarossa, and the Soviet Union is side 0 in the other five. In Poland the Soviet Union joins side 0 from September 17, as in the study.

- **Poland 1939** on map 10 of Kennedy's _The German Campaign in Poland_. The map shows the German side only, so the Polish armies are placed from the text. Kennedy deals with the military campaign, and the shootings of civilians are taken from the Holocaust Encyclopedia.
- **France 1940** on the general map of Ellis's _The War in France and Flanders_. Ellis follows the British army, so the arrows for the last weeks inland are general.
- **Barbarossa** and **Moscow 1941** on maps 2 and 3 of Ziemke and Bauer's _Moscow to Stalingrad_, with maps 6 and 7 for the Soviet counteroffensive. Blau's pamphlet supplies the fighting at Yelnya.
- **Stalingrad** on two maps side by side: map 42 of the same book for the Don and the Volga, and the city inset of map 3 in Ziemke's _Stalingrad to Berlin_, about seven times larger.
- **Kursk** on maps 13 and 14 of _Stalingrad to Berlin_, turned on its side. Prokhorovka is not marked on the map and is placed at the tip of the German advance.
- **Bagration** on map 27 of the same book, with Warsaw and the Vistula added from map 28.
- **Berlin 1945** on map 42. The fighting inside the city is far smaller than the scale can show.

These are American and British official histories written largely from German records, so the Soviet, Polish and French sides are drawn less closely.

**D11, source check, done.** The 68 studies still without a diagram were checked one by one; the results are in `docs/DIAGRAM_SOURCE_CHECK.md`. A plan good enough to draw exists for 32 of them, only a part of one for 10, and none for 26. The check proposes four drawing batches of eight studies each (E1–E4) and leaves the ten partial studies for a decision. No diagram was added in this batch.

**E1, done.** The eight Alexander studies that were left. With them every study in the Alexander collection has a diagram. The plans were read on the Internet Archive, and the Macedonians are side 0 throughout. Six of the eight rest on Dodge alone, a writer of 1890 who worked from Arrian and Curtius.

- **Thebes** on Dodge's plan (vol. 1, p. 213), turned on its side. The plan shows the ground only, so every camp and arrow is placed from his text. He does not mark the temple of Hercules, and the diagram says so.
- **Halicarnassus** on Dodge's siege plan (p. 265), with a dispute switch. Dodge puts the triple gate in the north wall. W. Judeich's map in the atlas of Kromayer and Veith puts it on the Myndus road in the west, and treats Dodge's north-eastern loop as an older city wall. Judeich's three corps are fitted onto Dodge's ground by the gates and the harbour, so their places are approximate.
- **Tyre** on Judeich's reconstruction in the same atlas (Griechische Abteilung Blatt 7, Karte 2), which marks both fleets and the breach. The course of the siege follows Dodge.
- **Gaza** on Dodge's plan (p. 344). His three separate mounds are his own reading: the sources speak of a mound all round the city.
- **The Persian Gate** on Dodge's plan (vol. 2, p. 402). He placed the battle at Kal-eh-Sefid and later scholars look elsewhere, so the note under the diagram says that this is not a map of a known valley.
- **The Jaxartes** on Dodge's scheme (p. 475), turned on its side. It shows several moments at once, and they are divided among the phases.
- **The Sogdian Rock** on Dodge's plan (p. 501). The rock has never been found, so all the ground is marked as inferred.
- **The Mallian town** on Dodge's campaign map (p. 596) and his plan of the fight at the river (p. 602), with the town from that plan enlarged a second time. The assault on the citadel is on none of his maps and is inferred from the text.

**E2, done.** Eight ancient and medieval battles. The plans were read on the Internet Archive. Side 0 is the first faction of each study: Athens and Plataea, Carthage at the Ticinus, Rome at New Carthage and Baecula, Octavian, the Eastern Roman Empire, the crusaders and the Mongols.

- **Marathon** on Grundy's map, with a dispute switch. Grundy puts the Persians along the shore with their backs to the sea. Kromayer's plan in the atlas runs the lines across the plain, at a right angle to the coast. His lines are fitted onto Grundy's ground by the mound, the stream and the small marsh. The atlas also sets out five older hypotheses, which the note names.
- **The Ticinus** on Dodge's plan (_Hannibal_ I, p. 252). Dodge follows Polybius and has the Romans face north with the river on their left, which fixes the direction of the plan. The camps and the retreat lie outside it.
- **New Carthage** on Oehler and Kromayer's map in the atlas (Römische Abteilung Blatt 3, Karte 2), with Polybius. Polybius turns the compass, and the note explains how.
- **Baecula** on Veith's map (Blatt 8, Karte 1), with Polybius. The hill south-east of Bailén is Veith's own identification.
- **Actium** on Kromayer's map (Blatt 24, Karte 9), turned on its side. Plutarch and Dio supply the course of the battle.
- **Dara** on Oman's plan (plate I), turned so that the trench runs level, with Procopius for the five phases. Oman draws the left-hand Huns inside the trench and Procopius puts them outside, and the note says so.
- **Arsuf** on Oman's plan (plate IX), turned on its side.
- **Mohi** on Strakosch-Grassmann's map (1893). Later research has moved the medieval bridge village and the meeting of the rivers, so the routes are one historian's reading. Two of the five phases and the withdrawal happened far from this ground, and their arrows only point in a direction.

LacusCurtius had an expired security certificate on the day of the work. Polybius, Plutarch, Dio and Procopius were therefore read in older translations on Project Gutenberg, and the diagrams cite those.

**E3, done.** Eight battles from 1066 to 1757. The plans and the accounts were read on the Internet Archive. Side 0 is the first faction of each study: the Normans, England at Agincourt, the Ottoman Empire, Babur, the eastern coalition, Sweden and Saxony, the Grand Alliance and Prussia.

- **Hastings** on George's map (_Battles of English History_, map II). George marks only the ground, the standard and the general line of the English. The Norman lines and every movement come from his text and are drawn as conjecture.
- **Agincourt** on George's map VI. It gives the French front and the English line before the advance. The later positions are estimates.
- **Constantinople** on the sketch map in Pears, which shows the Ottoman army in the last days of the siege. The fleet's road over the hill of Pera is on the map. The sketch has no scale and no compass.
- **Panipat** on the plan in Rushbrook Williams. Its two positions are laid over each other by the line of carts. The march and the night attack are not on it. Williams gives 21 April for the battle and Babur 20 April.
- **Sekigahara** on the western half of Murdoch's plan for 8 a.m., so that the crowded valley stays readable. The men on Nangū hill stand beyond the edge, and their mark shows only a direction. Murdoch names no road for Ishida's night march or for Shimazu's way out. The caption of the last phase gives the doubts about the conventional account.
- **Breitenfeld** on Dodge's map on p. 249, the only one of his three with a scale. The plan of the second phase (p. 267) is fitted onto it by the villages and the Düben road.
- **Blenheim** on the 1:50,000 map in Taylor, which shows both armies before the fighting.
- **Leuthen** on plans 12 A and 12 B of the Prussian General Staff. The volume is in Fraktur and its machine text cannot be read, so the captions follow Frederick's own history in Holcroft's translation of 1789. Both are Prussian sources, and the note says so.

Six opening phases happen far from the ground on the plan: the first at Panipat, Sekigahara, Breitenfeld and Blenheim, and the first two at Leuthen. They have arrows for direction only, and their captions say so. The tests used Hastings as their example of a study without a diagram. They now use Adrianople.

**E4, done.** Saratoga, Assaye, Tsushima and five battles of the Serbian Front. The plans and the accounts were read on the Internet Archive. Side 0 is the first faction of each study: the United States, the East India Company, Japan, Serbia, the Entente armies at Monastir, and Serbia and France at Dobro Pole.

- **Saratoga** on two plans by Lieutenant Wilkinson in Burgoyne's _State of the Expedition_. Both print south at the top and are turned round here. The plan of 19 September is fitted onto that of 7 October by the river, the streams and Freeman's Farm. The American positions are as the British engineer saw them.
- **Assaye** on Fortescue's one-inch map, which shows the camp, the change of front and the opening of the attack. The later movements come from his text.
- **Tsushima** on the plan in Klado, drawn by an officer of the Russian cruiser division. It has a scale, but the tracks were put together in fog and smoke. Ballard supplies the Japanese side and the surrender.
- **Cer** on the two maps of the "battle of the Jadar" in the _Times History_, volume II. They give the Serbian lines day by day from 16 to 19 August. The days before and after are inferred.
- **The Kolubara** on sketch 1 of the British official history, which shows 3 December 1914. The _Times History_ map agrees with it on the direction of the attack and supplies the lines before Belgrade on 10 December. The November positions are approximate.
- **The invasion of 1915** on a small map in the _Times History_, volume VII. It has arrows for 21 October and no Serbian positions, so the armies are only rough areas. This is the least exact diagram of the batch.
- **Monastir** on sketch 7 of the official history, volume I. Its dated lines are the Allied front. The enemy line is drawn in front of them only to show who faced whom.
- **Dobro Pole** on sketches 5 and 7 of volume II. The Bulgarian lines of sketch 7 are fitted onto sketch 5 by five towns and can be a few miles out.

The _Times History_ came out during the war and follows Serbian and Allied reports. Each of the three diagrams that use it says so or names it as the second source. Falls confirms the Kolubara; nothing read here checks the details of Cer or of 1915.

With E4, every study with a complete plan in the source check has a diagram: 153 of 189. Ten have only a partial plan (E5), and 26 have none.

**E5, done.** Five of the ten partial studies. On these the plan gives the ground, and sometimes dated lines, but most troop positions come from the text and are marked conjectural. Each scale note says so. Side 0 is the first faction of each study: the Ayyubid coalition, the Ethiopian Empire, Serbia, the Serbian army and Serbia with France.

- **Hattin** on Oman's map of the ground (plate X), which has no troops. The positions follow Oman's narrative and Bahā' al-Dīn.
- **Adwa** on the sketch that Baratieri's staff gave the brigade commanders on the eve of the battle, as Ximenes printed it. The sketch has no scale or compass, and its "Chidane Meret" is not the real col of that name. That mistake is part of the story. The columns follow Baratieri's own account.
- **Kajmakčalan** on the eastern part of Falls's sketch 7, which dates the Allied front for 20 August, 14, 17 and 20 September and 7 October 1916. The Bulgarian lines are inferred.
- **The Serbian retreat, 1915** on Buchan's map of the Serbian campaign. The routes follow the _Times History_ and are conjectural.
- **The liberation of Serbia, 1918** on the same map. The armies on 30 September come from Falls's sketch 10, fitted by five towns, and the October advance follows Falls's text.

The other five partial studies are left to the schematic: Jerusalem (the city walls only), Sedan (the ground, with no troops), Syrmia (the river and the frontier), the Drina in 1914 (part of the river) and Belgrade in 1915 (only a map of the whole country). With E5, 158 of 189 studies have a diagram, and 31 keep the schematic.

**F1, done.** The seven studies of the coverage round with a plan. Side 0 is the first faction of each study: the British and colonial forces, the allies at Tuyutí, the United Nations Command, the Durrani Empire and its allies, Toussaint Louverture's army, the United States and the Ottoman Empire.

- **Ōrākau** on Cowan's plan of the battlefield (p. 362), which marks the British posts from 31 March to 2 April and the line of the garrison's retreat. His locality plan (p. 356) gives the routes of the three columns, as directions only.
- **Tuyutí** on Thompson's Plate I, turned a quarter turn so that the allies advance from left to right. The plate has no troops; the lines and the three columns of 24 May follow his text.
- **The Imjin River** on Mossman's Map 34, which shows the brigade's sector at 0900 on 25 April. The positions of 22 to 24 April are placed from his text, and the last phase follows Map 32 as directions only.
- **Panipat (1761)** on Sarkar's two plans of the battle, at 10 a.m. and 2.30 p.m., with his key to the numbered contingents. The three phases of the siege happen round the two camps beyond the plans and are shown as directions.
- **Crête-à-Pierrot** on Lacroix's plan of the siege, with his account in volume 2. The plan marks the new redoubt, the batteries and Bourke's post at the ford; Verrettes and the marches into the Cahos lie beyond the frame.
- **Mexico City** on Justin Smith's map of the Valley of Mexico. The plans in _The Other Side_ confirm the works at El Peñón, Padierna and Churubusco, and Molino del Rey is placed from Smith's map of the September battles. At this scale the fighting of September is crowded round the city.
- **Kut** on Moberly's Map 19, from Kut to Shaikh Saad. The Turkish lines round the town are drawn as the map gives them for the spring, and the British lines in the loop as one front.

With F1, 165 of 213 studies have a diagram.

**F2, done.** The three studies of the coverage round with a partial plan. Side 0 is the first faction of each study: Spain with Tlaxcala and Texcoco, Kamakura Japan and the British Empire.

- **Tenochtitlan** on the plan of the city and lake that MacNutt reproduces from Keatinge's Bernal Díaz. It is a picture map, but it marks the causeways and the camps of Alvarado, Olid and Sandoval. The fighting inside the city follows Cortés's third letter and is conjectural.
- **Hakata Bay** on Yamada's fold-out map of the stone walls, joined from two photographs. The walls are drawn as the warriors' line; the fleets are placed from Yamada's text, and Iki, Hirado and Takashima lie beyond the frame.
- **The siege of Delhi** on Kaye and Malleson's plan of the operations before Delhi, from the Wellcome copy, which is printed with north to the left and is kept so. The text follows Forrest, whose first volume covers the whole siege; the columns of 14 September follow Kaye and Malleson as well.

With F2, 168 of 213 studies have a diagram. The other 45 keep the schematic: the 31 left by decision in rounds D and E, and the 14 coverage studies with no plan.
