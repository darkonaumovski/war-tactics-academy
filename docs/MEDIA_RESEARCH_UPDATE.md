# Curated media provenance

Verified on 2026-10-24. The catalog is `data/media.json`: two official videos, two public-domain portrait records, two historical maps, and three primary-document resources. All descriptions are original short editorial introductions. This is a curated starting collection, not comprehensive visual coverage of all eras.

## Videos

The [National Archives UK Archives Live page](https://www.nationalarchives.gov.uk/education/about/archives-live/) explicitly links both **Archives Live: D-Day** (`bSR7mho-XZY`) and **Archives Live: D-Day - Extended Q&A** (`GwomhQ5eYig`). The companion [educational resource page](https://www.nationalarchives.gov.uk/education/resources/archives-live-d-day/) identifies the original event as June 3, 2024.

Both IDs were checked against YouTube's public oEmbed endpoint. Each returned the matching title, the author `The National Archives UK`, its official channel URL, and a YouTube player iframe. The catalog uses the equivalent YouTube privacy-enhanced `youtube-nocookie.com/embed/` URLs. These checks verify identity and that YouTube supplies an embed; they are not a guarantee of future playback in every region or browser. Retain the direct watch link and an unavailable-media fallback. Do not autoplay. Do not imply an open video license or download/rehost the films.

The two videos are complementary parts of one D-Day broadcast, not independent scholarly accounts. Their inclusion must not imply that all academy engagements have verified video coverage.

## Portraits

The Harry S. Truman Library item pages explicitly mark both selected objects as public domain:

- [Ulysses S. Grant, accession 60-261](https://www.trumanlibrary.gov/photograph-records/60-261), circa 1865, NAID 348099879.
- [Dwight D. Eisenhower, accession 60-326](https://www.trumanlibrary.gov/photograph-records/60-326), February 1960, NAID 348100501.

Current image URLs were extracted from the institution's actual `<img>` elements; no file paths were guessed. The old Grant S3 URL in an indexed page returned an error, so the catalog uses the current `catalog.archives.gov/medialz/` URL from the live institutional page. No remote image was downloaded. The later Eisenhower portrait is explicitly dated to avoid presenting it as wartime photography. Creator identity is not invented when the item page does not supply one.

Both current portrait endpoints returned HTTP 200 and `image/jpeg` to HEAD requests during verification.

## Maps

- [Bachelder's Gettysburg map](https://www.loc.gov/resource/g3824g.cw0325000c): the Library of Congress record describes the detailed postwar survey and reconstructed positions. Its rights section permits reuse unless a contrary item advisory applies; none appears on the selected record. The record has inconsistent publication dates across display metadata and auto-generated citations, so the catalog does not assert a single publication year. Source-page access was verified through the indexed institutional record; a direct fetch later returned HTTP 403. No image URL is supplied.
- [Craan's Waterloo map](https://bibliotecavirtual.defensa.gob.es/BVMDefensa/en/consulta/registro.do?id=101352): the Spanish Ministry of Defence's institutional catalog identifies the 1816 map and gives CC BY 4.0 for the digital copy. The exact requested institutional credit appears in the attribution field. No direct image URL is supplied because the archival image endpoint was not verified. The linked resource permits inspection of the original map without pretending the academy's simplified map is a historical reproduction.

## Primary documents

- [Eisenhower's D-Day Order of the Day](https://www.archives.gov/milestone-documents/general-eisenhowers-order-of-the-day): institutional scan, transcript, archival citation and context.
- [Eisenhower's contingency note](https://www.eisenhowerlibrary.gov/research/online-documents/world-war-ii-d-day-invasion-normandy): the library's collection page links the note and its transcript and explains the erroneous handwritten month. The catalog records NAID 186470 so the exact item is identifiable within the collection.
- [Appomattox implementation agreement](https://www.archives.gov/milestone-documents/articles-of-agreement-of-surrender): the April 10, 1865 agreement is distinct from the preceding April 9 exchange between Grant and Lee. The catalog does not claim that this single surrender immediately ended all fighting.

These are linked archival resources; complete third-party pages and modern editorial prose are not copied. No invented quotation, portrait attribution, video ID, or unrestricted reuse claim is included. Local availability of core lessons must not depend on external media loading.

## Batch I1: the Civil War (10 December 2026)

Twenty-one records, each read again on 10 December 2026; the plan is in `docs/MEDIA_LIBRARY_SCAN.md`.

- **Portraits and photographs (The Metropolitan Museum of Art).** Six records read through the museum's collection API, which gives the artist, date, medium, credit line, accession number, `isPublicDomain: true` and the image URL; the Met's Open Access page releases images of public-domain works under CC0. The images were viewed before the descriptions were written, and each loads from `images.metmuseum.org` in a browser: Brady's Lee (2005.100.1213) and Brady & Co.'s Sherman (2013.55), both 1865; O'Sullivan's "A Harvest of Death" (2005.100.1201), whose mount credits the negative to O'Sullivan and the print to Gardner; O'Sullivan's photograph of the Petersburg mine (33.65.146); Barnard's "Rebel Works in Front of Atlanta, No. 2" (51.611.484); and G. O. Brown's Wilderness battlefield of 1866 (2005.100.944.22).
- **Videos (American Battlefield Trust).** Six videos, each checked through YouTube's oEmbed endpoint (title, author "American Battlefield Trust", the Trust's channel, an embeddable player) and from its own page (description, publication date, `playableInEmbed`): Shiloh, Vicksburg, Gettysburg and the Overland campaign, re-released on 27 June 2019 with reenactment footage, as their descriptions say; Atlanta, 26 April 2026; and Petersburg in four minutes, 25 May 2023. They are modern interpretations, described as such.
- **Maps (West Point).** Nine maps from the American Civil War atlas of the Digital History Center, each title and file read from the atlas page and each file fetched (HTTP 200, image/jpeg, 2 to 10 MB). The department asks that permission to reprint be sought, so they are linked, not shown. For the Wilderness the 1864 campaign map was chosen, not the two "Wilderness" maps filed under the Chancellorsville campaign, whose year is unclear.
- **Not added.** The National Portrait Gallery's portraits of Meade, Jackson, Longstreet and Sheridan: the Smithsonian's demo API key is exhausted for the day, and its web pages put up a bot check. The Art Institute's Civil War photographs stay out until a version that loads in browsers is found.

## Batch I2: Napoleon and Wellington (10 December 2026)

Thirty-five records, each read again on 10 December 2026.

- **Portraits and pictures.** Seven from The Metropolitan Museum of Art, read through its collection API (artist, date, medium, credit line, accession, `isPublicDomain: true`, image URL), and one from the Cleveland Museum of Art, read through its Open Access API (`share_license_status: CC0`, creator, date, technique, the museum's own description). Every image was viewed before its description was written, and every one loads in a browser: the porcelain bust of Bonaparte as First Consul, about 1800 (1991.209), and Chrétien's physionotrace profile (50.602.306); John Wright's miniature of Wellesley, about 1806–07 (Cleveland 1942.1154); David d'Angers's medallion of Soult, signed and dated 1843 (2013.1128.2); the onyx cameo of Poniatowski, about 1810 (40.20.22), whose title gives him the marshal's rank he received only in 1813; Bosio's undated drawing of Joseph Bonaparte (49.19.94); Vincent's drawing of the Battle of the Pyramids, about 1800 (51.122); and Meissonier's "1807, Friedland", about 1861–75 (87.20.1). Claims about the sitters were checked against the site's own commander profiles.
- **Not added.** Andrieu's medals for Jena, Eylau, Friedland, Wagram and the Moskowa: the Met's images for them are old photographs of whole display trays, the same tray for three different medals, so the image does not show the medal named. Most marshals, Blücher, Kutuzov and the other allied commanders have no usable portrait in the Met or Cleveland; their searches gave 1880s cigarette cards, caricatures or nothing.
- **Maps (West Point).** Twenty-seven maps from the Napoleonic Wars atlas, each title and file read from the atlas page and each file fetched (HTTP 206, image/jpeg). Battle maps are used where the atlas has one; elsewhere a campaign or theatre map covers several engagements, among them one Peninsula overview for six of Wellington's battles. Eleven of the maps give a period rather than naming the engagement, and their cards say so; the Leipzig map shows the armies on 13 October, before the battle. Toulon, Vendémiaire, Zurich, Assaye, Smolensk, Hanau, Craonne and Laon, and Arcis-sur-Aube have no map in the atlas.

## Batch I3: Rome and Alexander (11 December 2026)

Twenty-two records, each read again on 11 December 2026.

- **Portraits and coins.** Eight from The Metropolitan Museum of Art, read through its collection API (date, medium, credit line, accession, `isPublicDomain: true`, image URL) and on its object pages, which give the coin legends and the museum's notes; one from the Cleveland Museum of Art, read through its Open Access API (`share_license_status: CC0`, date, culture, credit line, description). Every image was viewed before its description was written, and every one loads in a browser: the tetradrachm of Lysimachos with Alexander's horned head, 297–281 BCE (05.44.430); Cleveland's marble head of Alexander, about 300–200 BCE (1927.209); Caesar's elephant denarius, about 49–48 BCE (2021.40.85); the aurei of Mark Antony, 38 BCE (99.35.7), and Octavian, 39 BCE (99.35.121), whose images show only the side with the named man; the marble Augustus, about 14–37 CE (07.286.115); the aureus of Titus, 79 CE (99.35.165); and Constantine's solidus, 313–315 CE (2025.830.1), and marble head, about 325–370 CE (26.229). Dates and offices were checked against the site's own commander profiles.
- **Not added.** The Met's two gold aurei of Caesar from 46 BCE show Vesta, not Caesar, and its denarius of 47–46 BCE shows Venus and Aeneas; the elephant denarius was chosen as the clearest of his coins. A second Met elephant denarius (X.314.5) was left out because its image shows the worn reverse. Pompey, Agrippa and Scipio have no coin or portrait in the Met or Cleveland collections; the Art Institute records the scan named stay out because its images fail in browsers.
- **Maps (West Point).** Thirteen maps from the Ancient and Medieval Warfare atlas, each title and file read from the atlas page, each image viewed and each file fetched (HTTP 206, image/jpeg). Battle maps are used where the atlas has one; the Hannibal overview, the map of Roman expansion in the second century BCE and the civil war overview cover the other engagements. The Issus map shows the approach, not the battle; the Cynoscephalae and Pharsalus records link the first of each battle's phase maps; the Alesia sheet is dated 51 BC, though the atlas page dates the siege to 52 BC; the map of Roman expansion marks Zama, whose site is unknown.

## Batch I4: the First World War (11 December 2026)

Thirty-eight records, each read again on 11 December 2026.

- **Videos.** Ten, each found by searching the channel that the institution's own site links to (the National Army Museum, The National Archives UK and the Australian War Memorial), then checked through YouTube's oEmbed endpoint (title, author, embeddable player) and on its own watch page (publication date, length, description, `playableInEmbed: true`). The descriptions follow what each video's own page says it is: two short museum films and a lecture, a period film extract, a silent film of uncertain authorship, a commemorative film and address, and three historians' talks. Not used: the Memorial's "The Gallipoli Landing" of January 2021, whose page needs a sign-in to play; the Canadian War Museum's "2nd Battle of Ypres", a seventy-second notice of a painting on display.
- **Photographs (Australian War Memorial).** Ten, each read on its collection page (accession, maker, place and date made, description, "Copyright expired - public domain") with the image URL taken from that page, and each image viewed before its description was written: Monash at Glisy, 25 May 1918 (E02350); Allenby, probably Egypt, about 1920 (P01350.012); Mustafa Kemal, 1915 (A05289); Haig and Monash at the review of the 3rd Division, 17 May 1918 (E02136); Anzac Cove, 25 April 1915 (H00197); Lone Pine, September 1915 (C01727); Pozières from Centre Way, by Ernest Brooks, 28 August 1916 (EZ0099), chosen over a fainter view of the bombardment (EZ0083); Hurley's Canadians at the Cloth Hall, 25 October 1917 (E04715); the Amiens Gun, about August 1918 (A04858); and the Light Horse at Lejjun, by James Campbell, 22 September 1918 (B00256). Dates and offices were checked against the site's commander profiles.
- **Maps (West Point).** Eighteen maps from the World War I atlas, each title and file read from the atlas page, each image viewed and each file fetched (HTTP 206; seventeen JPEGs and one PDF). Where a map covers an engagement only as a note or panel, its card says so; three sheets carry headings that differ from what they show ("The Balkans, 1914" on the maps of 1915 and 1916, "Palestine, 1917" on Megiddo in 1918), and their cards say that too.
- **Not added.** Orpen's portrait of Pershing (National Portrait Gallery, NPG.68.12): the Smithsonian API gives it as CC0 with an image on `ids.si.edu`, but that service answers scripts with a short HTML page and the browser pane refuses it, so the image could not be viewed or shown to load.

## Batch I5: the Second World War (11 December 2026)

Thirty-six records, each read again on 11 December 2026.

- **Videos (National Army Museum).** Six, found by searching the channel the museum's own site links to and checked through YouTube's oEmbed endpoint and on each watch page (date, length, description, `playableInEmbed: true`): McCarty on the brigadiers of 1940, Holland on Normandy, Milner on the Falaise Gap, Redding on the Chindits, Jeffreys on Auchinleck, Slim and Savory, and Lyman on the Burma campaign. Each is described as one historian's talk. Not used: the museum's 95-second exhibition film on the Normandy landings, and the Memorial's showreel of captured German and Japanese films, which mixes several subjects.
- **Photographs (Australian War Memorial).** Six, each read on its collection page ("Copyright expired - public domain", date, description) with the image URL from that page, and each image viewed first: Yamashita (127911, undated); Slim at the Memorial, 21 June 1950 (134317); Bukit Timah, 11 February 1942 (127901); the surrender in Singapore, 15 February 1942 (127902); torpedo bombers attacking HMAS Australia, 7 May 1942 (P02497.048); and tanks in the Imphal valley, about 1944 (P02491.360). The three Singapore records name no photographer, and their cards say so. Not used: an aerial view of the Imphal–Kohima road (P02491.205) and a distant view of HMAS Australia under high-level bombing (306610/03), whose images show too little.
- **Maps (West Point).** Twenty-four maps from the World War II atlases, each title and file read from the atlas page, each image viewed and each file fetched (HTTP 206, image/jpeg). Cards say where a sheet's heading differs from what it shows ("Eastern Europe, 1941" on Bagration, "North Africa, 1941" on the pursuit to Tunisia, the 1941 headings of the Burma series) and where a map shows an engagement only in part (the pursuit after El Alamein, the Soviet attack on Berlin on a map of the western Allies' advance, Malaya only to January 1942).
- **Not added.** Portraits of the US commanders: the Smithsonian's image service still answers scripts with a page of HTML and the browser pane refuses it.

## Batch I6: early modern media and later depictions (11 December 2026)

Fourteen records, each read again on 11 December 2026.

- **Portrait and depictions.** Five from The Metropolitan Museum of Art, read through its collection API and on its object pages, and two from the Cleveland Museum of Art, read through its Open Access API (CC0); every image was viewed first and loads in a browser: Zincke's Marlborough (Cleveland 1949.549); the Arbela tapestry designed by Le Brun (15.43.309) and the Actium tapestry designed by van Egmont (92.1.10), both shown in old black-and-white photographs; the Khamsa folio "Battle between Alexander and Darius" (13.228.7.15); Cort's Zama after Giulio Romano (59.570.439); Cavalieri's Milvian Bridge after Raphael (2011.466); and the Suzhou print of the Red Cliff (Cleveland 2025.97). Each depiction's card names its date and says it imagines the battle rather than records it.
- **Videos.** The National Army Museum's film on Wootton's Blenheim and the American Battlefield Trust's animated map of Saratoga, each found from the channel the institution's site links to and checked through oEmbed and on its watch page (`playableInEmbed: true`).
- **Maps (West Point).** Five maps from the Dawn of Modern Warfare and American Revolution atlases, each title and file read from the atlas page, each image viewed and each file fetched (HTTP 206, image/jpeg). The Saratoga campaign map stops at Freeman's Farm on 19 September, so the Bemis Heights map was added.
- **Not added.** Depictions of Granicus, Issus, Pharsalus and Jerusalem: the Art Institute's tapestries and drawings do not load in browsers, and searches of the Met and Cleveland found none.

## Batch I8: first records outside Europe and America (11 December 2026)

Six records, from the source check in `docs/MEDIA_SOURCE_CHECK.md`, each read again and each image viewed before it was described.

- **Cleveland Museum of Art.** "Babur receives booty and Humayun's salute after the victory over Sultan Ibrahim in 1526", from an Akbar-nama of about 1596–97 or 1604 (2013.308), read through the Open Access API (CC0, the museum's description); linked to Panipat as the court's later picture of the victory.
- **National Diet Library.** Tōgō Heihachirō (`/portrait/e/datas/141`, first image) and Yamamoto Isoroku (`/portrait/e/datas/344`, first image), each with the source book the NDL names on its Japanese page: 近世名士写真 其1 (1935) and 東亜建設聖戦史大東亜戦争写真史大観 (1942). The exhibition states that all its images are in the public domain and may be reused with the source cited.
- **British Library (Flickr Commons).** "Menelek, Prince of Shoa and Emperor of Abyssinia", scanned page 26 of Atteridge, _The Wars of the 'Nineties_ (Cassell, 1899), shelfmark Digital Store 9009.dd.6; marked "No known copyright restrictions" on Flickr and with the Public Domain Mark on Europeana.
- **Museum of Ethnography, Stockholm.** A painting of a feast with Menelik II (inventory 1939.39.0003, object 1189977), read on the museum's Carlotta page and on Europeana, which gives CC0; the museum gives no date or painter.
- **West Point.** "Indochina, 1954" (Vietnam01-01.png), fetched (HTTP 206, image/png) and viewed; Dien Bien Phu is named on it but no operations are drawn, and the card says so.
- **Code.** Three image hosts added to `next.config.ts`, each limited to the path its images use.

## Batch I9: two link-only portraits (11 December 2026)

- **National Palace Museum, Taipei.** 元代帝半身像 冊 元太祖 (Yuan Taizu), object 中畫00032400001, open data record 15475, read on its open-data page, which offers a 1-megapixel file under CC0 and a 6-megapixel file under CC BY 4.0 behind a CAPTCHA. Linked, not shown.
- **Gongju National Museum (e-museum).** 이순신 초상, 공주 5774, paper, 39.3 × 48.1 cm, catalogued as Joseon with no date or painter, KOGL Type 1; read at its short address, whose download asks for a usage purpose. Linked, not shown.
- **Code.** `HistoricalPortrait` now tells a link-only portrait (no image in the record) from one whose image failed to load; a unit test covers it.

## Batch I10: Gallica (11 December 2026)

Five records, each found through Gallica's SRU search, read through its IIIF manifest (title, date, creator, format, shelfmark) with its rights field "domaine public / public domain", and each image viewed at 600 pixels through Gallica's IIIF service before it was described.

- **Agence Rol, 1914.** Général Putnik, généralissime serbe (btv1b69310497, EI-13 (379)).
- **Agence Rol, 1918.** Le prince Alexandre de Serbie parlant à ses officiers (btv1b53004688r, EI-13 (590)); recorded as an artwork, not a portrait, because the prince cannot be picked out.
- **François Masnou for Agence Rol, 1916.** Devant Monastir, un cavalier serbe demandant des renseignements aux habitants (btv1b53235149g, EI4-13 (boîte 21)).
- **Gustave Doré and Paul Jonnard, 1877.** [Bataille d'Arsur] (btv1b103194995) and [Saladin !] (btv1b10319538m), proof plates for J. Michaud, _Histoire des croisades_, FOL-DC-298 (K); described as later imaginings.
- **Terms.** Gallica allows free non-commercial reuse with the credit "Source gallica.bnf.fr / BnF"; the user confirmed on 11 December 2026 that the site is non-commercial. Every record carries the credit.
- **Not found.** Public-domain images for Adwa, Mojkovac, Kajmakčalan, Dobro Pole and Toplica, and wartime portraits of Mišić, Stepanović and Bojović.
