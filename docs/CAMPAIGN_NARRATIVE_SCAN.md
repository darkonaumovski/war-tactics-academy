# Campaign narratives: Phase 0 scan

Scan of 9 December 2026. It prepares the open part of `docs/PRODUCT_ROADMAP.md`, Priority 1, item 2: "Those contexts are brief and could grow into full narratives." Nothing on the site changes in this phase.

## What was counted

`data/campaign-details.ts` holds a narrative for each of the catalog's 104 campaigns. The 69 campaigns in or added to the collections have full narratives: at least four sections, usually five to seven, of about 250 to 480 words, citing three to eight sources. The other 35 carry the short contexts written in batch K7 (8 November 2026) and in the Leadership studies phases since: two or three sections of 97 to 196 words, citing one to three sources. The unit test (`tests/unit/campaign-details.test.ts`) lists these 35 in `shortContexts` and requires only two sections of them.

| Words   | Campaigns |
| ------- | --------- |
| 97–120  | 9         |
| 121–150 | 17        |
| 151–196 | 9         |

Four rest on a single source: Babur's invasion of Hindustan, the Mesopotamian campaign of 530, the campaign in Syria and Palestine (Ain Jalut) and the Atlanta campaign.

## What a full narrative means here

The collection narratives set the pattern, and the batches would follow it:

- **At least four sections**, each naming the study or studies it covers and citing the campaign's own sources: why the campaign happened, its course before and after the engagement, the engagement itself in summary (the study carries the detail), and the outcome. A last section on the evidence states what the sources disagree on and where they are thin.
- **At least three sources**, each read for the passages its section cites, with a source from the other side or another tradition where one has been read. The source rule (`docs/SOURCE_AUDIT.md`) holds: a source counts only once its cited passages have been re-read for the narrative.
- **About 300 to 450 words**, enough to place the engagement in its campaign without repeating the study.

When a batch is done its campaigns leave `shortContexts`, and the test asks four sections of them; when the last batch is done the set is removed.

## Sources already read

Every one of the 35 has at least two sources already read for the site that it does not yet cite: the sources of its engagement study, the bibliography of its war page and the bibliographies of the commanders linked to it. No batch should need a new source, though several would be stronger for one; where a source already read is blocked to automated reading (1914-1918-online, the Command and General Staff College, Mount Vernon), it is not proposed. The candidates below are those that carry the campaign beyond the battle.

| Campaign                                           | Now (words / sources) | Candidates already read                                                                                            |
| -------------------------------------------------- | --------------------- | ------------------------------------------------------------------------------------------------------------------ |
| Persian expedition to the Aegean (Marathon)        | 140 / 2               | Herodotus 6.94–120 (Perseus); Pausanias 1.32; Iranica, "Datis"                                                     |
| Campaign on the Yangtze (Red Cliffs)               | 159 / 3               | de Crespigny, _The Three Kingdoms and Western Jin_ (ANU); Su Shi, "The Red Cliff"                                  |
| Mesopotamian campaign of 530 (Dara)                | 135 / 1               | Zachariah's Syriac chronicle; Barker, "Belisarius"; Iranica, "Byzantine-Iranian relations"                         |
| Conquest of Syria (Yarmouk)                        | 149 / 2               | al-Baladhuri, _Futuh al-Buldan_ (Hitti); _Encyclopaedia Judaica_, "Yarmuk"; Britannica                             |
| Invasion of England (Hastings)                     | 122 / 3               | The Anglo-Saxon Chronicle (Thorpe); Historic England's battlefield report                                          |
| Saladin's campaign of 1187 (Hattin)                | 141 / 3               | Ibn Shaddad; the Fordham accounts of the recovery of Jerusalem                                                     |
| Third Crusade (Arsuf)                              | 139 / 2               | Ibn Shaddad; the _Itinerary of Richard I_; Oman, _Art of War_ vol. 1                                               |
| Campaign of 1211 against the Jin (Yehuling)        | 172 / 2               | _The Secret History of the Mongols_ (de Rachewiltz); Bawden, Britannica                                            |
| Mongol invasion of Hungary (Mohi)                  | 155 / 2               | Master Roger, _Carmen miserabile_; _Yuan shi_ 121 (Subutai); Pow and Liao                                          |
| Campaign in Syria and Palestine (Ain Jalut)        | 139 / 1               | al-Maqrizi (Quatremère); Britannica, "Baybars I" and "ʿAyn Jālūt"                                                  |
| Henry V's campaign of 1415 (Agincourt)             | 159 / 3               | Taylor, "La maleureuse bataille" (2019); Southampton, the soldier in later medieval England                        |
| Siege of Constantinople                            | 136 / 3               | Pears, _The Destruction of the Greek Empire_; the Foundation of the Hellenic World on fifteenth-century historians |
| Babur's invasion of Hindustan (Panipat)            | 110 / 1               | the _Bābur-nāma_ (Beveridge); Rushbrook Williams; Iranica, "Bābor"                                                 |
| Nagashino campaign                                 | 157 / 2               | _Shinchō kōki_; _Kōyō gunkan_ ch. 52; the Aichi geology page on the stockade                                       |
| Sekigahara campaign                                | 142 / 3               | Murdoch vol. 2; Totman, Britannica; the Shizuoka exhibition                                                        |
| Swedish intervention in Germany (Breitenfeld)      | 100 / 3               | Dodge, _Gustavus Adolphus_; Roberts, Britannica; Britannica, "The crisis of the war, 1629–35"                      |
| Afzal Khan's expedition (Pratapgad)                | 117 / 2               | Sarkar, _Shivaji and His Times_; Grant Duff vol. 1                                                                 |
| Deccan campaign of 1803 (Assaye)                   | 180 / 2               | Wellington's dispatches vol. II (Gurwood); Grant Duff vol. III; Stanhope's _Conversations_                         |
| Danube campaign (Blenheim)                         | 111 / 2               | Coxe, _Memoirs of the Duke of Marlborough_ vol. 1; NDB, Max Emanuel; the Bavarian history portal                   |
| Indian campaign of 1738–1739 (Karnal)              | 115 / 2               | Fraser, _The History of Nadir Shah_; Tucker, Iranica                                                               |
| Silesian campaign of 1757 (Leuthen)                | 97 / 3                | Frederick, _History of the Seven Years War_ vol. 2; Anderson, Britannica                                           |
| Burgoyne's northern campaign (Saratoga)            | 116 / 2               | Burgoyne, _A State of the Expedition_ (1780); Riedesel's memoirs; the NPS handbook                                 |
| Danubian campaign of 1789 (Rymnik)                 | 128 / 2               | Suvorov's autobiography; Petrushevsky vol. 1; the Presidential Library                                             |
| Western campaign of 1862 (Fort Donelson, Shiloh)   | 196 / 2               | Grant's _Memoirs_ chs. XXI–XXV; Cooling, Tennessee Encyclopedia                                                    |
| Vicksburg campaign                                 | 117 / 2               | Grant's _Memoirs_; Jefferson Davis vol. 2; Wynne on Champion Hill                                                  |
| Chancellorsville campaign                          | 122 / 2               | Henderson, _Stonewall Jackson_ vol. 2; Longstreet's memoirs; 1911 Britannica, "Hooker"                             |
| Gettysburg campaign                                | 150 / 2               | the NPS Gettysburg handbook (Tilberg); Meade's _Life and Letters_ vol. 2; Lee's letter of 8 July 1863              |
| Overland campaign (Wilderness, Spotsylvania)       | 169 / 3               | Grant's _Memoirs_ chs. L–LI; Mertz, Encyclopedia Virginia; Rafuse on Meade                                         |
| Atlanta campaign                                   | 133 / 1               | Sherman's _Memoirs_; Johnston's _Narrative_; Hood, _Advance and Retreat_                                           |
| Petersburg campaign                                | 117 / 2               | Grant's _Memoirs_ chs. LV–LVII and LXIV; Pryor on Lee                                                              |
| Campaign of 1870 (Sedan)                           | 139 / 2               | Moltke, _The Franco-German War_; Wimpffen, _Sedan_; Ducrot, _La journée de Sedan_                                  |
| Adwa campaign                                      | 158 / 2               | Baratieri's _Memorias_; Wylde, _Modern Abyssinia_; the Library of Congress on Menelik                              |
| East African campaign (Gallabat)                   | 143 / 2               | Wavell's despatch of 1942; _The Abyssinian Campaigns_ (1942)                                                       |
| Baltic Fleet voyage (Tsushima)                     | 141 / 2               | Semenoff, _The Battle of Tsu-shima_; Lloyd, _Admiral Togo_; the 1911 Britannica                                    |
| Northwestern campaign of 1953–1954 (Dien Bien Phu) | 142 / 2               | Giáp, _Dien Bien Phu_; FRUS 1952–1954 vol. XIII; the Vietnamese artillery study                                    |

## Proposed batches

Eight batches by period, each re-reading the passages it cites and following the source rule. The Civil War is split because its campaigns share sources and are best written together, in order.

| Batch | Scope                                         | Campaigns                                                                                        |
| ----- | --------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| K8    | Antiquity and the early Middle Ages (5, done) | Persian expedition, the Yangtze, Mesopotamia 530, the conquest of Syria, the invasion of England |
| K9    | The Crusades and the Mongols (5, done)        | Saladin 1187, the Third Crusade, the Jin 1211, Hungary, Syria and Palestine                      |
| K10   | 1415–1600 (5, done)                           | Henry V, Constantinople, Babur, Nagashino, Sekigahara                                            |
| K11   | 1631–1757 (5, done)                           | Sweden in Germany, Afzal Khan, the Danube 1704, India 1738–1739, Silesia 1757                    |
| K12   | 1777–1896 (5, done)                           | Burgoyne, the Danube 1789, the Deccan 1803, 1870, Adwa                                           |
| K13   | The Civil War, 1862–1863 (4, done)            | the western campaign of 1862, Vicksburg, Chancellorsville, Gettysburg                            |
| K14   | The Civil War, 1864–1865 (3, done)            | the Overland campaign, Atlanta, Petersburg                                                       |
| K15   | The twentieth century (3, done)               | the Baltic Fleet, East Africa, Dien Bien Phu                                                     |

After K15 every campaign page would carry a narrative of at least four sections and three sources, and `shortContexts` would be removed from the test.

**K8, done 9 December 2026.** The five campaigns now have four sections each, 370 to 448 words and four sources: Pausanias and Schmitt's Iranica article on Datis for the Persian expedition; Su Shi's essay for the Yangtze, with Chen Shou's annals and Zhou Yu's biography re-read for the campaign around the battle; Zachariah's chronicle, Barker on Belisarius and Shahbazi's Iranica article for Mesopotamia; the _Encyclopaedia Judaica_ and Bunting's Britannica article for Syria; and the Anglo-Saxon Chronicle (Thorpe) for England. Two candidates are not cited because they could not be re-read here: de Crespigny's article and Historic England's battlefield report are served only as PDF downloads that no tool in this environment could turn into text.

**K9, done 9 December 2026.** The five campaigns now have four sections each, 403 to 428 words and four to six sources: Ibn Shaddad, Dajani-Shakeel's survey of the accounts of Jerusalem's recovery and Oman for 1187; Ibn Shaddad, the _Itinerary of Richard I_ and Oman for the Third Crusade; the _Secret History_ (de Rachewiltz) and Bawden's Britannica article for the Jin war; Master Roger's _Carmen miserabile_, Subutai's biography in the _Yuan Shi_ and Britannica on Béla IV for Hungary; and al-Maqrizi (Quatremère) with Britannica's articles on ʿAyn Jālūt and Baybars for Syria and Palestine. Every candidate the scan named was read and cited.

**K10, done 9 December 2026.** The five campaigns now have four sections each, 346 to 393 words and four to six sources: the Southampton page on the soldier and Agincourt for Henry V; Pears and the Foundation of the Hellenic World's page on the fifteenth-century historians for Constantinople; the _Bābur-nāma_ (Beveridge), Rushbrook Williams and Lehmann's Iranica article for Babur; the _Shinchō kōki_, the _Kōyō gunkan_, Obata's memorandum and the Aichi page on the stockade for Nagashino; and Murdoch with the National Park Service's battle page for Sekigahara. Taylor's article on French reactions to Agincourt is not cited: its accepted version is a PDF whose fonts no tool here could turn into text.

**K11, done 9 December 2026.** The five campaigns now have four sections each, 323 to 363 words and four to six sources: Dodge, Roberts and Britannica's history of the crisis of 1629–35 for Sweden in Germany; Sarkar's _Shivaji and His Times_ and Grant Duff for Afzal Khan; Coxe, the NDB on Max Emanuel and the Bavarian history portal for the Danube; Fraser and Tucker's Iranica article for Nadir Shah; and Frederick's own history (Holcroft) with the EBSCO summary for Leuthen. Every candidate the scan named was read and cited except Anderson's Britannica biography of Frederick, which the Leuthen narrative did not need.

**K12, done 9 December 2026.** The five campaigns now have four sections each, 362 to 417 words and three to five sources: Burgoyne's _State of the Expedition_, Riedesel's memoirs and the NPS handbook for Saratoga; Petrushevsky for the Danube in 1789; Gurwood's dispatches vol. II, Grant Duff vol. III and Stanhope's _Conversations_ for the Deccan; Moltke, Wimpffen and Ducrot for 1870; and Wylde, the Library of Congress and the EBSCO summary for Adwa. Not cited: Suvorov's autobiography (the part on 1789 could not be reached in full) and the Presidential Library page (behind a browser check), which leaves the Danube at three sources; and Baratieri's _Memorias_, which Adwa did not need. Ducrot's _La journée de Sedan_ is bound in the archive item after another pamphlet, _L'Homme de Sedan_; the citation is correct.

**K13, done 9 December 2026.** The four campaigns now have four sections each, 366 to 379 words and four or five sources: Grant's _Memoirs_ (vol. 1, chapters XXI–XXV) and Cooling for 1862 in the West; Grant (chapters XXX–XXXIX), Davis's _Rise and Fall_ and Wynne on Champion Hill for Vicksburg; Henderson, Longstreet and the 1911 Britannica on Hooker for Chancellorsville; and the NPS handbook (Tilberg), Meade's _Life and Letters_ and Lee's letter of 8 July for Gettysburg. Every candidate the scan named was read and cited.

**K14, done 9 December 2026.** The three campaigns now have four sections each, 356 to 409 words and four to seven sources: Grant's _Memoirs_ (vol. 2, chapters L–LVI), Mertz on the Wilderness and Spotsylvania and Rafuse on Meade for the Overland campaign; Sherman's _Memoirs_, Johnston's _Narrative_ and Hood's _Advance and Retreat_ for Atlanta; and Grant (chapters LVI–LXIV) with Pryor on Lee for Petersburg. Every candidate the scan named was read and cited.

**K15, done 10 December 2026.** The three campaigns now have four sections each, 347 to 454 words and four or five sources: Wavell's despatch and the Ministry of Information's _Abyssinian Campaigns_ for East Africa; Semenoff, Lloyd and the 1911 Britannica on the Russo-Japanese War for the Baltic Fleet; and Giáp's _Dien Bien Phu_ with the FRUS Indochina volume for the north-west. Not cited: the USNI article on the voyage (refused to automated reading) and the Vietnamese artillery study, whose body could not be read beyond its abstract. `shortContexts` has been removed from the test, which now asks four sections of every campaign.

**Round complete.** All 104 campaign pages carry a narrative of at least four sections. The count above, that the collection narratives cite three to eight sources, was slightly wrong: the Siege of Toulon and the Western Front in 1915 cite two, and are left for a later change.

**Two-source follow-up, done 10 December 2026.** The Siege of Toulon gains J. Holland Rose, _Lord Hood and the Defence of Toulon_ (1922), for a new section on the evacuation and for his judgment that the coalition’s quarrels lost the town. The Western Front in 1915 gains the Canadian War Museum’s page on Second Ypres and Falkenhayn’s Christmas memorandum of December 1915. The test now asks at least three sources of every campaign.
