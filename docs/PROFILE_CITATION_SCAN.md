# Commander profile citations: Phase 0 scan

Scan of 2 January 2027. It prepares the part of `docs/PRODUCT_ROADMAP.md`, Priority 1.1, that the study rounds left open: the 156 commander profiles. The citation scan (`docs/CITATION_SCAN.md`) set them aside because "their fields … have no references at all" and said they "should get its own scan once the studies are done". Every study now cites sentence by sentence, so this is that scan. Nothing on the site changes with it.

## What the profiles hold now

Every profile has the same fields: a header (role, years, state, titles and category), five assessment fields (summary, approach, strength, limitation and legacy), a notable decision and a setback, a list of principal commands and a dated chronology. Each also has an annotated bibliography, done in the bibliography round, whose first entry is the profile's linked source.

| Measure                                       | Count  |
| --------------------------------------------- | ------ |
| Profiles                                      | 156    |
| Sentences in the seven prose fields (approx.) | 1,646  |
| Words in those fields                         | 42,063 |
| Chronology entries                            | 1,796  |
| Principal commands                            | 580    |
| Bibliography entries                          | 471    |
| Refs of any kind in any field                 | 0      |

A profile has 7 to 21 prose sentences (median 9) and 92 to 755 words (median 247). Sixty-one profiles have eight sentences or fewer. By field, the sentences run from 182 for the notable decision to 293 for the legacy. Of the 1,646 sentences, 860 carry a number, a date or a quotation.

The profile page says so itself. Its editorial note says that "the chronology and command record summarize well-established events", that the bibliography "is not a citation for every entry", and that "claim-by-claim review remains future editorial work". This round is that review.

## What the bibliographies allow

The 471 entries fall into the same groups as the study sources, by what a reference to them can point to (`citationClass` in `lib/citations.ts`):

| Group                     | Entries | Main hosts                                                                                                                 |
| ------------------------- | ------- | -------------------------------------------------------------------------------------------------------------------------- |
| Scanned books and PDFs    | 167     | Internet Archive (143), HyperWar, the _London Gazette_                                                                     |
| Texts with numbered parts | 67      | LacusCurtius (27), Wikisource, the Korean classics database, Livius source texts, Fordham                                  |
| Articles and web pages    | 237     | _Britannica_ (58), the eleventh-edition _Britannica_ on Wikisource (33), napoleon.org (21), the _Deutsche Biographie_ (16) |

Seventy-six entries are on sites that cannot be read here now: _Britannica_ (58), which the built-in browser has refused since the citation round; _1914-1918-online_ (16), which turns away automated readers; and one each from the CGSC library and Mount Vernon, both behind bot checks. The bibliography round read them before those sites closed, but a sentence cannot now be checked against them. They touch 67 profiles, most heavily the First World War (21 entries in batch Z11 below) and the Serbian and Central Powers commanders (11 in Z10).

After those are set aside, a profile has these readable books and texts:

| Readable books and texts in the bibliography | Profiles |
| -------------------------------------------- | -------- |
| 0                                            | 8        |
| 1                                            | 67       |
| 2                                            | 78       |
| 3                                            | 3        |

The eight with none are Mehmed II, Robert E. Lee, Hermann Kövess, Max von Gallwitz, Hans von Seeckt, Karl Dönitz, William Halsey and Raymond Spruance. Their bibliographies are articles, institutional pages and the _Deutsche Biographie_.

## What the studies already give

The bibliographies are not the only sources read. Each profile links the studies of its battles, and those studies now cite books and texts page by page. A profile's claims about its battles can usually rest on the same pages.

- 105 of the 234 books and texts in the bibliographies are already cited by page or chapter in at least one study.
- 146 profiles link at least one study. Their own studies cite a median of seven books or texts with locators; 84 profiles have six or more.
- All eight profiles with no readable book of their own have several in their studies: Halsey 14, Lee and Spruance 10, Gallwitz 8, Kövess and Seeckt 5, Dönitz 3 and Mehmed II 2.
- The ten profiles that link no study are Antipater, Fabius Maximus, Gwon Yul, Ryu Seong-ryong, Moncey, Brune, Kellermann, Pérignon, Suchet and Shaka. Eight of them are subjects of a Leadership volume, whose evidence file (`docs/LEADERSHIP_EVIDENCE_*.md`) already maps the sources read for them. Antipater and Shaka have one and two books of their own.

Forty-two profiles are subjects of a Leadership volume. Their lessons cite sources by page or chapter, and the evidence files record what each source can carry.

## A worked example

Mustafa Kemal Atatürk has three bibliography entries: the Australian War Memorial's encyclopedia entry, the second volume of Bean's official history and the article in the twelfth-edition _Britannica_ of 1922. The Gallipoli study also cites Bean's first volume and Liman von Sanders by page. Bean's first volume was read again on 2 January at pp. 447–450, with the two articles in full.

- **The notable decision** says that on 25 April "he committed his division against the Anzac landing … without waiting for full orders". Bean tells it in three steps. Kemal was asked to send one battalion, and instead "took it upon himself to throw in immediately the whole of the 57th Turkish Regiment" (pp. 447–448). Then he committed a second regiment, the 77th, "without waiting for authority". Essad Pasha confirmed what he had done and let him send the third (p. 449). The sentence is right in substance but runs the three steps into one. With the pages open, it can say what Bean says and cite pp. 447–449.
- **The chronology** has nine entries. Three rest on the sources read: the 19th Division in 1915, on Bean and the memorial; the Seventh Army in Palestine in 1918 and the republic of 1923, on the memorial. Two are only partly supported. For the Libyan war of 1911–1912, only the memorial gives the years, and it is an article, which the rule for numbers does not allow on its own. For his birth, the memorial gives Salonika but no year, and the _Britannica_ of 1922 gives 1879, where the profile has 1881. Four are in none of the sources: the landing at Samsun in 1919, the Sakarya in 1921, the offensive of 1922 with the burning of Smyrna, and his death in 1938. The _Britannica_ instead has him organise the Nationalist army from the remnants at Adana, and it ends in January 1922.
- **The setback** says that responsibility for the destruction at Smyrna "remains disputed". Neither article mentions Smyrna, and Bean's second volume ends with the evacuation of Gallipoli.

So one profile shows both things the round is for. Sentences that are right need their pages found. Parts of the chronology rest on no source read at all and need a new one, or have to go.

## Proposed format

The same shape as the studies, so that one checker and one renderer serve both:

```json
"notableDecision": [
  {
    "text": "Asked for one battalion against the landing at Ari Burnu on 25 April 1915, he threw in the whole 57th Regiment, then the 77th without waiting for authority.",
    "refs": [{ "source": 1, "locator": "pp. 447–449" }]
  }
],
"timeline": [
  { "date": "1915", "event": "…", "refs": [{ "source": 1, "locator": "p. 449" }] }
]
```

- **The prose fields** (summary, approach, strength, limitation, legacy, notable decision and setback) may be a list of sentences instead of a string. `commanderSchema` joins them into the string, so the catalog, the comparison page, search and the link previews read the same text as now, and the page gets the sentences for its notes.
- **Chronology entries and principal commands** gain their own `refs`. Titles get one list of refs.
- **Refs point into the bibliography** by index. A source used in the pass that the bibliography lacks joins it with a note in the usual form, so the bibliography becomes the list of works cited. It would then run to four to eight entries.
- **Checks**: the study rules, moved into a function both use. Every sentence and every chronology entry has a ref. A book is cited by page, a numbered text by its part, and a sentence with a number, a date or a quotation by at least one located ref. A unit test runs it on every converted profile, and the end-to-end test follows one note to its bibliography entry.
- **Rendering**: note numbers after sentences and entries, and a numbered note list under each block (the lead, the assessment, the decision and setback, the chronology), linked to the bibliography. For a converted profile the editorial note drops "claim-by-claim review remains future editorial work" and says the profile is cited throughout.
- **Editions**: every book cited by page names its place, publisher and year in its title, as in the studies.

## Proposed batches

Batch Z0 adds the format, the checker, the renderer and three pilots, one of each kind:

- **Atatürk**, the worked example: a book with pages and gaps that need a new source;
- **Alexander the Great**, whose claims rest on numbered texts (Arrian, Curtius) and the Alexander studies;
- **Suchet**, one of the hardest: no study of his own, one readable book, and the Marshals volume's evidence.

Then by period, in the order the studies were done, so that each batch reuses the books that period's studies read:

| Batch | Profiles                                                                                                                                                              | Prose sentences | Chronology | Commands | Readable books and texts | Unreadable entries | Leadership subjects |
| ----- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------- | ---------- | -------- | ------------------------ | ------------------ | ------------------- |
| Z0    | Pilots: Atatürk, Alexander, Suchet                                                                                                                                    | 28              | 32         | 11       | 4                        | 0                  | 2                   |
| Z1    | Alexander's opponents and generals; Hannibal, Scipio, Fabius, Hasdrubal, Masinissa                                                                                    | 125             | 100        | 25       | 17                       | 7                  | 2                   |
| Z2    | Crassus, Pompey, Caesar, Labienus, Vercingetorix, Antony, Augustus, Agrippa                                                                                           | 101             | 98         | 39       | 14                       | 7                  | 1                   |
| Z3    | Arminius to Attila; Belisarius, Khalid, Genghis Khan, Subutai, Saladin, Richard I, Mehmed II                                                                          | 112             | 112        | 37       | 20                       | 8                  | 0                   |
| Z4    | Yi Sun-sin and the Imjin War; Nobunaga, Ieyasu; Gustavus Adolphus to Suvorov                                                                                          | 149             | 123        | 34       | 24                       | 4                  | 1                   |
| Z5    | Napoleon; Davout, Ney, Murat, Masséna, Lannes, Berthier, Soult, Grouchy                                                                                               | 117             | 156        | 47       | 11                       | 1                  | 9                   |
| Z6    | Moncey, Jourdan, Augereau, Bernadotte, Brune, Mortier, Bessières, Kellermann, Lefebvre, Pérignon                                                                      | 126             | 131        | 61       | 13                       | 1                  | 10                  |
| Z7    | Sérurier, Victor, Macdonald, Oudinot, Saint-Cyr, Poniatowski, Marmont, Joseph Bonaparte                                                                               | 89              | 115        | 46       | 13                       | 1                  | 7                   |
| Z8    | Wellington, Beresford, Hill, Moore; Blücher, Gneisenau, Scharnhorst; Charles, Schwarzenberg; the Russians                                                             | 127             | 178        | 58       | 22                       | 4                  | 1                   |
| Z9    | Grant, Lee and the Civil War generals; Moltke the Elder, Shaka, Menelik II, Tōgō                                                                                      | 161             | 135        | 34       | 15                       | 3                  | 2                   |
| Z10   | The Serbian commanders, Pećanac; Potiorek, Conrad, Kövess, Sarkotić, Mackensen, Falkenhayn, Gallwitz, Seeckt, Below                                                   | 121             | 122        | 41       | 20                       | 11                 | 4                   |
| Z11   | Foch, Haig, Brusilov, Joffre, Moltke the Younger, Hindenburg, Ludendorff, Jellicoe, Scheer, Pétain, Franchet d'Espèrey, Guillaumat, Allenby, Pershing, Monash, Currie | 128             | 169        | 51       | 20                       | 21                 | 2                   |
| Z12   | The Second World War in Europe: Zhukov to Dönitz                                                                                                                      | 122             | 182        | 54       | 23                       | 2                  | 0                   |
| Z13   | Burma and the Pacific: Slim to MacArthur; Giáp                                                                                                                        | 140             | 143        | 42       | 16                       | 6                  | 1                   |
| Total | 156                                                                                                                                                                   | 1,646           | 1,796      | 580      | 232                      | 76                 | 42                  |

That is fourteen batches with Z0, about 4,200 sentences, entries and commands in all, a little under half the studies' 10,465 sentences. Each batch holds about 300 of them. The work per item will be heavier than in the studies, because the worked example suggests that many chronology entries need a source the bibliography does not have. Z0 will measure how many.

## Decisions for you

1. **What is cited.** Recommended: the seven prose fields sentence by sentence, every chronology entry, every principal command and the titles. Or the prose fields only, leaving the chronology and commands as a summary of well-established events, as the page says now.
2. **Sources beyond the bibliography.** Recommended: a source the pass uses joins the bibliography with a note, so the bibliography becomes the list of works cited. Or keep the bibliographies as they are and list the extra sources in the notes only.
3. **Dates in the chronology.** Recommended: the study rule, so a date needs a book or text cited by page or part. The one exception would be a birth or death date from a signed biographical dictionary (the _Deutsche Biographie_, _Iranica_, the national biographies), which may be cited as a whole. An entry no source read supports is corrected from one that does, or removed. Or apply the study rule with no exception.
4. **Unreadable sources.** Recommended: as in the studies. The 76 entries stay in the bibliographies, but no sentence rests on them alone.
5. **Judgements.** The assessment fields are interpretive ("adapted inherited military institutions to different opponents and environments"). Recommended: each judgement cites the historian or witness who makes it, and names them where they disagree. A judgement that no source read makes is rewritten into what the sources do say, or dropped. Fields grow only as far as the pages read allow; there is no length target.
6. **Order.** By period, Z1 to Z13, as above (recommended), or the 42 Leadership subjects first, since their sources are already mapped.

## What this scan did not do

It did not read any profile's sources beyond the Atatürk example, so the figures above say where a page can be given, not whether every claim is right. Sentence counts are approximate: they split on full stops followed by a capital, with common abbreviations allowed for. A source counts as readable by its host, not by a new visit, except for the three read for the example. The count of sources the studies give is of books and texts cited with a locator in a profile's own linked studies.
