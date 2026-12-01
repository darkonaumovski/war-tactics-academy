# Academy: advanced learning levels

**Status (1 December 2026):** approved, not begun. The user chose advanced learning levels (roadmap Priority 2.2) after progress export and the phone-performance work, and approved this plan (what "advanced" means here, the material it reuses, the lesson format, the data changes, the paths and the phases) with the recommended answer to each open question: the four courses now labelled Advanced become Intermediate, Path 1 comes first, and answer boxes for the existing seminar prompts wait for A5. Phase A0 is complete. Phase A1 is built: the `readings` and `response` blocks, saved answers in progress and its file, the Advanced studies section, the relabelled courses and the pilot lessons of Path 1 (`data/advanced-courses.ts`). The `decisions` block is left for A3, the first phase that uses it. Phase A2 is built: lessons 3 to 6 of Path 1, from the passages listed below, which complete Weighing the Witnesses. Phase A3 is built: Path 2 as the course Fourteen Decisions, 1796–1815 (`fourteen-decisions`), with the `decisions` block, which embeds each Decision Room exercise unchanged between a bridge and a debrief; the debriefs link the Leadership lesson that most directly treats each episode and quote its claim rather than summarising it. In date order the Russian lesson takes Smolensk before Borodino. Phase A4 is built: Path 3 as the course Reading Across the Volumes (`reading-across-the-volumes`), seven seminars pairing the comparison page’s fourteen problems, from the notes and lessons listed below; model answers link to the notes by their anchors on `/leadership/compare/`. Phase A5 is built: the pages the advanced lessons use now link back to them (Leadership lessons, comparison problems, campaign pages and Decision Room exercises, through `lib/academy-links.ts`), the Academy’s description and the About page mention the advanced studies and written answers, and the proposals below are listed for approval. The plan is complete. Proposal 1 below has since been approved and built: two more sequence courses, Rome and the First World War, five lessons each.

## What is missing

The Academy has ten courses and fifty-one lessons. Each lesson has the same form: objectives, a few paragraphs, linked studies, three multiple-choice questions with feedback, and in 45 lessons an unscored source check; 41 lessons end with a seminar prompt and guidance, but the reader has nowhere to answer it. The courses carry the labels Beginner (1), Intermediate (5) and Advanced (4), but the labels describe the period and the reading load, not a different kind of work: an Advanced course asks the same questions in the same way.

Meanwhile the rest of the site holds material a more demanding level could use and the Academy does not:

| Material                               | On the site                                                                                                | Used by the Academy            |
| -------------------------------------- | ---------------------------------------------------------------------------------------------------------- | ------------------------------ |
| Decision exercises (the Decision Room) | 51, each with situation, what was known and unknown, options, feedback and the historical outcome          | No; standalone pages           |
| Source checks                          | 45, each setting two or three witnesses against a disagreement already sourced on a campaign or study page | Yes, one per lesson, unscored  |
| "Where the sources disagree" passages  | 67 of the 104 campaign pages                                                                               | Only through the source checks |
| Leadership lessons                     | 145 in 11 volumes, each with three readings, a failure case, a counter-case, a quiz and a seminar prompt   | No                             |
| Problems compared across volumes       | 14, each with a question put to every volume and a sourced note reading across the lessons                 | No                             |

The decision exercises fall into the collections as follows: Napoleon 14, Rome 10, the First World War 10 (six of them on the Serbian Front), the Second World War 6, Alexander 4; seven lie outside the collections (Hastings, three from the American Civil War, three from Yi Sun-sin's war).

## What "advanced" means here

An advanced lesson asks the reader to do part of a historian's work rather than recognise a right answer:

1. **Make and defend a judgement in writing.** A short written answer (a paragraph, not an essay) to a question the evidence leaves open.
2. **Compare, then check.** After writing, the reader sees a model answer and a short list of criteria ("Did you say which witness had a stake?", "Did you separate what he knew from what we know?") and ticks the ones their answer met. There is no score, no grade and no ranking, as the roadmap requires; the ticks are for the reader and are not saved as a mark.
3. **Work across pages.** Each lesson sends the reader to two or three existing pages (a study, a campaign's disagreement passage, a Leadership lesson) with a stated thing to look for, instead of restating them.
4. **Keep the boundary.** What happened and what the sources say stays separate from counterfactual feedback, which is labelled as it is in the Decision Room.

Model answers and criteria are written only from text already on the site, which already carries its sources; each model answer names the pages it draws on. A lesson that needs a source the site has not read waits for it, under the project's rule that only sources actually read are cited.

## Three paths

### Path 1: Weighing the witnesses (source criticism), six lessons

Built on the 45 source checks, the 67 disagreement passages and the eleven orientation lessons of the Leadership volumes (the "reading the record" problem). One kind of source problem per lesson, each with two or three cases from different periods:

1. **The commander's own account**: a record written by the man it judges (candidates: Caesar's _Commentaries_, Napoleon's bulletins and St Helena verdicts, Haig's despatches).
2. **The late witness**: accounts written long after, from earlier ones now lost (candidates: the Alexander historians; the sayings recorded decades later).
3. **The other side's record**: what the enemy's files or the defeated army's account add (candidates: the Japanese monograph on Imphal and Kohima; the Japanese record of Yi's battles).
4. **The memoir war**: participants answering each other after the event (candidates: Grant and the Lost Cause writers on Gettysburg; the marshals' memoirs).
5. **Numbers**: army sizes and losses where the sources disagree (the cases to be found in the disagreement passages; none has been chosen yet).
6. **When only one account survives**: what can and cannot be said, and how to say it.

The cases named are candidates from the Leadership lessons and campaign pages; each batch begins by reading and listing the exact passages it will use.

### Path 2: Decisions in sequence, beginning with Napoleon's wars, five lessons

The fourteen decision exercises of the Napoleon collection, taken in date order and in groups, so the reader meets each decision with what the previous ones taught and sees patterns a single exercise cannot show:

1. **Italy and Switzerland**: raising the siege before Castiglione (1796), Masséna before Zurich (1799).
2. **Central Europe**: the Pratzen plateau at Austerlitz (1805), Davout at Auerstedt (1806).
3. **The Peninsula, from Wellington's side**: staying with Cuesta at Talavera (1809), relieving Ciudad Rodrigo (1810), the attack at noon at Salamanca (1812).
4. **Russia**: committing the Guard at Borodino, stopping at Smolensk, the road home from Maloyaroslavets (1812).
5. **1813 to 1815**: Macdonald on the Katzbach and the bridge at Leipzig (1813), holding the ridge and Grouchy on 18 June at Waterloo (1815).

Each lesson embeds its exercises (the existing Decision Room component, unchanged), adds a short bridge before each ("what you know by now" from the study), a debrief after each linking the study and the Leadership lesson that treats the episode, and ends with a written question about the pattern across the group. If the format works, the same path can follow for Rome (ten exercises) and the First World War (ten).

### Path 3: Reading across the volumes, seven lessons

Seminar lessons built on the fourteen problems of the comparison page, two problems to a lesson where they belong together (for example, taking over and rebuilding; presence and commanding through others; when to stop and who pays). The reader reads the named lessons from two or three volumes, answers the problem's question for them in writing, and then compares the answer with the problem's note, which is already drawn only from those lessons. This path treats the Leadership series as material for argument rather than as a set of maxims, which is how its lessons are written.

## Lesson format and data

Advanced lessons stay in the Academy's existing routes and course model, so progress, search and navigation work as they do now:

- `Course` gains an optional `format: "advanced"`; the Academy page lists these courses in their own section, "Advanced studies", below the ten courses.
- `Lesson` gains optional blocks, any of which a lesson may use:
  - `readings`: links to studies, campaign pages and Leadership lessons, each with what to look for;
  - `decisions`: the slugs of embedded decision exercises, each with a bridge before and a debrief after;
  - `response`: the written question, guidance shown before writing, a model answer naming its pages, and three to five criteria for the reader's own check.
- A lesson counts as completed when its written answer is saved (or, without one, when its embedded exercises are answered); it stores no score.

**Saved answers.** Written answers are saved in the browser with the rest of the reader's progress: a new optional `responses` field (lesson key → text) in the stored record, checked by `sanitizeProgress` (strings only, at most 3,000 characters each, keys limited to existing lessons' form). They are included in the progress file, whose format stays at version 1 because the field is optional: files made before the change restore as before. The file size limit rises from 512 KB to 2 MB to leave room. Answers never leave the device unless the reader downloads the file; the page says so beside the answer box.

**Tests.** Unit: every linked study, campaign, exercise and Leadership lesson exists; every response has a model answer and three to five criteria; the sanitizer keeps valid answers and drops oversized or malformed ones; old progress files still restore. End-to-end: write an answer, reveal the model answer, tick criteria, reload and find the answer kept, and find it in a downloaded progress file; one advanced lesson in the accessibility checks in both themes.

## Phases

| Phase  | Content                                                                                                                                                                              | Ends with                   |
| ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------- |
| **A0** | This plan, and answers to the open questions                                                                                                                                         | Approval                    |
| **A1** | The format: lesson blocks, saved answers, progress file change, Academy section, tests; a pilot of Path 1, lessons 1 and 2                                                           | Pilot live, format reviewed |
| **A2** | Path 1, lessons 3 to 6                                                                                                                                                               | Path 1 complete             |
| **A3** | Path 2, Napoleon's wars in five lessons                                                                                                                                              | Path 2 complete             |
| **A4** | Path 3, seven lessons across the volumes                                                                                                                                             | Path 3 complete             |
| **A5** | Integration: search, Academy text, README, roadmap, verification record; proposals for further sequences (Rome, the First World War) and for answers to the existing seminar prompts | All proposals listed        |

Each phase is built, tested, committed and deployed on its own, as the Leadership volumes were, and each lesson batch starts by listing the passages it will draw on.

## Passages for A2 (1 December 2026)

Read for Path 1, lessons 3 to 6, before writing them. Each model answer draws only on these pages.

| Lesson                            | Leadership lessons                                                                                                                                                                                                                                                                                                            | Campaign pages ("Where the sources disagree")                                                                                                                                                                                                                                                                                                                     |
| --------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 3. The other side’s record        | Slim, `how-to-read-slim` (the Admin Box in the British official history and in the Japanese Monographs); Yi, `how-to-read-yi` (Okpo in Yi’s report, the revised Annals and the Seikan iryaku); Putnik, `how-to-read-the-serbian-front` (the Austro-Hungarian official history on the Serbian army in 1915)                    | —                                                                                                                                                                                                                                                                                                                                                                 |
| 4. The memoir war                 | Grant, `how-to-read-grant-and-lee` (Lee’s report of January 1864 and Early’s campaign against Longstreet from 1872); the marshals, `how-to-read-the-marshals` (Macdonald’s Recollections, Marbot, Petre; Napoleon on Grouchy) and `alone-at-auerstedt` (the bulletin, and the order to Bernadotte the despatches do not show) | Waterloo campaign (Napoleon’s claim about Hal, called a fabrication by Rose citing Houssaye)                                                                                                                                                                                                                                                                      |
| 5. Numbers                        | —                                                                                                                                                                                                                                                                                                                             | Persian expedition to the Aegean (Herodotus’s figures and the Marathon burial mound); Campaign on the Yangtze (Cao Cao’s claimed 800,000); Battle of Britain (duplicated claims, estimates presented as facts); Sinai and Palestine campaign (Murray’s 8,000 against 1,372); Judaean campaign of Vespasian and Titus (Josephus’s 1,100,000 and Tacitus’s 600,000) |
| 6. When only one account survives | Hannibal and Scipio, `how-to-read-the-hannibalic-war` (Carthage’s lost record; Sosylus and Silenus known only through their enemies)                                                                                                                                                                                          | Crassus’s Parthian expedition (Plutarch alone, his figures only “said”); Western campaign of 1940 (Gamelin’s forecast known from a single report by Ironside)                                                                                                                                                                                                     |

## Passages for A4 (1 December 2026)

Path 3 pairs the comparison page’s fourteen problems in seven lessons. Each model answer draws only on the two problems’ notes on `/leadership/compare/`, which are themselves drawn only from the lessons they link; each lesson’s readings are the two notes and the lessons of the volumes it focuses on.

| Lesson                                           | Problems                                | Volumes and lessons                                                                                              |
| ------------------------------------------------ | --------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| 1. Reading the record, reading the enemy         | `reading-the-record`, `adapting`        | Hannibal and Scipio (`reading-the-consul`); Slim (`how-to-read-slim`, `the-enemys-gamble`)                       |
| 2. Taking over and rebuilding                    | `taking-over`, `rebuilding`             | Slim (`the-army-that-expected-to-lose`); Hannibal and Scipio (`the-young-commander`); Yi (`the-remnant`)         |
| 3. Presence and commanding through others        | `presence`, `commanding-through-others` | Caesar (`the-sabis`, `lieutenants`); Napoleon (`delegate-the-fight`); Wellington (`a-short-leash`)               |
| 4. Who can say no, and who can recall you        | `dissent`, `government-at-home`         | Yi (`the-agents-story`); Hannibal and Scipio (`taking-the-war-to-africa`); Wellington (`the-government-at-home`) |
| 5. When to stop, and who pays                    | `stopping`, `who-pays`                  | Haig (`why-the-somme-went-on`, `knowing-when-to-switch`); Grant (`fight-it-out-on-this-line`, `the-ledger`)      |
| 6. What cannot be replaced, and what comes after | `irreplaceable`, `succession`           | Serbia (`the-capital-or-the-army`, `who-decided`); Yi (`the-successor`, `noryang`)                               |
| 7. Allies and the end of a war                   | `allies`, `settlement`                  | Haig (`the-day-the-front-broke`, `how-to-end-it`); Slim (`last-in-line`, `after-rangoon`)                        |

## Proposals after A5 (1 December 2026), each awaiting approval

1. **More decision sequences** (approved on 1 December 2026; built as the courses `rome-in-ten-decisions` and `first-world-war-in-ten-decisions`, five lessons each, in the format of Fourteen Decisions; the seven exercises outside the collections are left for later). Rome (ten exercises, from the Second Punic War to the Teutoburg Forest) and the First World War (ten, six of them on the Serbian Front) follow Fourteen Decisions as further Path 2 courses, with the same block and tests. The seven exercises outside the collections (Hastings, three from the American Civil War, three from Yi Sun-sin’s war) would need a course of their own or a place in these.
2. **Answers to the existing seminar prompts** (approved on 1 December 2026 and built: an answer box under each seminar prompt of the course and Leadership lessons, saved in the same `responses` field under the lesson’s own progress key, which for Leadership lessons has three parts; saving an answer does not mark a lesson completed, and there is no model answer). The 41 course lessons and 145 Leadership lessons that end with a seminar prompt could get an answer box using the same saved-answer field, keyed by their own routes, with the prompt’s guidance in place of a model answer, since none has been written. This changes finished pages and the progress record’s key format, so it needs its own approval.
3. **A specialist read of the advanced lessons.** The model answers are drawn only from the site’s own pages, which are themselves awaiting the historian review in roadmap Priority 1.1; the advanced lessons should be read with them.

## Decisions (1 December 2026)

The open questions were answered with the recommendations:

1. **Course labels.** The four courses now labelled Advanced (Napoleon’s Campaigns, Industrial and World Wars, the First World War and the Second World War) are relabelled Intermediate in A1, so that "Advanced" names only the new format.
2. **Order of the paths.** Path 1, Weighing the witnesses, comes first; its lessons 1 and 2 are the pilot in A1.
3. **Answers to existing seminar prompts.** Not before A5, where they are proposed for approval.
