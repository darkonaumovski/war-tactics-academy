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
      "Source criticism with the site’s own evidence: weigh commanders’ own accounts, late witnesses, the other side’s record and the memoir wars, and write your own judgement. Two of six lessons are ready; the others follow.",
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
    ],
  },
];
