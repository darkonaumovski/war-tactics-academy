# Naming style

The site's rules for names, dates and command roles, decided on 21 December 2026 from the scan in `docs/NAMING_CONSISTENCY_SCAN.md` (batch N0). They gather the rules written in earlier prompts (`docs/SERBIAN_FRONT_PROMPT.md`, `docs/LEADERSHIP_YI_PROMPT.md`, `docs/LEADERSHIP_SLIM_PROMPT.md`) and settle the open ones. New work follows them; batches N1–N8 bring the existing text into line.

`tests/unit/naming.test.ts` checks sections 1 to 5. Its rules are in `tests/unit/naming-rules.ts`, one line per form ruled out, and the strings that still carry one are listed in `tests/unit/naming-exceptions.ts` by record and count. The test fails if a ruled-out form appears anywhere else, or if a fix lowers a count without the list being lowered with it, so the list only shrinks; batches N1 and N2 emptied it. A new variant found later is added to the rules with the strings that carry it. A name that may stand for a different place or event is left out of the rules rather than forced: Noryangjin, in the record of the 1592 battles, is not changed to Noryang, the battle of 1598.

## What the rules cover

The site's own words: engagement rows, studies, campaign and war narratives, profiles, courses, exercises, Leadership volumes and diagram labels and texts. They do not touch:

- **Titles and publishers of sources**, media attributions, a diagram's `after` line and the published title of a West Point atlas map in a media record, which cite a work as it was published (Fraser's _History of Nadir Shah_ keeps its spelling).
- **Quotations**, inside “…”, "…" or ‘…’, which keep the source's spelling.
- **Glosses in parentheses**, where another form is given beside the house form, usually at first mention: the Sabis (the Sambre), Gaugamela (Arbela), Ibn Shaddad (Bahāʾ al-Dīn Ibn Shaddād).
- **Slugs**, which stay in plain ASCII and are never renamed for spelling, since links depend on them.

Where an engagement, campaign, war or profile has a name field, that name is the house form for the text that refers to it.

## 1. Japanese names

Japanese order (family name first) before the twentieth century: Oda Nobunaga, Tokugawa Ieyasu, Wakisaka Yasuharu, Takeda Katsuyori. Western order for people whose careers belong to the twentieth century, from the Russo-Japanese War on: Heihachirō Tōgō, Isoroku Yamamoto, Chūichi Nagumo, Tomoyuki Yamashita, Tadamichi Kuribayashi, Renya Mutaguchi. Where a source gives only an initial (H. Kimura), the text keeps it.

## 2. Arabic, Persian, Turkic and Mongol names

The simple English form, without macrons, dots, umlauts, ʿayn or hamza, in names and in terms such as month names (Shaban, Dhu al-Qada): Yarmouk, Ain Jalut, Ibn Shaddad, Nader Shah, Genghis Khan (Temujin before 1206), Saladin, Khalid ibn al-Walid, Babur, Hulagu. The scholarly form may be given once, in parentheses at first mention, where a source uses it. A person is named by one name throughout: Saladin's biographer is Ibn Shaddad, not Baha al-Din in one study and Ibn Shaddad in the next. The same holds for Ethiopian names (Menelik II).

## 3. Diacritics

Names keep the diacritics of their own language's Latin spelling: French (Masséna, Kléber, Sérurier, Jérôme, the Rhône), Spanish (Bailén, Cádiz, Medellín, Elviña), Portuguese (Santarém), Italian (Mondovì, Salò), German (Blücher, Eckmühl), Polish (Kościuszko, Lwów, Białystok, Poznań), Hungarian, Turkish (Atatürk), Serbian Latin (Mišić, Stepanović, Kajmakčalan) and Vietnamese (Võ Nguyên Giáp). Japanese long vowels take macrons in the modified Hepburn system for people and ships (Tōgō, Tōjō, Hiryū, Shōkaku).

Where English has its own established name for a place and the site already uses it, in a name field or throughout, that form is kept everywhere: Zurich, Dien Bien Phu, Corunna, Kyoto, Osaka, Salonika, Belgrade. Russian names are transliterated without diacritics (Kutuzov, Rokossovsky, Aleksei Brusilov).

Four names were settled in batch N1 from sources the studies cite or the site already follows. Eugene, for Prince Eugene of Savoy, and Eugène, for Eugène de Beauharnais, are two people, and the prose already keeps them apart. Gallieni has no accent, as the French defence ministry's page on the Marne writes it. Sébastiani takes one, as in Jourdan's memoirs, where it is so spelled fifty times out of fifty-one. Malmedy has none, as the Bundesarchiv and the rest of the site write it.

## 4. Dates

- **CE** on every year from 1 to 999 in a date field (engagement date, profile years, war period and chronology; the test checks the first three) and on a range that begins BCE: "9 August 378 CE", "63 BCE–14 CE". None from 1000. A century before the eleventh takes it too ("7th–8th centuries CE"). In prose, CE is added where a year before 1000 could be misread, which is always in a paragraph that also gives BCE years.
- **"c."** is followed by a space: "c. 500–565 CE".
- **Ranges** take an en dash ("1914–1918").
- **A date field holds a date only**; a citation belongs in the study (Trasimene's "(Livius)").
- **Lunar dates** stay as the Korean and Chinese sources give them; a Western equivalent is added in parentheses where a source read for the site gives one. None of the sources read so far converts the Imjin War dates, so they stand alone; the catalog orders them by their lunar month and day.
- **Calendars.** Dates are given in the calendar of the sources cited. Where countries used different calendars (Russian dates before 1918, British before 1752), the study says which it gives when the sources differ.

## 5. Other names

One form for each name, the form of the catalog's name field where there is one, so that the text agrees with the page it links to: Kutuzov, Michael Barclay de Tolly, Rozhestvensky, Bussaco, Vitoria, Auerstedt, Gouvion Saint-Cyr, Dyrrhachium, Halicarnassus, the Persian Gate, Mamluk, Boudica, the Trebia, Rymnik, Yi Sun-sin, Busan, Noryang, Maratha, Market Garden. Korean names follow Revised Romanization and Chinese names pinyin. Places are named as the official histories give them, with the modern name in parentheses at first mention where it differs (Rangoon (Yangon)).

Compound names take a hyphen after a combining form (Russo-Japanese, Franco-Prussian, Anglo-Maratha) and an en dash between two names of equal weight (Roman–Parthian, Gorlice–Tarnów, Flers–Courcelette).

The world wars are the First World War and the Second World War in the site's text; "World War I" and "World War II" appear only in the names of works and institutions.

States are named for their period and one way within it: Austria before 1804 and the Austrian Empire from 1804; the Russian Empire to 1917; the German Empire to 1918 and Germany from 1933, in profiles as in factions; Great Britain before 1801 and the United Kingdom after, with the British Empire where imperial forces fought together; Japan throughout. A faction of one state takes the period name; a coalition of several may list them by their short names (Russia & Prussia, Austria, Prussia, Russia & Sweden). A profile's `state` joins two states with " / ".

## 6. Command roles

Each link between a profile and an engagement carries a side, the index of the engagement's faction as the diagrams use it, and one of six roles, with an optional short note saying what the commander led. They are recorded by engagement in `data/command-roles.ts`; the engagement page lists the linked profiles under their side with their part, the seed writes the part to `CommanderAssignment.role`, and `tests/unit/command-roles.test.ts` checks that every profile linked to a recorded engagement has one side and one part. Batch N4 gave the format and three pilots (Munda, Talavera, Noryang); until N5–N8 record the rest, an engagement's other profiles are listed without a side.

| Role               | Meaning                                                                   |
| ------------------ | ------------------------------------------------------------------------- |
| commander-in-chief | in overall command of the side's forces in the engagement                 |
| army or wing       | commanding an army, a wing, a fleet or a corps within it                  |
| subordinate        | a commander of lower rank whose part the study describes                  |
| staff              | chief of staff or planner without command of troops (Berthier, Gneisenau) |
| nominal            | holding the command in name while another directed it                     |
| allied             | commanding an allied contingent beside the side's commander (Chen Lin)    |

A role is written only from the study, the profile or a source already read for them. Where the study does not name a linked commander but his profile states his part in the engagement from its own sources, the part is recorded from the profile and the link stays (decided in batch N5); where neither does, the link is taken off the engagement, the profile's own text keeps what it says of him, and the change is recorded in the batch notes. A sentence may still be added to the study when one of its own sources is read and names him. Two allied commanders who led their own armies with no one over both are each given their own command (army or wing) or, for the ally beside the side's main force, "allied": at Talavera Wellesley commanded the British army beside Cuesta's Spanish, and at Noryang Chen Lin the Ming fleet beside Yi's Korean fleet.
