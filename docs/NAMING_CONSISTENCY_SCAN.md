# Naming and consistency review: Phase 0 scan

Scan of 21 December 2026. It prepares `docs/PRODUCT_ROADMAP.md`, Priority 1, item 4: "Review global periodization, command responsibility and transliteration consistently." Nothing on the site changes in this phase. The scan counts what the editorial data does today, sets the rules already written in the earlier prompts beside the places that break them, and proposes batches N0–N8. The second half of item 4, wider coverage outside the European collections, is only measured here (see the last section); it needs its own scan.

## What was read

Every string in the editorial data was collected by a script: the 189 engagement rows and their studies (`data/battles/`, `data/research/`), the 43 wars and 104 campaigns with their narratives, the 156 commander profiles, the 188 media records, the 158 battle diagrams, the courses, scenarios and lesson exercises, the eleven Leadership volumes and the comparison page's problems. That is 83,040 strings once URLs are dropped: 74,116 of prose, 8,022 source titles and publishers, and 902 names (engagement, profile and perspective names). Source titles are counted apart throughout, because a book's own spelling is quoted, not chosen by the site.

## The rules already written

There is no site-wide style sheet. The rules are scattered across the prompts that began each piece of work:

| Rule                                                                                                                                     | Where it is written                                                          |
| ---------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| Serbian Latin with diacritics in names and text (Mišić, Stepanović, Kolubara); ASCII in slugs                                            | `docs/SERBIAN_FRONT_PROMPT.md`, rule 7                                       |
| Korean names in Revised Romanization (Yi Sun-sin, Won Gyun); Chinese in pinyin; lunar dates as the Korean sources give them              | `docs/LEADERSHIP_YI_PROMPT.md`, rules 7 and 11                               |
| Japanese names before the twentieth century in Japanese order (Oda Nobunaga); twentieth-century names in Western order (Renya Mutaguchi) | `docs/LEADERSHIP_YI_PROMPT.md`, rule 7; `LEADERSHIP_SLIM_PROMPT.md`, rule 11 |
| Places as the official histories give them, with the modern name at first mention where it differs (Rangoon, now Yangon)                 | `docs/LEADERSHIP_SLIM_PROMPT.md`, rule 11                                    |
| Signed years without a year zero; date strings keep BCE labels, ranges and uncertainty                                                   | `docs/DATA_MODEL.md`                                                         |
| Era boundaries are navigational groupings, not a claim that periodization is uniform; a profile takes one principal era                  | `docs/DATA_MODEL.md`                                                         |

No rule is written for Arabic, Persian, Turkish, Russian, Vietnamese or Iberian names, for diacritics outside Serbian, for when a date takes CE, or for how a commander's part in an engagement is recorded.

## Transliteration and spelling

### Where the written rules are broken

- **Japanese name order.** The profiles of the three Second World War commanders follow the rule (Isoroku Yamamoto, Tomoyuki Yamashita, Tadamichi Kuribayashi), but the Pearl Harbor study and the Yamamoto portrait record say "Yamamoto Isoroku", the Pearl Harbor study "Nagumo Chūichi", the Iwo Jima perspective "Kuribayashi Tadamichi", and Tōgō's profile is named "Tōgō Heihachirō", though Tsushima (1905) falls under the twentieth-century rule. The first Arakan study's "Takishi Koga" follows it. Either the rule moves to "Japanese order before 1868" or these places change, Tōgō's name with them.
- **Serbian.** Prose follows the rule everywhere (Mišić 39, Stepanović 33, Pećanac 25 and no plain forms); the plain forms appear only in source titles. One media record spells Kajmakčalan "Kaymakchalan" in its attribution, which quotes the holding museum.

### Drift with no rule to settle it

The same person or place appears in two or three forms in prose. The counts are prose and names only, not source titles.

| Subject                            | Forms on the site (count)                                                              | Where the minority form sits                                                                                                         |
| ---------------------------------- | -------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| Yarmouk                            | Yarmouk 4 (the study's name), Yarmuk 14, Yarmūk 1                                      | Byzantine–Arab war page, the Syria campaign, Khalid's profile                                                                        |
| Ain Jalut                          | Ain Jalut 8, ʿAyn Jālūt 2, Ayn Jalut 1                                                 | campaign narrative and war page                                                                                                      |
| Ibn Shaddad (Saladin's biographer) | Baha al-Din 17, Bahā' al-Dīn 13, Ibn Shaddad 7, Ibn Shaddād 7                          | the studies and diagrams call him Baha al-Din or Bahā' al-Dīn; the campaign narratives and profiles Ibn Shaddad                      |
| Genghis Khan                       | Genghis Khan 6 (the profile), Chinggis Khan 13, Chinggis alone 11                      | Yehuling study and row, Mongol–Jin war page                                                                                          |
| Nader Shah                         | Nader Shah 7 (the profile and war), Nadir Shah 6                                       | Karnal campaign narrative (Fraser's and Sarkar's spelling)                                                                           |
| Menelik II                         | Menelik II 10 (the profile), Menilek 6 (twice as Menilek II), Menelek 2                | the Adwa campaign narrative; Menelek in a media record                                                                               |
| Võ Nguyên Giáp, Điện Biên Phủ      | Giáp 11, Giap 8; Dien Bien Phu 13 (the study), Điện Biên Phủ 3                         | the war page and Giáp's profile use Điện Biên Phủ; the campaign narrative and study mix Giáp and Giap                                |
| Barclay de Tolly                   | Michael (the profile), Mikhail (the Smolensk perspective)                              | `smolensk-1812`                                                                                                                      |
| Rozhestvensky                      | Rozhestvensky 10, Rozhdestvensky 1                                                     | Tōgō's bibliography note                                                                                                             |
| Rokossovsky                        | Rokossovsky 21, Rokossovskiy 2                                                         | a campaign narrative                                                                                                                 |
| Bailén                             | Bailén 18 (the study's name), Baylen 27                                                | the Bailén study's sections and diagram, in Oman's spelling                                                                          |
| Bussaco                            | Bussaco 40, Busaco 7, Buçaco 1                                                         | profiles, a Leadership lesson and the diagram                                                                                        |
| Auerstedt                          | Auerstedt 89, Auerstädt 7, Auerstaedt 1                                                | studies, a Leadership lesson and the diagram                                                                                         |
| Gouvion Saint-Cyr                  | Gouvion Saint-Cyr 10, Gouvion-Saint-Cyr 7                                              | studies                                                                                                                              |
| Yi Sun-sin, Busan, Noryang         | Yi Sun-shin 1, Pusan 2, Noryangjin 1 beside the house forms                            | a campaign, a study and a profile                                                                                                    |
| Boudica, Trebia, Rymnik            | Boudicca 1, Trebbia 6, Rimnik 1 and Râmnic 1 beside the house forms                    | studies, profiles and battle rows                                                                                                    |
| The world wars                     | First World War 25, World War I 18, Great War 21; Second World War 24, World War II 24 | the "World War" forms are almost all in the names of works: the West Point atlases, the U.S. Army's series, the National WWII Museum |

Some second forms are deliberate: an older or local name given beside the house form (Arbela for Gaugamela, the Sambre for the Sabis, Metemma beside Gallabat, Höchstädt beside Blenheim, Bitola beside Monastir, Sinzweya for the Admin Box, Edirne for Adrianople). These should stay where they gloss the house form at first mention; the batches would check that each does.

### Diacritics dropped beside the accented form

A script compared every accented word with its unaccented form. Leaving out source titles and pairs that are different words (Lodī and Lodi, Löbau and Lobau), the drift is concentrated in two places:

- **The battle diagrams.** Labels and phase texts follow the spelling of the plan they are drawn after: Massena 71 times against Masséna 291 elsewhere, Kutusov 16 (Kutuzov 133 elsewhere), Zürich 13 (Zurich 81), Kleber, Serurier, Eugene, Senarmont, Buxhowden, Brussilov, Beresina, Vittoria, Dyrrachium, Halikarnassos, the Persian Gates, Mameluke, Poznan, Lwow and Bialystok. A diagram's label is site text, not a quotation; the plan's spelling belongs only in its quoted title.
- **Japanese ship and place names in prose.** Hiryū and Hiryu, Sōryū and Soryu, Shōkaku and Shokaku, Shōhō and Shoho, Ryūjō and Ryujo, Tōjō 2 and Tojo 12, Kyōto 1 and Kyoto 3 (Nobunaga's profile).

Elsewhere smaller pairs: Eugène 19 and Eugene 35, Galliéni 2 and Gallieni 14, Sébastiani and Sebastiani in the Talavera study, Mondovì and Mondovi, Cádiz and Cadiz, Medellín and Medellin, Elviña and Elvina, Santarém and Santarem, Ariñez and Arinez, Malmédy and Malmedy, Rhône and Rhone, Kościuszko and Kosciuszko, Atatürk and Ataturk, Alekseĭ and Aleksei (Brusilov's profile is "Aleksei", a perspective and a lesson "Alekseĭ").

Compound names are consistent: a combining form takes a hyphen (Russo-Japanese, Franco-Prussian, Greco-Persian, Anglo-Maratha) and two nouns an en dash (Roman–Parthian, Byzantine–Sasanian, Mongol–Mamluk). Prose mixes the two only in Gorlice–Tarnów (2 hyphens, 10 dashes), Flers–Courcelette (2 and 2) and a few month ranges (April-June beside February–March).

### Faction and state names

The 189 engagement rows name 190 distinct factions, because the same state is named in several ways: Russia (Friedland, Eylau) and the Russian Empire (Borodino, Smolensk) in the same years; the German Empire in twelve First World War rows but "Austria-Hungary & Germany" at Belgrade in 1915; Britain (Jutland, Cambrai), the United Kingdom (the Battle of Britain) and the British Empire (Singapore); Austria and Habsburg Austria (Leuthen). Each form becomes its own faction record in the database. The profiles' `state` field joins two states with " / " in fourteen profiles and with ";" in three, and names Britain four ways (England / Great Britain, Great Britain, Great Britain / United Kingdom, United Kingdom). Period-correct names are right (the German Empire in 1914, Germany in 1939); the batches would fix one form per state and period.

## Periodization and dates

### The seven eras

| Era                 | Period shown     | Engagements | Of which outside Europe |
| ------------------- | ---------------- | ----------- | ----------------------- |
| Classical antiquity | 490 BCE – 500 CE | 41          | 15                      |
| Medieval worlds     | 500 – 1500       | 10          | 6                       |
| Early modern        | 1500 – 1800      | 18          | 14                      |
| Napoleonic era      | 1792 – 1815      | 47          | 4                       |
| Age of industry     | 1815 – 1913      | 12          | 11                      |
| The World Wars      | 1914 – 1945      | 60          | 19                      |
| After 1945          | 1945 onward      | 1           | 1                       |

Every engagement falls within its era's period and shares the era of its war, so the assignment is consistent. Three things are not:

- **The periods overlap.** "Early modern" runs to 1800 and the Napoleonic era begins in 1792, so Rymnik (1789) and the Russo-Turkish War sit in one while Toulon (1793) sits in the other; the boundary years 500, 1500, 1815 and 1945 each belong to two eras. No page tells the reader that the eras are groupings, as `docs/DATA_MODEL.md` does.
- **The labels are European.** "Classical antiquity" holds Red Cliffs (208 CE) and "Medieval worlds" holds Ain Jalut and Yehuling; the Napoleonic era holds Assaye (the Second Anglo-Maratha War) and the Egyptian and Syrian engagements of 1798–99. The data model already disclaims a uniform periodization; the labels or an era note on the page could say so to the reader.
- **Two profiles contradict their only engagement.** Belisarius is in Classical antiquity, but Dara (530) is medieval; Mehmed II is early modern, but Constantinople (1453) is medieval.

### Date strings

- **CE is used unevenly.** Teutoburg (9 CE), Watling Street, Jerusalem (70 CE) and Red Cliffs (208–209 CE) carry it; the Milvian Bridge (312), Adrianople (378), the Catalaunian Plains (451) and Dara (530) do not. Among profiles, Titus, Constantine, Aetius and Attila carry it; Belisarius (c.500–565) and Khalid (c.592–642) do not. War periods the same: the Hunnic invasions "c. 440–453 CE", the war of 527–532 without.
- **"c." is spaced in 10 profiles (c. 380–330 BCE) and unspaced in 6 (c.500–565, c.1162–1227, Hannibal's 247–c.183 BCE).**
- **One date carries a source.** Trasimene's date reads "24 June 217 BCE (Livius)"; the citation belongs in the study.
- **Lunar dates.** The eight Imjin War engagements give the Korean lunar date as the rule requires ("7th day of the 5th lunar month, 1592") and Yehuling "8th month, 1211"; none gives a Western equivalent. The catalog orders engagements within a year by the month named, so these sort only by the order of their rows, which is right today by authoring and would break silently.
- **Old and New Style.** The Karnal study notes that its sources' dates are eleven days apart, the difference between the two calendars; no rule says which calendar dates follow where the countries differed (Russian dates before 1918, British before 1752).

## Command responsibility

### How a commander is tied to an engagement

A profile's `battleSlugs` list is the only link: 514 links between 146 profiles and 174 engagements. The seed writes every one as a `CommanderAssignment` with the same role, "Associated historical command; see profile for responsibility", and the engagement page lists the linked profiles under "Commanders in context" and again under "Related commanders", with no side and no part. The reader cannot tell from the page:

- **which side a commander was on.** Munda, fought between the Caesarian and Pompeian armies, lists Caesar and Labienus together; Labienus's profile makes him a Pompeian commander in the civil war. Leipzig lists twelve, from Ney and Poniatowski to Blücher, Schwarzenberg and Bernadotte, who fought at Jena for the French and at Leipzig for the allies.
- **what he commanded.** At Talavera Joseph Bonaparte is listed beside Victor, Jourdan and Soult, though his profile calls him commander "with Marshal Jourdan"; at Noryang, Chen Lin, who commanded the Ming fleet beside Yi; at Hansan Island, Won Gyun, Yi's colleague of another province; at Zama, Masinissa, an allied king. Staff officers (Berthier, Gneisenau, Scharnhorst, Seeckt) are listed in the same way as army commanders.

Every study has an "Opposing forces and command structures" section and an "Important command decisions" section, so the responsibility is usually stated in the text; it is the link that does not carry it.

| Linked profiles per engagement | Engagements |
| ------------------------------ | ----------- |
| 0                              | 15          |
| 1                              | 55          |
| 2–3                            | 66          |
| 4–6                            | 41          |
| 7–12                           | 12          |

### Links the study does not explain

In 67 of the 514 links, the linked commander's name does not appear anywhere in the study's sections, phases or perspectives: Ney at Waterloo and Leipzig, Zhukov and Rokossovsky at Stalingrad, Rokossovsky at Kursk, Patton in Normandy, Chuikov at Berlin, Allenby at First and Second Ypres, Guillaumat at Verdun and the Somme, Currie at the Somme, Monash at Passchendaele and Amiens, Longstreet at Petersburg, Masinissa at Zama and Labienus at Alesia among them. By collection: Napoleon 24 of 224 links, the First World War and Serbian Front 28 of 90, the Second World War 12 of 77, Rome 2 of 43, Alexander none of 19, and 1 of 61 outside the collections. Each such link comes from the commander's profile; the study is silent on what he did there. For each, a batch would either add a sentence from a source the study already cites, or move the link to the campaign and take it off the engagement.

### Engagements and profiles without each other

- **Fifteen engagements link no profile**, though their studies name the commanders in their perspectives: Marathon (Miltiades, Datis), Cynoscephalae (Flamininus, Philip V), Pydna (Aemilius Paullus, Perseus), Red Cliffs (Cao Cao, Sun Quan), Adrianople (Valens, Fritigern), Hastings (William, Harold II), Ain Jalut (Qutuz, Kitbuqa), Agincourt (Henry V, d'Albret), Panipat (Babur, Ibrahim Lodi), Saratoga (Burgoyne, Gates), Bailén (Dupont, Castaños), Mojkovac (Vukotić), Kajmakčalan, Cambrai (Byng, von der Marwitz) and the Coral Sea (Fletcher). The page then says "individual profiles are pending" in one place and "profiles for this engagement are awaiting expansion" in another.
- **Ten profiles link no engagement**: Antipater, Fabius Maximus, Gwon Yul, Ryu Seong-ryong, Moncey, Brune, Kellermann, Pérignon, Suchet and Shaka.

### Roles in the profiles

Each profile's `role` line and `details.category` say what kind of commander he was. The profiles written for the Leadership volumes give dated offices ("Commander of the Army of Portugal 1811–1812 and of corps under Napoleon", Marmont's); 43 older ones give a bare rank or title: "General" (Belisarius), "Field commander" (Khalid), "Field marshal" (Kutuzov, Rommel), "Admiral" (Tōgō), "Army commander" (Patton, Gallwitz), and "King and commander", "Sultan and commander" or the like for six rulers.

## Proposed batches

Each batch is a commit shown for approval first, as before; the source rule (`docs/SOURCE_AUDIT.md`) holds for every sentence added, so a role or a side is written only from a study, profile or source already read, and a change to a quoted title is never made.

| Batch | Work                                                                                                                                                                                                                                                                                                                                                                                         | Size                |
| ----- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------- |
| N0    | A style sheet, `docs/NAMING_STYLE.md`, gathering the rules above and settling the open ones (the decisions below), with a unit test that lists each unwanted form and the strings still allowed to carry it, emptied batch by batch as `shortContexts` was                                                                                                                                   | docs and one test   |
| N1    | Names in prose and in name fields: Japanese order, the Arabic, Persian and Mongol names, Menelik, Giáp and Điện Biên Phủ, the Russian names, the Iberian place names, Auerstedt and Gouvion Saint-Cyr, and the stray Korean forms; glosses checked                                                                                                                                           | about 150 strings   |
| N2    | The diagrams: labels and phase texts in house spelling, the plan's spelling kept in its quoted title and `after` line                                                                                                                                                                                                                                                                        | 24 diagrams         |
| N3    | Periodization and dates: the two profile eras, a note on the era page that the eras are groupings with overlapping edges, one CE rule applied to dates, years and war periods, "c." spacing, the Trasimene citation, a Western equivalent beside each lunar date where a source read gives one, the calendar of Russian dates; faction and state names                                       | about 80 strings    |
| N4    | The command format and three pilots: a side (the study's faction index, as the diagrams use) and a role for each link (commander-in-chief, army or wing, subordinate, staff, nominal, allied), shown on the engagement page grouped by side, written to `CommanderAssignment.role` by the seed and validated; one text for engagements without a profile; pilots Munda, Talavera and Noryang | code, data, tests   |
| N5–N6 | The Napoleon collection's 224 links in two halves (1792–1809 and 1810–1815), the 24 unexplained links settled                                                                                                                                                                                                                                                                                | 224 links           |
| N7    | The First World War and Serbian Front (90 links, 28 unexplained) and the Second World War (77, 12 unexplained)                                                                                                                                                                                                                                                                               | 167 links           |
| N8    | Alexander, Rome and the engagements outside the collections (123 links, 3 unexplained), and the 43 bare roles given an office and dates from each profile's bibliography                                                                                                                                                                                                                     | 123 links, 43 roles |

## Decisions needed before N0

Batch N1 (21 December 2026) changed 234 strings outside the diagrams to the house forms, settled Gallieni, Sébastiani and Malmedy from sources, and found that every alternative name standing without its house form names a different place (the Sambre at Ligny, Châlons in 1814 and 1870, Edirne as the Ottoman capital); the diagrams' 177 remain for N2. Batch N2 changed 123 strings in 31 diagrams, labels and phase texts, keeping each plan's spelling in its quoted title, and gave the diagrams of 1809–1813 Eugène for Beauharnais, as the studies have him; Arbela in the Gaugamela diagram is the town Alexander reached, not a gloss. No ruled-out form is left on the site. Batch N3 added CE to the nine date fields and the 87 chronology dates before 1000 that lacked it, spaced "c." in six profiles, took Trasimene's citation out of its date (the study already names Livius for it), moved Belisarius and Mehmed II into the medieval era of their only engagements, added a note on the wars page that the eras are groupings with overlapping edges and European names, made the catalog order lunar dates by their own month and day, and gave 22 factions and 13 profile states one name per state and period; no source read converts the lunar dates, and no study other than Karnal notes a difference of calendar, so no calendar note was added. Batch N4 added the command format (`data/command-roles.ts`, `lib/command.ts`), grouped the engagement page's commanders by side with their part, had the seed write the part and drop links taken off a profile, gave one wording to engagements with no linked profile, and recorded Munda (Labienus a subordinate on the Pompeian side), Talavera (King Joseph in command, advised by Jourdan as chief of staff; Wellesley commanding the British army beside Cuesta's) and Noryang (Chen Lin's Ming fleet beside Yi's). Soult's link to Talavera was taken off: the study names him only for a letter, and his profile for his march after the battle. Batch N5 recorded the Napoleon collection's engagements from Toulon to Wagram, 106 links in 21 engagements; twelve whose study does not name the commander take their part from his profile, as decided in that batch (Berthier at Marengo and Wagram, Schwarzenberg at Ulm and Wagram, Bagration at Austerlitz, Blücher and Scharnhorst at Auerstedt, Grouchy and Scharnhorst at Eylau, Grouchy at Friedland, Hill and Beresford at Corunna), and Masséna's link to Marengo was taken off, since he was holding Genoa. Batch N6 recorded the rest of the collection, from Bussaco to Waterloo, 110 links in 23 engagements. Sixteen take their part from the profile because the study does not name the commander: Beresford at Bussaco and Vitoria; Bennigsen at Borodino; Marmont at Lützen, Bautzen, Leipzig and Hanau; Barclay at Dresden and Leipzig; Ney and Gneisenau at Leipzig; Soult at Ligny and Waterloo; and Ney, Hill and Gneisenau at Waterloo. Soult keeps his link to Badajoz, since the study makes his march to its relief the reason for the storm; Mortier's link to Arcis-sur-Aube was taken off, since neither text places him there. Studies worth deepening for this: Waterloo names neither Ney nor Soult, and Leipzig does not name Ney. Batch N7 recorded the First World War, the Serbian Front and the Second World War, 165 links in 56 engagements, 38 of them from the profile because the study does not name the commander. A chief of the general staff who directed the armies himself (the younger Moltke, Falkenhayn, Conrad on the Brusilov front, Putnik) is given the command; one who planned for another is staff. A theatre commander above the battle is commander-in-chief and the army that fought it is named under him (Mountbatten and Slim, Eisenhower and Montgomery). Conrad's links to the Drina and the Kolubara were taken off: his profile gives him the invasion of August 1914 only. The studies of Stalingrad (Zhukov, Rokossovsky), Kursk (Rokossovsky) and the 1915 invasion of Serbia (Falkenhayn, Seeckt, Gallwitz, Kövess) are also worth deepening. Batch N8 recorded the last 119 links, for Alexander, Rome and the engagements outside the collections, so all 509 links in 174 engagements have a side and a part, and the unit test now requires it. Yi Sun-sin and Won Gyun in 1592, Marlborough, Nobunaga and Gustavus Adolphus lead their own force, since no one commanded both. Two men away from the field keep their link because the study tells the engagement partly through them: Spitamenes, besieging Maracanda during the Jaxartes, and Yi at Chilcheollyang, removed and without rank. The 43 bare role lines now give offices and dates, each date already in the same profile. Three spellings the scan had missed were added to the rules and corrected: Massinissa, Subetei and Sa'adat. This completes the round; wider coverage remains for a scan of its own. After the round, on 22 December, five studies that never named commanders their pages list (Waterloo, Leipzig, Stalingrad, Kursk and the invasion of Serbia in 1915) were deepened from sources read for it; only Gneisenau at Leipzig and Seeckt in Serbia still rest on their profiles there.

All five were taken as proposed on 21 December 2026 and are written into `docs/NAMING_STYLE.md` (batch N0): the twentieth-century rule for Japanese order stays, the simple English forms are used, diacritics are kept by language with English exonyms where the site uses them, CE follows rule 4, and the six roles are adopted, an unexplained link being given a sentence first where a cited source supports one.

1. **Japanese order.** Keep the written rule (Western order for the twentieth century) and change Tōgō, Yamamoto, Nagumo and Kuribayashi where they break it, or move the line to 1868 and change the three profiles instead.
2. **Arabic, Persian and Mongol names.** The proposal is the simple English form in prose without macrons or ʿayn (Yarmouk, Ain Jalut, Ibn Shaddad, Nader Shah, Genghis Khan as the profiles have them), with the scholarly form once at first mention where a source uses it, and source titles left as published.
3. **Diacritics elsewhere.** The proposal is to keep them where the site already does in the majority (French, Spanish, Portuguese, Polish, Vietnamese and Japanese long vowels, as with Serbian), so the minority forms go.
4. **CE.** The proposal is CE on every year from 1 to 999 standing alone, and on a range that begins BCE; none from 1000.
5. **Command roles.** Whether the six role kinds above are the right set, and whether an unexplained link is first given a sentence or first moved to the campaign.

## Coverage outside the collections (measured only)

By region the catalog holds 119 engagements in Europe, 30 in Asia, 16 in the Middle East, 10 in the Americas (nine of them the American Civil War), 7 in the Pacific, 6 in Africa and 1 in the Atlantic. The medieval era has ten engagements, the age of industry twelve and the years after 1945 one. Five of the fifteen engagements with no linked profile are outside Europe (Red Cliffs, Ain Jalut, Panipat, Saratoga and the Coral Sea), and Babur, Qutuz and Cao Cao, whose engagements have studies, have no profiles. Widening the coverage is a separate round and would begin with its own scan.
