import type { Course } from "../lib/types";
// Advanced studies (docs/ACADEMY_ADVANCED_LEVELS_PROMPT.md). Each lesson sends
// the reader to pages already on the site and asks for a written judgement.
// Model answers and criteria are drawn only from the pages they name, which
// carry the sources; nothing here is scored.
export const advancedCourses: Course[] = [
  {
    slug: "weighing-the-witnesses",
    title: "Weighing the Witnesses",
    level: "Advanced",
    description:
      "Source criticism with the site’s own evidence: weigh commanders’ own accounts, late witnesses, the other side’s record, the memoir wars, disputed numbers and single accounts, and write your own judgement in each.",
    lessons: [
      {
        slug: "the-commanders-own-account",
        title: "The commander’s own account",
        objectives: [
          "Separate what a commander’s own account reports from what it argues.",
          "Test the account against evidence from outside it, naming each witness’s stake.",
          "Say what only the commander’s record can tell you, and what cannot be known.",
        ],
        paragraphs: [
          "Some of the best-known records of war were written by the men they judge. Caesar wrote the main account of his campaigns in Gaul while he fought them, year by year, for readers in Rome who would decide his future. Napoleon dictated his bulletins and, in 1811, ordered them reprinted with the things recognised as false taken out. Haig’s despatches were published as a book in 1919, edited by his private secretary after the victory.",
          "A record like this is not worthless because its author had a stake. It is often the fullest account there is, and it shows what the commander knew, intended and wanted others to believe. But it mixes two kinds of statement: reports of what happened, and arguments about what it meant and who deserves the credit or the blame. The first can often be checked; the second has to be weighed.",
          "The Leadership volumes apply the same test each time. Set the account beside evidence that does not come from its author: a plan made before the outcome was known, a contemporary with a different interest, a later or hostile witness. Name the stake of each, including the critics’. Where nothing survives outside the commander’s record, the honest course is to say what cannot be known.",
        ],
        battleSlugs: ["gergovia", "somme", "arcole", "verdun"],
        diagram: [
          "Who wrote it",
          "Report or argument",
          "Outside evidence",
          "What only he can tell",
        ],
        questions: [],
        readings: [
          {
            href: "/leadership/julius-caesar/how-to-read-caesar",
            title: "A commander who wrote his own war: how to read Caesar",
            lookFor:
              "How the defeat at Gergovia appears in Caesar’s own pages, in Suetonius’s list of his reverses and in Napoleon’s count of his defeats; and what Asinius Pollio, who served with him, thought of the Commentaries.",
          },
          {
            href: "/campaigns/caesar-s-conquest-of-gaul-58-53-bce",
            title: "Caesar’s conquest of Gaul, 58–53 BCE",
            lookFor:
              "Where the sources disagree: where Plutarch and a modern account depart from Caesar, whose Commentaries are the only full narrative of these years.",
          },
          {
            href: "/leadership/douglas-haig/how-to-read-the-western-front",
            title: "Despatches, donkeys and the price of victory",
            lookFor:
              "The three objects Haig’s despatch gives the Somme, set beside the plan as the National Army Museum and the official history describe it; and the asterisks and footnotes that show the published record was edited.",
          },
          {
            href: "/campaigns/western-front-in-1916",
            title: "Western Front in 1916",
            lookFor:
              "Where the sources disagree: Falkenhayn’s claim about the ratio of losses at Verdun, and the figures that test it.",
          },
          {
            href: "/leadership/napoleon-bonaparte/how-to-read-napoleon",
            title: "How to learn from Napoleon without being fooled by him",
            lookFor:
              "His order of 1811 to retouch the bulletins, and the bridge at Arcole as the obelisk of 1810 records it and as the Fondation Napoléon’s account tells it.",
          },
        ],
        response: {
          prompt:
            "Choose one of the three commanders. What does his own account report, what does it argue, and what evidence from outside it lets you tell the two apart?",
          guidance:
            "Write a paragraph or two, about 150 to 300 words. Name the account, when it was written and for whom. Pick one statement in it and say whether it reports or argues. Set at least one witness from outside the commander’s record against it and name that witness’s stake. End with what only the commander could tell you.",
          model: [
            "Haig’s despatch of December 1916 was written by the commander after the battle, and later edited for the book by his private secretary. It reports that the Somme offensive was fought, and it argues that the offensive had three objects, to relieve the pressure on Verdun, to stop further transfers of German troops to other theatres, and to wear down the forces opposed to the British, all of which it says were achieved, any one of them enough to justify the battle.",
            "The list of objects is an argument made once the outcome was known, and evidence from before the battle tests it. The National Army Museum describes a plan built on Haig’s optimism about a breakthrough, with the Reserve Army and cavalry ready to exploit a gap, and the British official history, as Britannica quotes it, has the cavalry meant to ride through to Bapaume on the first morning. The despatch names objects the battle achieved; the plan had aimed at one it did not. These witnesses are not neutral either, and the critics who attacked Haig’s reputation in the 1930s, Lloyd George among them, had their own reasons; but the plan records an intention fixed before the result.",
            "What only Haig’s account gives is his own case, which his final despatch of 1919 makes: that the battles from the Somme to 1918 were one continuous engagement whose price could not be avoided. That is a thesis to weigh, written by the man whose reputation it protected, not a fact to accept. To dismiss the despatches altogether would be the opposite mistake, since they are also a detailed record of what happened. The same steps work for Caesar’s Gergovia, a reverse in Suetonius’s count and a lesson in discipline in Caesar’s own pages, and for Falkenhayn’s claim that German losses at Verdun were about a third of the French, which the roughly equal figures given by Krause do not bear out.",
          ],
          modelFrom: [
            {
              href: "/leadership/douglas-haig/how-to-read-the-western-front",
              title: "Despatches, donkeys and the price of victory",
            },
            {
              href: "/campaigns/western-front-in-1916",
              title: "Western Front in 1916",
            },
            {
              href: "/leadership/julius-caesar/how-to-read-caesar",
              title: "How to read Caesar",
            },
          ],
          criteria: [
            "You named the account’s author, when it was written and for whom, and whether the outcome was already known.",
            "You picked out at least one statement and said whether it reports what happened or argues what it meant.",
            "You set evidence from outside the commander’s record against it, such as a plan made beforehand or a contemporary, and named that witness’s stake.",
            "You said what only the commander’s own account can tell us, rather than dismissing it.",
            "Where nothing outside his record survives, you said what cannot be known.",
          ],
        },
      },
      {
        slug: "the-late-witness",
        title: "The late witness",
        objectives: [
          "Trace a famous story to the first person who wrote it down, and measure the distance from the event.",
          "Tell an independent witness from a later writer repeating an earlier printed account.",
          "Say how far a history can rely on a story whose chain of witnesses is weak.",
        ],
        paragraphs: [
          "Much of what readers know about commanders reached writing long after the event. The surviving narratives of Alexander’s campaigns were written centuries after his death, from the memoirs of companions that are now lost. Wellington wrote no memoir, and his conversation reached print through friends who wrote it down, some of it decades later. Even a text dated to the moment can be late: the most quoted proclamation of Napoleon’s first command is dated March 1796, but an article in the Fondation Napoléon’s review concludes that it was composed on the way to St Helena.",
          "A late witness is not a worthless one. Arrian wrote more than four centuries after Alexander, but he names his sources, sets versions side by side and admits doubt, which makes him more useful, not less. The questions are about the chain: who first wrote the story down, how long after, from whom, and whether a later account that seems to confirm it could simply be repeating an earlier printed version.",
          "Sometimes a witness from outside the chain survives. A Babylonian astronomer recorded Gaugamela in the weeks that followed, with no part in the Greek argument, and his diary has the king’s troops desert him where the Greek writers have Darius flee from his army. Such a witness does not settle everything, but it shows what the familiar version leaves out.",
        ],
        battleSlugs: ["granicus", "gaugamela", "montenotte", "waterloo"],
        diagram: [
          "Earliest version",
          "Named witness",
          "Copied or independent",
          "What a history can say",
        ],
        questions: [],
        readings: [
          {
            href: "/leadership/alexander-the-great/how-to-read-alexander",
            title: "Learning from a man whose record is lost",
            lookFor:
              "The Gordian knot in Arrian and Plutarch, the two crossings of the Granicus, the Babylonian diary of Gaugamela, and the two families of writers behind the surviving narratives.",
          },
          {
            href: "/campaigns/balkan-and-greek-campaign-of-335",
            title: "Balkan and Greek campaign of 335",
            lookFor:
              "Where the sources disagree: three accounts of who decided the fate of Thebes, and which earlier writer Arrian follows.",
          },
          {
            href: "/leadership/arthur-wellesley/how-to-read-wellington",
            title: "Dispatches, not memoirs: how to read Wellington",
            lookFor:
              "Who recorded each famous saying, when, and with what witness: Creevey’s nearest run thing, the battle cry Croker asked about, and Montalembert’s Eton.",
          },
          {
            href: "/leadership/napoleon-bonaparte/how-to-read-napoleon",
            title: "How to learn from Napoleon without being fooled by him",
            lookFor:
              "A proclamation written nineteen years late: how one survivor’s memoir of 1844 seems to confirm the text, and why it does not.",
          },
        ],
        response: {
          prompt:
            "Choose one famous story from these pages: the cut Gordian knot, Wellington’s words at Waterloo or about Eton, or the proclamation to the Army of Italy. How far can a history rely on it, and why?",
          guidance:
            "Write a paragraph or two, about 150 to 300 words. Find the earliest written version and say how long after the event it was written. Say whether it names its witness and whether that witness was there. Check whether any account that agrees could be copying an earlier printed one. End with the sentence you would write about the story in a history.",
          model: [
            "The cut knot is the version everyone knows, but its chain of witnesses is weak. Arrian, writing more than four centuries after 333 BCE, gives two versions: some say Alexander could find no way to loosen the cord and cut it through with his sword; Aristobulus, who served on the campaign, says he pulled out the wooden pin that held the cord to the wagon-pole and drew the yoke away. Plutarch knows the same two versions and says most writers prefer the sword.",
            "The version traced to a named witness who was present is the pin. The famous version has no named witness at all, and the number of later writers who prefer it is not evidence, because a story repeated is not a story confirmed. Arrian, the one ancient historian who weighed the two, says plainly that he cannot affirm with confidence how Alexander did it.",
            "A history can therefore say that the story was told in two ways in antiquity, that the account going back to a companion of the campaign has Alexander draw the pin, and that the cut knot cannot be confirmed. The same test weakens the other stories. Montalembert’s Eton saying, published four years after Wellington’s death, names no witness and gives no date. Wellington himself, asked in 1852 about the battle cry the public gave him, could say only what he must have said and possibly did say. And the one memoir that gives the Army of Italy proclamation was written in 1844, after the text had appeared in a history and in the Mémorial of St Helena, while three other officers who were there remembered speeches with the same sense but not those words.",
          ],
          modelFrom: [
            {
              href: "/leadership/alexander-the-great/how-to-read-alexander",
              title: "Learning from a man whose record is lost",
            },
            {
              href: "/leadership/arthur-wellesley/how-to-read-wellington",
              title: "How to read Wellington",
            },
            {
              href: "/leadership/napoleon-bonaparte/how-to-read-napoleon",
              title: "How to learn from Napoleon",
            },
          ],
          criteria: [
            "You found the earliest written version and said how long after the event it was written.",
            "You said whether it names its witness, and whether that witness was present.",
            "You checked whether an account that seems to confirm the story could have copied an earlier printed one.",
            "You weighed a closer or independent witness where one exists, rather than counting how many writers repeat the story.",
            "Your conclusion says how far a history can rely on the story, instead of simply accepting or rejecting it.",
          ],
        },
      },
      {
        slug: "the-other-sides-record",
        title: "The other side’s record",
        objectives: [
          "Say who compiled the enemy’s record of a battle, when, from what and for whom.",
          "Find what the other side’s record adds to, or contradicts in, the familiar account.",
          "Weigh the enemy’s own stake, including when it praises its opponent.",
        ],
        paragraphs: [
          "Many of the battles readers know are told mainly from one side. Sometimes the other side’s record survives: an official history written by the defeated army, a monograph compiled by its former officers, a line in a chronicle written centuries later. These records are among the most useful a historian can find, because they were made by people with the opposite interest.",
          "They are not neutral for that reason. A defeated army explaining a defeat may prefer its own blunders to the enemy’s skill, or the reverse. An official history written after a lost war may praise a beaten opponent for reasons of its own. And the other side’s record can be very thin: the Japanese account of Yi’s first victory, compiled in 1831, gives the battle a single line.",
          "The useful question is not which side to believe but what each record can know and what each wants. Where the two sides agree, the event is firmer. Where they explain it differently, each explanation has to be weighed against its maker’s stake. The Serbian volume puts the warning plainly: the enemy’s praise is not neutral either.",
        ],
        battleSlugs: ["admin-box", "okpo", "invasion-of-serbia-1915"],
        diagram: [
          "Who compiled it",
          "What it adds",
          "The enemy’s stake",
          "Agreed or explained",
        ],
        questions: [],
        readings: [
          {
            href: "/leadership/william-slim/how-to-read-slim",
            title: "A victory told by its general: how to read Slim",
            lookFor:
              "Two official records of one battle: the Admin Box in the British official history and in the record compiled after the war by former officers of the Japanese 28th Army.",
          },
          {
            href: "/leadership/yi-sun-sin/how-to-read-yi",
            title:
              "A commander written by his nephew, his court and his nation: how to read Yi",
            lookFor:
              "Okpo, three ways: Yi’s own report of 1592, the revised Annals compiled after the war, and the Japanese compilation of 1831.",
          },
          {
            href: "/leadership/radomir-putnik/how-to-read-the-serbian-front",
            title: "Heroes, memory and the enemy’s files",
            lookFor:
              "The enemy’s file: what the Austro-Hungarian official history says about the Serbian army in 1915, and the warning that the enemy’s praise has its own reasons.",
          },
        ],
        response: {
          prompt:
            "Choose one battle where the other side’s record survives: the Admin Box, Okpo or the Serbian campaign of 1915. What does the enemy’s record add to the familiar account, and what is the enemy’s own stake in what it says?",
          guidance:
            "Write a paragraph or two, about 150 to 300 words. Say who compiled the other side’s record, when, from what and for whom. Name what it adds or contradicts. Name the stake of each side’s record. End with what the two agree on and what each explains in its own way.",
          model: [
            "The British official history, whose authors say they had full access to official documents and that they and the editor alone are responsible for its statements, calls the Admin Box of February 1944 the turning point of the war in South-East Asia: the first time the Japanese met well-trained British and Indian formations. The Japanese record of the same battle was compiled after the war by former staff officers of the 28th Army, from the documents left at its headquarters and their own recollections, reviewed by their former commander, and written for the American occupation authorities.",
            "It adds a different explanation. It blames a Japanese tactical blunder, and the inaction of three British brigades that let the attacking column escape, where the British history credits well-trained British and Indian formations. Each has a stake: the British historians were writing the victors’ official account, and the Japanese compilers were defeated officers explaining a defeat to the occupying power. Both are official, and neither is neutral.",
            "What they agree on is that the Japanese attack failed; what they explain differently is why. A history can state the first with confidence and must give the second as two interpretations with their authors named. The other cases show the same limits: the Austro-Hungarian official history calls the Serbian army brave, but it was written by the war archive of the defeated empire’s successor, about an enemy beaten in 1915 in a war Austria-Hungary lost, and its praise has its own reasons; and the Japanese compilation of 1831 gives Okpo a single line, that Tōdō Takatora fought at Karashima and lost.",
          ],
          modelFrom: [
            {
              href: "/leadership/william-slim/how-to-read-slim",
              title: "How to read Slim",
            },
            {
              href: "/leadership/radomir-putnik/how-to-read-the-serbian-front",
              title: "Heroes, memory and the enemy’s files",
            },
            {
              href: "/leadership/yi-sun-sin/how-to-read-yi",
              title: "How to read Yi",
            },
          ],
          criteria: [
            "You said who compiled the other side’s record, when, from what, and for whom.",
            "You named what it adds to, or contradicts in, the familiar account.",
            "You named the enemy’s own stake, such as explaining a defeat or praising a beaten opponent.",
            "You separated what the two sides agree on from what each explains in its own way.",
            "You did not treat the enemy’s praise or blame as neutral.",
          ],
        },
      },
      {
        slug: "the-memoir-war",
        title: "The memoir war",
        objectives: [
          "Identify who blamed whom for a failure, when, and what each stood to gain.",
          "Test a later accusation against records made at the time.",
          "Separate a charge that is late and interested from a charge that is false.",
        ],
        paragraphs: [
          "After a defeat, the people involved often go on fighting in print. Commanders write memoirs, their families and admirers write memorials, and their chief writes his own verdicts. Each account tends to place the failure with someone else. On St Helena Napoleon judged his marshals by their character; the marshals answered in memoirs that blamed their subordinates or his plans. After the American Civil War, former Confederate generals made one of their own colleagues carry the blame for Gettysburg.",
          "These quarrels are evidence, but mostly of what each writer needed to be true. The test is the record made at the time: the orders actually sent, the reports written before anyone knew who would be blamed, the letters written privately. A later accusation that the contemporary record does not carry is an argument, not a finding.",
          "Two warnings keep the test honest. A charge made late and by an interested party may still be true; what the test shows is that it rests on the accuser’s word. And an admission that costs its maker something, such as a commander taking the blame himself, deserves more weight than a defence. The Marshals volume’s rule is not to believe no one but to know what each witness wanted.",
        ],
        battleSlugs: ["gettysburg", "katzbach", "jena-auerstedt", "waterloo"],
        diagram: [
          "Who blamed whom",
          "When and why",
          "The record at the time",
          "Late or false",
        ],
        questions: [],
        readings: [
          {
            href: "/leadership/ulysses-s-grant/how-to-read-grant-and-lee",
            title: "A war rewritten by the losers: how to read Grant and Lee",
            lookFor:
              "Early’s campaign and Lee’s silence: what Lee’s own report of January 1864 says about Longstreet, and what was said about him after Lee’s death.",
          },
          {
            href: "/leadership/napoleons-marshals/how-to-read-the-marshals",
            title: "Whose record? Reading the marshals",
            lookFor:
              "Napoleon’s verdict on Grouchy and what it leaves out; Macdonald’s account of the Katzbach, and the footnote his own editor added.",
          },
          {
            href: "/leadership/napoleons-marshals/alone-at-auerstedt",
            title:
              "Alone at Auerstedt: the marshal who won and the marshal who marched away",
            lookFor:
              "The bulletin that glossed over Davout’s victory, and the order to Bernadotte that Napoleon said he sent.",
          },
          {
            href: "/campaigns/waterloo-campaign",
            title: "Waterloo campaign",
            lookFor:
              "Where the sources disagree: Napoleon’s claim that his cavalry drew Wellington’s men to Hal, and what Rose, citing Houssaye, calls it.",
          },
        ],
        response: {
          prompt:
            "Choose one quarrel: Longstreet and the second day at Gettysburg, Macdonald on the Katzbach, or Bernadotte at Auerstedt. Who blamed whom, when, and what record made at the time lets you test the accusation?",
          guidance:
            "Write a paragraph or two, about 150 to 300 words. Name the accuser, the accused and when the charge was made. Find a record from the time and compare it with the charge. Note anything that appeared only after the person who could answer had died or fallen. End with what the test shows, and what it does not.",
          model: [
            "The charge that Longstreet lost Gettysburg was made after Lee’s death. In his wartime reports and private papers, Piston writes, Lee never criticised Longstreet; Lee’s own report of the campaign, dated January 1864, notes only that Longstreet’s dispositions on 3 July were not completed as early as expected. After Lee died in 1870, Jubal Early, who had led a division at Gettysburg and then led the effort to enshrine Lee, accused Longstreet of being late on the second day and so losing the battle and the war. He opened the attack in a speech on 19 January 1872 and kept it up for two decades with Gordon, Fitzhugh Lee and Jefferson Davis.",
            "The record made at the time does not carry the charge. The one reservation in Lee’s report concerns the third day, not the second, and the accusation about the second day appeared only when Lee could no longer be asked. Its effect is plain on the page: with the defeat transferred to Longstreet, Lee emerged as the stainless hero, beaten by numbers and never outgeneralled.",
            "That does not prove Longstreet blameless; it shows that the case against him rests on later, interested witnesses rather than on the wartime record. The same test works for the marshals. Napoleon asserted that he had ordered Bernadotte to Davout’s aid at Auerstedt, but Dunn-Pattison says the despatches show no such order. Macdonald’s Recollections blame his subordinates for the Katzbach, yet his own editor quotes Marbot saying that the day after the battle Macdonald told his officers the defeat was due to one man only, himself: an admission that cost him something, if Marbot is to be believed.",
          ],
          modelFrom: [
            {
              href: "/leadership/ulysses-s-grant/how-to-read-grant-and-lee",
              title: "How to read Grant and Lee",
            },
            {
              href: "/leadership/napoleons-marshals/alone-at-auerstedt",
              title: "Alone at Auerstedt",
            },
            {
              href: "/leadership/napoleons-marshals/how-to-read-the-marshals",
              title: "Whose record? Reading the marshals",
            },
          ],
          criteria: [
            "You named the accuser, the accused, and when the charge was made.",
            "You compared the charge with a record made at the time, such as an order, a report or a letter.",
            "You noted whether the charge appeared only after the person who could answer it had died or fallen.",
            "You weighed any admission that cost its maker something, rather than only the defences.",
            "Your conclusion separates a charge that is late and interested from a charge that is false.",
          ],
        },
      },
      {
        slug: "numbers",
        title: "Numbers",
        objectives: [
          "Ask who produced a figure for an army or its losses, and how they could have known it.",
          "Tell a counted or tested figure from an estimate or a claim.",
          "Give a disputed figure in the form a history should use.",
        ],
        paragraphs: [
          "Numbers look like the hardest facts in a battle and are often the softest. The size of an army and its losses were counted, estimated, guessed, heard at second hand or claimed by someone with a reason to make them large or small. A commander has a reason to enlarge the enemy he beat and the losses he inflicted; pilots and gunners in a confused fight can honestly claim the same aircraft; an ancient historian may repeat a figure he heard and say so.",
          "The questions are always the same. Who produced the figure, and could they have counted it? What interest did they have in a high or low number, or what honest reason for error? Is there an independent test: another source, a document, or physical evidence? Several campaign pages on this site decline to repeat the figures their sources give.",
          "The answer is rarely to average the sources. A figure that has been tested can be given; an estimate should be given as an estimate, with its author; a claim should be given as a claim; and some figures are best left out.",
        ],
        battleSlugs: [
          "marathon",
          "red-cliffs",
          "battle-of-britain",
          "jerusalem-70",
        ],
        diagram: [
          "Who counted",
          "How they knew",
          "Their interest",
          "How to give it",
        ],
        questions: [],
        readings: [
          {
            href: "/campaigns/persian-expedition-to-the-aegean",
            title: "Persian expedition to the Aegean",
            lookFor:
              "Where the sources disagree: Herodotus’s figures for the dead at Marathon, what a burial mound excavated in 1891–1892 shows, and which number is only a modern guess.",
          },
          {
            href: "/campaigns/campaign-on-the-yangtze",
            title: "Campaign on the Yangtze",
            lookFor:
              "Where the sources disagree: the size of army Cao Cao claimed, and what contemporaries and modern scholars think of it.",
          },
          {
            href: "/campaigns/battle-of-britain",
            title: "Battle of Britain",
            lookFor:
              "Where the sources disagree: how wartime claims of aircraft destroyed went wrong, and what the official historian faults the Air Ministry for.",
          },
          {
            href: "/campaigns/sinai-and-palestine-campaign",
            title: "Sinai and Palestine campaign",
            lookFor:
              "Where the sources disagree: Murray’s claim of Ottoman losses at the first battle of Gaza, set beside the figure a modern historian gives.",
          },
          {
            href: "/campaigns/judaean-campaign-of-vespasian-and-titus",
            title: "Judaean campaign of Vespasian and Titus",
            lookFor:
              "Where the sources disagree: Josephus’s total for the dead at Jerusalem, how he explains it, and what Tacitus heard.",
          },
        ],
        response: {
          prompt:
            "Choose one disputed figure from these pages. Who produced it, how could they have known it, what interest did they have in it, and how would you give it in a history?",
          guidance:
            "Write a paragraph or two, about 150 to 300 words. Say who produced the figure and whether it was counted, estimated, heard or claimed. Name the producer’s interest, or an honest reason for error. Look for an independent test. End with the sentence you would print, and say why you would not simply average the sources.",
          model: [
            "Marathon shows the difference a test makes. Herodotus gives about 6,400 Persian dead and 192 Athenian. The Britannica article shows that a burial mound excavated in 1891–1892 does hold the Athenian dead, which gives his Athenian figure physical support; the page offers nothing comparable for his Persian figure. The size of the Persian force, perhaps 50,000, is a modern guess, set against 9,000 Athenian hoplites and 1,000 Plataeans.",
            "So the three numbers are three kinds of evidence. The Athenian dead have an ancient figure and a physical test; the Persian dead have an ancient figure without one; the Persian army has only a modern estimate. A history can give 192 Athenian dead, attribute the 6,400 to Herodotus, and present the 50,000 as a modern estimate, rather than printing all three as equally firm or averaging anything.",
            "Other figures fail the test in other ways. Cao Cao claimed nearly 800,000 men at Red Cliffs, and contemporaries and modern scholars consider that a wild exaggeration and suggest about 250,000: a commander’s claim for his own army. Murray claimed over 8,000 Ottoman losses at the first battle of Gaza, against the 1,372 Kitchen gives: a commander’s claim of the enemy’s losses, far above a historian’s figure. In the Battle of Britain, several pilots or gunners could claim the same aircraft in the confusion, as Richards explains it, while faulting the Air Ministry for presenting estimates as facts. And Josephus gives 1,100,000 dead at Jerusalem, a total that even he explains by the crowds of pilgrims, while Tacitus heard of 600,000 besieged.",
          ],
          modelFrom: [
            {
              href: "/campaigns/persian-expedition-to-the-aegean",
              title: "Persian expedition to the Aegean",
            },
            {
              href: "/campaigns/campaign-on-the-yangtze",
              title: "Campaign on the Yangtze",
            },
            {
              href: "/campaigns/sinai-and-palestine-campaign",
              title: "Sinai and Palestine campaign",
            },
            {
              href: "/campaigns/battle-of-britain",
              title: "Battle of Britain",
            },
            {
              href: "/campaigns/judaean-campaign-of-vespasian-and-titus",
              title: "Judaean campaign of Vespasian and Titus",
            },
          ],
          criteria: [
            "You said who produced the figure, and whether it was counted, estimated, heard or claimed.",
            "You named the producer’s interest in a high or low figure, or an honest reason for error.",
            "You looked for an independent test, such as another source, a document or physical evidence.",
            "You kept the difference between a tested figure, an estimate and a claim in the sentence you would print.",
            "You did not average the sources to produce a figure none of them gives.",
          ],
        },
      },
      {
        slug: "when-only-one-account-survives",
        title: "When only one account survives",
        objectives: [
          "Check whether an account really is the only one, and say who wrote it, when and from what.",
          "Attribute a single-source claim in the sentence a history would print, keeping the source’s own doubts.",
          "Say plainly what cannot be known, without inventing what the missing side might have said.",
        ],
        paragraphs: [
          "All eleven orientation lessons of the Leadership volumes end with the same warning: where only one account survives, the honest course is to say what cannot be known. This lesson takes that warning as its subject. Sometimes the other side’s record was destroyed; Carthage was razed in 146 BCE, and whatever it wrote about Hannibal went with it. Sometimes one writer alone preserves a campaign in detail, as Plutarch does for Crassus’s last expedition. Sometimes, even in the twentieth century, an important claim rests on a single report.",
          "A single account is not worthless, and silence is not absence: what the missing side might have said existed, even if it cannot be read. The difficulty is that there is nothing to set the account against, so its claims cannot be tested in the usual way. What a reader can still do is ask who wrote it, when and from what; keep any doubt the source itself expresses; and look for the source’s own interest.",
          "The result shows in the sentence a history prints. A single-source claim is attributed to its source, not stated as fact; the source’s own hedges are kept; and what cannot be known is said plainly, not filled in.",
        ],
        battleSlugs: ["cannae", "carrhae", "france-1940"],
        diagram: [
          "Is it the only one",
          "Who wrote it",
          "Attribute and hedge",
          "What cannot be known",
        ],
        questions: [],
        readings: [
          {
            href: "/leadership/hannibal-barca/how-to-read-the-hannibalic-war",
            title:
              "A war written by the winners’ friends: how to read the Hannibalic War",
            lookFor:
              "What survives of Hannibal’s own record, what became of Carthage’s, and how the Greek historians who went with Hannibal survive only where their enemies chose to mention them.",
          },
          {
            href: "/campaigns/crassus-s-parthian-expedition",
            title: "Crassus’s Parthian expedition",
            lookFor:
              "Where the sources disagree: who alone preserves the detailed story of the campaign, and how he introduces his casualty figures.",
          },
          {
            href: "/campaigns/western-campaign-of-1940",
            title: "Western campaign of 1940",
            lookFor:
              "Where the sources disagree: the evidence that Gamelin had forecast the German attack through the Ardennes, and how much of it there is.",
          },
        ],
        response: {
          prompt:
            "Choose one case known from a single account: Hannibal’s war as Carthage might have told it, Crassus’s last campaign, or Gamelin’s forecast of the Ardennes attack. What can a history say, and how should it say it?",
          guidance:
            "Write a paragraph or two, about 150 to 300 words. Check that the account really is the only one, and say who wrote it, when and from what. Write the sentence you would print, attributing the claim and keeping the source’s own doubts. Name what is missing without inventing it, and say plainly what cannot be known.",
          model: [
            "The claim that Gamelin forecast the German attack through the Ardennes appears in Ellis’s British official history of the 1940 campaign. Its evidence is a single report by Ironside, of which no other record seems to exist. The same history disclaims any intention of discussing the French army itself, so on this point its view of the French commander-in-chief rests on a single British witness.",
            "A history can still use the claim, but only in an attributed form: according to a report by Ironside, cited in the British official history, Gamelin had forecast an attack through the Ardennes; no other record of the forecast is known. Stating it as fact would hide that it rests on one man’s report, and dropping it would throw away the only evidence there is. What cannot be known from this alone is what Gamelin said, to whom, and how seriously he meant it.",
            "The older cases need the same care with less to work on. Plutarch alone preserves the detailed story of Crassus’s campaign, and he introduces his casualty figures only as what are said to be the losses, a hedge a history should keep; he and Dio both blame a treacherous ally but name different men, and the Livius article treats the theme of treachery as a Roman excuse. Hannibal’s war comes through his enemies’ side: his Greek historians survive only where Polybius and Livy chose to mention them, and Carthage’s own record went with the city in 146 BCE. A history can say what the Roman tradition reports, and must say that no Carthaginian account survives to answer it.",
          ],
          modelFrom: [
            {
              href: "/campaigns/western-campaign-of-1940",
              title: "Western campaign of 1940",
            },
            {
              href: "/campaigns/crassus-s-parthian-expedition",
              title: "Crassus’s Parthian expedition",
            },
            {
              href: "/leadership/hannibal-barca/how-to-read-the-hannibalic-war",
              title: "How to read the Hannibalic War",
            },
          ],
          criteria: [
            "You checked that the account really is the only one, and said who wrote it, when and from what.",
            "You attributed the claim to its source in the sentence a history would print, instead of stating it as fact.",
            "You kept any doubt the source itself expresses, such as figures that are only said to be so.",
            "You named what is missing without inventing what it might have said.",
            "You said plainly what cannot be known.",
          ],
        },
      },
    ],
  },
  {
    slug: "fourteen-decisions",
    title: "Fourteen Decisions, 1796–1815",
    level: "Advanced",
    description:
      "The fourteen decision exercises of the Napoleon collection in date order, from Mantua to Waterloo, taken by Napoleon, his marshals and his opponents. Each lesson asks what its decisions have in common, judged by what the commanders knew at the time.",
    lessons: [
      {
        slug: "italy-and-switzerland",
        title: "Italy and Switzerland, 1796–1799",
        objectives: [
          "Decide as Bonaparte before Mantua and as Masséna before Zurich, with only what each knew.",
          "Compare what each gave up or risked to strike before enemy forces could unite.",
          "Separate the outcome of a decision from the reasons for it.",
        ],
        paragraphs: [
          "This path takes the fourteen decision exercises of the Napoleon collection in date order. Each lesson groups two to four of them, so that each decision is met with what the earlier ones have taught, and each ends with a written question about what its decisions have in common. The decisions are taken by Napoleon, by his marshals and by his opponents.",
          "The first two come from the wars of the Republic. In July 1796 the young Bonaparte, besieging Mantua, faced two Austrian relief columns coming down either side of Lake Garda. In September 1799 Masséna, commanding the French army in Switzerland, faced Russian and Austrian armies on the Limmat and the Linth, with Suvorov preparing to bring another Russian army over the St Gotthard.",
          "Both men faced the same kind of problem: enemy forces that could not yet support each other, and a moment that would not last. Decide each exercise before reading its debrief, and keep the exercise’s own warning in mind: the historical outcome does not prove that every other choice would have failed.",
        ],
        battleSlugs: ["castiglione", "zurich-1799"],
        diagram: [
          "What he knew",
          "What he gave up",
          "What he could not know",
          "Who tells us",
        ],
        questions: [],
        readings: [
          {
            href: "/battles/castiglione",
            title: "Castiglione",
            lookFor:
              "How the two Austrian columns were beaten in turn, and what became of the siege of Mantua.",
          },
          {
            href: "/battles/zurich-1799",
            title: "Second Battle of Zurich",
            lookFor:
              "How the crossings of the Limmat and the Linth were timed against Suvorov’s approach.",
          },
          {
            href: "/leadership/napoleons-marshals/zurich-and-genoa",
            title: "Zurich and Genoa: Masséna on his own",
            lookFor:
              "What Masséna could do with a problem he understood and the freedom to choose his moment.",
          },
        ],
        decisions: [
          {
            slug: "raise-the-siege",
            before:
              "Much of Bonaparte’s army is tied to the cordon round Mantua, and his siege equipment is in the lines before the fortress. The two Austrian columns are separated by Lake Garda, but between them they have already driven in his posts and taken Brescia, behind him. He has written that the situation is decidedly critical.",
            after:
              "Bonaparte lifted the siege on 30 July, abandoned the siege equipment, beat Quasdanovich around Lonato, Salò and Brescia, and on 5 August drove Wurmser back from Castiglione. The price is in the same account: the siege was resumed without its equipment, and Mantua held out until early 1797. The Leadership lesson on speed tests the claim that when speed concentrates force at the point that matters it can outweigh numbers, and that whatever it buys is paid for by the people who march.",
            lesson: {
              href: "/leadership/napoleon-bonaparte/tempo-and-the-decisive-point",
              title: "Speed, and what it is spent on",
            },
          },
          {
            slug: "massena-before-zurich",
            before:
              "Three years later the same problem appears in the mountains. Masséna has faced the allies across the Limmat and the lake since June. For the moment he has more troops than the allies in front of him, but Suvorov is preparing to cross the St Gotthard, and Masséna does not know whether the archduke’s march north is real or a feint to draw him into the plain.",
            after:
              "Koch, editing Masséna’s papers, says he held back a few days for fear of a feint, then fixed the attack for 25 September when a letter from Suchet told him Suvorov had left for Switzerland. The French crossed the Limmat at Dietikon and Soult crossed the Linth; Korsakov was shut in Zurich and broke out with heavy losses, and Suvorov came over the passes to find the army he had come to join gone. Koch adds that the allies’ own plan to attack on the 26th was proved after the battle; Clausewitz, as a critic, found no clear plan for what came after and faulted Masséna for letting Suvorov get away. The Marshals volume asks what a commander can do when he is left alone with a problem he understands and the freedom to choose his moment.",
            lesson: {
              href: "/leadership/napoleons-marshals/zurich-and-genoa",
              title: "Zurich and Genoa: Masséna on his own",
            },
          },
        ],
        response: {
          prompt:
            "Both commanders struck before separated enemy forces could unite. What did each give up or risk to strike first, what did the outcome depend on that he could not know, and who tells us his reasons?",
          guidance:
            "Write a paragraph or two, about 150 to 300 words. Give each commander’s reasons from what he knew at the time, and use the outcome only to show what the decision cost. Say where each commander’s reasoning comes from.",
          model: [
            "Bonaparte gave up his siege equipment, and with it the quick fall of Mantua, to strike each Austrian column while Lake Garda kept them apart. What he knew was that the columns could not yet support each other; what he could not know was how soon they might unite, or whether the equipment could have been got away if he waited. The strike succeeded at Lonato, Salò, Brescia and Castiglione, and the cost is in the same record: the siege was resumed without its equipment, and Mantua held out until early 1797.",
            "Masséna risked the opposite error first. By Koch’s account he held back for some days because the archduke’s march might be a feint, and struck when Suchet’s letter told him Suvorov was coming, since his advantage in numbers would not survive Suvorov’s arrival. He could not know that the allies meant to attack him on the 26th, which made his timing better than he knew. And he paid in another way: Clausewitz faults him for leaving a large corps to watch the beaten Korsakov while Suvorov got away.",
            "In both cases the reasons come from friendly sources: Bonaparte’s own words that the situation was decidedly critical, and Masséna’s papers as Koch edited them, with a critic in Clausewitz to set against them. A strike between separated enemies worked twice here, but each time something was given up, and each time the decisive fact, how soon the enemy could unite or attack, was known only afterwards.",
          ],
          modelFrom: [
            {
              href: "/simulator/raise-the-siege",
              title: "Raise the siege of Mantua?",
            },
            {
              href: "/simulator/massena-before-zurich",
              title: "Strike now, or wait for the allies to show their hand?",
            },
          ],
          criteria: [
            "You gave each commander’s reasons from what he knew at the time, not from the outcome.",
            "You named what each gave up or risked by striking first.",
            "You named the fact he could not know on which the outcome depended.",
            "You said where each commander’s reasoning comes from, and whether that source is friendly.",
            "You did not treat success as proof that the alternatives would have failed.",
          ],
        },
      },
      {
        slug: "austerlitz-and-auerstedt",
        title: "Austerlitz and Auerstedt, 1805–1806",
        objectives: [
          "Decide as Napoleon on the morning of Austerlitz and as Davout at Hassenhausen.",
          "Compare a decision that completed a plan with one that repaired a plan gone wrong.",
          "Separate what was prepared before the morning from what had to be judged on the day.",
        ],
        paragraphs: [
          "The next two decisions come from the campaigns that made the Grand Army’s reputation. At Austerlitz in December 1805 Napoleon chose the moment to strike on a field he had arranged: he had left the Pratzen Heights to the Allies and concealed Soult’s corps below them. At Auerstedt in October 1806 the surprise ran the other way. Napoleon attacked at Jena what he believed was the whole Prussian army, and the main Prussian force met Davout’s corps alone on the road to the north.",
          "One decision was the climax of a plan, the other the answer to a plan gone wrong. What they share is that each was taken quickly on the morning of the battle, and each depended on what had been done before the morning.",
          "Decide each exercise before reading its debrief.",
        ],
        battleSlugs: ["austerlitz", "jena-auerstedt"],
        diagram: [
          "Prepared before",
          "Judged on the day",
          "Whose work",
          "Who took the credit",
        ],
        questions: [],
        readings: [
          {
            href: "/battles/austerlitz",
            title: "Austerlitz",
            lookFor:
              "How the Allied columns were drawn south off the Pratzen, and when Soult’s corps was sent up.",
          },
          {
            href: "/battles/jena-auerstedt",
            title: "Jena–Auerstedt",
            lookFor:
              "Where the two parts of the Prussian army stood, and which of them met Davout’s single corps.",
          },
          {
            href: "/leadership/napoleons-marshals/alone-at-auerstedt",
            title:
              "Alone at Auerstedt: the marshal who won and the marshal who marched away",
            lookFor:
              "Davout’s reconnaissance on the night before the battle, and how the bulletin shared out the credit.",
          },
        ],
        decisions: [
          {
            slug: "strike-the-plateau",
            before:
              "This is Napoleon’s own plan. He has left the plateau to the Allies and expects their attack in the south, and Soult’s corps waits concealed below the heights. The question is timing: how much of the Allied army has left the plateau, and can the southern sector hold until the centre is won?",
            after:
              "Napoleon launched Soult’s corps against the Pratzen once the Allied columns had moved south, around 8 to 8:30 in the morning in the sources, and control of the centre split the Allied army. The Leadership lesson on the coup d’œil tests the claim that fast judgement can be trusted when long preparation meets a setting whose signals have stayed the same, and that when the setting changes the feeling of certainty outlives the reliability.",
            lesson: {
              href: "/leadership/napoleon-bonaparte/intuition-is-stored-work",
              title: "The coup d’œil: intuition as stored work",
            },
          },
          {
            slug: "stand-at-auerstedt",
            before:
              "Ten months later the plan is wrong. Davout’s corps was sent north to cut the Prussian line of retreat while Napoleon attacked at Jena, and on the road it has met a much larger force. The corps is alone; Bernadotte has been summoned, but Davout cannot count on him. He knows that the Prussian army has no divisional system and slow supply trains.",
            after:
              "Davout stood at Hassenhausen for six hours. Brunswick attacked piecemeal and was mortally wounded, Davout brought up his artillery and counter-attacked, and by about four in the afternoon the main Prussian army had disintegrated; Bernadotte did not intervene. Dunn-Pattison credits Davout’s reconnaissance the night before, when he saw that Hassenhausen was the key, and records that Napoleon’s bulletins glossed over Davout’s part. The Marshals volume tests the claim that a subordinate left alone because his chief misread the situation is decided by his own preparation and judgement, and that the chief’s account may then share out credit and blame to suit himself.",
            lesson: {
              href: "/leadership/napoleons-marshals/alone-at-auerstedt",
              title: "Alone at Auerstedt",
            },
          },
        ],
        response: {
          prompt:
            "At Austerlitz the decision completed a plan; at Auerstedt it repaired one. What had been prepared before the morning in each case, what did the commander still have to judge on the day, and who took the credit?",
          guidance:
            "Write a paragraph or two, about 150 to 300 words. Separate what was prepared beforehand, such as ground, dispositions, reconnaissance or knowledge of the enemy, from what had to be judged on the morning. Say whose work each decision rested on, and who records the credit.",
          model: [
            "At Austerlitz the preparation was Napoleon’s plan: the plateau left to the Allies, an attack expected in the south, and Soult’s corps hidden below the heights. What remained to judge on the morning was timing, how much of the Allied army had left the plateau and whether the south could hold, and he struck once the columns had moved south, around 8 to 8:30 in the sources.",
            "At Auerstedt the plan had failed: the Prussian main army was not at Jena but in Davout’s path. What had been prepared was Davout’s own work. By Dunn-Pattison’s account he had reconnoitred the line of advance the night before and seen that Hassenhausen was the key, and he knew that the Prussian army had no divisional system and slow supply trains. What remained to judge was whether to stand without knowing the enemy’s strength or whether help would come. He stood for six hours, Bernadotte did not come, and Brunswick’s piecemeal attacks broke.",
            "Both decisions were quick, and both rested on work done before the day; the difference is whose work. The record differs too. Austerlitz entered the account as Napoleon’s plan, while Napoleon’s bulletins glossed over Davout’s part at Auerstedt, and the credit for Davout’s preparation comes from a biographer who admired him.",
          ],
          modelFrom: [
            {
              href: "/simulator/strike-the-plateau",
              title: "When to strike the plateau",
            },
            {
              href: "/simulator/stand-at-auerstedt",
              title: "One corps against an army",
            },
            {
              href: "/leadership/napoleons-marshals/alone-at-auerstedt",
              title: "Alone at Auerstedt",
            },
          ],
          criteria: [
            "You separated what was prepared before the morning from what had to be judged on the day.",
            "You used only what each commander could know at the time for his judgement.",
            "You said whose preparation each decision rested on.",
            "You noted who records the credit for each, and whether that record is impartial.",
            "You did not conclude that a quick decision was a good one because it worked.",
          ],
        },
      },
      {
        slug: "the-peninsula",
        title: "The Peninsula, from Wellington’s side, 1809–1812",
        objectives: [
          "Decide three times as Wellington in Spain and Portugal.",
          "Weigh what a refusal costs, and who pays for it.",
          "Say what made the wait at Salamanca different from the refusals before it.",
        ],
        paragraphs: [
          "The next three decisions are taken against Napoleon’s marshals, not by them. From 1809 Arthur Wellesley, later Wellington, commanded a British army based on Portugal, fighting beside Spanish and Portuguese allies he could not command. Twice in these exercises he refused what an ally asked of him, and once he called off an attack he had ordered.",
          "His reasons are unusually well recorded, because he explained himself in letters to his brother, to ministers and to the allies themselves; the Wellington volume reads them as letters written for people who could check them. The costs are recorded too, by the people who paid them.",
          "Decide each exercise before reading its debrief.",
        ],
        battleSlugs: [
          "talavera-1809",
          "bussaco-torres-vedras-1810",
          "salamanca-1812",
        ],
        diagram: [
          "His reasons",
          "What it cost",
          "Who paid",
          "What was settled in advance",
        ],
        questions: [],
        readings: [
          {
            href: "/battles/talavera-1809",
            title: "Talavera",
            lookFor:
              "The state of the army after the battle, and its relations with Cuesta’s Spanish army.",
          },
          {
            href: "/battles/bussaco-torres-vedras-1810",
            title: "Bussaco and Torres Vedras",
            lookFor:
              "How the Lines of Torres Vedras shaped the campaign of 1810.",
          },
          {
            href: "/battles/salamanca-1812",
            title: "Salamanca",
            lookFor:
              "What Marmont did on the afternoon of 22 July, and how quickly the attack followed.",
          },
          {
            href: "/leadership/arthur-wellesley/the-only-army",
            title: "The only army: caution as arithmetic",
            lookFor:
              "The claim that preserving what cannot be replaced works only while those who depend on the leader can see its purpose.",
          },
        ],
        decisions: [
          {
            slug: "stay-with-cuesta",
            before:
              "Four weeks after the victory at Talavera, Wellesley’s army has fallen back across the Tagus. It has been almost starving since early August, the wounded who could not be moved were left at Talavera, and his government has only permitted him to operate in Spain, never ordered it. His brother asks whether he will help the Spanish hold the line of the Guadiana.",
            after:
              "Weighing, in his words, objects, means and risks, Wellesley told his brother that he ought to avoid any further co-operation with the Spanish armies. He withdrew to Portugal, where the Lines of Torres Vedras were begun that autumn, and the Spanish army was left to hold the Guadiana without him. The Wellington volume’s lesson on allies tests the claim that cooperation with allies one cannot command depends less on promises than on what each side can see the other doing.",
            lesson: {
              href: "/leadership/arthur-wellesley/allies-he-could-not-command",
              title: "Allies he could not command: coalition without authority",
            },
          },
          {
            slug: "relieve-ciudad-rodrigo",
            before:
              "Ten months later, in June 1810, a Spanish governor besieged at Ciudad Rodrigo, a few miles from Wellington’s outposts, hopes for his help. To raise the siege Wellington must leave the mountains for the plains, where the French are stronger in cavalry, with an army of which nearly half is newly formed and never tested under fire, and his instructions forbid any unnecessary risk.",
            after:
              "Wellington refused to risk a general action in the plains; he had already warned the governor, Herrasti, that relief might be impossible. Ciudad Rodrigo fell on 10 July. Herrasti spoke bitterly of the absence of any attempt to relieve him, a Spanish divisional commander nearby marched off in anger, within weeks the people of Castile had stopped sending Wellington intelligence, and Masséna’s proclamation to the Portuguese used the fall of the town against him. The Wellington volume’s lesson on the only army tests the claim that preserving what cannot be replaced can be decisive, but only while it serves a purpose beyond survival that those who depend on the leader can see.",
            lesson: {
              href: "/leadership/arthur-wellesley/the-only-army",
              title: "The only army: caution as arithmetic",
            },
          },
          {
            slug: "attack-at-noon",
            before:
              "Two years later, south of Salamanca, Wellington’s army has marched beside Marmont’s for days without a battle. He has decided that if he cannot attack today he will march for Ciudad Rodrigo, because French cavalry reinforcements are a day or two away; a plan of retreat is drafted and the baggage is moving off, watched by the people of Salamanca. He has just ordered an attack, and Beresford urges him to call it off.",
            after:
              "Wellington called off the noon attack, kept the army hidden and the retreat ready, and waited. In the afternoon Marmont extended his left to threaten the road to Portugal, which Wellington wrote gave him the opportunity of attacking for which he had long been anxious, and the battle was won that evening. The lesson on the afternoon at Salamanca tests the claim that an opponent who trusts a cautious leader’s reputation may offer an opening, but that the strike pays only if the leader has already decided what to do if the opening never comes.",
            lesson: {
              href: "/leadership/arthur-wellesley/the-afternoon-at-salamanca",
              title: "The afternoon at Salamanca: striking when the enemy errs",
            },
          },
        ],
        response: {
          prompt:
            "Twice Wellington refused what an ally asked, and once he waited after ordering an attack. What did each refusal cost, and who paid? What made the wait at Salamanca different?",
          guidance:
            "Write a paragraph or two, about 150 to 300 words. Give his reasons from what he knew, including his instructions and the state of his army. Name the costs the record shows and who bore them. Say what he had settled in advance at Salamanca.",
          model: [
            "After Talavera Wellesley’s reasons were his army’s: it had been almost starving for weeks, the wounded who could not be moved had been left behind, and his government had permitted operations in Spain without ordering them. He refused further co-operation and withdrew to Portugal, where the Lines of Torres Vedras were begun. The cost fell first on the Spanish army, left to hold the Guadiana without him.",
            "Before Ciudad Rodrigo the reasons were the ground and the instructions: the plains, the French cavalry, an army nearly half untested, and orders against unnecessary risk. He had warned the governor that relief might be impossible. The cost is unusually well recorded: the town fell, its governor spoke bitterly of being abandoned, a Spanish commander marched off in anger, the people of Castile stopped sending intelligence, and Masséna used the fall in his proclamation to the Portuguese. The refusal preserved the army, and cost Wellington the trust of people he depended on, the condition the lesson on the only army names: a purpose they could not see.",
            "Salamanca was a wait, not a refusal, and its alternative was settled in advance: if he could not attack that day he would march for Ciudad Rodrigo, and the plan of retreat was already drafted while the army stayed hidden and close. When Marmont extended his left, the opening came and was taken. The wait paid because a decision had already been made about what to do if it did not, which is the claim the lesson on the afternoon at Salamanca tests; the outcome there does not show that the earlier refusals were right or wrong.",
          ],
          modelFrom: [
            {
              href: "/simulator/stay-with-cuesta",
              title: "Stay in Spain, or go back to Portugal?",
            },
            {
              href: "/simulator/relieve-ciudad-rodrigo",
              title: "Relieve Ciudad Rodrigo?",
            },
            {
              href: "/simulator/attack-at-noon",
              title: "Attack at noon, or wait?",
            },
            {
              href: "/leadership/arthur-wellesley/the-only-army",
              title: "The only army",
            },
          ],
          criteria: [
            "You gave Wellington’s reasons from what he knew, including his instructions and his army’s state.",
            "You named the costs the record shows for each refusal, and who bore them.",
            "You asked whether the people affected could see a purpose in the refusal.",
            "You said what Wellington had settled in advance at Salamanca, and why that mattered.",
            "You kept the outcome at Salamanca from deciding your judgement of the earlier refusals.",
          ],
        },
      },
      {
        slug: "russia",
        title: "Russia, 1812",
        objectives: [
          "Decide three times as Napoleon in Russia, in date order.",
          "Name what he still expected at each point, and what he already knew that told against it.",
          "Argue for or against a turning point using only what was known at the time.",
        ],
        paragraphs: [
          "In 1812 Napoleon invaded Russia expecting the campaign to be over within thirty days. The three exercises in this lesson come from August, September and October: in the ruins of Smolensk, on the field of Borodino, and outside Maloyaroslavets on the way home. Each puts him at a point where he could go on or turn.",
          "Long marches and supply failures, more than combat, wore his army down, above all its horses, and before the war Alexander had said that he would not accept a dictated peace. Those facts were known at Smolensk. The exercises ask what a commander does with facts that tell against his plan while the plan can still seem to be working.",
          "Decide each exercise before reading its debrief, and judge each decision by what was known at the time, not by the retreat that followed.",
        ],
        battleSlugs: ["smolensk-1812", "borodino", "maloyaroslavets"],
        diagram: [
          "What he expected",
          "What he knew",
          "Go on or turn",
          "Known then, or known later",
        ],
        questions: [],
        readings: [
          {
            href: "/battles/smolensk-1812",
            title: "Smolensk",
            lookFor:
              "How the Russian army escaped across the Dnieper, and what state the French army was in.",
          },
          {
            href: "/battles/borodino",
            title: "Borodino",
            lookFor:
              "Why the battle ended without a decision, and what Kutuzov did afterwards.",
          },
          {
            href: "/battles/maloyaroslavets",
            title: "Maloyaroslavets",
            lookFor:
              "Which road the army took home after the fighting, and through what country.",
          },
          {
            href: "/leadership/napoleon-bonaparte/knowing-when-to-stop",
            title: "Knowing when to stop: Acre and Moscow",
            lookFor:
              "The claim that cutting losses is hardest when the leader’s standing is tied to the commitment.",
          },
        ],
        decisions: [
          {
            slug: "stop-at-smolensk",
            before:
              "August 1812. The army has taken Smolensk, but the Russian army has escaped again across the Dnieper. At Vitebsk Napoleon spoke of digging in, resting the troops and raising Poland before choosing between Moscow and St Petersburg. He does not know whether the Russians will stand before Moscow or go on trading ground for time.",
            after:
              "Napoleon left Smolensk on 25 August and continued east. Barclay was replaced by Kutuzov, who fought at Borodino on 7 September. The Leadership lesson on knowing when to stop tests the claim that cutting losses is hardest when the leader’s standing is tied to the commitment and no one can release him from it.",
            lesson: {
              href: "/leadership/napoleon-bonaparte/knowing-when-to-stop",
              title: "Knowing when to stop: Acre and Moscow",
            },
          },
          {
            slug: "commit-the-guard",
            before:
              "Three weeks later the battle he marched for has come. At Borodino his troops have attacked the Russian fortifications head-on since dawn, the central redoubt has been taken and lost again, and the Russian line has not broken. Murat, Davout and Ney want the Guard committed; Berthier, Duroc and Bessières are against it. He cannot be sure how the battle stands, or whether Kutuzov has reserves left.",
            after:
              "Napoleon refused to commit the Guard. By afternoon both armies were exhausted; Kutuzov, who had committed every available man, withdrew in the night with his army badly mauled but intact, and on 13 September decided to give up Moscow to save it. The Russians refused to come to terms. The lesson on the last reserve tests the claim that how a leader spends a last reserve shows how he weighs future options against present losses.",
            lesson: {
              href: "/leadership/napoleon-bonaparte/the-last-reserve",
              title: "The last reserve",
            },
          },
          {
            slug: "which-road-home",
            before:
              "In October the army left Moscow in a long column slowed by poorly clad men, weak horses and wagons of loot, meaning to reach Smolensk by way of Kaluga, through country untouched by the war. At Maloyaroslavets Kutuzov’s army stands across that road, and that morning Cossacks nearly captured Napoleon. Most of the marshals advise against another battle; Davout argues for the southern route, Murat for going back by Mozhaisk.",
            after:
              "On 26 October the army turned back towards the Mozhaisk road, the way it had come, through country already stripped bare; Ganière presents the decision as the start of the disaster. The Leadership lesson on speed tests the claim that whatever speed buys is paid for by the people who march.",
            lesson: {
              href: "/leadership/napoleon-bonaparte/tempo-and-the-decisive-point",
              title: "Speed, and what it is spent on",
            },
          },
        ],
        response: {
          prompt:
            "At Smolensk, Borodino and Maloyaroslavets, what did Napoleon still expect, what did he already know that told against it, and was there a point at which the facts then known, not the later disaster, should have changed his course?",
          guidance:
            "Write a paragraph or two, about 150 to 300 words. For each decision, name what he expected and what he knew. Use only facts available at the time to argue for or against a turning point; the retreat can show the cost, but not what he should have known.",
          model: [
            "At Smolensk Napoleon expected the decisive battle that would end a campaign he had meant to finish in thirty days. He already knew that long marches and supply failures had worn the army down, above all its horses, and that Alexander had said before the war that he would not accept a dictated peace; at Vitebsk he had himself spoken of digging in. He went on. At Borodino he still needed a victory that might bring Alexander to terms, knew the army was worn and far from its bases, and kept the Guard back; Kutuzov withdrew with his army intact and gave up Moscow, and the Russians refused terms. Outside Maloyaroslavets he expected to go home through untouched country by Kaluga, knew the column was slow and its horses weak, and turned back the way the army had come, through country already stripped bare.",
            "The strongest case for a turning point from facts then known is Smolensk. Everything that later decided the campaign, the army’s wear, the state of its horses and Alexander’s stated refusal of a dictated peace, was already known there, while the decisive battle was still only expected. The case against is real too: whether the Russians would fight before Moscow could not be known, and they did, at Borodino. A commander who stopped at Smolensk would have given up the chance of the battle he believed could end the war.",
            "The lesson on knowing when to stop explains why that choice was hard rather than simply mistaken: cutting losses is hardest when the leader’s standing is tied to the commitment and no one can release him from it. The retreat shows what going on cost; it does not show what Napoleon should have known in August.",
          ],
          modelFrom: [
            { href: "/simulator/stop-at-smolensk", title: "Stop at Smolensk?" },
            { href: "/simulator/commit-the-guard", title: "Commit the Guard?" },
            { href: "/simulator/which-road-home", title: "Which road home?" },
            {
              href: "/leadership/napoleon-bonaparte/knowing-when-to-stop",
              title: "Knowing when to stop",
            },
          ],
          criteria: [
            "For each decision you named what Napoleon expected and what he already knew.",
            "You argued for or against a turning point using only facts available at the time.",
            "You used the retreat to show what the decisions cost, not what he should have known.",
            "You gave the strongest case for going on, not only the case against.",
            "You considered why stopping was hard for him, not only whether it was wise.",
          ],
        },
      },
      {
        slug: "from-the-katzbach-to-waterloo",
        title: "From the Katzbach to Waterloo, 1813–1815",
        objectives: [
          "Decide as Macdonald, Napoleon, Wellington and Grouchy at the end of the empire.",
          "Compare a marshal who departed from his instructions with one who kept to the letter of his orders.",
          "Judge each verdict on them by the orders they had and what they knew, not by the outcome.",
        ],
        paragraphs: [
          "The last four decisions come from the end of the empire. Two are taken by marshals commanding wings of the army away from Napoleon: Macdonald at the Katzbach in August 1813, and Grouchy on the road to Wavre on 18 June 1815. One is taken by Napoleon himself, at Leipzig in October 1813, with a single bridge behind his army; one by Wellington, on the ridge at Waterloo.",
          "Macdonald and Grouchy faced the same problem from opposite sides. Each had the emperor’s instructions, and each met a situation the instructions did not fit. One departed from their defensive role, the other kept to their letter, and each was blamed for what he chose.",
          "Decide each exercise before reading its debrief.",
        ],
        battleSlugs: ["katzbach", "leipzig", "waterloo"],
        diagram: [
          "What the orders asked",
          "What he knew",
          "What he chose",
          "Who judged him",
        ],
        questions: [],
        readings: [
          {
            href: "/battles/katzbach",
            title: "The Katzbach",
            lookFor:
              "How Macdonald’s columns met Blücher’s advance in the rain, and what the floods did.",
          },
          {
            href: "/battles/leipzig",
            title: "Leipzig (Battle of the Nations)",
            lookFor:
              "How the Allied armies came together, and how the retreat over the Elster ended.",
          },
          {
            href: "/battles/waterloo",
            title: "Waterloo",
            lookFor:
              "How the Prussians came into the battle, and the debate over Grouchy’s movements.",
          },
          {
            href: "/leadership/napoleons-marshals/the-autumn-of-1813",
            title: "The autumn of 1813: three marshals alone",
            lookFor:
              "Why a marshal who had led a corps well could fail when given several corps.",
          },
          {
            href: "/leadership/napoleons-marshals/how-to-read-the-marshals",
            title: "Whose record? Reading the marshals",
            lookFor:
              "Napoleon’s verdict on Grouchy at St Helena and what it leaves out, and Macdonald’s own account of the Katzbach.",
          },
        ],
        decisions: [
          {
            slug: "macdonald-on-the-katzbach",
            before:
              "Napoleon has left for Dresden and given Macdonald the Army of the Bober, three infantry corps and Sebastiani’s cavalry, facing Blücher. His instructions are to hold Blücher in check, push him beyond Jauer and take post on the Bober, acting defensively until the enemy attacks and then uniting his troops to strike. Souham’s corps is behind, a Russian force has appeared on his right, and it has been raining.",
            after:
              "Macdonald advanced on widely separated routes and detached two divisions far to his right against the Russians. Blücher, also advancing, met him in the rain: the French climbed the plateau a battalion at a time, guns sank in the mud, they were driven down into the flooded river, and Puthod’s division, cut off by the floods, surrendered. Macdonald’s Recollections blame subordinates who did not carry out his orders; Petre, finding Napoleon’s instructions clear, puts the blame on Macdonald, who should first have taken post on the Bober and waited. The Marshals volume tests the claim that a commander who has led a corps well may fail with several corps and no staff to match, because commanding an army is a different task, not a larger one.",
            lesson: {
              href: "/leadership/napoleons-marshals/the-autumn-of-1813",
              title: "The autumn of 1813: three marshals alone",
            },
          },
          {
            slug: "one-bridge-out",
            before:
              "Two months later Napoleon himself is cornered. After nine hours of assaults his army has been pushed back into the suburbs of Leipzig, two Saxon divisions and the Württemberg cavalry have changed sides, ammunition is running short, and the road west crosses the Elster by a single bridge.",
            after:
              "Napoleon began the retreat over the Elster bridge at two in the morning on 19 October. At one in the afternoon a corporal blew it up while it was still crowded with French troops, trapping the rearguard and the wounded in Leipzig; Poniatowski died trying to cross the river on horseback. The sources disagree over whether the bridge was under fire at the time. The lesson on Napoleon’s personal staff tests the claim that a headquarters built to serve one mind extends that mind’s reach and leaves little that can think without it.",
            lesson: {
              href: "/leadership/napoleon-bonaparte/a-headquarters-built-for-one-mind",
              title: "What a personal staff could and could not do",
            },
          },
          {
            slug: "hold-the-ridge",
            before:
              "Waterloo, 18 June 1815, from the allied side. Wellington holds a ridge with strongpoints; Prussian support is expected but its timing is uncertain, and he cannot know which French attack will prove decisive.",
            after:
              "Wellington held the position while the Prussians approached and entered the battle, and the allied advance followed the failure of the final French attacks. The Wellington volume’s lesson on ground chosen in advance tests the claim that preparing ground before the opponent arrives can decide the contest, but only if the opponent chooses to fight there.",
            lesson: {
              href: "/leadership/arthur-wellesley/ground-chosen-in-advance",
              title: "Ground chosen in advance: preparation as command",
            },
          },
          {
            slug: "grouchy-on-18-june",
            before:
              "The same morning, east of the field. Grouchy, made marshal only in April and given his first large command two days before, was sent by written orders of the 17th to find out whether Blücher meant to join Wellington, and is nearing Wavre in touch with Prussians. About eleven he hears a cannonade to the west, and Gérard urges him to march to the sound of the guns.",
            after:
              "By Dunn-Pattison’s account Grouchy refused: he had what he took for distinct orders, he was in touch with the Prussians, and he dared not march across the front of what he was coming to believe was their whole army. Napoleon’s order of one o’clock, sending him west, reached him at five, too late. At St Helena Napoleon dictated that Grouchy should have been before Wavre at six in the morning; Dunn-Pattison lays the disaster on the emperor’s vague orders, and says that Grouchy kept too much to their letter and too little to their spirit. The lesson on the bottleneck tests the claim that an organisation trained to wait for one person’s decision fails where that person is absent.",
            lesson: {
              href: "/leadership/napoleon-bonaparte/the-bottleneck",
              title: "When everything depends on one mind",
            },
          },
        ],
        response: {
          prompt:
            "Macdonald departed from the defensive role his instructions set; Grouchy kept to the letter of his orders. Each was blamed. What did each know when he decided, what did his orders actually ask, and how fair is each verdict?",
          guidance:
            "Write a paragraph or two, about 150 to 300 words. State what each marshal’s orders asked. Separate what each knew when he decided from what the outcome revealed. Name the author of each verdict and that author’s stake, and compare the verdict with the orders rather than with the outcome.",
          model: [
            "Macdonald’s instructions were to hold Blücher in check, push him beyond Jauer and take post on the Bober, acting defensively until the enemy attacked and then uniting to strike. He advanced instead on widely separated routes and detached two divisions to his right. He could not know that Blücher had decided to attack the same day, that the rain would keep the infantry from firing and turn the streams into torrents, or when Souham would come up. His Recollections blame his subordinates; Petre, reading the instructions as clear, blames him for not taking post on the Bober and waiting. That verdict compares his conduct with his orders, and on that test it holds.",
            "Grouchy’s written orders, given only at half past eleven on the 17th, sent him to find out whether Blücher meant to join Wellington. He knew part of the Prussians had fallen back on Wavre and was in touch with them; he could not know that most of their army was already marching west, or that an order would come at one o’clock and reach him only at five. He kept to his orders. Napoleon’s verdict at St Helena, that he should have been before Wavre at six in the morning, comes from the man who wrote the orders and, as the Marshals volume notes, mentions none of the orders he and his staff sent. Dunn-Pattison’s verdict divides the fault: vague orders, and a marshal who kept too much to their letter and too little to their spirit.",
            "So one marshal was blamed for leaving instructions that a historian reads as clear, and the other for keeping orders that a biographer reads as vague, and the severest verdict on him came from their author. Both were judged by people who knew the outcome; the fairer verdicts are the ones that start from what the orders said.",
          ],
          modelFrom: [
            {
              href: "/simulator/macdonald-on-the-katzbach",
              title: "Advance on Blücher, or take post on the Bober?",
            },
            {
              href: "/simulator/grouchy-on-18-june",
              title: "March to the guns, or keep to your orders?",
            },
            {
              href: "/leadership/napoleons-marshals/how-to-read-the-marshals",
              title: "Whose record? Reading the marshals",
            },
          ],
          criteria: [
            "You stated what each marshal’s orders actually asked of him.",
            "You separated what each knew when he decided from what the outcome revealed.",
            "You named the author of each verdict and that author’s stake, including Napoleon’s.",
            "You compared each verdict with the orders, not only with the outcome.",
            "You reached a judgement on each that a reader could check against the record.",
          ],
        },
      },
    ],
  },
  {
    slug: "rome-in-ten-decisions",
    title: "Ten Decisions: Rome, 217 BCE – 9 CE",
    level: "Advanced",
    description:
      "The ten decision exercises of the Rome collection in date order, from Hannibal after Trasimene to Varus in the Teutoburg Forest, taken by Romans and by their enemies. Each lesson asks what its decisions have in common, judged by what the commanders knew at the time.",
    lessons: [
      {
        slug: "hannibal-in-italy",
        title: "Hannibal in Italy, 217–216 BCE",
        objectives: [
          "Decide as Hannibal after Trasimene and as Rome’s leaders after Cannae.",
          "Ask what each side counted on that the other could not see.",
          "Separate the decision from the war’s later outcome.",
        ],
        paragraphs: [
          "This path takes the ten decision exercises of the Rome collection in date order, in the format of Fourteen Decisions: each exercise between a bridge and a debrief, and a written question at the end of each lesson. The decisions are taken by Romans and by their enemies.",
          "The first two come from the first years of Hannibal’s invasion of Italy. In 217 BCE, days after destroying a consul’s army at Lake Trasimene, Hannibal had to decide whether to march on Rome. A year later, after Cannae, it was Rome that had to decide whether to go on with a war against an army that kept beating it.",
          "Decide each exercise before reading its debrief.",
        ],
        battleSlugs: ["lake-trasimene", "cannae"],
        diagram: [
          "What he knew",
          "What he counted on",
          "What he could not know",
          "Known later",
        ],
        questions: [],
        readings: [
          {
            href: "/battles/lake-trasimene",
            title: "Lake Trasimene",
            lookFor:
              "How Flaminius’s army was caught on the march beside the lake.",
          },
          {
            href: "/battles/cannae",
            title: "Cannae",
            lookFor: "How the Roman army was enveloped, and who commanded it.",
          },
          {
            href: "/leadership/hannibal-barca/the-allies-who-stayed",
            title: "The allies who stayed: breaking a confederacy",
            lookFor:
              "The claim that a strategy aimed at an enemy’s allies works only if they see more to gain than to fear.",
          },
          {
            href: "/leadership/hannibal-barca/the-delayer",
            title: "The Delayer: refusing battle against a better general",
            lookFor:
              "The claim that refusing battle works only while the state can bear the cost of delay.",
          },
        ],
        decisions: [
          {
            slug: "after-trasimene",
            before:
              "Hannibal has destroyed Flaminius’s army at Lake Trasimene, and no Roman field army stands between him and the city. But he has no siege engines and Rome is walled, his men and horses are worn out and many are sick, not one Italian city has come over to him, and he has not been able to send word to Carthage since he crossed the Alps.",
            after:
              "Polybius says Hannibal put aside, for the present, the idea of approaching Rome. He marched to the Adriatic, rested and rearmed his army in rich country, sent the news to Carthage by sea for the first time, and moved south into Apulia; Rome appointed Fabius dictator, who shadowed him without giving battle. The 1911 Britannica judges that without siege engines he could not hope to take the capital and chose instead to rouse the south; no Italian city went over to him until after Cannae. The lesson on Rome’s allies tests the claim that a strategy aimed at an enemy’s allies works only if they see more to gain from changing sides than to fear from the power they leave.",
            lesson: {
              href: "/leadership/hannibal-barca/the-allies-who-stayed",
              title: "The allies who stayed: breaking a confederacy",
            },
          },
          {
            slug: "after-cannae",
            before:
              "A year later the reports from Cannae reach Rome: catastrophic losses, against an army that has beaten Rome again and again. Rome still has its institutions, its allied communities and resources beyond the defeated army, but Hannibal’s victory puts grave pressure on the alliance, and no one can know which allies will stay.",
            after:
              "Rome continued the war, raised further forces and fought on in several theatres. The exercise warns that the later victory was not inevitable after Cannae. The lesson on the Delayer tests the claim that refusing battle against a stronger field commander can win a war, but only while the state can bear the cost of delay and the commander can bear the contempt of his own side.",
            lesson: {
              href: "/leadership/hannibal-barca/the-delayer",
              title: "The Delayer: refusing battle against a better general",
            },
          },
        ],
        response: {
          prompt:
            "After Trasimene Hannibal did not march on Rome; after Cannae Rome did not seek terms. What did each side count on that the other could not see?",
          guidance:
            "Write a paragraph or two, about 150 to 300 words. Give each decision’s reasons from what was known at the time. Say what each side was counting on, and whether the other side could know it. Use the war’s outcome only to show what the choices cost.",
          model: [
            "Hannibal’s reasons are in what he lacked: siege engines, a rested army, a single Italian city on his side, and any word from Carthage. He turned to the Adriatic, rested and rearmed, reached Carthage by sea and moved south, counting on Rome’s allies to change sides once they saw that Rome could not defend their land; that was what he could not know, and no Italian city went over to him until after Cannae.",
            "Rome after Cannae counted on what it still had: its institutions, its allied communities and resources beyond the army it had lost. It went on, raised new forces and fought in several theatres, and Fabius had already shown, after Trasimene, how to shadow Hannibal without giving battle. What Rome could not know was which allies would stay.",
            "Both decisions turned on the same thing, the loyalty of Rome’s allies, seen from opposite sides. Hannibal’s strategy needed them to see more to gain than to fear; Rome’s needed the state to bear the cost of delay. The outcome does not show that either side was bound to be right: the exercise itself warns that the later victory was not inevitable after Cannae.",
          ],
          modelFrom: [
            {
              href: "/simulator/after-trasimene",
              title: "March on Rome, or turn away?",
            },
            {
              href: "/simulator/after-cannae",
              title: "After the encirclement",
            },
            {
              href: "/leadership/hannibal-barca/the-allies-who-stayed",
              title: "The allies who stayed",
            },
            {
              href: "/leadership/hannibal-barca/the-delayer",
              title: "The Delayer",
            },
          ],
          criteria: [
            "You gave each side’s reasons from what was known at the time.",
            "You named what each side was counting on.",
            "You said what each side could not know about the other.",
            "You connected both decisions to the loyalty of Rome’s allies.",
            "You did not treat Rome’s later victory as proof that its choice was bound to succeed.",
          ],
        },
      },
      {
        slug: "turning-the-war",
        title: "Turning the war, 207–205 BCE",
        objectives: [
          "Decide as Nero before the Metaurus and as Scipio in 205.",
          "Compare how each handled the authority he served.",
          "Ask how Rome judged each, and on what.",
        ],
        paragraphs: [
          "The next two decisions come from the years in which the war turned. In 207 BCE Hasdrubal crossed the Alps with a second Carthaginian army to join his brother, and the consul Gaius Claudius Nero, facing Hannibal in the south, intercepted his despatches. In 205 Scipio, elected consul after driving Carthage out of Spain, wanted to carry the war to Africa against the leaders of the senate.",
          "Each was a Roman commander deciding how far to go beyond what his government had given him: Nero beyond his province, Scipio beyond what the senate would grant. Each was judged by results.",
          "Decide each exercise before reading its debrief.",
        ],
        battleSlugs: ["metaurus", "zama"],
        diagram: [
          "What his orders allowed",
          "What he risked",
          "How he handled Rome",
          "How Rome judged him",
        ],
        questions: [],
        readings: [
          {
            href: "/battles/metaurus",
            title: "The Metaurus",
            lookFor: "How Nero’s march joined Livius against Hasdrubal.",
          },
          {
            href: "/battles/zama",
            title: "Zama",
            lookFor:
              "How the elephants were met, and the part the cavalry played.",
          },
          {
            href: "/leadership/hannibal-barca/taking-the-war-to-africa",
            title: "Taking the war to Africa: persuading the state",
            lookFor:
              "The claim that a commander can win the argument with his government by results only if he stays within the authority it gives him.",
          },
          {
            href: "/leadership/hannibal-barca/the-ledger",
            title: "The ledger: why did the better tactician lose?",
            lookFor:
              "The claim that the winner of the great battles can lose to a system, a rival and a record at once.",
          },
        ],
        decisions: [
          {
            slug: "nero-before-the-metaurus",
            before:
              "Nero’s foragers have caught Hasdrubal’s messengers, and the despatches say the brothers are to meet in Umbria; Hannibal has not received them. The rule that each consul keeps to the province, army and enemy the senate gave him would leave Nero watching Hannibal while his colleague Livius faces Hasdrubal alone.",
            after:
              "Livy says Nero sent the despatches to the senate with advice, had food and carts made ready on his route, gave out that he was marching on a town in Lucania, and took a picked force north by night, leaving his camp in place; he joined Livius in secret. Rome, Livy says, could not decide whether to praise or condemn him and waited for the result. Hasdrubal’s army was destroyed on the Metaurus, and Hannibal withdrew into Bruttium. The ledger of the Hannibal and Scipio volume tests the claim that the winner of the great battles can prove to have lost to a system, a rival and a record at once.",
            lesson: {
              href: "/leadership/hannibal-barca/the-ledger",
              title: "The ledger: why did the better tactician lose?",
            },
          },
          {
            slug: "africa-in-205",
            before:
              "Two years later Scipio, consul after his victories in Spain, wants Africa as his province while Hannibal is still in Bruttium. Fabius has challenged him in the senate to say whether he will abide by its decision, and the tribunes have ruled that if he submits the question to the senate its decision will bind him.",
            after:
              "Livy says Scipio asked for a day to consult his colleague and then submitted to the senate, which gave him Sicily with leave to cross to Africa if he thought it in the state’s interest. Refused a levy, he enlisted volunteers and accepted supplies from the towns of Etruria and other allies. He landed in 204, burned the Carthaginian and Numidian camps in 203, and Carthage recalled Hannibal, whom he beat at Zama in 202. The lesson on taking the war to Africa tests the claim that a commander can win the argument with his government by results, but only if he stays within the authority it gives him and answers for what his subordinates do under it.",
            lesson: {
              href: "/leadership/hannibal-barca/taking-the-war-to-africa",
              title: "Taking the war to Africa: persuading the state",
            },
          },
        ],
        response: {
          prompt:
            "Nero went beyond his province without leave; Scipio stayed within the terms the senate set. How did each handle the authority he served, and on what did Rome judge him?",
          guidance:
            "Write a paragraph or two, about 150 to 300 words. Say what each commander’s authority allowed, what he did beyond or within it, and how he kept the government informed or on his side. Then say what Rome judged him by.",
          model: [
            "Nero’s authority was his province: the rule that each consul keeps to the province, army and enemy the senate gave him. He went beyond it, but not blindly. He sent the captured despatches to the senate with advice, prepared his route, deceived Hannibal with a false march into Lucania, and joined Livius in secret, leaving his camp in place. Rome, by Livy’s account, could not decide whether to praise or condemn him and waited for the result.",
            "Scipio’s authority was the senate’s decision. Challenged by Fabius and bound by the tribunes’ ruling, he asked for a day, submitted, and accepted Sicily with leave to cross, rather than take the question to the people; refused a levy, he raised volunteers and supplies from the allies. He stayed within what he was given and won the argument by results, which is what the lesson on taking the war to Africa says such a commander can do.",
            "Both were judged by results: Nero openly, since Rome waited for the outcome before deciding what he deserved, and Scipio in the end, when the landing in Africa brought Hannibal home to be beaten. The difference is that Nero acted first and was judged afterwards, while Scipio was judged before he acted and accepted the judgement.",
          ],
          modelFrom: [
            {
              href: "/simulator/nero-before-the-metaurus",
              title: "Hold your front, or march to your colleague?",
            },
            {
              href: "/simulator/africa-in-205",
              title: "Carry the war to Africa, or finish Hannibal in Italy?",
            },
            {
              href: "/leadership/hannibal-barca/taking-the-war-to-africa",
              title: "Taking the war to Africa",
            },
          ],
          criteria: [
            "You said what each commander’s authority allowed.",
            "You said what each did beyond or within it, and how he kept the government informed or on side.",
            "You named what Rome judged each by.",
            "You noticed whether each was judged before or after he acted.",
            "You did not treat the success of either as proof that the risk was small.",
          ],
        },
      },
      {
        slug: "gaul-52-bce",
        title: "Gaul, 52 BCE",
        objectives: [
          "Decide twice as Caesar in the great revolt of 52 BCE.",
          "Compare a limited stroke that slipped out of control with a decision to stay and fortify.",
          "Ask how much of what we know comes from Caesar alone.",
        ],
        paragraphs: [
          "In 52 BCE much of Gaul rose against Caesar under Vercingetorix. The next two decisions come from that year: before Gergovia, the hill town of the Arverni, with his Aeduan allies rising behind him, and at Alesia, with Vercingetorix shut in the town and a relief army gathering across Gaul.",
          "Both decisions are known mainly from Caesar’s own Commentaries, written for readers in Rome who would judge him. That is part of the exercise: what he reports he decided, and why, comes from the man who decided it.",
          "Decide each exercise before reading its debrief.",
        ],
        battleSlugs: ["gergovia", "alesia"],
        diagram: [
          "What he feared",
          "What he chose",
          "What slipped from control",
          "Whose account",
        ],
        questions: [],
        readings: [
          {
            href: "/battles/gergovia",
            title: "Gergovia",
            lookFor:
              "How the recall was missed below the town wall, and the Aeduan revolt behind Caesar.",
          },
          {
            href: "/battles/alesia",
            title: "Alesia",
            lookFor:
              "How Caesar’s lines faced both the town and the relief army.",
          },
          {
            href: "/leadership/julius-caesar/the-reverse-explained",
            title: "Defeat in his own words",
            lookFor:
              "The claim that a leader’s explanation of a defeat teaches less if it places the fault everywhere except his own plan.",
          },
          {
            href: "/leadership/julius-caesar/two-fronts",
            title: "Two fronts: engineering under pressure",
            lookFor:
              "The claim that fortifying against two enemies works only if the work can be finished in time and held everywhere.",
          },
        ],
        decisions: [
          {
            slug: "leave-gergovia",
            before:
              "Caesar has despaired of taking Gergovia by storm. His Aeduan allies are rising behind him, and he fears being surrounded by all the states of Gaul; he has begun to plan a withdrawal that will not look like flight. Deserters and scouts report that a hill the Gauls had crowded is now empty, because Vercingetorix has called every man to fortify a ridge on the far side of the town.",
            after:
              "Caesar tried a limited surprise. A legion hidden in the woods and muleteers riding like cavalry drew the Gauls to the far ridge, and he told his legates that it was a question of surprise, not of battle. The legions took three Gallic camps; he sounded the recall and halted the Tenth, but the legions beyond a valley did not hear it, pressed on to the town wall and were driven down with heavy loss. The next day he reprimanded the army, offered battle twice on level ground, and marched away. The lesson on defeat in his own words tests the claim that an explanation that restores an army’s confidence teaches less if it places the fault everywhere except in the leader’s own plan.",
            lesson: {
              href: "/leadership/julius-caesar/the-reverse-explained",
              title: "Defeat in his own words",
            },
          },
          {
            slug: "two-fronts-at-alesia",
            before:
              "Later that year Vercingetorix’s army is shut in Alesia, but his cavalry has escaped to raise a relief army across Gaul. The defenders’ food is limited; the relief army’s strength and timing are uncertain, and Caesar’s own figures for it are not reliable.",
            after:
              "Caesar built an inner line facing Alesia and an outer line facing the relief army, gathered supplies, and used reserves and cavalry to defeat the final combined assaults; Vercingetorix surrendered. The exercise adds that the account is Caesar’s own. The lesson on two fronts tests the claim that a besieger can hold such a position only if the work can be finished faster than the enemy can gather, and the lines can be held everywhere at once.",
            lesson: {
              href: "/leadership/julius-caesar/two-fronts",
              title: "Two fronts: engineering under pressure",
            },
          },
        ],
        response: {
          prompt:
            "At Gergovia Caesar tried a limited stroke and lost control of it; at Alesia he stayed and fortified. What did each decision depend on, and how much of what we know comes from Caesar alone?",
          guidance:
            "Write a paragraph or two, about 150 to 300 words. Say what Caesar feared and what each decision depended on. Say what slipped out of his control at Gergovia, and what had to hold at Alesia. End with what the record is, and what that means for the lessons drawn from it.",
          model: [
            "Before Gergovia Caesar feared the revolt behind him more than the town in front, and wanted to leave without seeming to flee. The limited surprise depended on keeping the legions in hand once they were among the enemy’s camps, which he could not know he could do; the Tenth halted at the recall, but the legions beyond a valley did not hear it, and the stroke became the assault he had meant to avoid. The next day he reprimanded the army for not halting, offered battle and marched away.",
            "At Alesia the decision to stay depended on finishing two lines, one against the town and one against the relief army, before the relief came, and on holding both everywhere at once with reserves and cavalry. Both depended on things Caesar could not see: whether his men would obey the recall, when the relief army would come and how strong it was, for which his own figures are not reliable.",
            "Both decisions come to us mainly from Caesar. His account of Gergovia explains the defeat as his soldiers’ failure to halt, which the lesson on defeat in his own words treats as an explanation that restores confidence but places the fault outside his plan; and the exercise on Alesia states plainly that the account is Caesar’s own. A lesson drawn from either is only as sound as the reader’s ability to separate what he reports from what he argues.",
          ],
          modelFrom: [
            {
              href: "/simulator/leave-gergovia",
              title: "Leave Gergovia now, or strike first?",
            },
            {
              href: "/simulator/two-fronts-at-alesia",
              title: "Besieger and besieged",
            },
            {
              href: "/leadership/julius-caesar/the-reverse-explained",
              title: "Defeat in his own words",
            },
          ],
          criteria: [
            "You said what Caesar feared, and what each decision depended on.",
            "You named what slipped out of his control at Gergovia.",
            "You named what had to hold at Alesia, and what he could not see in advance.",
            "You said where the record of both decisions comes from.",
            "You separated what Caesar reports from what he argues about the defeat.",
          ],
        },
      },
      {
        slug: "civil-war",
        title: "Civil war, 49–48 BCE",
        objectives: [
          "Decide three times as Caesar against Pompey’s armies.",
          "Ask what Caesar knew of his enemy each time, and what his own soldiers expected of him.",
          "Compare Caesar’s account of Pharsalus with another.",
        ],
        paragraphs: [
          "In January 49 BCE Caesar crossed the Rubicon, and the war that followed was fought against Romans. The next three decisions come from its first two years: at Ilerda in Spain, against Pompey’s legates; after the defeat at Dyrrhachium on the Adriatic; and at Pharsalus in Thessaly, against Pompey himself.",
          "Twice Caesar refused the battle his own army wanted, and once he fought. In each case he had to read an enemy who knew him, and soldiers whose loyalty was to him rather than to the state.",
          "Decide each exercise before reading its debrief.",
        ],
        battleSlugs: ["ilerda", "dyrrhachium", "pharsalus"],
        diagram: [
          "What the enemy needed",
          "What his soldiers wanted",
          "What he chose",
          "Whose account",
        ],
        questions: [],
        readings: [
          {
            href: "/battles/ilerda",
            title: "Ilerda",
            lookFor:
              "How Afranius’s army was cut off from water on the road to the Ebro.",
          },
          {
            href: "/battles/dyrrhachium",
            title: "Dyrrhachium",
            lookFor: "How Pompey broke out through Caesar’s lines.",
          },
          {
            href: "/battles/pharsalus",
            title: "Pharsalus",
            lookFor:
              "Caesar’s fourth line against the cavalry, and how Dio tells the battle.",
          },
          {
            href: "/leadership/julius-caesar/clemency",
            title: "Clemency: mercy as policy",
            lookFor:
              "The claim that mercy wins only when the enemy believes it will be honoured.",
          },
          {
            href: "/leadership/julius-caesar/a-rival-who-knew-him",
            title: "A rival who knew him: Pompey",
            lookFor:
              "The claim that the advantage goes to the leader who can act on knowledge of his rival and change his own habits.",
          },
          {
            href: "/leadership/julius-caesar/how-to-read-caesar",
            title: "A commander who wrote his own war: how to read Caesar",
            lookFor:
              "Why Caesar’s own account must be read as a report and an argument at once.",
          },
        ],
        decisions: [
          {
            slug: "starve-them-out-at-ilerda",
            before:
              "A few months after the Rubicon, Caesar’s army stands across the road of the Pompeian army of Spain, which is halted on a hill without water, its ranks in disorder. His legates, centurions and tribunes beg him to attack while the enemy is shaken. The men on the other side are Roman citizens.",
            after:
              "Caesar refused battle. He had hoped, he writes, to finish without bloodshed by cutting the enemy off from food: why lose men even in a successful battle, and why kill fellow citizens? His soldiers said openly that if this chance was let slip they would not fight when he wished it. He closed every route to the Ebro and entrenched beside the enemy camp; the armies fraternised until Petreius had the Caesarians he could catch killed, but the Pompeians, cut off from water, asked for terms within days, and Caesar disbanded their army without forcing any man to swear allegiance to him. The lesson on clemency tests the claim that mercy to defeated enemies wins only when it is credible and the enemy believes it will be honoured.",
            lesson: {
              href: "/leadership/julius-caesar/clemency",
              title: "Clemency: mercy as policy",
            },
          },
          {
            slug: "after-dyrrhachium",
            before:
              "A year later, on the Adriatic, Pompey has broken out through an unfinished stretch of Caesar’s siege lines, and Caesar’s counter-attack has ended in panic. The army is ashamed and eager to repair the disgrace, and some officers want to stake everything on a battle; but Caesar does not trust troops who have just panicked, Pompey holds the sea, and Caesar’s men have lived for months on barley, meat and bread made from roots.",
            after:
              "Caesar abandoned the siege, told the army to set one reverse against many victories, disgraced some standard-bearers, and marched before dawn, outpacing Pompey’s pursuit. He marched inland to join Domitius, reasoning that if Pompey followed he would be drawn from the sea and made to fight on equal terms. Plutarch says Caesar spent the night after the defeat convinced he had shown bad generalship by posting himself by a sea his enemies controlled. The lesson on Pompey tests the claim that when two leaders know each other’s habits, the advantage goes to the one who can act on that knowledge and change his own, but only if his followers let him.",
            lesson: {
              href: "/leadership/julius-caesar/a-rival-who-knew-him",
              title: "A rival who knew him: Pompey",
            },
          },
          {
            slug: "pompeys-cavalry",
            before:
              "Weeks later, near Pharsalus, Pompey has at last offered battle. He has massed his cavalry, archers and slingers on his left under Labienus, opposite Caesar’s right, and his cavalry is stronger than Caesar’s. Caesar’s veteran legions stand in three lines.",
            after:
              "In Caesar’s account he took one cohort from each legion of his third line and formed a fourth line behind his right; when Pompey’s cavalry drove back his horse, the fourth line routed it and wheeled onto the Pompeian left from behind. Dio describes a long, even fight without a reserve. The lesson on how to read Caesar tests the claim that a lesson drawn from a commander’s own account is only as sound as the reader’s ability to separate what he reports from what he argues.",
            lesson: {
              href: "/leadership/julius-caesar/how-to-read-caesar",
              title: "A commander who wrote his own war: how to read Caesar",
            },
          },
        ],
        response: {
          prompt:
            "Twice Caesar refused the battle his army wanted, and once he fought. What did he know of his enemy each time, what did his soldiers expect of him, and how far can we check his account?",
          guidance:
            "Write a paragraph or two, about 150 to 300 words. For each decision, say what Caesar knew the enemy needed or intended, and what his own soldiers wanted. Then say where the record comes from, and whether another account survives to set beside it.",
          model: [
            "At Ilerda Caesar knew the enemy needed water and could not hold its hill for long, and that the men opposite were Roman citizens; his officers and soldiers wanted the battle, and his soldiers said openly that they would not fight when he wished if he let the chance slip. He refused, closed the routes, and the Pompeians asked for terms within days; he let their army go without forcing an oath, the kind of mercy that, by the claim of the lesson on clemency, works only when the enemy believes it.",
            "After Dyrrhachium he knew that Pompey held the sea and drew supplies from it, and he judged his own men, who had just panicked, unfit to fight; his officers wanted a battle at once. He refused again and marched inland, reasoning that Pompey, if he followed, would be drawn from the sea. Plutarch says he spent the night after the defeat convinced he had shown bad generalship by posting himself by a sea his enemies controlled. At Pharsalus he knew Pompey’s plan from his dispositions, the cavalry massed on his left, and answered it with a fourth line.",
            "Each time the decision rested on reading what the enemy needed or meant to do, and twice it meant disappointing his own soldiers. Most of what we know comes from Caesar’s own account, which gives his reasons for refusing battle at Ilerda in his own words. At Pharsalus a second account survives, and it differs: Dio describes a long, even fight without a reserve. A reader can say that Caesar’s account credits the fourth line, and that another tradition does not.",
          ],
          modelFrom: [
            {
              href: "/simulator/starve-them-out-at-ilerda",
              title: "Attack the Pompeians, or starve them out?",
            },
            {
              href: "/simulator/after-dyrrhachium",
              title: "Fight again, or leave the coast?",
            },
            {
              href: "/simulator/pompeys-cavalry",
              title: "Against the massed cavalry",
            },
            {
              href: "/leadership/julius-caesar/clemency",
              title: "Clemency: mercy as policy",
            },
          ],
          criteria: [
            "For each decision you said what Caesar knew the enemy needed or intended.",
            "You named what his own soldiers or officers wanted.",
            "You said what refusing battle cost him with his own army.",
            "You said where the record comes from, and whether another account survives.",
            "You kept Caesar’s own reasons for his decisions separate from what other sources say.",
          ],
        },
      },
      {
        slug: "the-teutoburg-forest",
        title: "The Teutoburg Forest, 9 CE, and the ten decisions",
        objectives: [
          "Decide as Varus, given a report and a warning that contradict each other.",
          "Compare how the commanders in this path tested what they were told.",
          "Name what a commander can do with a report he cannot verify.",
        ],
        paragraphs: [
          "The last decision of the path is Varus’s in 9 CE. Governing Germania between the Rhine and the Elbe for Augustus, he was told by Arminius, a Cheruscan noble with Roman equestrian rank and one of his trusted companions, of a rising among distant peoples; Segestes warned him that Arminius was plotting against him.",
          "Varus is the only commander in this path who had to choose between two reports from men he knew, and the only one destroyed by the choice. The written question looks back over all ten decisions: how did the commanders test what they were told?",
          "Decide the exercise before reading its debrief.",
        ],
        battleSlugs: ["teutoburg"],
        diagram: [
          "The report",
          "The warning",
          "How it was tested",
          "What the choice cost",
        ],
        questions: [],
        readings: [
          {
            href: "/battles/teutoburg",
            title: "Teutoburg",
            lookFor:
              "How Arminius’s ambush caught the column and its baggage at Kalkriese.",
          },
          {
            href: "/leadership/julius-caesar/gaul-divided",
            title: "Gaul divided: using an enemy’s divisions",
            lookFor:
              "The claim that playing an enemy’s factions against each other works until the enemy unites, and only while the allies made believe they gain more from the conqueror than from their own kin.",
          },
          {
            href: "/simulator/nero-before-the-metaurus",
            title: "Hold your front, or march to your colleague?",
            lookFor:
              "What Nero learned from the captured despatches, and how he could know it was true.",
          },
          {
            href: "/simulator/leave-gergovia",
            title: "Leave Gergovia now, or strike first?",
            lookFor:
              "What the deserters and scouts reported, and how Caesar could check it.",
          },
          {
            href: "/simulator/after-trasimene",
            title: "March on Rome, or turn away?",
            lookFor: "What Hannibal knew for certain about his own army.",
          },
        ],
        decisions: [
          {
            slug: "believe-the-report",
            before:
              "Varus’s troops have been dispersed among the communities, his army marches with a heavy train of wagons, animals and families, and his demands for tribute have been resented. Arminius reports a rising among distant peoples; Segestes warns that Arminius is plotting against him. He cannot know which is true, or what the country on the way to the reported rising holds.",
            after:
              "Varus refused to believe the warning and marched the army, with its baggage, towards the reported rising. The conspirators killed the Roman detachments in their communities and attacked the column on the march; at Kalkriese, between hill and bog, it could not form ranks and was cut in two. In Dio’s account, on the fourth day Varus killed himself, and the three legions were destroyed. The Caesar volume’s lesson on Gaul divided tests the claim that playing an enemy’s factions against each other works only so long as the allies a conqueror makes believe they gain more from him than from their own kin.",
            lesson: {
              href: "/leadership/julius-caesar/gaul-divided",
              title: "Gaul divided: using an enemy’s divisions",
            },
          },
        ],
        response: {
          prompt:
            "Varus had a report and a warning that contradicted each other. Looking back over the ten decisions in this path, how did the commanders test what they were told, and what could Varus have done with a report he could not verify?",
          guidance:
            "Write a paragraph or two, about 150 to 300 words. Choose two or three earlier decisions in which a commander acted on reports, despatches or scouts, and say how far he could check them. Then say what Varus’s options were, using the exercise’s own choices, without assuming he should have known the outcome.",
          model: [
            "Nero acted on the enemy’s own despatches, captured on their way to Hannibal: a document, not a report, and one Hannibal had not seen. Caesar before Gergovia acted on deserters and his own scouts, who reported that a hill was empty, and the report could be checked by looking. Hannibal after Trasimene knew his own weaknesses for certain, and decided on them rather than on what Rome might do. In each case the commander had something he could verify, or chose so that he did not depend on what he could not.",
            "Varus had neither. He had two reports from men he knew: a rising announced by Arminius, a trusted companion with Roman rank, and a warning from Segestes that Arminius was plotting. His army was dispersed and burdened with baggage, and his tribute had been resented, which gave the warning some weight. He believed the report and marched with the whole column, and the column was destroyed at Kalkriese.",
            "The exercise itself offers the alternatives a commander has with a report he cannot verify: hold the man who made it while it is tested and keep the army near its bases, or send a light force to look while the army returns to the Rhine. Both treat the report as something to test rather than to believe or reject. The outcome shows what believing cost; it does not show that Varus should have known which man was lying.",
          ],
          modelFrom: [
            {
              href: "/simulator/believe-the-report",
              title: "Believe the report?",
            },
            {
              href: "/simulator/nero-before-the-metaurus",
              title: "Hold your front, or march to your colleague?",
            },
            {
              href: "/simulator/leave-gergovia",
              title: "Leave Gergovia now, or strike first?",
            },
            {
              href: "/simulator/after-trasimene",
              title: "March on Rome, or turn away?",
            },
          ],
          criteria: [
            "You chose earlier decisions and said what each commander could verify.",
            "You said what Varus had to go on, and what gave the warning weight.",
            "You named what Varus could have done with a report he could not verify.",
            "You treated the report as something to test, not only to believe or reject.",
            "You did not assume Varus should have known the outcome.",
          ],
        },
      },
    ],
  },
  {
    slug: "first-world-war-in-ten-decisions",
    title: "Ten Decisions: the First World War, 1914–1918",
    level: "Advanced",
    description:
      "The ten decision exercises of the First World War collection in date order, from Cer and the Marne to the armistice terms, six of them on the Serbian Front. Each lesson asks what its decisions have in common, judged by what the commanders knew at the time.",
    lessons: [
      {
        slug: "summer-1914",
        title: "Where the blow falls: Cer and the Marne, 1914",
        objectives: [
          "Decide as Putnik in August 1914 and as Joffre in September.",
          "Ask what told each commander where the enemy’s main effort really was.",
          "Compare how each used forces placed for another plan.",
        ],
        paragraphs: [
          "This path takes the ten decision exercises of the First World War collection in date order, in the format of Fourteen Decisions: each exercise between a bridge and a debrief, and a written question at the end of each lesson. Six of the ten come from the Serbian Front.",
          "The first two come from the opening weeks of the war, on two fronts a thousand miles apart. In August 1914 the Serbian command, concentrated for an invasion from the north, found the Austro-Hungarian attack coming from the west across the Drina. In September Joffre, whose armies had fallen back for weeks, was told that the German right wing had turned its flank across the face of Paris.",
          "Decide each exercise before reading its debrief.",
        ],
        battleSlugs: ["cer", "marne-1914"],
        diagram: [
          "The plan before the war",
          "Where the blow fell",
          "Who saw it",
          "What he moved",
        ],
        questions: [],
        readings: [
          {
            href: "/battles/cer",
            title: "Battle of Cer",
            lookFor:
              "How Stepanović’s Second Army met the invaders in the Jadar valley and on Cer.",
          },
          {
            href: "/battles/marne-1914",
            title: "First Battle of the Marne",
            lookFor:
              "How Kluck’s wheel opened a gap, and Maunoury’s attack from Paris.",
          },
          {
            href: "/leadership/radomir-putnik/where-will-the-blow-fall",
            title: "Where will the blow fall? Cer, 1914",
            lookFor:
              "The claim that keeping forces back until the threat shows itself pays only if you see it in time and can move faster.",
          },
          {
            href: "/leadership/douglas-haig/the-doctrine-before-the-war",
            title: "The will to conquer: doctrine before the war",
            lookFor:
              "The claim that a pre-war doctrine’s worth depends on how quickly its holders notice where it is wrong.",
          },
        ],
        decisions: [
          {
            slug: "where-the-blow-falls",
            before:
              "Mid-August 1914. Austria-Hungary has declared war and shelled Belgrade, and the Serbian armies were concentrated for an invasion expected from the north, across the Sava and the Danube. Instead Austro-Hungarian corps have crossed the Drina from Bosnia and are pressing the Third Army in the Jadar valley, and Šabac has been taken. No one can yet say whether this is the main attack.",
            after:
              "The Supreme Command sent Stepanović’s Second Army west to support the Third. It met the invaders on the Cer ridge on 15–16 August, and by 20 August the Austro-Hungarian Fifth Army was back across the Drina. The lesson on Cer tests the claim that keeping forces back until the main threat shows itself can pay, but only if you will see it in time and can move faster than it develops.",
            lesson: {
              href: "/leadership/radomir-putnik/where-will-the-blow-fall",
              title: "Where will the blow fall? Cer, 1914",
            },
          },
          {
            slug: "turn-and-attack",
            before:
              "Three weeks later, in France. The French armies and the British have fallen back for weeks toward the Marne, Plan XVII has failed, and the government has left Paris. Gallieni, the capital’s military governor, reports that Kluck’s First Army has wheeled inward east of Paris, carrying its flank across the face of the Paris defences, and proposes to strike it with the new Sixth Army. The British are partners Joffre can persuade but not command.",
            after:
              "Joffre approved Gallieni’s proposal and ordered the whole left wing to turn and attack on 6 September, telling units that could not advance to hold their ground; on the 5th he persuaded Sir John French to take part. Kluck drew his army west against Maunoury, opening a gap between the German First and Second Armies, and on 9 September the German right wing began to retreat. The Western Front volume’s lesson on doctrine tests the claim that a doctrine formed in peacetime is worth less for being right than for how quickly its holders notice where it is wrong.",
            lesson: {
              href: "/leadership/douglas-haig/the-doctrine-before-the-war",
              title: "The will to conquer: doctrine before the war",
            },
          },
        ],
        response: {
          prompt:
            "Putnik and Joffre each met the enemy’s main effort somewhere their plans had not placed it. What told each of them where the blow really was, and what did he do with forces placed for another plan?",
          guidance:
            "Write a paragraph or two, about 150 to 300 words. Say what each plan expected, what evidence showed where the enemy actually was, and who reported it. Then say what each commander moved, and what he risked if he had read it wrongly.",
          model: [
            "The Serbian armies were concentrated for an invasion from the north. The evidence that the blow had come from the west was on the ground: corps across the Drina, the Third Army pressed in the Jadar valley, Šabac taken. What the command could not know was whether more troops would cross the Sava behind it. It sent the Second Army west anyway, met the invaders on Cer and drove them back across the Drina within a week, which is the case the lesson on Cer uses for the claim that waiting until the threat shows itself pays only if it is seen in time.",
            "Joffre’s pre-war plan had failed, but he had already moved troops by rail to his left. The evidence came from a subordinate: Gallieni reported that Kluck’s army had wheeled inward across the face of Paris, exposing its flank, and proposed the attack. Joffre ordered the whole left wing to turn, and had to persuade the British, whom he could not command. What he could not know was whether armies that had retreated for weeks could turn and fight.",
            "In both cases the enemy’s main effort was shown by what it did, not by the pre-war plan, and in both the commander moved forces placed for another purpose: the Serbian Second Army west, the French reserves to the left. The risk was the same in both, that the blow he had seen was not the main one.",
          ],
          modelFrom: [
            {
              href: "/simulator/where-the-blow-falls",
              title: "Where will the blow fall?",
            },
            { href: "/simulator/turn-and-attack", title: "Turn and attack?" },
            {
              href: "/leadership/radomir-putnik/where-will-the-blow-fall",
              title: "Where will the blow fall? Cer, 1914",
            },
          ],
          criteria: [
            "You said what each plan expected before the war.",
            "You named the evidence that showed where the enemy really was, and who reported it.",
            "You said what each commander moved, and from what purpose.",
            "You named what he could not know when he moved.",
            "You did not treat the victory as proof that the reading could not have been wrong.",
          ],
        },
      },
      {
        slug: "serbia-1914",
        title: "Serbia’s autumn: Syrmia and the Kolubara, 1914",
        objectives: [
          "Decide twice as the Serbian Supreme Command in the autumn of 1914.",
          "Weigh an offensive made at an ally’s request against a retreat made to keep the army.",
          "Ask who decided, in a command that was shared.",
        ],
        paragraphs: [
          "After Cer the Serbian army had won the first Allied victory of the war, at a cost it could not replace. The next two decisions come from the autumn that followed: in September, whether to attack across the Sava because the allies insisted; in November, after weeks of fighting, whether to give up Belgrade.",
          "Both are taken in the exercises by the Serbian Supreme Command rather than by one man. The Serbian volume asks, in its lesson on a shared command, who actually decided, and finds that the record often cannot say.",
          "Decide each exercise before reading its debrief.",
        ],
        battleSlugs: ["syrmia-1914", "kolubara"],
        diagram: [
          "What the allies asked",
          "What the army lacked",
          "What was given up",
          "Who decided",
        ],
        questions: [],
        readings: [
          {
            href: "/battles/syrmia-1914",
            title: "Serbian offensive into Syrmia",
            lookFor: "The crossings of the Sava, and what happened at Šašinci.",
          },
          {
            href: "/battles/kolubara",
            title: "Battle of the Kolubara",
            lookFor:
              "Why Belgrade was given up, and the counter-attack from Suvobor.",
          },
          {
            href: "/leadership/radomir-putnik/when-allies-ask-you-to-attack",
            title:
              "When allies ask you to attack: Syrmia, 1914, and Bulgaria, 1915",
            lookFor:
              "The claim that the weaker partner pays first unless its limits are stated and heard.",
          },
          {
            href: "/leadership/radomir-putnik/the-capital-or-the-army",
            title: "The capital or the army: Kolubara, 1914",
            lookFor:
              "The claim that giving up the capital can be the condition of keeping the war.",
          },
          {
            href: "/leadership/radomir-putnik/who-decided",
            title: "Who decided? A shared command",
            lookFor:
              "The claim that shared authority holds while its members agree, but makes responsibility hard to locate.",
          },
        ],
        decisions: [
          {
            slug: "cross-into-syrmia",
            before:
              "Early September 1914. After Cer, the allies, above all Russia, fighting in Galicia, firmly insist that Serbia attack across its own borders. The army is still waiting for the promised rifles, artillery ammunition, horses, tents and pontoons; its losses at Cer cannot be replaced; and its own war plan was to stand on the defensive while drawing Austro-Hungarian forces away from Russia.",
            after:
              "Reluctantly, Serbia agreed. On the night of 5 to 6 September the First Army and part of the Second began crossing the Sava into Syrmia, and the Užice Army crossed the upper Drina with the Montenegrins towards Sarajevo. At Šašinci the poorly prepared crossing of the Timok Division ended with the bridge collapsing and the men cut off on the far bank surrendering. The offensive was broken off when Austria-Hungary attacked again across the Drina. The lesson on allies tests the claim that when a stronger ally presses a weaker one to attack, agreeing may keep the alliance, but the weaker partner pays first unless its limits are stated and heard.",
            lesson: {
              href: "/leadership/radomir-putnik/when-allies-ask-you-to-attack",
              title: "When allies ask you to attack",
            },
          },
          {
            slug: "give-up-the-capital",
            before:
              "Late November 1914. After weeks of fighting the army is short of artillery ammunition. The Austro-Hungarian Sixth Army has pushed the First Army back to Mount Suvobor, the front is over-extended, and the enemy is attacking along the whole line. Belgrade is held by troops that could strengthen the front elsewhere.",
            after:
              "The Supreme Command shortened the front and abandoned Belgrade. The Austro-Hungarian armies regrouped, and on 3 December all three Serbian armies counter-attacked; Belgrade was retaken on 15 December. The lesson on the capital or the army tests the claim that when the army is the one thing that cannot be replaced, giving up the capital can be the condition of keeping the war.",
            lesson: {
              href: "/leadership/radomir-putnik/the-capital-or-the-army",
              title: "The capital or the army: Kolubara, 1914",
            },
          },
        ],
        response: {
          prompt:
            "In September the Serbian command attacked because its allies insisted; in November it gave up its capital to keep its army. What did each decision cost, who paid, and who decided?",
          guidance:
            "Write a paragraph or two, about 150 to 300 words. Give each decision’s reasons from what was known at the time. Name what each cost and who bore it. Then say what can be said about who decided, in a command the exercises present as collective.",
          model: [
            "The offensive into Syrmia was made against the command’s own plan and with an army still short of rifles, ammunition and bridging, because Russia insisted. Its cost fell first on the Serbian army: at Šašinci the poorly prepared crossing of the Timok Division ended with the bridge collapsing and the men cut off on the far bank surrendering, and the offensive was broken off when Austria-Hungary attacked again across the Drina. That is the case the lesson on allies uses for the claim that the weaker partner pays first unless its limits are stated and heard.",
            "Giving up Belgrade cost the capital, and what losing it would do to morale and to the allies could not be known. It was made to shorten an over-extended front with an army short of ammunition, and it bought the time to counter-attack: on 3 December all three armies struck, and Belgrade was retaken on 15 December.",
            "Both decisions are presented as the Supreme Command’s, not one man’s. The Serbian volume’s lesson on a shared command claims that such an arrangement holds while its members agree on the aim, but that responsibility becomes hard to locate, and that ambiguity can later be used against any of them. An answer about who decided has to say so, rather than give the credit or the blame to Putnik alone.",
          ],
          modelFrom: [
            { href: "/simulator/cross-into-syrmia", title: "Cross the Sava?" },
            {
              href: "/simulator/give-up-the-capital",
              title: "Give up the capital?",
            },
            {
              href: "/leadership/radomir-putnik/when-allies-ask-you-to-attack",
              title: "When allies ask you to attack",
            },
            {
              href: "/leadership/radomir-putnik/who-decided",
              title: "Who decided? A shared command",
            },
          ],
          criteria: [
            "You gave each decision’s reasons from what was known at the time.",
            "You named what each decision cost, and who bore it.",
            "You noted what the army lacked when its allies asked it to attack.",
            "You said what can and cannot be said about who decided.",
            "You did not give the credit or the blame to one person without evidence.",
          ],
        },
      },
      {
        slug: "serbia-1915",
        title: "Serbia, 1915: waiting for help",
        objectives: [
          "Decide twice as the Serbian Supreme Command in the autumn of 1915.",
          "Ask when waiting for an ally’s help should stop, and who decides.",
          "Name who paid for the retreat, and who had no say in it.",
        ],
        paragraphs: [
          "In 1915 Bulgaria joined the Central Powers, and Serbia faced invasion from the north and the east at once. The next two decisions come from that autumn: in September, whether to strike Bulgaria before its army was ready, against the allies’ wishes; in November, with the road to the allies cut, what to save.",
          "Both are decisions about waiting for help that had been promised. The Serbian volume’s lesson on November 1915 claims that waiting for help has to stop at a point decided in advance.",
          "Decide each exercise before reading its debrief.",
        ],
        battleSlugs: ["invasion-of-serbia-1915"],
        diagram: [
          "What was promised",
          "What arrived",
          "When waiting stopped",
          "Who paid",
        ],
        questions: [],
        readings: [
          {
            href: "/battles/invasion-of-serbia-1915",
            title: "Central Powers’ invasion of Serbia",
            lookFor:
              "How Bulgaria’s attack cut the army off from Salonika, and the retreat that followed.",
          },
          {
            href: "/leadership/radomir-putnik/when-allies-ask-you-to-attack",
            title:
              "When allies ask you to attack: Syrmia, 1914, and Bulgaria, 1915",
            lookFor: "Why the strike at Bulgaria was not made.",
          },
          {
            href: "/leadership/radomir-putnik/november-1915",
            title: "November 1915: when every option loses",
            lookFor:
              "The claim that when no option can save the position, leading becomes the choice of what to preserve.",
          },
        ],
        decisions: [
          {
            slug: "strike-bulgaria-first",
            before:
              "September 1915. Bulgaria has joined the Central Powers and is mobilising on Serbia’s eastern border; it wanted Macedonia, which Serbia would not concede. The army is short of ammunition, and cholera and typhus have ravaged soldiers and civilians alike. British and French help has been promised, and the only way it can come is through Salonika and up the Vardar.",
            after:
              "Serbia proposed the strike, and the western allies strongly opposed it; it was not made. Austro-Hungarian and German armies crossed the Danube on 6 October, and two Bulgarian armies attacked from the east a week later. British and French troops had begun landing at Salonika on 5 October, too slowly to help. The lesson on allies tests the claim that the weaker partner pays first unless its limits are stated and heard.",
            lesson: {
              href: "/leadership/radomir-putnik/when-allies-ask-you-to-attack",
              title: "When allies ask you to attack",
            },
          },
          {
            slug: "november-1915",
            before:
              "November 1915. German and Austro-Hungarian armies advance from the north; Bulgarian armies have taken Skopje and cut the road to the allies at Salonika. The army has withdrawn into Kosovo, followed by refugees. It is not fit for a counter-offensive, and the allied force at Salonika is small and far away.",
            after:
              "On 25 November the Supreme Command ordered a retreat through Montenegro and Albania. Thousands died on the way, but allied ships carried the survivors to Corfu, and the rebuilt army returned to fight in 1916. The lesson on November 1915 tests the claim that when no available option can save the position, leading becomes the choice of what to preserve, and waiting for help has to stop at a point decided in advance.",
            lesson: {
              href: "/leadership/radomir-putnik/november-1915",
              title: "November 1915: when every option loses",
            },
          },
        ],
        response: {
          prompt:
            "In September the Serbian command held back at its allies’ insistence; in November it chose what to save. When should waiting for help have stopped, and who paid for the wait and the retreat?",
          guidance:
            "Write a paragraph or two, about 150 to 300 words. Say what help was promised, how it could arrive, and when it did. Argue for a point at which waiting should have stopped, using only what was known then. Then name who paid, including those with no say in the decision.",
          model: [
            "In September the help promised was British and French, and it could come only through Salonika and up the Vardar. The command proposed to strike Bulgaria before its mobilisation was complete; the western allies strongly opposed it, and it was not made. The help began landing at Salonika on 5 October, the day before the Austro-Hungarian and German armies crossed the Danube, and too slowly to matter once two Bulgarian armies attacked from the east a week later.",
            "By November the road to Salonika had been cut at Skopje, the army was unfit for a counter-offensive, and the allied force was small and far away. The command chose what to preserve, the army itself, and ordered the retreat through Montenegro and Albania. The lesson on November 1915 claims that waiting has to stop at a point decided in advance; a case can be made that the point was the Bulgarian entry into the war, when the only road for help ran past the new enemy, though the command could not know then how slowly the help would come.",
            "The retreat’s cost fell on those who made it: thousands died on the way, and the army was followed into Kosovo by refugees who had no part in the decision. The survivors were carried to Corfu by allied ships and the rebuilt army fought again in 1916, which is what the retreat preserved.",
          ],
          modelFrom: [
            {
              href: "/simulator/strike-bulgaria-first",
              title: "Strike Bulgaria first?",
            },
            { href: "/simulator/november-1915", title: "November 1915" },
            {
              href: "/leadership/radomir-putnik/november-1915",
              title: "November 1915: when every option loses",
            },
          ],
          criteria: [
            "You said what help was promised, by what route, and when it came.",
            "You argued for a point at which waiting should have stopped, using only what was known then.",
            "You said what the retreat preserved, and what it gave up.",
            "You named who paid, including those with no say in the decision.",
            "You noted what the command could not know about the allies’ help.",
          ],
        },
      },
      {
        slug: "jutland-and-amiens",
        title: "Jutland and Amiens, 1916–1918",
        objectives: [
          "Decide as Jellicoe at Jutland and as Haig after Amiens.",
          "Separate what each commander saw for himself from what he had to take on report.",
          "Ask what each decision left undone, and how it was judged.",
        ],
        paragraphs: [
          "The next two decisions come from the British side, at sea in 1916 and on land in 1918. At Jutland Jellicoe, commanding the Grand Fleet, had to deploy it in seconds on the strength of late and incomplete reports. After the victory at Amiens in August 1918, Haig was ordered by Foch to renew an attack he had seen for himself was failing.",
          "One decision was made almost blind, the other on what the commander had seen with his own eyes. Each left something undone: the German fleet escaped, and an attack ordered by the Allied commander-in-chief was set aside.",
          "Decide each exercise before reading its debrief.",
        ],
        battleSlugs: ["jutland", "amiens-1918"],
        diagram: [
          "What he saw",
          "What he was told",
          "What he chose",
          "What was left undone",
        ],
        questions: [],
        readings: [
          {
            href: "/battles/jutland",
            title: "Battle of Jutland",
            lookFor:
              "How Jellicoe deployed, and how Scheer’s fleet reached Horns Reef.",
          },
          {
            href: "/battles/amiens-1918",
            title: "Battle of Amiens",
            lookFor:
              "How the attack lost its surprise after the first days, and the Canadians’ part.",
          },
          {
            href: "/leadership/douglas-haig/knowing-when-to-switch",
            title: "Knowing when to switch: Amiens, August 1918",
            lookFor:
              "The claim that breaking off and striking elsewhere works only if the commander sees the change himself and a superior can be persuaded.",
          },
          {
            href: "/leadership/yi-sun-sin/what-a-fleet-cannot-do",
            title: "What a fleet cannot do: the limits of victory at sea",
            lookFor:
              "The claim that a commander who holds back from a beaten enemy may be right and still be recorded as having failed.",
          },
        ],
        decisions: [
          {
            slug: "deploy-the-grand-fleet",
            before:
              "Evening, 31 May 1916, in the North Sea. Contrary to the report Jellicoe received, the German High Seas Fleet is at sea, and Beatty’s battlecruisers, after losing two ships, are drawing it north towards him. The Grand Fleet is considerably larger, but visibility is worsening in mist and smoke, and he does not know exactly where the German battle line is or on what course.",
            after:
              "Seconds after he learned where the German fleet was, Jellicoe deployed his fleet across its line of advance at about 6.15 p.m. Scheer turned away twice; at the second turn Jellicoe turned away from a massed torpedo attack, and in the night the German fleet slipped past to Horns Reef. The Yi volume’s lesson on the limits of victory at sea, which sets Jellicoe beside Yi, tests the claim that a commander who holds back from driving a beaten enemy to desperation may be right and still be recorded as having failed.",
            lesson: {
              href: "/leadership/yi-sun-sin/what-a-fleet-cannot-do",
              title: "What a fleet cannot do: the limits of victory at sea",
            },
          },
          {
            slug: "press-on-at-roye",
            before:
              "Night of 14 August 1918. Since 8 August the Fourth Army, with the Canadian and Australian Corps and the French First Army, has advanced about twelve miles east of Amiens, and Foch has ordered a renewed attack on the Chaulnes–Roye line for the 16th. The advance has reached old defences ideal for machine guns, German artillery fire has increased, the enemy has been reinforced, and on 10 August Haig saw the resistance stiffen for himself. Currie, commanding the Canadians, urges consolidating the gains.",
            after:
              "Haig postponed the attack of the 16th and argued for an attack by the Third Army north of the Ancre, to turn the old Somme defences from the north. On 15 August Foch came round to his view, on condition that the drive south of the Somme be resumed. The Third Army attacked on 21 August, the first of the British attacks that continued to the armistice. The lesson on knowing when to switch tests the claim that breaking off an attack that has lost its surprise and striking elsewhere can achieve more, but only if the commander sees the change for himself and a superior can be persuaded.",
            lesson: {
              href: "/leadership/douglas-haig/knowing-when-to-switch",
              title: "Knowing when to switch: Amiens, August 1918",
            },
          },
        ],
        response: {
          prompt:
            "Jellicoe deployed in seconds on late reports; Haig set aside an order on what he had seen himself. What did each see, what did he have to take on report, and what did his decision leave undone?",
          guidance:
            "Write a paragraph or two, about 150 to 300 words. Separate what each commander saw from what he was told, and say how good each kind of information was. Then say what each decision left undone, and how that can be judged without hindsight.",
          model: [
            "Jellicoe saw almost nothing. The report he had received said the German fleet was not at sea, and it was wrong; he learned where the enemy was only seconds before he had to deploy, in worsening visibility, without knowing its course or whether torpedo boats and submarines lay in wait. He deployed across the enemy’s line of advance. Scheer turned away twice, Jellicoe turned away from a massed torpedo attack, and the German fleet slipped home in the night: the decision put the Grand Fleet across the enemy’s path, and the enemy still got home.",
            "Haig decided on what he had seen. On 10 August he had visited a division at the front and watched the resistance stiffen; the reports confirmed it, with old defences ideal for machine guns, more German artillery and reinforcements, and Currie urged consolidating the gains. He postponed the attack Foch had ordered and argued for a blow elsewhere, north of the Ancre. What it left undone, the drive south of the Somme, Foch made a condition of agreeing.",
            "The contrast is the one the lesson on knowing when to switch draws: a commander who has seen the change for himself can argue a superior round. Jellicoe had no such sight, and his decision is judged by what it did not achieve; the Yi volume’s lesson on the limits of victory at sea warns that holding back from a beaten enemy may be right and still be recorded as failure. Neither judgement can be settled by the outcome alone.",
          ],
          modelFrom: [
            {
              href: "/simulator/deploy-the-grand-fleet",
              title: "Which way to deploy?",
            },
            {
              href: "/simulator/press-on-at-roye",
              title: "Press on at Roye, or switch?",
            },
            {
              href: "/leadership/douglas-haig/knowing-when-to-switch",
              title: "Knowing when to switch",
            },
            {
              href: "/leadership/yi-sun-sin/what-a-fleet-cannot-do",
              title: "What a fleet cannot do",
            },
          ],
          criteria: [
            "You separated what each commander saw for himself from what he was told.",
            "You said how good each kind of information was at the time.",
            "You named what each decision left undone.",
            "You said how each decision can be judged without knowing the outcome.",
            "You noted whom Haig had to persuade, and on what condition.",
          ],
        },
      },
      {
        slug: "ending-it-1918",
        title: "Ending it: Dobro Pole and the armistice, 1918",
        objectives: [
          "Decide as Franchet d’Espèrey before Dobro Pole and as Foch at Senlis.",
          "Ask whose judgement of the enemy shaped the end of the war, and on what it rested.",
          "Separate the end of the fighting from the settlement of the war.",
        ],
        paragraphs: [
          "The last two decisions come from the autumn of 1918. In Macedonia, after two years of an almost static front, Franchet d’Espèrey had to choose where to attack, and Serbian staff officers had long argued for a narrow mountain sector at Dobro Pole. In France, with Germany asking for an armistice, Foch had to draft its military terms after hearing three commanders-in-chief who disagreed.",
          "Both are decisions about how beaten the enemy was. One rested on a plan the junior partner had urged for two years; the other on rival judgements of whether the German army could fight on.",
          "Decide each exercise before reading its debrief.",
        ],
        battleSlugs: ["dobro-pole", "meuse-argonne"],
        diagram: [
          "How beaten was the enemy",
          "Whose judgement",
          "What was decided",
          "What it settled",
        ],
        questions: [],
        readings: [
          {
            href: "/battles/dobro-pole",
            title: "Breakthrough at Dobro Pole",
            lookFor:
              "The attack at Dobro Pole and Doiran, and the Bulgarian armistice.",
          },
          {
            href: "/battles/meuse-argonne",
            title: "Meuse-Argonne offensive",
            lookFor:
              "The American offensive still being fought while the armistice terms were drawn up.",
          },
          {
            href: "/leadership/radomir-putnik/where-to-break-the-front",
            title: "Where to break the front: Dobro Pole, 1918",
            lookFor:
              "The claim that the junior partner’s plan may wait until the senior partner’s circumstances make it attractive.",
          },
          {
            href: "/leadership/douglas-haig/how-to-end-it",
            title:
              "How to end it: the armistice terms, October and November 1918",
            lookFor:
              "The claim that both moderation and severity carry risks the victor cannot fully see.",
          },
          {
            href: "/leadership/compare#settlement",
            title: "The volumes compared: Victory and settlement",
            lookFor: "What the armistice ended, and what it did not.",
          },
        ],
        decisions: [
          {
            slug: "where-to-break-the-front",
            before:
              "Summer 1918, in Macedonia. The front has stood almost still for nearly two years, from the Albanian coast to the Aegean. Bulgarian morale is falling, as the attack on Skra di Legen in June showed, and Serbian staff officers have long argued for an attack at Dobro Pole, where flatter ground lies behind the ridge. No one knows whether a breach in the mountains can be widened before reserves arrive.",
            after:
              "Franchet d’Espèrey attacked at Dobro Pole on 15 September with six Serbian and two French divisions, supported by an attack at Doiran. The front collapsed, and Bulgaria signed an armistice on 29 September. The lesson on Dobro Pole tests the claim that when the junior partner in a coalition knows the ground best, its plan may have to wait until the senior partner’s circumstances make it attractive, and the junior partner must be ready to carry it out when they do.",
            lesson: {
              href: "/leadership/radomir-putnik/where-to-break-the-front",
              title: "Where to break the front: Dobro Pole, 1918",
            },
          },
          {
            slug: "terms-for-an-armistice",
            before:
              "25 October 1918, at Senlis. Germany has asked for an armistice, and the Allied governments have asked Foch to draft its military conditions. Haig says the German army is not so broken that it cannot retire to its frontier and defend it, and asks for moderate terms; Pétain wants the left bank of the Rhine occupied, with bridgeheads; Pershing wants severe terms. No one knows whether Germany will accept harsh terms or fight on into 1919.",
            after:
              "Foch judged Haig’s reasons not well founded and drafted conditions that included the evacuation of the left bank of the Rhine and Allied bridgeheads across it. On 1 November the governments accepted his argument for the Rhine; he warned them against naval clauses heavy enough to make Germany refuse, but was told to include them. Germany accepted everything, and hostilities ended at 11 a.m. on 11 November. The lesson on the armistice terms tests the claim that a commander’s judgement of how beaten the enemy is shapes the peace as much as the battles did, and that both moderation and severity carry risks the victor cannot fully see.",
            lesson: {
              href: "/leadership/douglas-haig/how-to-end-it",
              title:
                "How to end it: the armistice terms, October and November 1918",
            },
          },
        ],
        response: {
          prompt:
            "At Dobro Pole and at Senlis the question was how beaten the enemy was. Whose judgement shaped each decision, what did it rest on, and what did each decision end or fail to settle?",
          guidance:
            "Write a paragraph or two, about 150 to 300 words. Say who judged the enemy’s state in each case and on what evidence. Say who decided. Then separate what each decision ended from what it left unsettled, using the comparison page’s note on settlement.",
          model: [
            "At Dobro Pole the judgement was partly evidence and partly a long-held plan: Bulgarian morale was falling, as the attack on Skra di Legen had shown, and Serbian staff officers had argued for two years that a narrow mountain sector with flatter ground behind it was the place to break through. Franchet d’Espèrey made the decision and used the plan, attacking with six Serbian and two French divisions. The front collapsed and Bulgaria signed an armistice within a fortnight; the junior partner’s plan had waited, as the lesson on Dobro Pole puts it, until the senior partner’s circumstances made it attractive.",
            "At Senlis the commanders-in-chief disagreed about the same enemy. Haig judged that the German army could still retire to its frontier and defend it, and that the Allied armies were themselves under strength or exhausted, and asked for moderate terms; Pétain and Pershing wanted harsher ones. Foch judged Haig’s reasons not well founded and drafted terms that took the left bank of the Rhine, and the governments decided, adding naval clauses he had warned against. Germany accepted everything.",
            "Both decisions ended the fighting quickly. The comparison page’s note on settlement adds what the armistice did not settle: it ended the fighting without ending the claim that the German army had not been beaten, and the commanders who win the battles do not always decide the settlement. Both moderation and severity carried risks that, as the lesson on the armistice terms says, the victor could not fully see.",
          ],
          modelFrom: [
            {
              href: "/simulator/where-to-break-the-front",
              title: "Where to break the front?",
            },
            {
              href: "/simulator/terms-for-an-armistice",
              title: "Terms for an armistice",
            },
            {
              href: "/leadership/radomir-putnik/where-to-break-the-front",
              title: "Where to break the front: Dobro Pole, 1918",
            },
            {
              href: "/leadership/compare#settlement",
              title: "Victory and settlement",
            },
          ],
          criteria: [
            "You said who judged the enemy’s state in each case, and on what evidence.",
            "You named who decided, and whose plan or argument was adopted.",
            "You separated what each decision ended from what it left unsettled.",
            "You noted where the commanders disagreed, and what each feared.",
            "You did not judge the terms only by Germany’s acceptance of them.",
          ],
        },
      },
    ],
  },
  {
    slug: "reading-across-the-volumes",
    title: "Reading Across the Volumes",
    level: "Advanced",
    description:
      "Seven seminars on the fourteen problems of the Leadership comparison page, two to a lesson. In each you answer a problem’s question for two or three volumes, then set your answer beside the comparison page’s reading across all eleven.",
    lessons: [
      {
        slug: "reading-the-record-and-the-enemy",
        title: "Reading the record, reading the enemy",
        objectives: [
          "Answer two of the comparison page’s questions for Hannibal and for Slim.",
          "See how a commander’s reading of his enemy reaches us through a record with its own makers.",
          "Name the blind spot in a way of reading the enemy.",
        ],
        paragraphs: [
          "The Leadership volumes end on a page that sets fourteen problems beside the lessons that test them, with a note on each that reads across all eleven volumes. This path turns those problems into seminars. Each lesson pairs two problems that belong together, focuses on two or three volumes that treat both, and asks for your answer before you read the note.",
          "The first pair is about reading. One problem asks who made the record you are learning from and what can be set against it; the other asks how a commander reads an opponent he cannot fully see, and keeps reading after his method has worked. They meet because a commander’s reading of his enemy reaches us only through the record, and the record has makers of its own.",
          "Hannibal and Slim are good cases for both. Hannibal’s war was written by his enemies’ friends; Slim’s is told above all by his own memoir, with a record from the other side to set against it.",
        ],
        battleSlugs: ["lake-trasimene", "imphal-kohima", "admin-box"],
        diagram: [
          "How he read the enemy",
          "Who recorded it",
          "What can be set against it",
          "The blind spot",
        ],
        questions: [],
        readings: [
          {
            href: "/leadership/compare#reading-the-record",
            title: "The volumes compared: Reading the record",
            lookFor:
              "Who made the record in the Hannibal and Scipio volume and in the Slim volume, and where the outside evidence lies.",
          },
          {
            href: "/leadership/compare#adapting",
            title: "The volumes compared: Reading the enemy",
            lookFor:
              "How Hannibal read the Roman consuls and how Slim read Mutaguchi, and the list of blind spots at the end of the note.",
          },
          {
            href: "/leadership/hannibal-barca/reading-the-consul",
            title: "Reading the consul: knowing the enemy commander",
            lookFor:
              "Sempronius, Flaminius and Fabius, and where the portraits of the rash consuls come from.",
          },
          {
            href: "/leadership/william-slim/the-enemys-gamble",
            title: "The enemy’s gamble: Mutaguchi and the Fifteenth Army",
            lookFor:
              "The shape of Mutaguchi’s gamble, and the Japanese officers who saw the danger.",
          },
          {
            href: "/leadership/william-slim/how-to-read-slim",
            title: "A victory told by its general: how to read Slim",
            lookFor:
              "Slim’s memoir, the official histories and the Japanese record of the same battles.",
          },
        ],
        response: {
          prompt:
            "Choose Hannibal or Slim. How did he read his enemy, and what does our knowledge of that reading depend on?",
          guidance:
            "Write a paragraph or two, about 150 to 300 words. Say how the commander read his opponent and where the reading failed or held. Then name who made the record of it, their stake, and whether the enemy’s own record survives to check it. Write your answer before reading the two notes.",
          model: [
            "Hannibal read the Roman consuls: Sempronius, eager to fight before his colleague recovered, and Flaminius, provoked by his burning fields. He won while Rome kept sending commanders under pressure to fight; Fabius gave him nothing to read. But the war reaches us through the winners’ friends. Polybius wrote among Romans as the friend of Scipio’s adoptive grandson; Livy wrote two centuries later; and Hannibal’s own historians survive only where his enemies chose to quote them. The comparison page adds the decisive detail: the portraits of the rash consuls come from their political enemies. Hannibal’s reading of his opponents is known to us partly through portraits drawn by his opponents’ rivals, and nothing Carthaginian survives to check it.",
            "Slim read the shape of Mutaguchi’s gamble at Imphal, an army crossing mountains with three weeks’ food that must win quickly or starve, and fought where its supply would fail first, though he misjudged the force sent against Kohima. His war is told above all by his own memoir, written a decade later; but beside it stand official histories whose authors had full access to the records, and a record compiled by former officers of the defeated Japanese army. From that side the reading can be checked: the air division, the army staff and a divisional commander saw the danger and were overruled, and Arakawa writes that Mutaguchi took no interest in the change in his enemy.",
            "The two cases differ less in the commanders’ skill than in what survives. The comparison page’s remedy is evidence from outside the record’s makers, and its warning is that each way of reading has a blind spot: Hannibal’s method worked only while Rome kept sending the same kind of commander, and in December 1944 Slim met an enemy declining the battle his plan was built for, and scrapped the plan within days.",
          ],
          modelFrom: [
            {
              href: "/leadership/compare#reading-the-record",
              title: "Reading the record",
            },
            {
              href: "/leadership/compare#adapting",
              title: "Reading the enemy",
            },
          ],
          criteria: [
            "You said how the commander read his opponent, and where the reading held or failed.",
            "You named who made the record of that reading, and their stake.",
            "You asked whether the enemy’s own record survives to check it.",
            "You kept the commander’s reading of the enemy separate from the record’s portrait of the enemy.",
            "You named a blind spot in that way of reading the enemy.",
          ],
        },
      },
      {
        slug: "taking-over-and-rebuilding",
        title: "Taking over and rebuilding",
        objectives: [
          "Say what Slim, Scipio or Yi inherited, and what the inheritance cost.",
          "Separate what rebuilt a beaten force from what held it together for one battle.",
          "Weigh the leader’s share of a recovery against the record’s.",
        ],
        paragraphs: [
          "Two problems on the comparison page belong together. One asks what a leader inherited and what taking it over cost those who built it; the other asks what turns a beaten organisation into one that expects to succeed, and how much of the change is its leader’s.",
          "Three commanders appear under both. Slim took over a beaten army in Arakan and then a new one; Scipio was given a beaten army in Spain by an assembly when no one else would stand; Yi was restored to command a fleet that his successor had lost. In each case the record tends to give the recovery to the commander, and the comparison page asks how much of it was his.",
          "Write your answer before reading the two notes.",
        ],
        battleSlugs: ["admin-box", "new-carthage", "myeongnyang"],
        diagram: [
          "What he inherited",
          "What it lacked",
          "Who supplied it",
          "The leader’s share",
        ],
        questions: [],
        readings: [
          {
            href: "/leadership/compare#taking-over",
            title: "The volumes compared: Taking over an organisation",
            lookFor:
              "What Slim, Scipio and Yi each took over, and what the taking over cost.",
          },
          {
            href: "/leadership/compare#rebuilding",
            title: "The volumes compared: Rebuilding after defeat",
            lookFor:
              "What made each beaten force fight again, and the conclusions at the end of the note.",
          },
          {
            href: "/leadership/william-slim/the-army-that-expected-to-lose",
            title: "The army that expected to lose: rebuilding morale",
            lookFor:
              "What Slim did himself, and what was ordered from India in the same months.",
          },
          {
            href: "/leadership/hannibal-barca/the-young-commander",
            title: "The young commander: a command given by an assembly",
            lookFor:
              "How Scipio came to command, and what he spent his freedom on.",
          },
          {
            href: "/leadership/yi-sun-sin/the-remnant",
            title: "The remnant: Myeongnyang",
            lookFor:
              "What Yi took over in 1597, and how his captains were brought into the fight.",
          },
        ],
        response: {
          prompt:
            "Choose two of Slim, Scipio and Yi. What did each inherit, what turned the beaten force into one that would fight, and how much of the change was the leader’s?",
          guidance:
            "Write a paragraph or two, about 150 to 300 words. Name what each inherited and what it lacked. Say who supplied what it lacked. Separate what rebuilt the force from what held it together for one battle, and say how the record shares out the credit.",
          model: [
            "Slim was given command in Arakan in April 1943 only when the offensive had failed, over units whose morale had been lowered by repeated failure. In the same months that he took command of the new Fourteenth Army, Auchinleck ordered from India the training, intelligence, health and malaria measures that the official history credits with restoring the army. Slim’s own part was presence among the soldiers and the enforcement of health, and the first success the army could believe in, at the Admin Box, came from an order to stand fast prepared months in advance and kept by transport aircraft he did not command.",
            "Scipio, elected by an assembly to a beaten army in Spain when no one else would stand, had no method of his own to defend. He studied why his father and uncle had been destroyed and what the enemy did by habit, spent his freedom on preparation, and gave the army a success at New Carthage; the doubts about his youth stayed quiet only while he kept winning. Yi, restored two weeks after his successor’s fleet was destroyed, took over the few ships that had escaped, towns whose officials had fled and granaries burned by his own side. Before Myeongnyang he told his captains that those who resolve to die live; in the strait they held back until he called them in under threat of military law, and the court called the result a small victory.",
            "Set side by side, the cases suggest what the comparison page concludes: a beaten force recovers when someone supplies what it lacks, when the lessons of defeat change its training and not only its speeches, and when its first test is one it can win; the leader’s share is usually smaller than the record gives it. Yi’s case is the reminder that a force can be held together for one battle by example and by fear before anything has been rebuilt.",
          ],
          modelFrom: [
            {
              href: "/leadership/compare#taking-over",
              title: "Taking over an organisation",
            },
            {
              href: "/leadership/compare#rebuilding",
              title: "Rebuilding after defeat",
            },
          ],
          criteria: [
            "You named what each commander inherited and what it lacked.",
            "You said who supplied what the force lacked, including people other than the commander.",
            "You separated what rebuilt the force from what held it together for one battle.",
            "You compared the record’s credit with the account of who did what.",
            "Your conclusion says how large the leader’s share was, case by case.",
          ],
        },
      },
      {
        slug: "presence-and-delegation",
        title: "Presence and commanding through others",
        objectives: [
          "Say what Caesar’s or Napoleon’s presence gained, and what it staked.",
          "Say what his way of directing subordinates left them able to do without him.",
          "Connect the two: what a leader who is always present teaches those who wait for him.",
        ],
        paragraphs: [
          "One problem asks what a leader gains by sharing the risks of those he leads, and what is staked on it; another asks what a leader’s way of directing subordinates leaves them able to do without him. They are often answered by the same person, because a leader who is present everywhere is also a leader whose subordinates may learn to wait for him.",
          "Caesar and Napoleon appear under both. Caesar took a soldier’s shield in the front line at the Sabis and worked through lieutenants across Gaul; Napoleon built authority by being seen where it was hardest and commanded through corps that could fight alone. Wellington, who kept the generals he did not trust on a short leash, is the contrast.",
          "Write your answer before reading the two notes.",
        ],
        battleSlugs: ["sabis", "jena-auerstedt", "friedland"],
        diagram: [
          "Where he was present",
          "What it gained",
          "What he delegated",
          "What they could do alone",
        ],
        questions: [],
        readings: [
          {
            href: "/leadership/compare#presence",
            title: "The volumes compared: Presence and shared risk",
            lookFor:
              "Caesar at the Sabis and Napoleon at Lodi, Arcole and Jaffa, and the conditions at the end of the note.",
          },
          {
            href: "/leadership/compare#commanding-through-others",
            title: "The volumes compared: Commanding through others",
            lookFor:
              "Napoleon’s orders to Davout, Caesar’s lieutenants in 54, and Wellington’s short leash.",
          },
          {
            href: "/leadership/julius-caesar/the-sabis",
            title: "Surprise, and the front rank",
            lookFor:
              "What Caesar did in the front line, and what his own account says the army had already done.",
          },
          {
            href: "/leadership/julius-caesar/lieutenants",
            title: "Lieutenants: delegation and its failures",
            lookFor:
              "Quintus Cicero and Labienus in 54, the two legates who could not command each other, and Labienus in 49.",
          },
          {
            href: "/leadership/napoleon-bonaparte/delegate-the-fight",
            title: "The corps and its commanders",
            lookFor:
              "What the orders of October 1806 told Davout, and what a marshal trained to execute had not been trained to do.",
          },
          {
            href: "/leadership/arthur-wellesley/a-short-leash",
            title: "A short leash: subordinates he did not trust",
            lookFor:
              "Orders without reasons, and what happened when Wellington was not there to decide.",
          },
        ],
        response: {
          prompt:
            "Choose Caesar or Napoleon. What did his presence gain and stake, and what did his way of directing subordinates leave them able to do without him?",
          guidance:
            "Write a paragraph or two, about 150 to 300 words. Give one occasion of presence and say what it gained and what it risked. Give one occasion of delegation and say what the subordinate could and could not do alone. Then say how the two habits bear on each other, using Wellington as a contrast if it helps.",
          model: [
            "At the Sabis Caesar took a soldier’s shield and went into the front line of a wing that had lost its centurions, but by his own account the army had already formed itself and its legates had acted without orders: his presence came on top of a training and a discretion already in place. His lieutenants extended his reach in 54. Quintus Cicero held his camp, and Labienus used the discretion Caesar’s order gave him to stay where he was; two legates who could not command each other marched their men to destruction; and Labienus, the most capable of them, went over to Pompey in 49.",
            "Napoleon’s presence at Lodi, Arcole and Jaffa built authority because his soldiers read the risk as theirs, which is also why it was worth staging. His orders to Davout in October 1806 told him what the Emperor meant to do and left him the choice of road, and a corps able to fight for a day alone won at Auerstedt. But he delegated the fight and seldom the thinking: a marshal trained to execute inside another man’s plan had not been trained to make one, and in 1813 three marshals given armies without staffs lost within a fortnight.",
            "The comparison page sets the conditions. Presence binds followers when the risk is of the same kind as theirs, but someone must be able to take over if the leader falls, and presence is no substitute for training already done. Subordinates act well alone when they know the intent, have the means and the staff, and have done it before; close control, as with Wellington, prevents their mistakes only while the leader is present and teaches them to wait; and discretion written into an order, as with Labienus in 54, lets a subordinate refuse it rightly.",
          ],
          modelFrom: [
            {
              href: "/leadership/compare#presence",
              title: "Presence and shared risk",
            },
            {
              href: "/leadership/compare#commanding-through-others",
              title: "Commanding through others",
            },
          ],
          criteria: [
            "You gave an occasion of presence and said what it gained and what it risked.",
            "You gave an occasion of delegation and said what the subordinate could and could not do alone.",
            "You said what had been prepared before the leader arrived, rather than crediting his presence with it.",
            "You connected the two habits: what a leader who is always present teaches those who wait for him.",
            "You used the comparison page’s conditions to judge your case, not only to describe it.",
          ],
        },
      },
      {
        slug: "who-can-say-no",
        title: "Who can say no, and who can recall you",
        objectives: [
          "Say who could refuse Yi, Scipio or Wellington, and whom they could refuse.",
          "Weigh what a refusal cost, and who kept the record of it.",
          "Explain why obedience alone rarely kept a commander his command.",
        ],
        paragraphs: [
          "One problem asks who could tell the leader no, and what it cost them; another asks what keeps a commander his command when his own government can recall, replace or punish him. Together they describe a chain of refusals running both ways: subordinates and advisers refusing the commander, and the commander refusing, or being refused by, those above him.",
          "Yi, Scipio and Wellington appear under both. Yi refused an order and was imprisoned for it; Scipio was refused by the senate and later refused to account for himself; Wellington managed a government that could recall him and wanted no other reports than his own.",
          "Write your answer before reading the two notes.",
        ],
        battleSlugs: ["chilcheollyang", "zama", "bussaco-torres-vedras-1810"],
        diagram: [
          "Who could refuse",
          "Through what route",
          "What it cost",
          "Who kept the record",
        ],
        questions: [],
        readings: [
          {
            href: "/leadership/compare#dissent",
            title: "The volumes compared: Who can tell you no",
            lookFor:
              "Yi in 1597, Fabius and Scipio in 205, Wellington and the Portuguese regency, and the conditions at the end of the note.",
          },
          {
            href: "/leadership/compare#government-at-home",
            title: "The volumes compared: The government at home",
            lookFor:
              "What kept Wellington, Scipio and Yi their commands, and for how long.",
          },
          {
            href: "/leadership/yi-sun-sin/the-agents-story",
            title: "The agent’s story: refusing an order the enemy wrote",
            lookFor:
              "Why Yi would not sail in 1597, and what the king and court did.",
          },
          {
            href: "/leadership/hannibal-barca/taking-the-war-to-africa",
            title: "Taking the war to Africa: persuading the state",
            lookFor:
              "Fabius’s opposition in the senate, the tribunes’ ruling, and how Scipio won the argument.",
          },
          {
            href: "/leadership/arthur-wellesley/the-government-at-home",
            title: "The government at home: managing those who can recall you",
            lookFor:
              "How Wellington controlled what was reported, and when that control became a demand.",
          },
        ],
        response: {
          prompt:
            "Choose two of Yi, Scipio and Wellington. Who could tell the commander no, whom could he refuse, and what did each refusal cost?",
          guidance:
            "Write a paragraph or two, about 150 to 300 words. For each commander, name who refused whom and by what route: a council, a court, a senate, a report. Say what the refusal cost and who paid. End with what kept, or failed to keep, the commander his command, and who kept the record of the quarrel.",
          model: [
            "In 1597 Yi would not take his fleet to intercept a crossing an enemy agent had announced. At court his patron half defended him, the king called his crimes deserving of death, and he was imprisoned and sent to serve without rank, while the fleet went to the rival who had accused him of not attacking. He was restored only after that rival had lost the fleet, and the same court praised him in 1598 and ranked him first in merit after his death. His refusal was proved right only by the disaster of the man who obeyed the order.",
            "In 205 Fabius told Scipio no in the senate, and the tribunes ruled that the senate’s decision on Africa would bind. Scipio stepped back from appealing to the people, accepted less than he asked and won the argument by results. Late in life, called to account and prosecuted by two tribunes, he would not plead, tore up the account he was asked to render and withdrew to Liternum; Livy reports both the charge that Rome was ungrateful and the answer that no citizen should be above the law. Wellington kept a government that could recall him behind a strategy it half doubted by controlling what was reported and how; he wanted his senior officers’ doubts kept to themselves and his own reports to be the only ones the Portuguese government published. The control held while his reports stayed accurate, and the regency’s resistance was a no he could not silence.",
            "The comparison page draws the conditions. Dissent lasts where it has a route that does not depend on the leader’s choice; obedience alone rarely kept a commander his command, while reports, results, the government’s need of him and a political leader’s support each bought time and each could fail; a government’s judgement moves with events, so that the same court can condemn and restore; and the record of these quarrels is usually kept by the commander’s side.",
          ],
          modelFrom: [
            {
              href: "/leadership/compare#dissent",
              title: "Who can tell you no",
            },
            {
              href: "/leadership/compare#government-at-home",
              title: "The government at home",
            },
          ],
          criteria: [
            "You named who refused whom, and by what route.",
            "You said what each refusal cost, and who paid.",
            "You said what kept, or failed to keep, the commander his command.",
            "You noticed when a refusal was proved right only by events that came later.",
            "You asked whose side kept the record of the quarrel.",
          ],
        },
      },
      {
        slug: "when-to-stop-and-who-pays",
        title: "When to stop, and who pays",
        objectives: [
          "Say when Haig or Grant went on and when he stopped, and what decided it.",
          "Name who paid for each choice, including those with no say in it.",
          "Use the comparison page’s conditions to judge a decision to go on.",
        ],
        paragraphs: [
          "One problem asks what decides between going on and stopping when both cost something; another asks who is counted in the cost when a leader is measured. Every Leadership volume ends with a ledger, and every ledger finds that effective is not the same as good. The two problems meet in the decision to go on, because the people who pay for it are rarely the people who decide it.",
          "Haig and Grant are the hardest cases, because each went on at a price and each also stopped. Haig kept the Somme going into November 1916 and broke off at Amiens within days in 1918; Grant marched south after the Wilderness, and at Cold Harbor ordered the attacks stopped.",
          "Write your answer before reading the two notes.",
        ],
        battleSlugs: ["somme", "amiens-1918", "wilderness", "petersburg"],
        diagram: [
          "Go on or stop",
          "What decided it",
          "Who paid",
          "Who had no say",
        ],
        questions: [],
        readings: [
          {
            href: "/leadership/compare#stopping",
            title: "The volumes compared: When to stop, when to persist",
            lookFor:
              "Haig on the Somme, at Passchendaele and at Amiens; Grant after the Wilderness and at Cold Harbor; and the conditions at the end of the note.",
          },
          {
            href: "/leadership/compare#who-pays",
            title: "The volumes compared: Who pays",
            lookFor:
              "What the Western Front and the Grant and Lee ledgers set beside the victory, and the last sentence of the note.",
          },
          {
            href: "/leadership/douglas-haig/why-the-somme-went-on",
            title: "Why the Somme went on, July to November 1916",
            lookFor:
              "Why the battle went on after its first reason was met, and the measure Haig admitted was an estimate.",
          },
          {
            href: "/leadership/douglas-haig/knowing-when-to-switch",
            title: "Knowing when to switch: Amiens, August 1918",
            lookFor:
              "How Haig came to break off at Amiens, and whom he had to persuade.",
          },
          {
            href: "/leadership/ulysses-s-grant/fight-it-out-on-this-line",
            title: "Fight it out on this line: persistence and its price",
            lookFor:
              "The march south after the Wilderness, Cold Harbor, and what Grant wrote about it twenty years later.",
          },
          {
            href: "/leadership/ulysses-s-grant/the-ledger",
            title: "The ledger: why Grant won, and who paid",
            lookFor:
              "Who the ledger counts in the cost of the war, and for whom it gives no totals.",
          },
        ],
        response: {
          prompt:
            "Choose Haig or Grant. When did he go on, when did he stop, what decided each, and who paid for each choice?",
          guidance:
            "Write a paragraph or two, about 150 to 300 words. Give one decision to go on and one to stop. Say what decided each: whether the original reason still held, whether he had seen the change himself or been told of it, whether a new attempt still served a plan. Then name who paid, and who among them had no say.",
          model: [
            "Haig shows both answers in one career. The Somme went on into November after its first reason was met, on a measure he admitted was an estimate, and Passchendaele went on as the weather broke. At Amiens in 1918 he broke off within days, having seen the resistance for himself, and persuaded Foch to agree. The difference, on the comparison page’s conditions, lies in whether the original reason still held and whether the leader had seen the change rather than been told of it. The Western Front ledger sets an army transformed and a war ended beside a price paid by soldiers of many nations, part of it, the lesson argues, for lessons an ally already knew; soldiers executed for disciplinary offences were pardoned in 2006 with their convictions left standing.",
            "Grant marched south after the Wilderness instead of back, purposed to fight it out on that line, and kept Lee’s army fighting until it could be besieged. At Cold Harbor he attacked works that could not be carried, ordered offensive action stopped after his corps commanders judged further attacks hopeless, and wrote twenty years later that he had always regretted the last assault. His ledger sets a war won by the side that could replace its men, under a commander who kept pressing, beside the people the Confederacy fought to keep enslaved, few of whose words reached the commanders’ record, the soldiers of both armies, for whom it gives no totals, and the people of Vicksburg in their caves and of Petersburg under shellfire.",
            "Both commanders stopped once those on the spot judged that going on could not succeed. The comparison page’s conditions fit both careers: whether the original reason still holds, whether the leader has seen the change rather than been told of it, and whether each new attempt still serves a plan or only answers what the last one cost. The comparison page ends its ledger with the point that matters for both: in all eleven volumes, many of those who paid had no say in the choice.",
          ],
          modelFrom: [
            {
              href: "/leadership/compare#stopping",
              title: "When to stop, when to persist",
            },
            { href: "/leadership/compare#who-pays", title: "Who pays" },
          ],
          criteria: [
            "You gave one decision to go on and one to stop, with what was known at the time.",
            "You said what decided each, using conditions such as whether the original reason still held.",
            "You said whether the commander had seen the change himself or been told of it.",
            "You named who paid for each choice, including those not counted in totals.",
            "You noted who had no say in the choice.",
          ],
        },
      },
      {
        slug: "what-cannot-be-replaced",
        title: "What cannot be replaced, and what comes after",
        objectives: [
          "Say what the Serbian command or Yi’s fleet could not replace, and what was given up to keep it.",
          "Say what happened to the command when the person at its centre was gone.",
          "Judge what was built to outlast the leader.",
        ],
        paragraphs: [
          "One problem asks what it is right to give up to keep the one thing that cannot be replaced; another asks what happens to an organisation when the person at its centre is gone. They meet because the thing that could not be replaced was sometimes the commander himself.",
          "The Serbian command and Yi’s fleet treat both. The Serbian army gave up its capital to keep itself in being, and its command was shared from the start; Yi kept the only fleet in the south in being by refusing to risk it, was removed for it, and saw his successor lose it.",
          "Write your answer before reading the two notes.",
        ],
        battleSlugs: ["kolubara", "chilcheollyang", "noryang"],
        diagram: [
          "What could not be replaced",
          "What was given up",
          "Who took over",
          "What outlasted him",
        ],
        questions: [],
        readings: [
          {
            href: "/leadership/compare#irreplaceable",
            title: "The volumes compared: What cannot be replaced",
            lookFor:
              "What the Serbian command and Yi gave up to keep their army and fleet, and who paid.",
          },
          {
            href: "/leadership/compare#succession",
            title: "The volumes compared: Succession",
            lookFor:
              "What happened when Putnik was relieved, and the two ways succession failed in Yi’s fleet.",
          },
          {
            href: "/leadership/radomir-putnik/the-capital-or-the-army",
            title: "The capital or the army: Kolubara, 1914",
            lookFor:
              "Why Belgrade was given up, and what the army did afterwards.",
          },
          {
            href: "/leadership/radomir-putnik/who-decided",
            title: "Who decided? A shared command",
            lookFor:
              "How command was shared among Putnik and his army commanders, and what the record cannot say.",
          },
          {
            href: "/leadership/yi-sun-sin/the-successor",
            title: "The successor: ordered to attack",
            lookFor:
              "Why Won Gyun was appointed, why he could not refuse the order to attack, and Chilcheollyang.",
          },
          {
            href: "/leadership/yi-sun-sin/noryang",
            title: "Noryang: the last battle",
            lookFor:
              "Yi’s death at Noryang, why it was hidden, and who the accounts say hid it.",
          },
        ],
        response: {
          prompt:
            "Choose the Serbian command or Yi’s fleet. What could not be replaced, what was given up to keep it, and what happened to the command when the person at its centre was gone?",
          guidance:
            "Write a paragraph or two, about 150 to 300 words. Name what could not be replaced and what was given up for it, and who paid for that. Then say how command passed, or failed to pass, when the leader was removed or killed, and what had been built that did not depend on him.",
          model: [
            "The Serbian command gave up Belgrade in 1914 to keep the army and struck once the enemy had overreached; in 1915 it took the army out through the mountains rather than surrender it, and the army survived as an army because Allied ships and Corfu supplied what presence could not. Its command had been shared from the start: when Putnik was relieved, for reasons no source read gives, command passed to Bojović and later to Mišić, men who had led armies since 1914, and the army fought on, though the record often cannot say who decided.",
            "Yi kept the only fleet in the south in being by refusing to risk it on an enemy agent’s story, and was removed for it. His successor, Won Gyun, appointed because he had criticised Yi for not attacking, could not refuse the order to attack, and lost the fleet at Chilcheollyang, anchored in a narrow place and surprised by night; the court that had pressed him had to restore the man it had condemned. At Noryang Yi’s own death was hidden so that the flagship’s signals would go on, and four accounts name different people as having hidden it.",
            "The comparison page reads the two together: what outlasts a leader is what was built not to need him, and a shared command trades a single point of failure for responsibility that is hard to locate, as the Serbian record shows; a successor chosen for a promise inherits the promise, and a fleet directed from one ship may hide its commander’s death rather than pass on the command. And what could not be replaced may be proved so only when it is lost.",
          ],
          modelFrom: [
            {
              href: "/leadership/compare#irreplaceable",
              title: "What cannot be replaced",
            },
            { href: "/leadership/compare#succession", title: "Succession" },
          ],
          criteria: [
            "You named what could not be replaced and what was given up to keep it.",
            "You said who paid for what was given up.",
            "You said how command passed, or failed to pass, when the leader was gone.",
            "You named what had been built that did not depend on the leader.",
            "You noticed what the record cannot say, such as who decided.",
          ],
        },
      },
      {
        slug: "allies-and-the-end-of-a-war",
        title: "Allies and the end of a war",
        objectives: [
          "Say what Haig or Slim could ask of the coalition he served, and what it could take from him.",
          "Say who decided what his victory meant.",
          "Judge how far the commanders who win the battles decide the settlement.",
        ],
        paragraphs: [
          "One problem asks what a partner owes an alliance and what it can refuse; another asks what turns victory into an end the defeated will accept. They meet at the end of a coalition war, when the commanders who won the battles find that others decide what the victory means.",
          "Haig and Slim appear under both. Haig served in a coalition that learned to unite in 1918 and then argued over the armistice; Slim fought at the end of a coalition’s priorities and won a victory whose meaning in Burma was not his army’s to decide.",
          "Write your answer before reading the two notes.",
        ],
        battleSlugs: ["amiens-1918", "meiktila-mandalay", "rangoon-1945"],
        diagram: [
          "What he could ask",
          "What was taken",
          "Who decided the end",
          "What the defeated accepted",
        ],
        questions: [],
        readings: [
          {
            href: "/leadership/compare#allies",
            title: "The volumes compared: Allies and coalitions",
            lookFor:
              "How the Western Front coalition learned to unite, and what happened to Slim’s means in December 1944.",
          },
          {
            href: "/leadership/compare#settlement",
            title: "The volumes compared: Victory and settlement",
            lookFor:
              "The armistice terms of 1918 and the decisions after Rangoon, and the conclusions at the end of the note.",
          },
          {
            href: "/leadership/douglas-haig/the-day-the-front-broke",
            title: "The day the front broke: Doullens, 26 March 1918",
            lookFor:
              "Why Haig asked for a single direction, and what it became at Beauvais.",
          },
          {
            href: "/leadership/douglas-haig/how-to-end-it",
            title:
              "How to end it: the armistice terms, October and November 1918",
            lookFor: "What Haig and Foch each argued for, and who decided.",
          },
          {
            href: "/leadership/william-slim/last-in-line",
            title: "Last in line: allies, masters and means decided elsewhere",
            lookFor:
              "The transport aircraft taken to China, Stilwell’s positions, and how the army improvised.",
          },
          {
            href: "/leadership/william-slim/after-rangoon",
            title: "After Rangoon: victory, and a superior who wanted him gone",
            lookFor:
              "The War Cabinet’s decision on the Burma National Army, what Slim told Aung San, and the attempt to replace him.",
          },
        ],
        response: {
          prompt:
            "Choose Haig or Slim. What could he ask of the coalition he served, what could it take from him, and who decided what his victory would mean?",
          guidance:
            "Write a paragraph or two, about 150 to 300 words. Say what the commander asked of his allies and what they gave or took. Then say who decided the terms or the meaning of the victory, and how far the defeated accepted it.",
          model: [
            "On the Western Front the coalition learned to unite. Foch coordinated by argument at Ypres in 1914, and Haig wrote in 1916 that goodwill had proved as effective as unity of command; in March 1918, with the British and French armies about to separate, he asked for a single direction. At Beauvais it became a mandate that gave Foch strategic direction and left each partner its tactics and a right of appeal, and the general battle of the Hundred Days followed. At the end the commanders argued over the terms, Haig for moderation, judging the German army not yet broken, and Foch for the Rhine, so that Germany could not resume the war; the governments decided. The armistice ended the fighting without ending the claim that the German army had not been beaten.",
            "Slim fought at the end of a coalition’s priorities. In December 1944 transport aircraft were taken from his army to China by a decision made for another theatre, Stilwell was at once chief of staff to Chiang Kai-shek, commander of an American theatre and, in his own words, serving under Slim, and the landing craft went to Europe; the army improvised river craft and airfields, and its plan outran its means and succeeded because others found them in time. After Rangoon the victory’s meaning in Burma was not the army’s to decide: the War Cabinet would not have the Burma National Army’s leaders treated as liberators, Slim told Aung San that he and his army had no legal status, and within two years an agreement provided for Burma’s independence. In the week Rangoon fell, Slim was nearly replaced by his superior.",
            "The comparison page draws the lesson for both: a coalition works when each partner’s limits are stated and heard, and a partner last in line can have its means taken away by a decision made for another front; the commanders who win the battles do not always decide the settlement, which depends on what the defeated can accept and what they can later tell themselves; and a victory won for an empire may be settled, within a few years, by the people it was fought over.",
          ],
          modelFrom: [
            {
              href: "/leadership/compare#allies",
              title: "Allies and coalitions",
            },
            {
              href: "/leadership/compare#settlement",
              title: "Victory and settlement",
            },
          ],
          criteria: [
            "You said what the commander asked of his allies, and what they gave or took away.",
            "You named who decided the terms or the meaning of the victory.",
            "You asked what the defeated could accept, and what they could later tell themselves.",
            "You separated the commander’s part in the victory from his part in the settlement.",
            "Your conclusion says how far the commander decided the end of his own war.",
          ],
        },
      },
    ],
  },
];
