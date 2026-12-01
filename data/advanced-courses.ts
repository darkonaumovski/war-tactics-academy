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
];
