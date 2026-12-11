# Media library: Phase 0 scan

Scan of 10 December 2026. It prepares `docs/PRODUCT_ROADMAP.md`, Priority 2, item 4: "Grow the nine-record media library: verified official video embeds beyond D-Day, more public-domain portraits, maps and primary documents, each with full attribution." Nothing on the site changes in this phase.

## What there is now

`data/media.json` holds nine records, all verified on 24 October 2026 and described in `docs/MEDIA_RESEARCH_UPDATE.md`:

| Kind     | Records | Linked to                                                      |
| -------- | ------- | -------------------------------------------------------------- |
| video    | 2       | The National Archives' D-Day broadcast and its Q&A (Normandy)  |
| portrait | 2       | Grant (c. 1865) and Eisenhower (1960), Truman Library          |
| map      | 2       | Bachelder's Gettysburg (Library of Congress), Craan's Waterloo |
| document | 3       | Eisenhower's order of the day and failure note; Appomattox     |

Between them they touch three of the 189 engagements (Normandy, Gettysburg, Waterloo) and five of the 156 commanders.

How the site uses them:

- **Where media appears.** The library page lists the records with filters, and its videos page lists the videos. A commander page shows the first portrait linked to that commander. Battle, campaign and war pages show no media at all, although every record carries `battleSlugs`.
- **Images.** Only portraits show an image. It is loaded from the archive (`next.config.ts` allows one host and path, `catalog.archives.gov/medialz/presidential-libraries/truman/photographs/**`) and falls back to a text note if it fails. Maps and documents are links only.
- **Schema.** `lib/media.ts` allows four kinds (video, portrait, map, document). A video must carry a `youtube-nocookie.com/embed/` URL, and every record needs a licence, an attribution and a verification date. `tests/unit/media.test.ts` checks the schema, the embed rule, the image-host allowlist and that every linked battle and commander exists.

## Rules carried forward

From the provenance record of October: each item's rights are read on its own record, not assumed from a collection; no URL is guessed; image URLs come from the institution's own record or API; videos are embedded only from the institution's official channel, with no claim of an open licence; descriptions are original and short and say what the item cannot show (a later portrait is dated as later). The site's source rule applies as well: only what was read is cited.

## Where open media can be found

Each source below was checked in this scan, by script, by browser or both.

| Source                                     | Licence, as read                                                                                                      | Machine access                                                                                                            | Verdict                                                                        |
| ------------------------------------------ | --------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------ |
| Metropolitan Museum of Art                 | Images of public-domain works and all data under CC0 (its Open Access page)                                           | API: `v1.1/search` (the old `v1/search` was retired on 1 October 2026); each object gives `isPublicDomain` and image URLs | Use, with images                                                               |
| Cleveland Museum of Art                    | CC0 for images of public-domain works and all data (its Open Access page)                                             | API with a `cc0` filter; each object gives `share_license_status` and image URLs                                          | Use, with images                                                               |
| Art Institute of Chicago                   | API data CC0; each object gives `is_public_domain`                                                                    | API works; the website blocks automated readers (Cloudflare)                                                              | Use from the API record only; never attempt the website                        |
| Smithsonian, National Portrait Gallery     | Each image in the Open Access API carries `access: CC0`                                                               | API works with the demo key, which hit its rate limit after about ten queries; `si.edu` pages put up a bot check          | Use from the API record; never attempt `si.edu` pages; see the decisions below |
| Rijksmuseum                                | CC0 on its prints as carried to Wikimedia Commons; its own licence page not yet read                                  | Linked-data records (`id.rijksmuseum.nl`) answer plain requests                                                           | Read its licence statement in the first batch that uses it                     |
| Australian War Memorial                    | Item pages state "Copyright expired - public domain" (read on C1040)                                                  | Search and item pages answer plain requests                                                                               | Use, with images                                                               |
| West Point, Digital History Center atlases | Maps downloadable; "For permission to reprint these maps, please contact" the department                              | One page lists 859 map files with titles                                                                                  | Link only, never show the image; the strongest map source for battles          |
| New York Public Library                    | Public-domain items "no known restrictions" and CC0 on reproductions, as reported by a search; its pages not yet read | Not tested                                                                                                                | Read its statement before use                                                  |
| Library of Congress                        | Per item ("no known restrictions" on many Civil War items)                                                            | Its search API puts up a bot check ("Just a moment"), from scripts and from the browser                                   | Do not use its API; the existing Bachelder record stays                        |
| Wikimedia Commons                          | Per file; a sample of 67 commanders gave mostly "Public domain" and CC0, with some CC BY-SA "own work" photographs    | API works but is slow (about 20 seconds a query)                                                                          | Discovery only: cite the holding institution the file page names, or leave it  |
| Official YouTube channels                  | Embed only, as for the D-Day records                                                                                  | Channel search works in the browser, from the channel link on the institution's own site                                  | Use for videos                                                                 |

## What the discovery found

**Museums.** A script searched the Met, Cleveland and the Art Institute for each commander and engagement, and kept public-domain records whose title names the subject. It found records for 33 commanders and 35 engagements. After review, about twenty commander records and thirteen engagement records are real depictions; the rest are false matches ("Rommel-Pot Player", Monet's Waterloo Bridge, Kabuki actors named Yamashita).

| Subject                          | Record                                                                           | Note                                                 |
| -------------------------------- | -------------------------------------------------------------------------------- | ---------------------------------------------------- |
| Alexander the Great              | AIC 5764, tetradrachm of Lysimachus, 297–281 BCE                                 | A posthumous coin portrait                           |
| Scipio Africanus                 | AIC 5578, denarius, 112–111 BCE                                                  | Identification as Scipio is the museum's             |
| Pompey                           | AIC 96048, denarius of Sextus Pompey, 42–40 BCE                                  | Posthumous                                           |
| Julius Caesar                    | AIC 5588 and 9934, denarii of 42 and 43 BCE                                      |                                                      |
| Mark Antony                      | AIC 5594 and 5597 (with Cleopatra)                                               |                                                      |
| Augustus                         | AIC 9954, denarius; Met marble portraits (found through Commons)                 |                                                      |
| Marcus Agrippa                   | AIC 10079, as, 27–12 BCE                                                         |                                                      |
| Titus                            | AIC 5624, denarius, 72–73                                                        |                                                      |
| Constantine I                    | AIC 96052, solidus, 324–325                                                      |                                                      |
| Vercingetorix, Belisarius        | Delacroix lithograph (1829); Desnoyers engraving (1806)                          | Imagined portraits; usable only if described as such |
| Oda Nobunaga                     | AIC 223505, Yoshifuji woodblock print, 1888                                      | Posthumous                                           |
| John Churchill, Marlborough      | CMA 127232, Zincke portrait miniature, 1715                                      | Life portrait                                        |
| Napoleon                         | AIC 82224, Bartolozzi engraving of the First Consul, 1802                        | Life portrait                                        |
| Joachim Murat                    | AIC 143850, Jaley medal, c. 1811–15                                              |                                                      |
| Arthur Wellesley                 | CMA 121284, John Wright portrait miniature, c. 1806–07                           | Life portrait, from his Indian years                 |
| Granicus, Actium, Jerusalem 70   | AIC 65167, 147056, 78965, seventeenth-century tapestries                         | Later imaginings                                     |
| Issus, Pharsalus, Milvian Bridge | AIC 85689 (17th-century drawing), 47601 (c. 1455 painting), 84477 (Heintz, 1612) | Later imaginings                                     |
| Red Cliffs                       | CMA 679266, "Fierce Battle at the Red Cliff", print, 1736–95                     |                                                      |
| Pyramids                         | CMA 146725 and 146727, Gros's sketches for his painting                          |                                                      |
| Gettysburg                       | AIC 196296, 196395, 196396, O'Sullivan and Gardner, July 1863                    | Battlefield photographs                              |
| Atlanta campaign                 | AIC 145483, 145484, 145486, Barnard, 1864                                        | Battlefield photographs                              |
| Petersburg                       | AIC 196208, 196315 (Knox, August 1864), 196216 (O'Sullivan, 1865)                | Siege photographs                                    |
| Shiloh                           | AIC 197741–197743, Bennett's photographs of the Chicago panorama, 1887           | Photographs of a later painting                      |

**The Smithsonian's National Portrait Gallery** has CC0 images for all seven Civil War commanders (Lee, Sherman, Meade, Jackson, Longstreet and Sheridan, and more of Grant), most of them contemporary photographs and prints, and Orpen's portrait of Pershing. The Second World War commanders could not be queried before the demo key's limit.

**West Point's atlases** list 859 maps. Matching their titles against the catalog gives a map of the battle or its campaign for at least 66 engagements: 10 Greek and Roman (Granicus, Issus, Cannae, Cynoscephalae, Bibracte, the Sabis, Gergovia, Alesia, Dyrrhachium, Pharsalus), 3 early modern (Blenheim, Leuthen, Saratoga), 14 Napoleonic, 9 Civil War, 15 First World War and 15 Second World War. Ancient Asian, medieval, Korean, Japanese, Indian and most Serbian Front engagements have none.

**Videos on official channels**, each found by searching the channel the institution's own site links to:

| Channel                    | Candidates                                                                                                                                         |
| -------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| American Battlefield Trust | Animated battle maps of Shiloh, Vicksburg, Gettysburg (two), Atlanta, the Overland campaign (Wilderness to Cold Harbor) and Saratoga               |
| National Army Museum       | "The Battle of Blenheim, 13 August 1704"; "The Battle of the Somme - 100 Years On"; "The Battle of the Somme: Victory or Defeat?"                  |
| The National Archives UK   | "The Battle of the Somme 1916", from the film shot on the Western Front                                                                            |
| Australian War Memorial    | "Rare film: ANZAC troops at Gallipoli", believed to be Ashmead-Bartlett's footage; "The Gallipoli Landing"; Brendan Nelson on the August Offensive |

The Canadian War Museum and the National Park Service also have official channels, linked from their sites; they were not searched in this scan.

## Gaps

- **Outside Europe and America.** The museums and West Point say almost nothing about the Korean, Japanese, Indian, Mongol, Arab and African engagements, or about the Serbian Front. Commons finds some (a 1929 newspaper portrait of Yi Sun-sin, a Won Gyun image without a source), but none with a holding institution. These need their own check of national collections (Japan's National Diet Library, Korea's heritage collections, Serbian libraries), which this scan did not make.
- **Second World War portraits.** The US commanders (Nimitz, Halsey, Spruance, MacArthur, Eisenhower in wartime, Patton, Stilwell) were not reached; US Navy and Army photographs are likely public domain but their record pages were not read.
- **Documents.** No new primary documents were sought. The bibliographies and studies already cite many scanned texts (Wavell's despatch, the FRUS volumes, Grant's memoirs); a document record could point to the same scan where it adds something a reader should see.

## Code needed first

The library cannot show most of what was found:

1. **Battle pages show no media.** A short "Media" list on each battle page, from `battleSlugs`, would make the new records reachable where they matter. Campaign and war pages could follow.
2. **Only portraits show an image.** Coins, prints, photographs and paintings of battles need a kind of their own (proposed: `artwork`, for any depiction that is not a portrait or a map) and an image, from CC0 or public-domain hosts only. West Point maps stay link-only.
3. **The image-host allowlist** would gain `images.metmuseum.org`, `openaccess-cdn.clevelandart.org`, the Smithsonian's image service and the Art Institute's IIIF host, each with its path, after checking that the image itself loads for readers. The Art Institute's IIIF images sit under `artic.edu`, which blocks automated readers, so they may have to stay link-only.

Two decisions belong to you before batch I0:

- **Hotlink or copy.** The October rule was that no image is downloaded: portraits load from the archive and fall back to a note. CC0 images could instead be copied into the repository at a modest size, so the site no longer depends on six outside hosts. The scan recommends keeping hotlinking for now, as it is, with the fallback.
- **A Smithsonian API key.** The demo key is rate-limited and ran out after about ten queries. A free key from api.data.gov would let the Second World War portraits be checked; creating it is yours to do, and the key would stay outside the repository.

## Proposed batches

Each batch reads every record again before it is added, sets `verifiedOn`, and keeps the descriptions short and original.

| Batch | Scope                             | Records proposed                                                                                                                                                                                                                                             |
| ----- | --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| I0    | Code (done)                       | Media on battle pages, the `artwork` kind with images, the new hosts in the allowlist, tests and e2e                                                                                                                                                         |
| I1    | The Civil War (done)              | Six NPG portraits; the ABT animated maps; O'Sullivan, Gardner and Barnard photographs; West Point maps for the nine engagements                                                                                                                              |
| I2    | Napoleon and Wellington (done)    | Bartolozzi's First Consul, Wright's Wellington, Murat's medal, Gros's sketches; West Point maps for the fourteen engagements                                                                                                                                 |
| I3    | Rome and Alexander (done)         | The coin portraits of Alexander, Scipio, Pompey, Caesar, Antony, Augustus, Agrippa, Titus and Constantine; the Met's Augustus; West Point maps for ten engagements                                                                                           |
| I4    | The First World War (done)        | The Somme films and talks, the Gallipoli film and talks, Orpen's Pershing, AWM photographs; West Point maps for fifteen engagements                                                                                                                          |
| I5    | The Second World War (done)       | West Point maps for fifteen engagements; US commanders' portraits if the key is available; AWM photographs for Singapore and Burma                                                                                                                           |
| I6    | Early modern and later (done)     | Marlborough's miniature, the Blenheim film and maps, Leuthen, Saratoga (maps and ABT video); the tapestries, drawings and prints of Granicus, Issus, Pharsalus, Actium, the Milvian Bridge, Jerusalem and the Red Cliff, each described as a later imagining |
| I7    | Outside Europe and America (done) | A source check of national collections for the Korean, Japanese, Indian, Mongol, Arab, African and Serbian Front engagements, as Phase 0 did here, before any records                                                                                        |

After I1–I6 the library would hold roughly 150 to 180 records, with a map link for at least 66 engagements and an image for about thirty commanders.

**I0, done 10 December 2026.** Hotlinking was kept, as recommended. Each battle page now lists its linked media under "Maps, images and film", before its sources, and leaves the section out when there is none; a card no longer links back to the page it is on. A new kind, `artwork`, covers depictions that are neither portraits nor maps, and any portrait or artwork with an image shows it, with the fallback note if it fails to load. Three hosts were added to the image allowlist after each served an image in a browser: `images.metmuseum.org` (`/CRDImages/`), `openaccess-cdn.clevelandart.org` (slow to scripts, under a second in the browser) and the Australian War Memorial's image store (`s3-ap-southeast-2.amazonaws.com/awm-media/collection/`). The Art Institute's IIIF images load for scripts but fail in a browser, so its records stay link-only; the Smithsonian's image service will be checked record by record in I1. The library's e2e test now counts records from `data/media.json`, so batches that add records do not have to change it.

**I1, done 10 December 2026.** Twenty-one records bring the library to thirty: Brady's portraits of Lee and Sherman and four battlefield photographs from the Met (Gettysburg, the Petersburg mine, the Atlanta works, the Wilderness in 1866), six American Battlefield Trust videos, and a West Point map for each of the nine engagements. Every Civil War engagement now has at least a map on its page. Not done: the NPG portraits of Meade, Jackson, Longstreet and Sheridan, which wait for Smithsonian access (the demo key is spent for the day), and the Art Institute's photographs, whose images do not load in browsers. Provenance for each record is in `docs/MEDIA_RESEARCH_UPDATE.md`.

**I2, done 10 December 2026.** Thirty-five records bring the library to sixty-five: portraits of Napoleon (two), Wellington, Soult, Poniatowski and Joseph Bonaparte, Vincent's Battle of the Pyramids and Meissonier's Friedland, and twenty-seven West Point maps covering thirty-nine of the forty-seven Napoleonic engagements. The proposal's Bartolozzi engraving and Murat medal (Art Institute) and Gros's sketches were not used: the first two do not load in browsers, and the Met's Vincent drawing was the stronger picture of the Pyramids. Andrieu's battle medals were dropped because the Met's images show whole trays of medals, not the medal named. Provenance is in `docs/MEDIA_RESEARCH_UPDATE.md`.

**I3, done 11 December 2026.** Twenty-two records bring the library to eighty-seven: nine portraits and coins and thirteen West Point maps. The proposal's Art Institute coins were replaced by the Met's and Cleveland's, whose images load in browsers: Alexander on a tetradrachm of Lysimachos and in a marble head from Ptolemaic Egypt, Antony's and Octavian's aurei of 38 and 39 BCE, the Met's marble Augustus, Titus's aureus of 79 CE, and Constantine's solidus of 313–315 and colossal marble head. No coin in either museum shows Caesar's face, so his record is the elephant denarius of 49–48 BCE, described as a coin and not a portrait. Pompey, Agrippa and Scipio have none: the Met and Cleveland hold no coin or portrait of them, and the Art Institute's images do not load in browsers. The maps cover seventeen engagements, three more than the scan counted (the Ticinus, the Trebia and Trasimene on the Hannibal overview, Zama and Pydna on the second-century map, Ilerda and Munda on the civil war overview).

**I4, done 11 December 2026.** Thirty-eight records bring the library to a hundred and twenty-five: ten official videos, ten Australian War Memorial photographs and eighteen West Point maps. The videos are the National Army Museum's two Somme films and its lecture on the 9th Brigade at First Passchendaele, the National Archives' extract from the 1916 Somme film, and six from the Memorial: the film of Anzacs at Gallipoli believed to be Ashmead-Bartlett's, its Anzac Day film of the landing, Brendan Nelson's address on the August Offensive, and talks on Pozières, the defence of Amiens in 1918 and the Battle of Amiens. The photographs are portraits of Monash (1918), Allenby (about 1920) and Mustafa Kemal (1915), Haig and Monash at a review, and pictures of Anzac Cove, Lone Pine, Pozières, Ypres in October 1917, the captured Amiens Gun and the Light Horse at Megiddo. The maps cover twenty-four engagements, nine more than the scan counted, among them six of the Serbian Front and Kajmakčalan. Orpen's Pershing was not added: the Smithsonian's image service answers scripts with a page of HTML and the browser pane refuses it, so the image could not be viewed. The Memorial's film of the landing from 2021 was replaced by the 2020 one because it needs a sign-in to play.

**I5, done 11 December 2026.** Thirty-six records bring the library to a hundred and sixty-one: six National Army Museum videos, six Australian War Memorial photographs and twenty-four West Point maps. The videos are talks on the British brigadiers of 1940, Normandy (James Holland, and Marc Milner on the Falaise Gap), the Chindits, and Slim and the Burma campaign (Alan Jeffreys and Robert Lyman). The photographs are portraits of Yamashita and of Slim as Governor-General in 1950, and pictures of Bukit Timah and the surrender at Singapore, torpedo bombers attacking HMAS Australia in the Coral Sea, and tanks in the Imphal valley. The maps cover twenty-six engagements, eleven more than the scan counted; the Battle of Britain, the Battle of the Atlantic, Gallabat and the first Arakan offensive have none. The US commanders' portraits were not added: the scan made them conditional on Smithsonian access, and its image service still cannot be reached.

**I6, done 11 December 2026.** Fourteen records bring the library to a hundred and seventy-five: Zincke's enamel of Marlborough (1715), the National Army Museum's film on Wootton's painting of Blenheim, the American Battlefield Trust's animated map of Saratoga, five West Point maps (Breitenfeld, Blenheim, Leuthen and the two battles of Saratoga), and six later depictions, each described as an imagining of its own time: Le Brun's Arbela (Gaugamela) tapestry, a Persian Khamsa painting of Alexander and Darius (1524–25), Cort's engraving of Zama after Giulio Romano, van Egmont's Actium tapestry, Cavalieri's engraving of the Milvian Bridge after Raphael, and a Suzhou woodblock print of the Red Cliff. The proposal's Art Institute tapestries and drawings for Granicus, Issus, Pharsalus and Jerusalem stay out, since their images do not load in browsers, and the Met and Cleveland hold nothing for those four battles.

**I7, done 11 December 2026.** The source check is in `docs/MEDIA_SOURCE_CHECK.md`. It read the terms of the National Diet Library, ColBase, the National Museum of Korea's e-museum, the National Palace Museum's open data, Europeana, the Digital National Library of Serbia and Gallica, and searched them with the Met and Cleveland for the engagements outside Europe and America and on the Serbian Front. It found records ready to add for Panipat, Tōgō, Yamamoto and Menelik II and a West Point reference map for Dien Bien Phu, and proposes batches I8–I10, which wait on four decisions: new image hosts, copying files that cannot be hotlinked, Gallica's non-commercial terms, and share-alike licences.
