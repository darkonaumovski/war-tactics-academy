import type { LeadershipVolume, Source } from "../../lib/types";
// Volume 11, on Napoleon's marshals: a shared volume about twenty-six
// subordinates, written in reviewed batches: M1, the pilot (lessons 0, 7 and
// 10), then the rest in curriculum order. docs/LEADERSHIP_EVIDENCE_MARSHALS.md
// records which sources can carry each lesson, and docs/SOURCE_AUDIT.md how
// each was read. French and German sources (Koch's edition of Masséna's
// memoirs, Clausewitz on 1799) are paraphrased; Napoleon's verdicts are given
// only with the book that prints them.
// The route key is the group, not a profile (decision 1 of the evidence
// pass); every marshal's profile leads here through `alsoCommanderSlugs`.
const ia = (id: string, title: string): Source => ({
  title,
  url: `https://archive.org/details/${id}`,
  publisher: "Internet Archive",
});
const eb = (page: string, title: string): Source => ({
  title: `${title} (Encyclopædia Britannica, 11th edition, 1911)`,
  url: `https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/${page}`,
  publisher: "Wikisource",
});
const s = {
  lasCases12: ia(
    "memorialdesainte00lasc",
    "Count de Las Cases, Memorial de Sainte Hélène: Journal of the Private Life and Conversations of the Emperor Napoleon at Saint Helena, vols. I–II (London, 1823)",
  ),
  lasCases3: ia(
    "mmorialdesaint0301lascuoft",
    "Count de Las Cases, Memorial de Sainte Hélène, vol. III, part 1 (London, 1823)",
  ),
  macdonald: ia(
    "recollectionsofm00macduoft",
    "Recollections of Marshal Macdonald, Duke of Tarentum, ed. Camille Rousset (London, 1893)",
  ),
  oudinot: ia(
    "memoirsofmarshal00oudiuoft",
    "Memoirs of Marshal Oudinot, Duc de Reggio, compiled from the souvenirs of the Duchesse de Reggio by Gaston Stiegler (London, 1896)",
  ),
  petre: ia(
    "napoleonslastcam00petr",
    "F. Loraine Petre, Napoleon’s Last Campaign in Germany, 1813 (London: John Lane, 1912)",
  ),
  keefe: {
    title:
      "John M. Keefe, Failure in Independent Tactical Command: Napoleon’s Marshals in 1813 (School of Advanced Military Studies monograph, 1994–95)",
    url: "https://archive.org/details/DTIC_ADA293453",
    publisher: "Defense Technical Information Center, via Internet Archive",
  },
  koch: ia(
    "mmoiresdemassen04massgoog",
    "Mémoires de Masséna, rédigés d’après les documents qu’il a laissés, by General J.-B. Koch, tome III (Paris, 1848), in French",
  ),
  clausewitz: {
    title:
      "Carl von Clausewitz, Die Feldzüge von 1799 in Italien und der Schweiz, zweiter Theil (Hinterlassene Werke, vol. 6, Berlin, 1834), in German",
    url: "https://archive.org/details/11282084bsb",
    publisher: "Internet Archive (Bayerische Staatsbibliothek copy)",
  },
  dp: {
    title: "R. P. Dunn-Pattison, Napoleon’s Marshals (London: Methuen, 1909)",
    url: "https://archive.org/details/napoleonsmarshal34400gut",
    publisher: "Internet Archive (Project Gutenberg text)",
  },
  grant: ia(
    "personalmemoirs04grangoog",
    "Personal Memoirs of U. S. Grant, vol. I (New York: Charles L. Webster, 1885)",
  ),
  mezulis: {
    title:
      "Amy H. Mezulis, Lyn Y. Abramson, Janet S. Hyde and Benjamin L. Hankin, “Is there a universal positivity bias in attributions? A meta-analytic review of individual, developmental, and cultural differences in the self-serving attributional bias”, Psychological Bulletin 130 (2004), abstract only",
    url: "https://europepmc.org/article/MED/15367078",
    publisher: "Europe PMC",
  },
  capuano: {
    title:
      "Claudia Capuano and Peggy Chekroun, “A Systematic Review of Research on Conformity”, International Review of Social Psychology (2024), abstract only",
    url: "https://europepmc.org/article/MED/40950745",
    publisher: "Europe PMC",
  },
  ebBlucher: eb(
    "Bl%C3%BCcher,_Gebhard_Leberecht_von",
    "Blücher, Gebhard Leberecht von",
  ),
  ebBulow: eb("B%C3%BClow,_Friedrich_Wilhelm", "Bülow, Friedrich Wilhelm"),
  ebMoncey: eb(
    "Moncey,_Bon_Adrien_Jeannot_de",
    "Moncey, Bon Adrien Jeannot de",
  ),
  ebJourdan: eb(
    "Jourdan,_Jean_Baptiste,_Count",
    "Jourdan, Jean Baptiste, Count",
  ),
  lee: {
    title: "Elizabeth Brown Pryor, “Robert E. Lee (1807–1870)”",
    url: "https://encyclopediavirginia.org/entries/lee-robert-e-1807-1870/",
    publisher: "Encyclopedia Virginia, Virginia Humanities",
  },
} satisfies Record<string, Source>;

export const marshalsVolume: LeadershipVolume = {
  commanderSlug: "napoleons-marshals",
  alsoCommanderSlugs: [
    "louis-alexandre-berthier",
    "joachim-murat",
    "bon-adrien-jeannot-de-moncey",
    "jean-baptiste-jourdan",
    "andre-massena",
    "pierre-francois-charles-augereau",
    "jean-baptiste-bernadotte",
    "jean-de-dieu-soult",
    "guillaume-marie-anne-brune",
    "jean-lannes",
    "edouard-mortier",
    "michel-ney",
    "louis-nicolas-davout",
    "jean-baptiste-bessieres",
    "francois-christophe-kellermann",
    "francois-joseph-lefebvre",
    "dominique-catherine-de-perignon",
    "jean-mathieu-philibert-serurier",
    "claude-victor-perrin",
    "jacques-etienne-macdonald",
    "nicolas-charles-oudinot",
    "auguste-de-marmont",
    "louis-gabriel-suchet",
    "laurent-de-gouvion-saint-cyr",
    "jozef-poniatowski",
    "emmanuel-de-grouchy",
  ],
  title:
    "Leadership Lessons from Napoleon’s Marshals: from the Republic’s armies to the trial of Ney, 1792–1815",
  summary:
    "What a person who leads others can take from the twenty-six men Napoleon made marshals: how they rose, how they fought under his eye and out of it, and how they chose in 1814 and 1815, read by a historian, a strategist and a psychologist, with the costs left in.",
  introduction:
    "In May 1804 Napoleon named eighteen marshals of the Empire, four of them old generals of the Republic given the rank as an honour; by 1815 there were twenty-six. They had been sergeants, lawyers, a printer, a painter, officers of the old army and a Polish prince. Under his eye most of them won; given armies of their own, in Spain, in 1813 and elsewhere, many of them lost, though Masséna at Zurich, Davout at Auerstedt and Suchet in Aragon did not. In 1814 they told him to abdicate, and in 1815 they divided: some rallied to him, some kept their oath to the king, one was shot by a firing squad and one was murdered by a mob. This volume asks why men who won under Napoleon’s eye so often failed out of it, and how much of the answer Napoleon wrote himself.",
  question:
    "Why did men who won under Napoleon’s eye so often fail out of it: their talent, his system, or the problems he handed them, and how much of the answer was written by Napoleon himself?",
  parts: [
    "Orientation",
    "Making a marshal",
    "Under his eye",
    "Out of his sight",
    "The reckoning",
    "What remains",
  ],
  lessons: [
    {
      slug: "how-to-read-the-marshals",
      title: "Whose record? Reading the marshals",
      part: "Orientation",
      themes: ["judgement", "communication"],
      people: [
        "jacques-etienne-macdonald",
        "nicolas-charles-oudinot",
        "andre-massena",
        "auguste-de-marmont",
        "louis-alexandre-berthier",
        "emmanuel-de-grouchy",
      ],
      claim:
        "When the record of a group of subordinates was written by their chief in exile and by the subordinates in their own defence, each account tends to place failure with someone else, so a reader must set the witnesses against each other before judging any one of them.",
      inBrief: {
        strength:
          "The marshals left a rich and contradictory record: their own memoirs, their families’ memorials, Napoleon’s verdicts at St Helena and the judgements of soldiers who studied them.",
        shadow:
          "Almost every witness had a case to make, and the most quoted sayings about the marshals come from books that give no source.",
      },
      moment: {
        text: "On St Helena in 1816 Napoleon talked to the Count de Las Cases about the men who had served him. Las Cases records him saying that he had been betrayed by a marshal he might call his son, by Murat, whom he had raised from a soldier to a king, and by Berthier, a mere goose whom he had turned into a kind of eagle; that Macdonald had been faithful; and that vanity had been Marmont’s ruin. A few weeks later he dictated an account of Waterloo in which Grouchy, by stopping at Gembloux and losing hours on the 18th, carried much of the blame. By then several of the marshals were writing their own accounts.",
        evidence: "fact",
        refs: [
          { source: 0, locator: "vols. I–II, pp. 177, 384–385" },
          { source: 1, locator: "pp. 298–299" },
        ],
      },
      episodes: [
        {
          title: "The emperor’s verdicts",
          text: "Las Cases’s Napoleon judges his marshals by character, coolly and, Las Cases says, without animosity: vanity was Marmont’s ruin, Augereau’s conduct came from his want of information, Berthier’s from want of spirit. In the account of Waterloo the faults are operational and specific: Grouchy lost sight of Blücher for most of a day and arrived before Wavres in the afternoon when he should have been there in the morning. None of these verdicts mentions the orders that Napoleon and his staff sent. Las Cases, who chose to follow Napoleon into exile, presents the conversations as his master’s words; he is a witness with a stake.",
          evidence: "fact",
          refs: [
            { source: 0, locator: "vols. I–II, pp. 177, 384–385" },
            { source: 1, locator: "pp. 298–299" },
          ],
          battleSlugs: ["ligny", "waterloo"],
        },
        {
          title: "Macdonald on the Katzbach",
          text: "Macdonald’s Recollections tell the Katzbach as a battle lost by others: his orders were clearly given and none properly carried out; Souham never made his turning march; Sebastiani took his cavalry and guns up the plateau against orders; the losses, apart from the guns and one division, were small. His editor, Camille Rousset, adds a footnote quoting Marbot, who says that the day after the battle Macdonald told his generals and colonels that the defeat was due to one man only, himself. Petre, writing from the German official histories, judges the marshal’s memoir a defence with little in it.",
          evidence: "fact",
          refs: [
            { source: 2, locator: "pp. 216–221" },
            { source: 4, locator: "ch. XV, pp. 256–258" },
          ],
          battleSlugs: ["katzbach"],
        },
        {
          title: "A widow’s Gross Beeren",
          text: "Oudinot’s memoir, compiled from his widow’s papers, says he had warned Napoleon that the march on Berlin was dangerous; that he ordered his three corps to converge on Gross Beeren and wait for him; and that Reynier went beyond those orders and was caught alone. It quotes Napoleon at St Helena calling the operation a useful reconnaissance. Petre prints Napoleon’s orders to Ney, Oudinot’s successor, which say Oudinot never attacked and let one of his corps attack separately. The same man is judged both ways by Napoleon, at different times.",
          evidence: "fact",
          refs: [
            { source: 3, locator: "pp. 229–232" },
            { source: 4, locator: "pp. 263–264" },
          ],
          battleSlugs: ["gross-beeren"],
        },
        {
          title: "Masséna’s papers and his critic",
          text: "Koch’s Mémoires de Masséna, written from the marshal’s papers, tell Zurich as a model campaign, quote Jomini’s praise and answer Bernadotte’s criticism. Clausewitz, reading the same campaign in 1834, calls Masséna a resolute divisional general but not a decisive strategist, and quotes Bonaparte’s own remark that away from battle Masséna was the most confused man in the world. Even the anecdotes drift: Dunn-Pattison gives Masséna’s comment on his baton twice in the same book, once as a grunted ‘Yes, one of fourteen’ and once as ‘Oh, there are fourteen of us’ said to Thiébault, without a source for either.",
          evidence: "fact",
          refs: [
            { source: 5, locator: "ch. VII, pp. 405–408" },
            { source: 6, locator: "§ 84" },
            { source: 7, locator: "introduction; ch. III" },
          ],
          battleSlugs: ["zurich-1799"],
        },
      ],
      witnesses: [
        {
          who: "Napoleon, as Las Cases records him",
          stake:
            "The fallen emperor explaining his fall, to a companion who chose exile with him.",
          says: "He was betrayed by men he had made; his marshals failed through character or carelessness.",
          refs: [{ source: 0 }, { source: 1 }],
        },
        {
          who: "Macdonald, in his Recollections",
          stake: "A marshal defending the defeat that cost him an army.",
          says: "His orders were sound; his subordinates did not carry them out.",
          refs: [{ source: 2 }],
        },
        {
          who: "The Duchesse de Reggio, through Stiegler",
          stake: "A widow compiling her husband’s memorial.",
          says: "Oudinot foresaw the danger, gave wise orders and saved his army corps.",
          refs: [{ source: 3 }],
        },
        {
          who: "Clausewitz, in 1834",
          stake:
            "A Prussian staff officer and critic, writing about an enemy from outside the French camp.",
          says: "Masséna was a resolute divisional general but not a decisive strategist.",
          refs: [{ source: 6 }],
        },
      ],
      strategist: [
        {
          text: "Each kind of witness answers a different question. Napoleon’s verdicts and the marshals’ memoirs were written after the outcome was known, to assign responsibility for it; they are evidence of how the writers wanted the decisions to be seen. The orders, dates and movements inside them can be checked against each other and against the other side’s accounts, as Petre and Clausewitz did. The strategist’s rule is to judge a decision by what the marshal could know when he made it, and the memoirs are often the only record of that.",
          evidence: "interpretation",
          refs: [
            { source: 4, locator: "pp. 256–258, 263–264" },
            { source: 6, locator: "§ 84" },
          ],
        },
        {
          text: "The verdicts also shape the volume’s question. If the marshals failed through vanity, stupidity or lack of spirit, as Las Cases’s Napoleon says, the answer is talent; if their orders were not carried out, as Macdonald says, it is the subordinates; if the plan was impossible, as Oudinot’s widow says, it is the problem. None of them says the system was at fault, which is the answer the next lessons test.",
          evidence: "interpretation",
          refs: [
            { source: 0, locator: "vols. I–II, pp. 177, 384–385" },
            { source: 2, locator: "pp. 216–221" },
            { source: 3, locator: "pp. 229–232" },
          ],
        },
      ],
      psychologist: [
        {
          mechanism: "Self-serving attribution",
          base: "meta-analysis",
          text: "A meta-analysis of 266 studies found a large and nearly universal tendency for people to explain their successes by lasting qualities of their own and their failures by other causes. It would predict what the memoirs show: defeats explained by subordinates, weather and impossible orders. It would predict the same of Napoleon’s verdicts, which place the defeats of 1813–1815 with the men he chose.",
          evidence: "interpretation",
          refs: [{ source: 8 }],
          limit:
            "The studies measure how living people explain events in their own lives, mostly in surveys and experiments, and the bias varies with age and culture; the abstract says nothing of memoirs written decades later. It suggests what to look for, not what any marshal thought.",
        },
      ],
      shadow: {
        text: "Discounting every memoir can become a lazy cynicism. Some witnesses admitted fault, if Marbot is to be believed about Macdonald; Napoleon’s verdicts were not all hostile: Dunn-Pattison records him at St Helena granting Berthier all the qualities of a good chief of staff, and telling O’Meara that of the generals of France he preferred Suchet. And the critics have their own stakes: Clausewitz wrote as an enemy and a theorist, Dunn-Pattison for a British reader hostile to Napoleon, and Koch as Masséna’s editor. The rule is not to believe no one but to know what each witness wanted.",
        evidence: "interpretation",
        refs: [
          { source: 2, locator: "p. 221, note" },
          { source: 7, locator: "chs. I, XI" },
          { source: 5, locator: "ch. VII" },
        ],
      },
      counterCase: {
        text: "Ulysses S. Grant, writing his memoirs in 1884–85 to pay his debts, began with a different intention. His preface says he wrote with a sincere desire to avoid doing injustice to anyone on either side, admits that many deserving men would go unmentioned, and sends readers to the reports of individual commanders for the full history of their deeds. Whether he kept that promise is tested in the opening lesson of the Grant and Lee volume; what the preface shows is a commander-author who invited the reader to check him against his subordinates.",
        evidence: "interpretation",
        refs: [{ source: 9, locator: "preface" }],
        commanderSlug: "ulysses-s-grant",
        battleSlugs: [],
      },
      cost: {
        text: "Memoirs written to assign blame leave out the people who paid. Petre records soldiers drowned in the flooded Neisse after the Katzbach and a division cut off and forced to surrender; the Saxons broke at Gross Beeren under fire they could not answer in the rain. These men appear in the marshals’ accounts, if at all, as the evidence of someone else’s mistake.",
        evidence: "fact",
        refs: [
          { source: 4, locator: "pp. 255–258, 261–262" },
          { source: 2, locator: "p. 220" },
        ],
      },
      transfer: {
        holdsWhen: [
          "The account of a failure was written by someone whose reputation depended on it.",
          "Several witnesses describe the same event and each blames a different person.",
        ],
        failsWhen: [
          "There is a record made at the time, such as orders or dispatches, that the witnesses cannot reshape.",
          "A witness admits a fault that costs him something.",
        ],
        questions: [
          "Whose account of your last failure is the one others will read, and what did its author need?",
          "What record made at the time could check it?",
          "When did you last accept blame in a way that cost you something?",
        ],
      },
      bearsOn:
        "The volume asks how much of the answer was written by Napoleon himself. This lesson shows that much of it was: the verdicts of St Helena judge the marshals by character and leave his own orders out. But the marshals wrote too, and blamed their subordinates or his plans. The lessons that follow use the record made at the time, and the critics from outside, to test all three.",
      questions: [
        {
          prompt:
            "According to Las Cases, what did Napoleon say at St Helena of Berthier?",
          choices: [
            "That he had been the best chief of staff in Europe.",
            "That Berthier, a mere goose, had been turned by him into a kind of eagle, and had betrayed him.",
            "That Berthier had been faithful to the end.",
          ],
          answer: 1,
          explanation:
            "Las Cases records the remark among Napoleon’s list of betrayals; it is Napoleon’s case, not a judgement of Berthier’s work.",
        },
        {
          prompt:
            "What does Rousset’s footnote, quoting Marbot, add to Macdonald’s own account of the Katzbach?",
          choices: [
            "That Macdonald told his officers the defeat was due to him alone.",
            "That Napoleon had ordered the attack.",
            "That the Prussians had more cavalry than the French.",
          ],
          answer: 0,
          explanation:
            "The memoir blames others; the footnote reports a confession. Marbot is himself an unreliable witness, so the two must be weighed.",
        },
        {
          prompt:
            "Why does Dunn-Pattison’s book give two versions of Masséna’s remark about his baton?",
          choices: [
            "Because Masséna said it twice.",
            "The book gives no source for either, so a reader cannot tell which, if either, Masséna said.",
            "Because one version is in French.",
          ],
          answer: 1,
          explanation:
            "Unreferenced anecdotes change in the retelling; the lesson uses them only with the book that prints them.",
        },
      ],
      sourceCheck: {
        question: "Who lost the Katzbach?",
        witnesses: [
          {
            label: "Macdonald’s Recollections",
            claim:
              "His orders were clear; Souham, Sebastiani and the artillery did not carry them out.",
          },
          {
            label: "Marbot, quoted by Rousset",
            claim:
              "Macdonald told his officers the defeat was due to himself alone.",
          },
          {
            label: "Petre, 1912",
            claim:
              "The blame must be borne by Macdonald; Napoleon’s instructions, intelligently carried out, should have prevented it.",
          },
        ],
        prompt: "How should a reader weigh these?",
        options: [
          {
            text: "Accept the memoir: the marshal knew best what he ordered.",
            feedback:
              "He knew what he ordered, but he also had the most reason to place the blame elsewhere.",
          },
          {
            text: "Read the memoir for the orders and the sequence, check them against Petre’s account from the other side, and treat both the defence and the confession as claims.",
            feedback:
              "Each witness contributes something checkable; none settles the question alone.",
            best: true,
          },
          {
            text: "Accept Marbot: a confession is always true.",
            feedback:
              "Marbot is a lively but unreliable memoirist, and he too had reasons to tell a good story.",
          },
        ],
        battleSlug: "katzbach",
      },
      seminar: {
        prompt:
          "Take one defeat of a marshal and write two paragraphs: one as the marshal’s memoir would tell it, one as Napoleon’s verdict would. Then name a record made at the time that could decide between them.",
        guidance:
          "Use the Katzbach, Gross Beeren or Waterloo. Keep to what the sources read here say, and say where each account leaves something out.",
      },
      sources: [
        s.lasCases12,
        s.lasCases3,
        s.macdonald,
        s.oudinot,
        s.petre,
        s.koch,
        s.clausewitz,
        s.dp,
        s.mezulis,
        s.grant,
      ],
    },
    {
      slug: "the-autumn-of-1813",
      title: "The autumn of 1813: three marshals alone",
      part: "Out of his sight",
      themes: ["organisation", "judgement"],
      people: [
        "nicolas-charles-oudinot",
        "jacques-etienne-macdonald",
        "michel-ney",
        "jean-baptiste-bernadotte",
        "louis-alexandre-berthier",
      ],
      claim:
        "When a commander who has led a corps well is given several corps without a staff to match, he may fail even with sound guidance and enough troops, because commanding an army is a different task, not a larger one.",
      inBrief: {
        strength:
          "Napoleon’s guidance in August 1813 was detailed and clear, and each marshal knew how Napoleon fought.",
        shadow:
          "Within a fortnight three marshals lost three battles, each by fighting as a corps commander while his army fought in pieces.",
      },
      moment: {
        text: "On 23 August 1813 Napoleon left the army facing Blücher in Silesia to Macdonald and hurried back to Dresden. Oudinot was already marching on Berlin with three corps. Within a fortnight Oudinot was beaten at Gross Beeren, Macdonald on the Katzbach and Ney, sent to replace Oudinot, at Dennewitz. In a note of 30 August Napoleon wrote of the demonstrated incapacity of his lieutenants as a reason to keep himself at the centre.",
        evidence: "fact",
        refs: [
          { source: 0, locator: "pp. 250, 265–268" },
          { source: 1, locator: "pp. 5–6" },
        ],
      },
      episodes: [
        {
          title: "Gross Beeren",
          text: "Oudinot advanced through woods and marshes in three columns without an advance guard or a cavalry screen, and marched with his own corps on the left, out of touch with his right. Only Reynier’s corps came out of the forest, at Gross Beeren, where Bülow attacked it in the evening rain; Bertrand stood still at Blankenfelde and the XII Corps arrived after dark. Oudinot withdrew. Keefe finds no evidence that he had an army staff: he used his corps staff for both jobs.",
          evidence: "fact",
          refs: [
            { source: 0, locator: "pp. 258–264" },
            { source: 1, locator: "pp. 10–17" },
          ],
          battleSlugs: ["gross-beeren"],
        },
        {
          title: "The Katzbach",
          text: "Macdonald’s instructions prescribed a defensive role until the enemy attacked. He advanced instead, believing Blücher was retreating, on a wide front in heavy rain, with Souham’s corps sent on a long march round the enemy’s flank and two divisions detached far to the right. Blücher attacked the French centre as it climbed to the plateau; Souham arrived late and in the wrong place, and the army fell back across flooded rivers. Keefe notes that Macdonald’s own corps was under Gérard, while Oudinot kept command of his corps as well as the army.",
          evidence: "fact",
          refs: [
            { source: 0, locator: "pp. 250–258" },
            { source: 1, locator: "pp. 19–30" },
            { source: 2, locator: "pp. 216–220" },
          ],
          battleSlugs: ["katzbach"],
        },
        {
          title: "Dennewitz",
          text: "Ney arrived at Wittenberg with two or three staff officers; Oudinot kept his corps and the staff that had served the army. Ney marched without a screen, did not expect a battle, and when Bertrand met Tauentzien and Bülow at Dennewitz he went forward and fought beside him. When Reynier and Oudinot had at last secured the left at Gölsdorf, Ney, judging by what he could see through the dust, called Oudinot to the right. Oudinot obeyed to the letter; the Saxons broke and the army fled.",
          evidence: "fact",
          refs: [
            { source: 0, locator: "pp. 271–277" },
            { source: 1, locator: "pp. 30–40" },
            { source: 3, locator: "pp. 232–234" },
          ],
          battleSlugs: ["dennewitz"],
        },
        {
          title: "The missing staff",
          text: "Keefe sets the three defeats against Napoleon’s own headquarters, with its large staff and its aides acting as his eyes, and finds that none of the marshals had anything like it: Berthier and the imperial staff stayed with Napoleon. Napoleon’s guidance, seventy-six letters to the marshals and seventy-eight more through Berthier between 1 August and 5 September by Keefe’s count, was adequate; what failed was the marshals’ ability to see and control several corps once they were moving.",
          evidence: "interpretation",
          refs: [{ source: 1, locator: "pp. 41–45" }],
          battleSlugs: ["dresden"],
        },
      ],
      witnesses: [
        {
          who: "Napoleon, in his orders to Ney, as Petre prints them",
          stake:
            "The commander who chose Oudinot and had to explain the failure.",
          says: "Oudinot never attacked the enemy and let one of his corps attack alone.",
          refs: [{ source: 0, locator: "p. 264" }],
        },
        {
          who: "Petre, 1912",
          stake:
            "A British campaign historian writing from the German official accounts.",
          says: "The blame falls on the marshals, and on Napoleon only for choosing men fit at most for corps command.",
          refs: [{ source: 0, locator: "pp. 257–258, 264" }],
        },
        {
          who: "Keefe, 1994–95",
          stake:
            "A US Army officer at the School of Advanced Military Studies, writing about command and control.",
          says: "The guidance was adequate and the talent was there; the marshals could not control their forces once in motion.",
          refs: [{ source: 1, locator: "pp. 41–45" }],
        },
        {
          who: "Oudinot’s memoir",
          stake: "His family’s defence.",
          says: "The plan was impracticable and the march dangerous; Reynier and Ney were at fault.",
          refs: [{ source: 3, locator: "pp. 229–234" }],
        },
      ],
      strategist: [
        {
          text: "Judged by what each marshal could know, the problem was harder than Napoleon’s letters admitted. The allies had agreed at Trachenberg to avoid battle with Napoleon and fight his lieutenants; Napoleon called the Army of the North a rabble; the ground south of Berlin and the rain in Silesia slowed every column. Each marshal then did what a good corps commander does: Oudinot stayed with his corps, Macdonald rode forward to clear the jam on the plateau, Ney led from the front. Each lost sight of the army as a whole.",
          evidence: "interpretation",
          refs: [
            { source: 1, locator: "pp. 4–5, 9, 27, 37" },
            { source: 0, locator: "pp. 263, 269" },
          ],
        },
        {
          text: "The alternatives were open at the time. Petre argues that Oudinot should have united his columns behind the edge of the forest before debouching, that Macdonald should have waited on the Bober as instructed, and that Ney should have held his right and reinforced his left. None needed genius; each needed the commander to see the whole field and keep his corps together.",
          evidence: "interpretation",
          refs: [{ source: 0, locator: "pp. 257, 263, 276–277" }],
        },
      ],
      psychologist: [
        {
          mechanism: "None offered",
          base: "none",
          text: "Research on how people behave when promoted beyond familiar work might bear on the marshals’ reversion to corps command, but none was read for this volume. Keefe’s argument is organisational, about staffs and the step from corps to army, and the lesson rests on it.",
          evidence: "interpretation",
          refs: [],
          limit:
            "No mechanism is offered; the explanation is the historians’ reading of the marshals’ conduct, not a psychological finding.",
        },
      ],
      shadow: {
        text: "The staff explanation can excuse too much. Davout at Auerstedt and Masséna at Zurich won with corps staffs; Macdonald chose to detach two divisions and to advance against his instructions; Oudinot chose not to screen his front. Petre and Grouard, whom he follows, put the failure on the men. And Napoleon chose them: he took the offensive in every direction at once, and left the army of Berlin to a marshal he thought fit, then to another who, by Petre’s judgement, was hardly better suited.",
        evidence: "interpretation",
        refs: [
          { source: 0, locator: "pp. 257, 264, 268–269" },
          { source: 1, locator: "pp. 2–3" },
        ],
        battleSlugs: ["jena-auerstedt", "zurich-1799"],
      },
      counterCase: {
        text: "On the other side of the Katzbach, Blücher commanded an allied army with Gneisenau and Müffling as his principal staff officers, as the 1911 Britannica records. In the blinding rain it was they who rode forward, saw the French cavalry and infantry climbing to the plateau and judged that Yorck could attack before the French were formed, by Petre’s account. An army commander with a staff that could see for him turned the same weather that blinded Macdonald into an advantage.",
        evidence: "interpretation",
        refs: [{ source: 5 }, { source: 0, locator: "p. 254" }],
        commanderSlug: "august-von-gneisenau",
        battleSlugs: ["katzbach"],
      },
      cost: {
        text: "The soldiers paid for each lost connection between columns. Petre records the French drowned in the flooded Neisse, Prussian landwehr soaked and shoeless after the Katzbach, Puthod’s division cut off and forced to surrender, the Saxons at Gross Beeren unable to fire in the rain, and at Dennewitz an army whose retreat became a rout. The 1911 Britannica notes that Dennewitz, won by Prussians alone, made Bülow’s name; it also left thousands of prisoners in allied hands.",
        evidence: "fact",
        refs: [
          { source: 0, locator: "pp. 255–258, 261, 275–276" },
          { source: 6 },
        ],
      },
      transfer: {
        holdsWhen: [
          "Someone who ran one unit well is given several, with no more help than before.",
          "The new task requires seeing and coordinating parts that cannot see each other.",
        ],
        failsWhen: [
          "The leader is given a staff, or builds one, that can see and report for him.",
          "The task is one where personal presence at a single point still decides the result.",
        ],
        questions: [
          "What did you stop doing when your job grew, and what did you keep doing out of habit?",
          "Who sees for you the parts you cannot see?",
          "When you last stepped in to do a subordinate’s job, what did you stop watching?",
        ],
      },
      bearsOn:
        "This lesson gives the strongest evidence for the system answer: men who had won for years under Napoleon’s eye failed together, in the same fortnight, when given armies without staffs. But the problem answer is real too, since the allies chose to fight only the lieutenants; and the talent answer survives in Petre’s judgement and in the choices each marshal made. Napoleon’s own note of 30 August blamed his lieutenants’ incapacity while he was planning to attack in every direction at once.",
      questions: [
        {
          prompt:
            "What had the allies agreed at Trachenberg, according to Keefe?",
          choices: [
            "To attack Napoleon himself wherever he was.",
            "To avoid a decisive battle where Napoleon commanded in person and to attack his other armies.",
            "To make peace if Berlin was threatened.",
          ],
          answer: 1,
          explanation:
            "The plan made the marshals’ independent commands the allies’ chosen targets.",
        },
        {
          prompt:
            "What did Keefe find when he examined Oudinot’s command arrangements before Gross Beeren?",
          choices: [
            "Oudinot had a large army staff.",
            "Oudinot commanded the army while keeping command of his own corps, with no evidence of a separate army staff.",
            "Oudinot left all decisions to Reynier.",
          ],
          answer: 1,
          explanation:
            "Keefe contrasts this with Macdonald, who handed his corps to Gérard.",
        },
        {
          prompt:
            "Why, in Petre’s and Keefe’s accounts, did Oudinot’s move to the right at Dennewitz matter?",
          choices: [
            "It reinforced the decisive point.",
            "It left the Saxons on the left without support just as the left had been secured, and they broke.",
            "It cut the allies’ line of retreat.",
          ],
          answer: 1,
          explanation:
            "Ney, fighting with Bertrand, could not see the left; Oudinot obeyed without explaining what he saw.",
        },
      ],
      sourceCheck: {
        question: "Why did the three marshals fail?",
        witnesses: [
          {
            label: "Napoleon, in his orders to Ney",
            claim: "Oudinot never attacked and let one corps fight alone.",
          },
          {
            label: "Petre, 1912",
            claim:
              "The marshals were at most fit for corps command; Napoleon’s instructions would have prevented disaster.",
          },
          {
            label: "Keefe, 1994–95",
            claim:
              "They knew Napoleonic warfare and had adequate guidance; they lacked staffs and could not control their forces.",
          },
        ],
        prompt: "Which reading does the evidence best support?",
        options: [
          {
            text: "Talent: the marshals were not good enough.",
            feedback:
              "They had won for twenty years; and Petre’s alternatives needed no genius, only control.",
          },
          {
            text: "Mostly the system, with the marshals’ own choices making it worse: no army staffs, an offensive in every direction, and men who fell back on corps command.",
            feedback:
              "This keeps Keefe’s structural point without excusing the choices Petre identifies.",
            best: true,
          },
          {
            text: "Bad luck: the rain and the ground decided it.",
            feedback:
              "The weather hurt both sides; Blücher’s staff turned it to his advantage.",
          },
        ],
        campaignSlug: "german-campaign-of-1813",
      },
      seminar: {
        prompt:
          "You are Oudinot on 22 August 1813, at the edge of the forest south of Berlin. Draft your orders for the 23rd, and say who will tell you what is happening in each column.",
        guidance:
          "Use only what Oudinot knew: the allied outposts driven in, the roads, Napoleon’s letters and his low opinion of the enemy. Then compare your orders with Petre’s suggested alternative.",
      },
      sources: [
        s.petre,
        s.keefe,
        s.macdonald,
        s.oudinot,
        s.dp,
        s.ebBlucher,
        s.ebBulow,
      ],
    },
    {
      slug: "the-hundred-days",
      title: "The Hundred Days: twenty-six answers",
      part: "The reckoning",
      themes: ["ethics", "judgement"],
      people: [
        "michel-ney",
        "louis-nicolas-davout",
        "jean-de-dieu-soult",
        "emmanuel-de-grouchy",
        "nicolas-charles-oudinot",
        "jacques-etienne-macdonald",
        "auguste-de-marmont",
        "claude-victor-perrin",
        "louis-gabriel-suchet",
        "guillaume-marie-anne-brune",
        "louis-alexandre-berthier",
        "joachim-murat",
        "edouard-mortier",
        "bon-adrien-jeannot-de-moncey",
        "jean-baptiste-jourdan",
      ],
      claim:
        "When an oath to a returning leader and an oath to the government that replaced him cannot both be kept, the choice may turn on where a subordinate stands when the news arrives and what he is told others have done, and the record will judge him by an outcome he could not know.",
      inBrief: {
        strength:
          "Some marshals chose openly and paid for it: Oudinot refused Napoleon to his face, Macdonald escorted the king to the frontier, Davout served Napoleon without having broken an oath.",
        shadow:
          "Ney promised the king one thing and did the opposite within days, and the choices of 1815 were judged by Waterloo, which none of them could foresee.",
      },
      moment: {
        text: "In March 1815 Napoleon landed from Elba. Ney, sent to Besançon to stop him, told the king he would bring him back in an iron cage. By the time he reached Lons-le-Saunier his troops were deserting, the princes had left Lyon, and emissaries from Napoleon told him that all the marshals had promised to go over and that the powers had approved. Ney went over. Dunn-Pattison, reading the trial evidence, concludes that he set out meaning to stay loyal and that his moral courage failed him.",
        evidence: "fact",
        refs: [{ source: 0, locator: "ch. VII" }],
      },
      episodes: [
        {
          title: "Lons-le-Saunier",
          text: "Ney’s choice was made in a few days, under pressure from his own soldiers and from news, partly false, of what the other marshals had done. Dunn-Pattison sets against it one of Ney’s subordinates, who broke his sword rather than break his word. Ney then commanded the left wing in Belgium and, at Waterloo, sought a death he did not find.",
          evidence: "fact",
          refs: [{ source: 0, locator: "ch. VII" }],
          battleSlugs: ["waterloo"],
          campaignSlugs: ["waterloo-campaign"],
        },
        {
          title: "Twenty-six answers",
          text: "The marshals divided. Davout, who had never been allowed to take the oath to the king, became Napoleon’s minister of war; Soult became his chief of staff; Suchet raised an army on the Alpine frontier; Brune commanded in the south; Mortier rejoined and fell ill; Grouchy received the last baton. Oudinot, summoned to Paris, told Napoleon he would serve no one since he could not serve him. Macdonald escorted Louis XVIII to the Belgian frontier and then lived quietly in Paris; Marmont and Victor went with the king to Ghent. Berthier withdrew to Bamberg, where he fell to his death. Murat, king of Naples, dealt with both sides and lost his throne. For Moncey and Jourdan the sources disagree: Dunn-Pattison has Moncey rallying and Jourdan staying with the king, the 1911 Britannica the reverse.",
          evidence: "fact",
          refs: [
            {
              source: 0,
              locator: "chs. I–II, V, VIII–X, XI, XIII–XIV, XVI–XIX, XXIII",
            },
            { source: 3 },
            { source: 4 },
          ],
          battleSlugs: ["ligny"],
        },
        {
          title: "Without Berthier",
          text: "Soult was a corps and army commander, not a chief of staff, and Dunn-Pattison says the friction showed: Napoleon constantly lamented the loss of Berthier, and at Waterloo, told that Soult had sent one officer to warn Grouchy of the Prussians, said that Berthier would have sent six. The book gives no source for the remark. At St Helena Napoleon’s account put the blame on Grouchy’s lost hours, not on the staff that had carried his orders.",
          evidence: "fact",
          refs: [
            { source: 0, locator: "ch. V" },
            { source: 1, locator: "pp. 298–299" },
          ],
          battleSlugs: ["ligny", "waterloo"],
        },
        {
          title: "The price",
          text: "After Waterloo the choices were judged by the result. Brune was murdered by a royalist mob at Avignon; Ney was tried by the peers, Marmont among his judges, and shot; Murat was shot after landing in Calabria; Moncey, who refused to preside over Ney’s court martial, lost his rank and was imprisoned. Those who had kept their oath to the king, Macdonald, Oudinot, Victor and Marmont, were rewarded. At St Helena Napoleon listed Marmont, Murat and Berthier among those who had betrayed him and named Macdonald among the faithful.",
          evidence: "fact",
          refs: [
            { source: 0, locator: "chs. II, VII, X, XIII, XVI" },
            { source: 3 },
            { source: 2, locator: "vols. I–II, pp. 384–385" },
          ],
          battleSlugs: ["waterloo"],
        },
      ],
      witnesses: [
        {
          who: "Oudinot, as Dunn-Pattison reports him",
          stake:
            "A marshal refusing his former master to his face, recounted by a British biographer.",
          says: "He had sworn allegiance to the king at Napoleon’s own command and could not break his oath.",
          refs: [{ source: 0, locator: "ch. XXIII" }],
        },
        {
          who: "Ney, at his trial",
          stake:
            "A marshal facing execution, refusing a legal escape that would have denied his nationality.",
          says: "He was a Frenchman and would die one.",
          refs: [{ source: 0, locator: "ch. VII" }],
        },
        {
          who: "Napoleon, as Las Cases records him",
          stake: "The man the marshals had abandoned or followed.",
          says: "He had been betrayed by men he had made; Macdonald had been faithful.",
          refs: [{ source: 2, locator: "vols. I–II, pp. 384–385" }],
        },
        {
          who: "Dunn-Pattison, 1909",
          stake: "A British biographer hostile to Napoleon.",
          says: "Ney meant to remain loyal to the king, and his moral courage failed him.",
          refs: [{ source: 0, locator: "ch. VII" }],
        },
      ],
      strategist: [
        {
          text: "In March 1815 no marshal could know that Napoleon would be beaten within a hundred days. What each could see was local: his own troops deserting or holding, the king’s ministers leaving, the news he was given of the others. Ney’s soldiers were going over around him; Oudinot’s at Metz refused to march, and he went home rather than lead them either way; Macdonald, at Lyon and then Lille, saw the king’s cause collapse and still escorted him out. Similar situations produced different choices.",
          evidence: "interpretation",
          refs: [{ source: 0, locator: "chs. VII, IX, XXIII" }],
        },
        {
          text: "For Napoleon the choices were also a matter of capability. With Berthier gone, he made Soult chief of staff and kept Davout, the most able of those who came back, in Paris as minister of war. Dunn-Pattison’s account of the campaign’s staff work, and Napoleon’s own later blame of Grouchy, show how much the army of 1815 depended on the men who were missing.",
          evidence: "interpretation",
          refs: [
            { source: 0, locator: "chs. V, VIII" },
            { source: 1, locator: "pp. 298–299" },
          ],
        },
      ],
      psychologist: [
        {
          mechanism: "Conformity",
          base: "review",
          text: "A systematic review of conformity research since 2004 finds that people widely adjust their judgements to those around them, across many settings, with age, gender, culture and context shaping how much. It may help explain why the news that all the marshals had gone over, true or not, weighed on Ney at Lons-le-Saunier, among soldiers who were themselves going over.",
          evidence: "interpretation",
          refs: [{ source: 5 }],
          limit:
            "The review covers experiments and online studies, read here only in abstract; it cannot say what Ney felt, and Oudinot, in the same position, refused.",
        },
      ],
      shadow: {
        text: "Judging the choices of 1815 by Waterloo is unfair to both sides. Had Napoleon won, Oudinot and Macdonald might be remembered as the men who failed him. Keeping the oath to the king had its own costs: Marmont sat among the peers who condemned Ney, and Victor, by Dunn-Pattison’s account, examined the conduct of officers in the Hundred Days with a severity his old comrades never forgave.",
        evidence: "interpretation",
        refs: [{ source: 0, locator: "chs. X, XIX" }],
      },
      counterCase: {
        text: "Robert E. Lee faced a conflict of oaths in 1861. In March he swore allegiance to the United States on his promotion; in April, when Virginia seceded and he was offered command of Union forces raised to protect Washington, he spent two days considering his future, resigned on 20 April and a few days later accepted command of Virginia’s forces. Elizabeth Brown Pryor’s entry describes loyalties to country, army, state and family that could no longer be kept together; it also records that Lee defended slavery throughout his life. A choice between oaths is not settled by its difficulty: the cause chosen matters too.",
        evidence: "interpretation",
        refs: [{ source: 6 }],
        commanderSlug: "robert-e-lee",
        battleSlugs: [],
      },
      cost: {
        text: "The soldiers of 1815 paid for their commanders’ choices at Ligny and Waterloo, and in the south the White Terror that killed Brune killed others too. The marshals’ choices also divided families of officers and soldiers who had served together for twenty years.",
        evidence: "fact",
        refs: [{ source: 0, locator: "chs. VII, XVI" }],
      },
      transfer: {
        holdsWhen: [
          "A leader owes loyalty to two authorities that have become enemies.",
          "The people around him are already choosing, and he hears reports of what others have done.",
        ],
        failsWhen: [
          "The leader has made only one commitment, as Davout had.",
          "He has time and distance to decide, away from the pressure of his own followers.",
        ],
        questions: [
          "Which of your commitments could one day conflict, and which would you keep?",
          "Whose example would you be told others had followed, and how would you check it?",
          "How should you be judged if you chose well and lost?",
        ],
      },
      bearsOn:
        "This lesson answers the volume’s second thread: what the marshals owed Napoleon and what he owed them. The twenty-six gave different answers, and the evidence does not support one rule. It also bears on the first question: in 1815 Napoleon fought without Berthier and without Davout in the field, and at St Helena he placed the defeat on Grouchy.",
      questions: [
        {
          prompt:
            "According to Dunn-Pattison, why could Davout rally to Napoleon in 1815 without breaking an oath?",
          choices: [
            "Because the king had released him.",
            "Because the king had refused to let him take the oath of allegiance.",
            "Because he was in Hamburg when the oath was taken.",
          ],
          answer: 1,
          explanation:
            "Of all the marshals, Dunn-Pattison says, only Davout could hasten to Napoleon without a stain on his honour.",
        },
        {
          prompt:
            "What did Oudinot tell Napoleon in 1815, by Dunn-Pattison’s account?",
          choices: [
            "That he would command the Guard.",
            "That he had sworn allegiance to the king at Napoleon’s own command and could not break it, and would serve no one.",
            "That he would join Murat in Italy.",
          ],
          answer: 1,
          explanation:
            "He went home to Jeand’Heurs and served the Bourbons after Waterloo.",
        },
        {
          prompt:
            "On what do Dunn-Pattison and the 1911 Britannica disagree about Moncey and Jourdan in 1815?",
          choices: [
            "Their ages.",
            "Which of them rallied to Napoleon and which stayed neutral or loyal to the king.",
            "Whether they were marshals.",
          ],
          answer: 1,
          explanation:
            "The sources give opposite accounts; the lesson gives both.",
        },
      ],
      seminar: {
        prompt:
          "You are a marshal in Paris on 20 March 1815. Napoleon has returned and the king has gone. Write what you will do, and what you would need to know to decide.",
        guidance:
          "Choose one marshal and use only what he could know: his oath, his troops, the news from the others, his past with Napoleon. Then read what he actually did and how he was judged.",
      },
      sources: [
        s.dp,
        s.lasCases3,
        s.lasCases12,
        s.ebMoncey,
        s.ebJourdan,
        s.capuano,
        s.lee,
      ],
    },
  ],
  inProgress:
    "This volume is being written. Its first lessons are published; the rest are added in reviewed batches.",
};
