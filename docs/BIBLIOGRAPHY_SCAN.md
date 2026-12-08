# Commander and war bibliographies: Phase 0 scan

Scan of 4 December 2026. It prepares the work named in `docs/PRODUCT_ROADMAP.md`, Priority 2.5: "Give each commander profile and war page its own multi-source bibliography." Nothing on the site changes in this phase. The scan counts what each profile and war page cites now, finds the sources already read on the site that could go into a bibliography for it, and, where none has been read, names one specialist history or primary text that is open to read.

## What was counted

### Commander profiles

All 156 profiles in `data/commanders.json` link one source each, because the data model (`Commander.source` in `lib/types.ts`) holds one. That source is what the profile page lists as its reading, what the commander comparison shows as "Further reading", and what the war pages add to their reading from linked profiles. Most profiles were written from more than one source: the others read are recorded in `docs/COMMANDER_SOURCES.md` ("Other sources read") and `docs/SOURCE_AUDIT.md`, but do not appear on the page.

The linked sources were put in the classes used by the four-source scan (`docs/FOUR_SOURCE_SCAN.md`):

| Class | Meaning                                                                                                                                                                                                             | Linked sources |
| ----- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------- |
| E     | General encyclopedia or overview page: Britannica (current and 1911), Livius.org, Encyclopaedia Romana, World History Encyclopedia, Infopedia                                                                       | 54             |
| I     | Institutional page: museums, memorials, ministries, the National Park Service, the Fondation Napoléon's entries, LeMO                                                                                               | 48             |
| R     | Signed scholarly reference entry: 1914-1918-online, NDB, Iranica, the _Encyclopedia of Korean Culture_, Encyclopedia Virginia, the _Dictionary of Canadian Biography_, the ADB of Australia, the Wiley encyclopedia | 47             |
| S     | Specialist history: Rauchensteiner on Potiorek, Pow and Liao on Subutai, the Staff College study of Belisarius, Linden on Davout, Rems and Potter on Halsey and Spruance                                            | 6              |
| P     | Primary text: the _Ming shi_ biography of Chen Lin                                                                                                                                                                  | 1              |

So 149 of the 156 profiles show their reader one general, institutional or reference page and nothing else.

### War pages

Sixteen of the 43 war pages have an annotated bibliography in `data/war-details.ts`, written with the campaign narratives (batches K1–K7): Alexander (8 entries), the eleven Roman wars (3 to 6 each), the French Revolutionary Wars (6), the Napoleonic Wars (10) and the two world wars (15 and 12). The other 27 show only the reading gathered from their linked studies and profiles, and say that "a dedicated war bibliography is future editorial work". Twenty-three of the 27 have one engagement; the Crusades and the unification of Japan have two, the Imjin War eight and the American Civil War nine.

## What a bibliography means here

The proposal follows the war bibliographies already on the site:

- **Annotated entries.** Each entry is a source with a note on what it covers and where its limits lie (`BibliographyEntry` in `lib/types.ts`). An entry is listed only after the passages its note describes have been read; the source rule (`docs/SOURCE_AUDIT.md`, and every earlier round) still holds.
- **Profiles.** At least three entries: the linked source, at least one specialist history or primary text that treats the career, not only one battle of it, and, where the sources read allow it, a source from the other side or another national tradition. The linked source stays as the profile's principal reading, because the comparison page, the war pages and the database seed use it.
- **War pages.** At least three entries, at least one of them treating the war as a whole rather than the engagement alone, and at least one primary text or specialist history.

A source already read for a study, a campaign narrative or a Leadership volume counts as read, but its note must describe what it says about this commander or this war, so a batch re-reads the passages it cites.

## Profiles ready from reading already done (96)

These 96 profiles each have at least one specialist history or primary text on the commander that has already been read for the site, usually for a Leadership volume, a linked study or the profile itself. A batch can assemble their bibliographies without a new source, re-reading passages to write the notes. The table names the read sources each would draw on, beyond the linked source.

The "Linked" column gives the class of the source each profile links now. "Dunn-Pattison" is R. P. Dunn-Pattison, _Napoleon's Marshals_ (1909), read chapter by chapter for the marshals volume; the chapter is given.

**The subjects of the Leadership volumes (12).** Each volume's evidence pass and lessons read the commander's own writings, the principal ancient narratives or the official histories.

| Profile          | Linked | Already read                                                                                                           |
| ---------------- | ------ | ---------------------------------------------------------------------------------------------------------------------- |
| Napoleon         | I      | Rose, _Life of Napoleon I_; Johnston, _The Corsican_; the _Revue du Souvenir Napoléonien_ campaign articles; Las Cases |
| Alexander        | R      | Arrian, trans. Chinnock; Diodorus 17; Plutarch, _Alexander_                                                            |
| Foch             | R      | Foch, _Memoirs_ (1931) and _The Principles of War_; Haig's _Despatches_                                                |
| Haig             | I      | _Sir Douglas Haig's Despatches_, ed. Boraston (1919)                                                                   |
| Wellington       | E      | Gurwood's _Dispatches_; Larpent's journal; Oman, _History of the Peninsular War_                                       |
| Caesar           | E      | Caesar, _Gallic War_ and _Civil War_; Plutarch, _Caesar_                                                               |
| Hannibal         | E      | Polybius, Livy, Appian, Plutarch                                                                                       |
| Scipio Africanus | E      | Polybius 10 and 23; Livy; Appian, _Spanish Wars_                                                                       |
| Grant            | R      | Grant, _Personal Memoirs_                                                                                              |
| Lee              | R      | Lee's Gettysburg report and letters to Davis; Fremantle, _Three Months in the Southern States_                         |
| Slim             | R      | Kirby, _The War Against Japan_; the despatches of Wavell, Giffard and Leese; Slim's lecture of 1957                    |
| Yi Sun-sin       | R      | Yi's reports and war diary (_Yi chungmugong jeonseo_); the _Annals of King Seonjo_                                     |

**Napoleon's marshals (26).** Every marshal has Dunn-Pattison's chapter; some have memoirs read for the volume or a study.

| Profile (chapter order) | Linked | Already read                                                  |
| ----------------------- | ------ | ------------------------------------------------------------- |
| Berthier                | I      | Dunn-Pattison I; Las Cases; Keefe's SAMS monograph            |
| Murat                   | I      | Dunn-Pattison II; Las Cases                                   |
| Masséna                 | I      | Dunn-Pattison III; Koch, _Mémoires de Masséna_ vol. 3         |
| Bernadotte              | E      | Dunn-Pattison IV                                              |
| Soult                   | R      | Dunn-Pattison V                                               |
| Lannes                  | I      | Dunn-Pattison VI                                              |
| Ney                     | R      | Dunn-Pattison VII; Petre and Keefe on 1813                    |
| Davout                  | S      | Dunn-Pattison VIII                                            |
| Macdonald               | E      | Dunn-Pattison IX; _Recollections of Marshal Macdonald_ (1893) |
| Marmont                 | I      | Dunn-Pattison X; Marmont, _Mémoires_ vols. 1 and 4            |
| Suchet                  | E      | Dunn-Pattison XI                                              |
| Gouvion Saint-Cyr       | E      | Dunn-Pattison XII                                             |
| Moncey                  | E      | Dunn-Pattison XIII                                            |
| Jourdan                 | E      | Dunn-Pattison XIV; Jourdan, _Mémoires militaires_ (1899)      |
| Augereau                | E      | Dunn-Pattison XV                                              |
| Brune                   | E      | Dunn-Pattison XVI                                             |
| Mortier                 | E      | Dunn-Pattison XVII                                            |
| Bessières               | E      | Dunn-Pattison XVIII                                           |
| Victor                  | E      | Dunn-Pattison XIX                                             |
| Grouchy                 | E      | Dunn-Pattison XX; Las Cases on Waterloo                       |
| Kellermann              | E      | Dunn-Pattison XXI                                             |
| Lefebvre                | E      | Dunn-Pattison XXII                                            |
| Oudinot                 | E      | Dunn-Pattison XXIII; _Memoirs of Marshal Oudinot_ (1896)      |
| Pérignon                | R      | Dunn-Pattison XXIV                                            |
| Sérurier                | E      | Dunn-Pattison XXV                                             |
| Poniatowski             | E      | Dunn-Pattison XXVI                                            |

**Antiquity (17).** Profiles written from, or linked to studies built on, the ancient narratives.

| Profile         | Linked | Already read                                             |
| --------------- | ------ | -------------------------------------------------------- |
| Darius III      | R      | Arrian 2–3; Diodorus 17                                  |
| Porus           | E      | Arrian 5                                                 |
| Parmenion       | E      | Arrian 3.10 and 3.26                                     |
| Spitamenes      | E      | Arrian 3.30, 4.3–6 and 4.16–17                           |
| Fabius Maximus  | E      | Livy 22, 27, 28 and 30; Plutarch, _Fabius_; Polybius 3   |
| Hasdrubal Barca | E      | Polybius 10.35 and 11.2; Livy 27                         |
| Masinissa       | E      | Polybius 11, 14 and 15; Livy 27, 28 and 30               |
| Crassus         | E      | Plutarch, _Crassus_                                      |
| Pompey          | E      | Plutarch, _Pompey_                                       |
| Labienus        | E      | Caesar, _Gallic War_ and _Civil War_                     |
| Vercingetorix   | E      | Caesar, _Gallic War_ 7; Dio 40                           |
| Mark Antony     | E      | Plutarch, _Antony_                                       |
| Boudica         | E      | Tacitus; Dio 62                                          |
| Titus           | E      | Josephus, _Jewish War_ 6; Tacitus, _Histories_ 5         |
| Constantine I   | E      | Eusebius, _Life of Constantine_; Lactantius              |
| Attila          | E      | Jordanes, _Getica_                                       |
| Belisarius      | S      | Procopius, _Wars_ 1–2; the Syriac chronicle of Zachariah |

**From the Mongols to Suvorov (12).**

| Profile             | Linked | Already read                                                                           |
| ------------------- | ------ | -------------------------------------------------------------------------------------- |
| Genghis Khan        | I      | _The Secret History of the Mongols_, trans. de Rachewiltz                              |
| Saladin             | E      | Baha al-Din Ibn Shaddad, _The Life of Saladin_ (1897)                                  |
| Richard I           | I      | _Itinerary of Richard I_ (Bohn, 1848)                                                  |
| Mehmed II           | I      | Kritovoulos and Barbaro (De Re Militari); Pears, _The Destruction of the Greek Empire_ |
| Won Gyun            | R      | The _Annals of King Seonjo_; Yi's reports                                              |
| Chen Lin            | P      | The _Annals of King Seonjo_; Yi's war diary for 1598                                   |
| Tokugawa Ieyasu     | I      | Murdoch, _A History of Japan_ vol. 2                                                   |
| Gustavus Adolphus   | I      | Dodge, _Gustavus Adolphus_ (1895)                                                      |
| Frederick the Great | I      | Frederick, _History of the Seven Years War_ (1789); his address before Leuthen         |
| Nader Shah          | R      | Fraser, _The History of Nadir Shah_ (1742); Sarkar, _Nadir Shah in India_              |
| Shivaji             | I      | Sabhasad's chronicle; Sarkar, _Shivaji and His Times_; Grant Duff vol. 1               |
| Suvorov             | I      | Suvorov's autobiography; Petrushevsky vol. 1                                           |

**The nineteenth century and the Central Powers in 1914–1918 (14).**

| Profile          | Linked | Already read                                                               |
| ---------------- | ------ | -------------------------------------------------------------------------- |
| Sir John Moore   | I      | _The Diary of Sir John Moore_ vol. 2                                       |
| Joseph Bonaparte | E      | Oman vol. 6; Jourdan, _Mémoires militaires_                                |
| Bennigsen        | R      | Sir Robert Wilson's remarks on the Russian army in 1806–1807 (1810)        |
| Sherman          | I      | _Memoirs of General William T. Sherman_                                    |
| Moltke the Elder | R      | Moltke, _The Franco-German War of 1870–71_                                 |
| Potiorek         | S      | Tasić (1914-1918-online), beside Rauchensteiner, the linked source         |
| Conrad           | E      | Rauchensteiner, _The First World War and the End of the Habsburg Monarchy_ |
| Kövess           | R      | Rauchensteiner; _Nelson's History of the War_ vol. XI                      |
| Sarkotić         | R      | Rauchensteiner                                                             |
| Mackensen        | E      | Rauchensteiner; Höhn (1914-1918-online)                                    |
| Falkenhayn       | R      | Falkenhayn, _General Headquarters, 1914–1916_; the Christmas memorandum    |
| Gallwitz         | R      | Rauchensteiner; _Nelson's History of the War_                              |
| Ludendorff       | R      | Ludendorff, _My War Memories_ vol. 2                                       |
| Scheer           | R      | Scheer, _Germany's High Sea Fleet in the World War_                        |

**The world wars and after (15).**

| Profile       | Linked | Already read                                                                                |
| ------------- | ------ | ------------------------------------------------------------------------------------------- |
| Pershing      | R      | _Final Report of Gen. John J. Pershing_ (1920)                                              |
| Kosta Pećanac | R      | Stojanka Bojović on the Toplica rising (Historical Archives of Niš)                         |
| Wingate       | E      | Kirby vol. 3; Japanese Monograph No. 134; Romanus and Sunderland                            |
| Stilwell      | E      | Romanus and Sunderland, _Stilwell's Mission to China_ and _Stilwell's Command Problems_     |
| Mountbatten   | E      | Kirby vols. 3 and 5; Saunders, RAF vol. 3                                                   |
| Zhukov        | I      | Ziemke and Bauer, _Moscow to Stalingrad_                                                    |
| Guderian      | I      | Ziemke and Bauer; _The German Campaign in Russia_ (DA Pam 20-261a)                          |
| Rundstedt     | R      | Harrison, _Cross-Channel Attack_; DA Pam 20-261a                                            |
| Dönitz        | I      | The International Military Tribunal's judgment on Dönitz                                    |
| Halsey        | S      | Potter, "Halsey and Spruance", beside Rems, the linked source                               |
| Spruance      | S      | Potter, the linked source; Rems on Halsey                                                   |
| Yamamoto      | I      | _Pearl Harbor Attack_ hearings, part 13 (the Combined Fleet orders); Nagumo's Midway report |
| Yamashita     | E      | The National Institute for Defense Studies' archival note (2016)                            |
| Kuribayashi   | I      | The National Institute for Defense Studies' archival note (2016)                            |
| Giáp          | I      | Giáp, _Dien Bien Phu_ (1964); FRUS 1952–1954, vol. XIII                                     |

## Profiles that need a new source (60)

For these 60, every source read so far is a general, institutional or reference page, or a specialist or primary text that covers only one engagement. Each was given one candidate, checked on 4 December:

- Internet Archive items: the search and metadata interfaces were read to confirm the scan is open to read (not a lending-only copy) and has a machine-read text, and that text was searched for the commander's name and a battle of his; the number of hits is given. Lending-only copies were rejected.
- Other sites (LacusCurtius, The Latin Library, Chinese and Japanese Wikisource, HyperWar): the page was opened and searched the same way.

A candidate found here has been opened, not read. A batch cites it only after reading the passages it uses, and drops it if the reading does not bear on the profile.

Where a source already read for the site covers more of the career than the passages read so far, it is named as the candidate and marked "(read in part)"; a batch reads the rest. Archive identifiers are given after `archive.org/details/`.

| Profile                | Linked | Candidate                                                                                                                                                                                                        | Check                                               |
| ---------------------- | ------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------- |
| Antipater              | E      | Diodorus 18 (LacusCurtius, Loeb)                                                                                                                                                                                 | Antipater 53, Lamia 14                              |
| Augustus               | E      | Suetonius, _Augustus_ (LacusCurtius); also the _Res Gestae_ there                                                                                                                                                | Actium 7, Agrippa 19                                |
| Agrippa                | E      | Velleius Paterculus 2 (LacusCurtius; read in part for Actium)                                                                                                                                                    | Agrippa 8 on the page after 2.84–87                 |
| Arminius               | R      | Tacitus, _Annals_ 2 (LacusCurtius)                                                                                                                                                                               | Arminius 10 (2.9–17), 3 (his death, 2.88)           |
| Aetius                 | E      | Gregory of Tours, _Historia Francorum_ 2.8, Frigeridus's portrait of Aetius, in Latin (The Latin Library)                                                                                                        | Aetius and its cases 14 in book 2                   |
| Khalid ibn al-Walid    | I      | al-Baladhuri, _The Origins of the Islamic State_, trans. Hitti (1916)                                                                                                                                            | `originsofislamic01albauoft`; Khalid 280, Yarmuk 20 |
| Subutai                | S      | _Yuan shi_ 121, his biography (Chinese Wikisource)                                                                                                                                                               | 速不台 39                                           |
| Gwon Yul               | R      | Ryu Seong-ryong, _Jingbirok_ (懲毖錄), vol. 2 (Chinese Wikisource)                                                                                                                                               | 權慄 15                                             |
| Ryu Seong-ryong        | R      | His own _Jingbirok_ (as for Gwon Yul)                                                                                                                                                                            | 李舜臣 11 in vol. 2                                 |
| Oda Nobunaga           | I      | Ōta Gyūichi, _Shinchō kōki_ (信長公記, Japanese Wikisource)                                                                                                                                                      | 信長 540, 長篠 9                                    |
| Marlborough            | I      | W. Coxe, _Memoirs of John Duke of Marlborough_, `memoirsjohnduke00coxegoog`                                                                                                                                      | Blenheim 51 (also the Spanish Succession page)      |
| Beresford              | E      | Charles Oman, _History of the Peninsular War_ vol. 4 (1911), `oman-a-history-of-the-peninsular-war-v-4`                                                                                                          | Albuera 127, Beresford 291                          |
| Rowland Hill           | E      | Edwin Sidney, _The Life of Lord Hill_ (1845), `lifeoflordhillgc00sidn`                                                                                                                                           | Talavera 21, Busaco 12                              |
| Kutuzov                | I      | Sir Robert Wilson, _Narrative of Events during the Invasion of Russia_ (1860), `narrativeevents00wilsgoog`                                                                                                       | Kutusow and variants 111, Borodino 29               |
| Barclay de Tolly       | I      | Wilson, _Narrative_ (as for Kutuzov)                                                                                                                                                                             | Barclay 103                                         |
| Bagration              | R      | Wilson, _Narrative_ (as for Kutuzov)                                                                                                                                                                             | Bagration and variants 88                           |
| Blücher                | R      | E. F. Henderson, _Blücher and the Uprising of Prussia against Napoleon_ (1911), `blcheranduprisi00hendgoog`                                                                                                      | Blücher 552, Katzbach 41                            |
| Gneisenau              | R      | Henderson (as for Blücher)                                                                                                                                                                                       | Gneisenau 98                                        |
| Scharnhorst            | R      | J. R. Seeley, _Life and Times of Stein_ (1878), `lifeandtimesste00seelgoog`                                                                                                                                      | Scharnhorst 63, Gneisenau 23                        |
| Archduke Charles       | R      | Pelet, _Mémoires sur la guerre de 1809_ (read in part for Eckmühl), `bub_gb_y0Opw8ND4IUC`                                                                                                                        | archiduc Charles 17                                 |
| Schwarzenberg          | I      | F. L. Petre, _Napoleon's Last Campaign in Germany, 1813_ (1912), `napoleonslastcam00petr`                                                                                                                        | Schwarzenberg 70                                    |
| Meade                  | R      | _The Life and Letters of George Gordon Meade_ (1913), `lifeandlettersg01meadgoog`                                                                                                                                | Meade 727, Gettysburg 340                           |
| Stonewall Jackson      | R      | G. F. R. Henderson, _Stonewall Jackson and the American Civil War_ (1898), vol. 2, `stonewalljackso02hend`                                                                                                       | Chancellorsville 70                                 |
| Longstreet             | R      | James Longstreet, _From Manassas to Appomattox_ (1896), `frommanassastoap00long`                                                                                                                                 | Gettysburg 187, Wilderness 50                       |
| Sheridan               | E      | _Personal Memoirs of P. H. Sheridan_ (1888), `personalmemoirso0000phil`                                                                                                                                          | Five Forks 58, Shenandoah 52                        |
| Shaka                  | I      | Nathaniel Isaacs, _Travels and Adventures in Eastern Africa_ (1836), vol. 1, `travelsadventure01isaa`                                                                                                            | Chaka 242                                           |
| Menelik II             | I      | Augustus Wylde, _Modern Abyssinia_ (1901), `modernabyssinia00wyldgoog`                                                                                                                                           | Menelek 100, Adowa 199                              |
| Tōgō Heihachirō        | I      | Arthur Lloyd, _Admiral Togo_ (1905), `admiraltogo00lloyrich`                                                                                                                                                     | Togo 137, Port Arthur 32                            |
| Radomir Putnik         | E      | Gordon Gordon-Smith, _From Serbia to Jugoslavia_ (1920), `fromserbiatojugo00gord`; the Austro-Hungarian official history, _Österreich-Ungarns letzter Krieg_ (ÖULK), vol. 3, on 1915, `sterreichungar03austuoft` | Putnik 25; Putnik 30                                |
| Stepa Stepanović       | I      | R. G. D. Laffan, _The Guardians of the Gate_ (1918), `guardiansofgateh00laffuoft`                                                                                                                                | Stepanovitch 10                                     |
| Živojin Mišić          | I      | Laffan; Gordon-Smith                                                                                                                                                                                             | Mishitch 8; 14                                      |
| Petar Bojović          | I      | Gordon-Smith; Laffan                                                                                                                                                                                             | Boyovitch and variants 3; 3                         |
| Pavle Jurišić Šturm    | I      | Gordon-Smith; Laffan                                                                                                                                                                                             | Sturm 8; 5                                          |
| Crown Prince Alexander | E      | Gordon-Smith                                                                                                                                                                                                     | Regent 5                                            |
| Joffre                 | R      | Joffre, _1914–1915: la préparation de la guerre et la conduite des opérations_ (1920), `19141915iemillen00joff`                                                                                                  | Marne 19                                            |
| Pétain                 | R      | Pétain, _Verdun_, trans. MacVeagh (1930), `verdun00henr`                                                                                                                                                         | Verdun 142, Douaumont 48                            |
| Franchet d'Espèrey     | R      | Luigi Villari, _The Macedonian Campaign_ (1922), `macedoniancampai00vill`                                                                                                                                        | Franchet 38                                         |
| Guillaumat             | E      | Villari (as for Franchet d'Espèrey)                                                                                                                                                                              | Guillaumat 11                                       |
| Allenby                | R      | _A Brief Record of the Advance of the Egyptian Expeditionary Force_ (1919), `briefrecordofadv00grearich`                                                                                                         | Allenby 16                                          |
| Brusilov               | R      | Knox, _With the Russian Army_ vol. 2 (1921), `withrussianarmy02alfr` (vol. 1 read for Tannenberg)                                                                                                                | Brusilov 91                                         |
| Mustafa Kemal          | I      | C. E. W. Bean, _The Story of ANZAC_ vol. 2 (1924), `storyanzacvol2` (vol. 1 read for Gallipoli)                                                                                                                  | Kemal 52, Chunuk 250                                |
| Monash                 | R      | John Monash, _The Australian Victories in France in 1918_ (1920), `australianvictor00mona`                                                                                                                       | Hamel 56, Amiens 41                                 |
| Currie                 | R      | Currie, _Canadian Corps Operations during the Year 1918: Interim Report_ (1919), `canadiancorpsope00curr`                                                                                                        | Amiens 20, Arras 18                                 |
| Jellicoe               | R      | John Jellicoe, _The Grand Fleet, 1914–1916_ (1919), `grandfleet1914100jell`                                                                                                                                      | Jutland 85                                          |
| Moltke the Younger     | R      | Moltke, _Erinnerungen, Briefe, Dokumente 1877–1916_ (1922), `erinnerungenbrie00molt`                                                                                                                             | Moltke 179, Marne 11                                |
| Hindenburg             | R      | Hindenburg, _Out of My Life_ (1920), `outofmylife00hinduoft`                                                                                                                                                     | Tannenberg 15, Ludendorff 31                        |
| Seeckt                 | R      | ÖULK vol. 4, `sterreichungar04austuoft`, read in part for Mojkovac                                                                                                                                               | Seeckt 18                                           |
| Otto von Below         | R      | Ludendorff, _My War Memories_ vol. 2 (read in part for Amiens)                                                                                                                                                   | covers the 17th Army in March 1918                  |
| Rokossovsky            | I      | Earl Ziemke, _Stalingrad to Berlin_ (CMH, 1968), `StalingradToBerlinTheGermanDefeatInTheEast`                                                                                                                    | Rokossovskiy 23, Konev 43                           |
| Konev                  | I      | Ziemke (as for Rokossovsky)                                                                                                                                                                                      | Konev 43                                            |
| Chuikov                | I      | Ziemke and Bauer, _Moscow to Stalingrad_ (read in part for Moscow), `MoscowToStalingradDecisionInTheEast`                                                                                                        | Chuikov 25                                          |
| Manstein               | I      | Ziemke and Bauer (as for Chuikov)                                                                                                                                                                                | Manstein 130                                        |
| Model                  | R      | Hugh M. Cole, _The Ardennes: Battle of the Bulge_ (CMH, 1965), `CMHPub781TheArdennesBattleOfTheBulge`                                                                                                            | Model 112                                           |
| Eisenhower             | I      | Forrest C. Pogue, _The Supreme Command_ (CMH, 1954), `supremecommand00pogu`                                                                                                                                      | Eisenhower 1,452                                    |
| Montgomery             | I      | I. S. O. Playfair, _The Mediterranean and Middle East_ vol. 4 (HMSO, 1966), `med-middle-east-vol-4`                                                                                                              | Montgomery 156                                      |
| Rommel                 | I      | Playfair vols. 3 and 4, `mediterranean-middle-east-vol-3`                                                                                                                                                        | Rommel 296 and 269                                  |
| Dowding                | I      | Dowding's despatch, "The Battle of Britain", _London Gazette_ supplement 37719 (1946), on HyperWar                                                                                                               | the scanned PDF opens; its text was not searched    |
| Patton                 | I      | Cole (as for Model)                                                                                                                                                                                              | Patton 98                                           |
| Nimitz                 | I      | Nimitz's report as CINCPAC on the Battle of Midway, on HyperWar                                                                                                                                                  | Midway 71                                           |
| MacArthur              | I      | _Reports of General MacArthur_, vol. 1, _The Campaigns of MacArthur in the Pacific_ (1966), `ReportsOfGeneralMacarthurTheCampaigns`                                                                              | MacArthur 487, Leyte 431                            |

Three candidates were rejected on the way because every copy found is lending-only: the English translation of Clausewitz's _Campaign of 1812 in Russia_, Berkeley's _Campaign of Adowa_ (the 1935 and 1969 copies) and MacDonald's _The Siegfried Line Campaign_. Petre's _Napoleon and the Archduke Charles_ and Brusilov's memoir were not found on the Internet Archive; Delbrück's life of Gneisenau and Lehmann's _Scharnhorst_ are there, but in Fraktur scans whose machine-read text finds their own subjects' names only a handful of times, so English works were chosen instead. Brehaut's translation of Gregory of Tours, read for the Catalaunian Plains, is abridged and gives chapter 2.8, the portrait of Aetius, only as a one-line summary, so the Latin text is proposed for him.

## War pages without a bibliography (27)

For each war page, the sources already read for its studies and campaign contexts were listed and sorted. Twenty-three have enough: a primary text or specialist history, and a source that treats the war beyond the battle. Four lack a source on the war as a whole, and each was given a checked candidate, as for the profiles.

| War page                          | Engagements           | Already read (specialist or primary)                                                  | On the war as a whole                             | Candidate (checked)                                                                                                                                                     |
| --------------------------------- | --------------------- | ------------------------------------------------------------------------------------- | ------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Greco-Persian Wars                | Marathon              | Herodotus 6 and vol. 2 (Macaulay); Pausanias 1.32                                     | Herodotus                                         | —                                                                                                                                                                       |
| Wars of the late Han              | Red Cliffs            | _Sanguozhi_ 1 and 54; de Crespigny (1991)                                             | de Crespigny                                      | —                                                                                                                                                                       |
| Byzantine–Sasanian war of 527–532 | Dara                  | Procopius, _Wars_ 1–2; the chronicle of Zachariah                                     | Procopius; Iranica, "Byzantine-Iranian relations" | —                                                                                                                                                                       |
| Early Arab–Byzantine wars         | Yarmouk               | al-Baladhuri (Fordham excerpt)                                                        | al-Baladhuri, "the Yarmuk and after"              | — (thin; Hitti's full translation, the candidate for Khalid below, would add to it)                                                                                     |
| Norman conquest of England        | Hastings              | William of Malmesbury (Fordham excerpt)                                               | none                                              | _The Anglo-Saxon Chronicle_, trans. Thorpe, vol. 2 (1861), archive.org/details/anglosaxonchron02thor; Harold 96, Hastings 11                                            |
| Crusading conflicts               | Hattin, Arsuf         | Baha al-Din; the _Itinerary_; _De expugnatione_; Edbury's three accounts; Oman        | 1911 Britannica, "Crusades"; Oman                 | —                                                                                                                                                                       |
| Mongol invasion of the Jin        | Yehuling              | _The Secret History_; _Yuan shi_ 119; _Jin shi_ 93                                    | _The Secret History_                              | —                                                                                                                                                                       |
| Mongol invasion of Europe         | Mohi                  | Master Roger; Sinor; Pow and Laszlovszky                                              | Sinor                                             | —                                                                                                                                                                       |
| Mongol–Mamluk conflict            | Ain Jalut             | Rashid al-Din; al-Maqrizi                                                             | al-Maqrizi                                        | —                                                                                                                                                                       |
| Hundred Years' War                | Agincourt             | Monstrelet vol. 4; Taylor (2019)                                                      | none (Monstrelet begins in 1400)                  | Froissart, _Chronicles_, trans. Johnes (1808), archive.org/details/sirjohnfroissart12froi; Crécy 11, Poitiers 36                                                        |
| Ottoman expansion                 | Constantinople        | Kritovoulos; Barbaro; Pears                                                           | Pears                                             | —                                                                                                                                                                       |
| Establishment of Mughal rule      | Panipat               | the _Babur-nama_; Rushbrook Williams                                                  | Rushbrook Williams                                | —                                                                                                                                                                       |
| Unification of Japan              | Nagashino, Sekigahara | _Kōyō gunkan_; _Nagashino kassen monogatari_; Murdoch vol. 2                          | Murdoch                                           | —                                                                                                                                                                       |
| Imjin War                         | eight                 | Yi's reports and diary; the _Annals_; _Seikan iryaku_; Aston; Ballard; the _Ming shi_ | Aston; _Seikan iryaku_                            | —                                                                                                                                                                       |
| Thirty Years' War                 | Breitenfeld           | Dodge                                                                                 | 1911 Britannica, "Thirty Years' War"; Dodge       | —                                                                                                                                                                       |
| Shivaji's war with Bijapur        | Pratapgad             | Sabhasad; Sarkar; Grant Duff vol. 1                                                   | Grant Duff                                        | —                                                                                                                                                                       |
| War of the Spanish Succession     | Blenheim              | none (Britannica, the National Army Museum, the Bavarian history house, NDB)          | none                                              | W. Coxe, _Memoirs of John Duke of Marlborough_, archive.org/details/memoirsjohnduke00coxegoog; Blenheim 51 (also Marlborough's)                                         |
| Nader Shah's invasion of India    | Karnal                | Fraser; Sarkar                                                                        | Sarkar                                            | —                                                                                                                                                                       |
| Seven Years' War                  | Leuthen               | Frederick, _History of the Seven Years War_; his address before Leuthen               | Frederick; Britannica                             | —                                                                                                                                                                       |
| American War of Independence      | Saratoga              | Burgoyne, _A State of the Expedition_; Eelking's Riedesel; the Park Service handbook  | the Office of the Historian                       | —                                                                                                                                                                       |
| Russo-Turkish War of 1787–1791    | Rymnik                | Suvorov's autobiography; Petrushevsky                                                 | Petrushevsky                                      | —                                                                                                                                                                       |
| Second Anglo-Maratha War          | Assaye                | Gurwood vol. 2; Grant Duff vol. 3; Sardesai vol. 3                                    | Sardesai                                          | —                                                                                                                                                                       |
| American Civil War                | nine                  | Grant's, Sherman's, Johnston's and Hood's memoirs; Davis; Lee's report and letters    | 1911 Britannica, "American Civil War"; Davis      | —                                                                                                                                                                       |
| Franco-Prussian War               | Sedan                 | Moltke; Wimpffen; Ducrot                                                              | Moltke                                            | —                                                                                                                                                                       |
| First Italo-Ethiopian War         | Adwa                  | Baratieri, _Memorias_                                                                 | Baratieri                                         | —                                                                                                                                                                       |
| Russo-Japanese War                | Tsushima              | none (a _Naval History_ article and two JACAR notes)                                  | none                                              | Vladimir Semenoff, _The Battle of Tsu-shima_ (1906), archive.org/details/battleoftsushima027406mbp; Togo 20; and the 1911 Britannica, "Russo-Japanese War" (Wikisource) |
| First Indochina War               | Dien Bien Phu         | Giáp; FRUS vol. XIII                                                                  | FRUS; the Office of the Historian                 | —                                                                                                                                                                       |

## Proposed batches (J0 to J23)

Batch letter J, because B (bibliography), F, P, W, X and most others are taken. A first batch changes the code and tries the format on three profiles; then the war pages, which are nearly ready; then the profiles that need a new source, weakest first; then the profiles ready from reading already done.

**J0, the format.** `Commander` gains an optional `bibliography` of `BibliographyEntry` items, checked in `lib/validation.ts` (at least three entries when present, unique URLs, the linked source among them, a note on each) and covered by a unit test. The profile page shows it as "Profile bibliography", annotated like the war bibliography (the two now share one component), in place of the single-link source list, and its editorial note stops saying the reading is a single link. The linked `source` stays and is listed first, so the comparison page, the war pages' reading and the database seed keep working; the seed still joins only the linked source, because the bibliography travels in the profile's stored record and nothing queries its sources separately. Pilot profiles, one of each kind: Grant (a Leadership volume), Ney (a marshal, Dunn-Pattison) and Jellicoe (a new source, _The Grand Fleet_). **Done 4 December 2026.**

| Batch | Scope                                                               | Pages                                                                                                                                       |
| ----- | ------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| J0    | Format and pilot (done)                                             | Grant, Ney, Jellicoe                                                                                                                        |
| J1    | War pages, antiquity to 1453 (10, done)                             | Greco-Persian, late Han, Byzantine–Sasanian, Arab–Byzantine, Norman conquest, Crusades, the three Mongol wars, Hundred Years' War           |
| J2    | War pages, 1453–1763 (9, done)                                      | Ottoman expansion, Mughal rule, unification of Japan, Imjin, Thirty Years', Bijapur, Spanish Succession, Nader Shah, Seven Years'           |
| J3    | War pages, 1775–1954 (8, done)                                      | American Independence, Russo-Turkish, Second Anglo-Maratha, American Civil War, Franco-Prussian, Italo-Ethiopian, Russo-Japanese, Indochina |
| J4    | New source: antiquity (5, done)                                     | Antipater, Augustus, Agrippa, Arminius, Aetius                                                                                              |
| J5    | New source: Islam and East Asia (5, done)                           | Khalid, Subutai, Gwon Yul, Ryu Seong-ryong, Nobunaga                                                                                        |
| J6    | New source: Britain and Russia, 1704–1815 (6, done)                 | Marlborough, Beresford, Hill, Kutuzov, Barclay de Tolly, Bagration                                                                          |
| J7    | New source: Prussia and Austria, 1806–1815 (5, done)                | Blücher, Gneisenau, Scharnhorst, Archduke Charles, Schwarzenberg                                                                            |
| J8    | New source: American Civil War (4, done)                            | Meade, Jackson, Longstreet, Sheridan                                                                                                        |
| J9    | New source: Africa and Japan (3, done)                              | Shaka, Menelik II, Tōgō                                                                                                                     |
| J10   | New source: the Serbian Front (6, done)                             | Putnik, Stepanović, Mišić, Bojović, Jurišić Šturm, Crown Prince Alexander                                                                   |
| J11   | New source: the Entente in France, Salonika and Palestine (5, done) | Joffre, Pétain, Franchet d'Espèrey, Guillaumat, Allenby                                                                                     |
| J12   | New source: other First World War commands (4, done)                | Brusilov, Mustafa Kemal, Monash, Currie                                                                                                     |
| J13   | New source: German command, 1914–1918 (4)                           | Moltke the Younger, Hindenburg, Seeckt, Otto von Below                                                                                      |
| J14   | New source: the Eastern Front, 1941–1945 (5, done)                  | Rokossovsky, Konev, Chuikov, Manstein, Model                                                                                                |
| J15   | New source: the West and the Pacific, 1940–1945 (7, done)           | Eisenhower, Montgomery, Rommel, Dowding, Patton, Nimitz, MacArthur                                                                          |
| J16   | Ready: the Leadership volumes (11, done)                            | the subjects of the volumes except Grant                                                                                                    |
| J17   | Ready: marshals, Dunn-Pattison I–XIII (12, done)                    | Berthier to Moncey, except Ney                                                                                                              |
| J18   | Ready: marshals, Dunn-Pattison XIV–XXVI (13, done)                  | Jourdan to Poniatowski                                                                                                                      |
| J19   | Ready: Alexander and Carthage (7, done)                             | Darius III to Masinissa                                                                                                                     |
| J20   | Ready: Rome (10, done)                                              | Crassus to Belisarius                                                                                                                       |
| J21   | Ready: the Mongols to Suvorov (12, done)                            | as in the table above                                                                                                                       |
| J22   | Ready: the nineteenth century and the Central Powers (14, done)     | as in the table above                                                                                                                       |
| J23   | Ready: the world wars and after (15; 14 done, Pećanac deferred)     | as in the table above                                                                                                                       |

In J1 the Froissart candidate turned out to be the last volume of the 1808 edition, whose hits on Crécy and Poitiers come from its general index; volume 1 of the 1844 edition (`chroniclesofengl01froi1`), which narrates them, was used instead. In J2 the Coxe candidate had the same fault, the last volume of the 1820 edition with the general index; volume 1 of the 1847 edition (`memoirsofdukeofm01coxeiala`), which narrates Blenheim, was used, and it remains the candidate for the Marlborough profile.

After J23 every profile and every war page would have an annotated bibliography of at least three sources, each read for what its note says. The "Further reading" link on the comparison page would still show one source per profile; whether it should point to the bibliography instead is left to J0.
