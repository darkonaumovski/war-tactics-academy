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
  cerasoli: {
    title:
      "Christopher P. Cerasoli, Jessica M. Nicklin and Michael T. Ford, “Intrinsic motivation and extrinsic incentives jointly predict performance: a 40-year meta-analysis”, Psychological Bulletin 140 (2014), abstract only",
    url: "https://europepmc.org/article/MED/24491020",
    publisher: "Europe PMC",
  },
  arrian326: {
    title: "Arrian, Anabasis of Alexander 3.26 (trans. E. J. Chinnock, 1884)",
    url: "https://en.wikisource.org/wiki/The_Anabasis_of_Alexander/Book_III/Chapter_XXVI",
    publisher: "Wikisource",
  },
  kunisch: {
    title:
      "Johannes Kunisch, “Scharnhorst, Gerhard Johann David von”, Neue Deutsche Biographie 22 (2005), in German",
    url: "https://www.deutsche-biographie.de/sfz22607.html",
    publisher: "Deutsche Biographie",
  },
  pistonLongstreet: {
    title: "William Garrett Piston, “James Longstreet (1821–1904)”",
    url: "https://encyclopediavirginia.org/entries/longstreet-james-1821-1904/",
    publisher: "Encyclopedia Virginia, Virginia Humanities",
  },
  ebCharlesXIV: {
    title:
      "Robert Nisbet Bain, “Charles XIV.” (Encyclopædia Britannica, 11th edition, 1911)",
    url: "https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Charles_XIV.",
    publisher: "Wikisource",
  },
  ebWellington: eb(
    "Wellington,_Arthur_Wellesley,_1st_Duke_of",
    "Wellington, Arthur Wellesley, 1st Duke of",
  ),
  ndbKarl: {
    title:
      "Johann Christoph Allmayer-Beck, “Karl, Erzherzog von Österreich”, Neue Deutsche Biographie 11 (1977), in German",
    url: "https://www.deutsche-biographie.de/pnd118723049.html",
    publisher: "Deutsche Biographie",
  },
  deDreu: {
    title:
      "Carsten K. W. De Dreu and Laurie R. Weingart, “Task versus relationship conflict, team performance, and team member satisfaction: a meta-analysis”, Journal of Applied Psychology 88 (2003), abstract only",
    url: "https://europepmc.org/article/MED/12940412",
    publisher: "Europe PMC",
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
      slug: "the-batons-of-1804",
      title: "The batons of 1804: a rank shared by many",
      part: "Making a marshal",
      themes: ["motivation", "organisation"],
      people: [
        "louis-alexandre-berthier",
        "joachim-murat",
        "bon-adrien-jeannot-de-moncey",
        "andre-massena",
        "pierre-francois-charles-augereau",
        "jean-baptiste-bernadotte",
        "jean-de-dieu-soult",
        "guillaume-marie-anne-brune",
        "jean-lannes",
        "michel-ney",
        "jean-baptiste-bessieres",
        "francois-christophe-kellermann",
        "francois-joseph-lefebvre",
        "dominique-catherine-de-perignon",
        "jean-mathieu-philibert-serurier",
        "jacques-etienne-macdonald",
      ],
      claim:
        "When a leader rewards his senior subordinates with a rank that many share and that carries no authority of its own, he can bind them to his fortune and keep any one of them from rivalling him, but the rank then measures their standing with him rather than their fitness to command, and they compete for his notice.",
      inBrief: {
        strength:
          "The batons rewarded twenty years of victories, tied the Republic’s generals to the new Empire and kept any one of them from standing above the rest.",
        shadow:
          "A rank without authority taught the marshals to compete for one man’s favour, and gave none of them a right to command another.",
      },
      moment: {
        text: "On 19 May 1804, Dunn-Pattison writes, the official gazette named the first marshals of the Empire: fourteen on the active list and four old generals placed in the Senate as honorary marshals, with two batons held back as a reward for future service. He says Napoleon told Roederer that he gave his lieutenants lofty titles so that they could not object to his own, and told the marshals that their rank was merely a civil distinction at his court, carrying no authority: on the battlefield they were generals. Dunn-Pattison gives no source for either remark. The list, he says, caused surprise and dissatisfaction: Masséna received the congratulations with a grunt, one of fourteen, while Macdonald, Marmont, Victor and others thought they should have been on it.",
        evidence: "fact",
        refs: [{ source: 0, locator: "introduction, pp. ix–xi" }],
      },
      episodes: [
        {
          title: "How the list was made",
          text: "Dunn-Pattison explains the choice name by name. Republicans who could not forget their principles were left out, except Jourdan, too great a soldier to pass over. Masséna was there as the greatest soldier of France; Berthier, Murat and Lannes for talent and devotion; Soult, Ney, Davout and Mortier as the coming men of the camps on the Channel; Bessières for a devotion that made him priceless as a subordinate. Augereau and Bernadotte received batons to keep them quiet. Moncey, Brune, Kellermann, Pérignon and Sérurier, whom he calls fortunate mediocrities, stood for the Republic’s victories, and Lefebvre for its extreme wing. Macdonald, Victor, Gouvion Saint-Cyr and Suchet, all able, were in disgrace.",
          evidence: "interpretation",
          refs: [{ source: 0, locator: "introduction, pp. x–xi" }],
          battleSlugs: [],
        },
        {
          title: "Glory he would not share",
          text: "The titles that followed named marshals after their victories: Ney after Elchingen, Davout after Auerstedt, Lannes after Montebello, Masséna after Rivoli, Kellermann after Valmy. Soult wanted to be Duke of Austerlitz, Dunn-Pattison writes, and was refused: the Emperor would not share the glory of that day. After Jena the bulletin left out almost all that Lannes’s corps had done, and Dunn-Pattison thinks Lannes would have given up his command had peace followed. When he called Murat a mountebank, Napoleon answered that it was he alone who gave them both their glory and their success.",
          evidence: "fact",
          refs: [{ source: 0, locator: "chs. V, VI" }],
          battleSlugs: ["austerlitz", "jena-auerstedt"],
        },
        {
          title: "Rivals",
          text: "The rank made the marshals equals, and equals competed. Dunn-Pattison records Ney’s jealousy around Ulm, and at Jena an attack launched before the other corps were in position that Lannes and Soult had to rescue. Lannes, by his account, never overcame his jealousy of his fellow marshals: when Napoleon placed Bessières under him at Aspern-Essling, Lannes sent a junior aide to tell him to charge home, an insult before the army. Lannes himself, the same book says, refused due praise to his fellow generals after Pultusk, and Murat stooped to anything to injure his rivals Lannes and Prince Eugène.",
          evidence: "fact",
          refs: [{ source: 0, locator: "chs. II, VI, VII" }],
          battleSlugs: ["jena-auerstedt", "aspern-essling"],
        },
        {
          title: "Batons earned later",
          text: "Eight more batons followed, and Dunn-Pattison reads them as rewards for service. Victor was restored to favour; after Wagram Macdonald, Oudinot and Marmont received theirs, Suchet for Spain, Gouvion Saint-Cyr for Russia; Poniatowski was sent his on the field of Leipzig, and Grouchy received the last in 1815, to fill a vacancy left by marshals who would not abandon the king. Macdonald had been out of favour since 1800, Dunn-Pattison says, because Bonaparte counted him among Moreau’s friends; it took a war to bring him back.",
          evidence: "fact",
          refs: [{ source: 0, locator: "introduction, pp. xi–xii; ch. IX" }],
          battleSlugs: ["wagram", "leipzig"],
        },
      ],
      witnesses: [
        {
          who: "Napoleon, as Dunn-Pattison reports him",
          stake:
            "A new emperor building a court out of the Republic’s generals; the words reach us without a source.",
          says: "The rank was a civil distinction that gave the marshals honour at court but no authority; in the field they were his generals.",
          refs: [{ source: 0, locator: "introduction, p. x" }],
        },
        {
          who: "Masséna, as Dunn-Pattison reports him",
          stake:
            "The most successful of the new marshals, who thought himself a peer of Bonaparte, in an unreferenced anecdote.",
          says: "The honour was diluted: he was one of fourteen.",
          refs: [{ source: 0, locator: "introduction, p. xi" }],
        },
        {
          who: "Dunn-Pattison, 1909",
          stake: "A British biographer hostile to Napoleon.",
          says: "Napoleon’s aim was to bind his lieutenants’ honours to his own fortune and to keep any servant from growing great enough to threaten him.",
          refs: [{ source: 0, locator: "introduction, pp. ix–x" }],
        },
        {
          who: "Lannes, as Dunn-Pattison reports him",
          stake:
            "A marshal and old friend, quarrelling with the Emperor over credit for a victory.",
          says: "He was being denied his due share in the honours of the day.",
          refs: [{ source: 0, locator: "ch. VI" }],
        },
      ],
      strategist: [
        {
          text: "As a design, the batons did several things at once. A shared rank gave each man honour without making any one of them a rival; titles named after battles Napoleon had planned tied each reputation to his; the bulletins that told France who had done what were issued in his name. Dunn-Pattison sees this as calculation, and the evidence he gives fits it, though his strongest quotations are unreferenced.",
          evidence: "interpretation",
          refs: [{ source: 0, locator: "introduction; chs. V, VI" }],
        },
        {
          text: "The design had a price in command. A marshal outranked every general but no other marshal, so when one had to serve under another the rank gave no rule for it, and rivalry filled the gap: Lannes and Bessières at Aspern-Essling, and in 1813 Oudinot serving under Ney at Dennewitz, after Ney had replaced him, as the autumn of 1813 shows.",
          evidence: "interpretation",
          refs: [{ source: 0, locator: "chs. VI, XXIII" }],
        },
      ],
      psychologist: [
        {
          mechanism: "Incentives and intrinsic motivation",
          base: "meta-analysis",
          text: "Dunn-Pattison quotes Napoleon’s view that ambition is the chief motive force of humanity and that a man puts forth his best powers in proportion to his hopes of advancement. A meta-analysis of forty years of studies found that incentives and intrinsic motivation both predict performance and are not necessarily opposed: incentives better predicted how much people did, intrinsic motivation how well they did it, and intrinsic motivation mattered less when the incentive was tied directly to performance. Read against the batons, it suggests that rewards could buy effort without supplying the judgement that an independent command would need.",
          evidence: "interpretation",
          refs: [{ source: 1 }],
          limit:
            "The studies come from school, work and sport, read here only in abstract; none concerns honours in war, and they cannot say what moved any marshal.",
        },
      ],
      shadow: {
        text: "Dunn-Pattison is a hostile witness, and the Roederer conversation and the speech on the civil distinction come only from him. The batons also rewarded real achievement: Masséna, Davout and Lannes had earned theirs, and the later batons went to men who had proved themselves in the field, Macdonald among them despite Napoleon’s suspicion. And the design did not stop the marshals acting together when it mattered to them: in 1814 they told him to abdicate.",
        evidence: "interpretation",
        refs: [{ source: 0, locator: "introduction; chs. III, VIII, IX" }],
      },
      counterCase: {
        text: "Alexander had no batons. Arrian, following Ptolemy, says Parmenion was held in very great respect by the king and by all the army, Macedonians and Greek allies alike, whom he often commanded at Alexander’s order. When his son Philotas was convicted of keeping silent about a plot, Alexander sent letters to the generals under Parmenion in Media, and they killed him: perhaps, Arrian says, because Alexander could not believe the father had no part in it, or because Parmenion would be dangerous if he survived his son’s execution. A single great subordinate with a standing of his own in the army was a danger his king removed by killing him; Napoleon’s shared rank kept any marshal from such standing, and none was killed for it.",
        evidence: "interpretation",
        refs: [{ source: 2 }],
        commanderSlug: "parmenion",
        battleSlugs: ["gaugamela"],
      },
      cost: {
        text: "The rivalries the rank sharpened were paid for in the field. At Jena, by Dunn-Pattison’s account, Ney’s jealousy of his fellow marshals sent his corps forward before the others were in place, and his isolated attack was beaten back until Lannes and Soult came up. The men of his leading battalions paid for a competition that was meant to make the marshals loyal.",
        evidence: "fact",
        refs: [{ source: 0, locator: "ch. VII" }],
      },
      transfer: {
        holdsWhen: [
          "A leader honours a group of senior people at once with the same title.",
          "Credit for shared success is announced by the leader alone.",
        ],
        failsWhen: [
          "The title carries authority and clear responsibilities of its own.",
          "Someone other than the leader records who did what.",
        ],
        questions: [
          "What do the titles in your organisation reward: past results, loyalty or the ability to do the next job?",
          "Who decides how credit for a shared success is divided, and do the people who share it trust that?",
          "When two of your senior people of equal rank must work together, which of them decides?",
        ],
      },
      bearsOn:
        "This lesson gives the system answer its first ground. The batons bound the marshals to Napoleon and made them rivals for his notice; the rank gave honour but no authority over one another, and the record of credit was written at his headquarters. Men chosen and rewarded this way were made to serve him, not to command each other, which is what 1813 would demand.",
      questions: [
        {
          prompt:
            "According to Dunn-Pattison, how many marshals were named on 19 May 1804, and how?",
          choices: [
            "Twenty-six, all on the active list.",
            "Fourteen on the active list and four honorary marshals in the Senate, with two batons held back.",
            "Eighteen generals of the Army of Italy.",
          ],
          answer: 1,
          explanation:
            "The later eight batons brought the total to twenty-six by 1815.",
        },
        {
          prompt:
            "Why, by Dunn-Pattison’s account, was Soult disappointed in his title?",
          choices: [
            "He wanted to be Duke of Austerlitz, and the Emperor would not share the glory of that day.",
            "He was given no title.",
            "He wanted to be a king.",
          ],
          answer: 0,
          explanation:
            "Titles named after victories tied a marshal’s fame to battles Napoleon had planned; Austerlitz he kept for himself.",
        },
        {
          prompt:
            "What does the meta-analysis read for this lesson suggest about rewards?",
          choices: [
            "Rewards always destroy motivation.",
            "Incentives and intrinsic motivation both predict performance; incentives better predict how much is done, intrinsic motivation how well.",
            "Only rewards matter.",
          ],
          answer: 1,
          explanation:
            "The finding is general and comes from school, work and sport; the lesson uses it only as a suggestion.",
        },
      ],
      seminar: {
        prompt:
          "You are Napoleon in May 1804, with eighteen batons to give. Draw up your list and say what each choice is meant to achieve: reward, reassurance, or the next war.",
        guidance:
          "Use Dunn-Pattison’s account of the choices and the profiles of the marshals. Then compare your list with his, and say which of his reasons you can check and which rest on his word alone.",
      },
      sources: [s.dp, s.cerasoli, s.arrian326],
    },
    {
      slug: "the-republics-generals",
      title: "The Republic’s generals: where the marshals were made",
      part: "Making a marshal",
      themes: ["organisation", "succession"],
      people: [
        "francois-christophe-kellermann",
        "jean-baptiste-jourdan",
        "jean-mathieu-philibert-serurier",
        "pierre-francois-charles-augereau",
        "andre-massena",
        "francois-joseph-lefebvre",
        "dominique-catherine-de-perignon",
        "bon-adrien-jeannot-de-moncey",
        "guillaume-marie-anne-brune",
        "jacques-etienne-macdonald",
        "louis-alexandre-berthier",
      ],
      claim:
        "When an army’s leaders are formed by long service in subordinate places and then by years of continuous war, it can produce many able executors quickly, but unless someone deliberately teaches the next level of command, few of them will be ready to command alone.",
      inBrief: {
        strength:
          "The Republic’s wars gave France a generation of commanders who had learned their trade in the ranks and in the field, and who obeyed and fought superbly.",
        shadow:
          "Most had learned to obey, and nobody taught them to command armies; the habit that made them good subordinates kept many of them from becoming more.",
      },
      moment: {
        text: "Dunn-Pattison counts the origins of the twenty-six. Nine had held commissions in the royal army, from lieutenant-general down to lieutenant; one was a Polish prince who had been an Austrian officer; one had passed the artillery school and refused a commission; eleven had begun as private soldiers in the old army, and nine of those had become sergeants; four had no military training at all. The old army’s sergeants, he argues, had run their companies while their officers stayed away, and it was this class that saved France when the officers emigrated. Then came more than twenty years of almost continuous war, which he calls the finest school the world had seen for an apprenticeship in arms.",
        evidence: "fact",
        refs: [{ source: 0, locator: "introduction, pp. xii–xvii" }],
      },
      episodes: [
        {
          title: "Italy, 1796: the older generals",
          text: "When Bonaparte took command of the Army of Italy in 1796, his divisional generals were older soldiers of the Republic. Dunn-Pattison says he judged Sérurier, a stern disciplinarian of the old royal army, at once: years of subordination had entered the old soldier’s soul, so that he would obey orders exactly but could never be trusted with an independent command. That was what Bonaparte most needed: Sérurier won Mondovi, by Bonaparte’s own report to the Directory, and held the siege of Mantua. Augereau, a former sergeant, protested wildly against raising the siege before Castiglione; Bonaparte ignored his advice but left the first attack to him, and he did it well.",
          evidence: "fact",
          refs: [{ source: 0, locator: "chs. XV, XXV" }],
          battleSlugs: ["montenotte", "castiglione"],
        },
        {
          title: "The honorary four",
          text: "Of the Republic’s older generals, four were made honorary marshals in the Senate. Kellermann had held the line at Valmy in 1792, though Dunn-Pattison blames him for massing his infantry behind his guns and says that neither he nor Dumouriez at first understood what they had done; he became Duke of Valmy. Sérurier was made governor of the Invalides and, apart from a short time in command of the National Guard of Paris, never employed in the field. The past was honoured; the commands went to others.",
          evidence: "fact",
          refs: [{ source: 0, locator: "introduction, p. x; chs. XXI, XXV" }],
          battleSlugs: [],
        },
        {
          title: "Talent left out",
          text: "In 1804, Dunn-Pattison writes, the Republic’s great generals were dead, exiled, branded traitors or out of favour: Moreau a traitor, Hoche, Kléber and Desaix dead, Carnot in voluntary exile, and Macdonald, Victor, Gouvion Saint-Cyr, Suchet and Lecourbe in more or less disgrace. Macdonald had crossed the Splügen in winter with the Army of the Grisons, but Bonaparte counted him among Moreau’s friends. It was 1809 before he received a command and, after Wagram, his baton.",
          evidence: "fact",
          refs: [{ source: 0, locator: "introduction, p. xi; ch. IX" }],
          battleSlugs: ["wagram"],
        },
        {
          title: "Did Napoleon train them?",
          text: "Keefe sets out the disagreement. Napoleon himself thought his marshals failed alone because they had lost their self-confidence; Chandler, the most popular view, says Napoleon failed to train his subordinates in the art of war; Dodge blames their lack of genius; Marbot, Napoleon’s choice of marshals and his lack of support. Keefe answers that the letters Napoleon sent his marshals were detailed instruction, and that he did try to train them. What none of the sources read describes is a school for the command of armies.",
          evidence: "interpretation",
          refs: [{ source: 1, locator: "introduction; conclusion" }],
          battleSlugs: [],
        },
      ],
      witnesses: [
        {
          who: "Dunn-Pattison, 1909",
          stake:
            "A British officer-historian who believed in professional training, writing a century later.",
          says: "Born soldiers are scarce; except for one in a million, the art of war is learned only by years of patient work in a subordinate position.",
          refs: [{ source: 0, locator: "introduction, p. xii" }],
        },
        {
          who: "Bonaparte, in his report on Mondovi, as Dunn-Pattison gives it",
          stake:
            "A young commander crediting a subordinate he did not trust alone.",
          says: "The victory was due entirely to Sérurier.",
          refs: [{ source: 0, locator: "ch. XXV" }],
        },
        {
          who: "Augereau in 1814, as Dunn-Pattison reports him",
          stake:
            "A marshal who had just abandoned the Emperor, claiming the credit for his early victory.",
          says: "Only his firmness had made Bonaparte fight at Castiglione instead of retreating; Dunn-Pattison says this is untrue.",
          refs: [{ source: 0, locator: "ch. XV" }],
        },
        {
          who: "Keefe, 1994–95",
          stake:
            "A US Army officer reviewing the explanations of the marshals’ failures.",
          says: "Napoleon did try to train his subordinates through his guidance; the explanations that blame his training or their genius are incomplete.",
          refs: [{ source: 1, locator: "introduction; conclusion" }],
        },
      ],
      strategist: [
        {
          text: "The school of the Republic was selective in a particular way. It promoted men who could hold a position, lead a charge, keep a division together and obey quickly; Bonaparte’s method of war needed exactly that. Sérurier’s case shows that Bonaparte saw the limit and used it: he gave the obedient general the tasks that needed obedience. The danger came later, when the same men, or men formed in the same way, were given armies.",
          evidence: "interpretation",
          refs: [{ source: 0, locator: "chs. XV, XXV" }],
        },
        {
          text: "The other path was to form commanders on purpose. On the other side Prussia, beaten in 1806, did that under Scharnhorst, as the counter-case shows. In France the selection of 1804 left several of the ablest independent commanders of the Republic out of favour for years; they came back when the wars demanded them, and Macdonald, Suchet and Gouvion Saint-Cyr would command alone with mixed results.",
          evidence: "interpretation",
          refs: [{ source: 0, locator: "introduction, p. xi" }, { source: 2 }],
        },
      ],
      psychologist: [
        {
          mechanism: "None offered",
          base: "none",
          text: "Research on how skill is acquired through long practice and on how habits formed in one role carry into another might bear on Dunn-Pattison’s argument, but none was read for this volume. The lesson rests on the historians’ accounts.",
          evidence: "interpretation",
          refs: [],
          limit:
            "No mechanism is offered; Dunn-Pattison’s view that the art of war is learned slowly in subordinate places is his judgement, not a finding.",
        },
      ],
      shadow: {
        text: "Dunn-Pattison’s phrase for five of the honorary and older marshals, fortunate mediocrities, is a ranking that the sources read do not test, and his own chapters credit Sérurier at Mondovi and Kellermann at Valmy. The same school also formed Masséna, Davout and Suchet, who commanded alone with success. And a school is no guarantee: Scharnhorst served in the Prussian army that was broken in 1806.",
        evidence: "interpretation",
        refs: [
          { source: 0, locator: "introduction, p. xi; chs. XXI, XXV" },
          { source: 2 },
        ],
        battleSlugs: ["jena-auerstedt"],
      },
      counterCase: {
        text: "Gerhard von Scharnhorst, a farmer’s son from Hanover, spent his early career teaching in military schools and writing a handbook for officers. In Prussian service from 1801, Kunisch writes in German, he founded a military society with younger officers that became the seed of the war academy of 1810, and directed a school for young officers whose pupils included Clausewitz. After the defeat of 1806 he led the commission that reformed the army, questioned the nobility’s hold on the officer corps and, in 1813, served as Blücher’s chief of staff until he was mortally wounded at Grossgörschen. He set out to form the next generation of commanders on purpose.",
        evidence: "interpretation",
        refs: [{ source: 2 }],
        commanderSlug: "gerhard-von-scharnhorst",
        battleSlugs: ["lutzen-1813"],
      },
      cost: {
        text: "The Republic’s school was paid for in lives, generals’ among them. Dunn-Pattison writes that in its first years the incompetent and the unfortunate were weeded out by the guillotine, and that Berthier himself was dismissed as a suspect for the whole of 1793. The soldiers who learned their trade in twenty years of war paid more.",
        evidence: "fact",
        refs: [{ source: 0, locator: "introduction, p. xiv; ch. I" }],
      },
      transfer: {
        holdsWhen: [
          "Senior people have been promoted for doing the job below well.",
          "Nobody in the organisation is charged with preparing people for the next level.",
        ],
        failsWhen: [
          "The organisation deliberately teaches the next level of responsibility.",
          "The work at the next level is much like the work below it.",
        ],
        questions: [
          "Who in your organisation learned to lead by obeying well, and has anyone taught them to decide alone?",
          "Whom are you leaving out because of whose friends they are?",
          "What would a school for your next generation of leaders teach?",
        ],
      },
      bearsOn:
        "This lesson weighs the talent answer against the system answer. The marshals had talent, formed in the ranks and in the field; the Republic’s war and Bonaparte’s method rewarded obedience and quick execution, and nobody taught the command of armies. Keefe disputes that Napoleon failed to train them; the sources read agree only that the training was his letters, not a school.",
      questions: [
        {
          prompt:
            "What did Bonaparte conclude about Sérurier in 1796, according to Dunn-Pattison?",
          choices: [
            "That he should command the army.",
            "That he would obey orders exactly but could never be trusted with an independent command.",
            "That he was too old to serve.",
          ],
          answer: 1,
          explanation:
            "Bonaparte used him for what he could do, and credited him with Mondovi.",
        },
        {
          prompt:
            "What did Scharnhorst do that the lesson sets against the French case?",
          choices: [
            "He founded a society and a school for officers that led to the Prussian war academy, and reformed the army after 1806.",
            "He won Valmy.",
            "He refused to serve under Blücher.",
          ],
          answer: 0,
          explanation:
            "Kunisch describes him as a new type of professional officer who formed others on purpose.",
        },
        {
          prompt:
            "Which explanation of the marshals’ failures does Keefe attribute to Chandler?",
          choices: [
            "That they lacked genius.",
            "That Napoleon failed to train his subordinates in the art of war.",
            "That they were badly supplied.",
          ],
          answer: 1,
          explanation:
            "Keefe disputes it: Napoleon’s letters were detailed instruction.",
        },
      ],
      seminar: {
        prompt:
          "Design a course for Napoleon’s divisional generals in 1805 that would prepare them to command an army of several corps alone. What would it teach, and who would teach it?",
        guidance:
          "Use what the sources say about how the marshals learned, and what Scharnhorst did in Prussia. Say what Napoleon’s way of war would have lost if his generals had been taught to think for themselves.",
      },
      sources: [s.dp, s.keefe, s.kunisch],
    },
    {
      slug: "under-his-eye",
      title: "Under his eye: corps, cavalry and Guard",
      part: "Under his eye",
      themes: ["organisation", "judgement"],
      people: [
        "jean-de-dieu-soult",
        "joachim-murat",
        "jean-lannes",
        "michel-ney",
        "jean-baptiste-bessieres",
        "pierre-francois-charles-augereau",
        "louis-nicolas-davout",
        "edouard-mortier",
      ],
      claim:
        "When a chief plans the battle himself and gives each subordinate one part of it under his eye, the subordinates can excel at that part, but their record shows little of how they would decide alone, because the hardest judgements were his.",
      inBrief: {
        strength:
          "From Austerlitz to Friedland the marshals fought their corps, their cavalry and the Guard as well as any subordinates in Europe.",
        shadow:
          "The plan, the timing and the reserve were Napoleon’s; the marshals’ fame grew in battles whose hardest decisions they did not have to make.",
      },
      moment: {
        text: "At Austerlitz on 2 December 1805 Napoleon drew back his right under Davout and invited the allies to attack it. Soult, commanding the centre, waited: Dunn-Pattison writes that despite the entreaties of his subordinates and even the Emperor’s commands, he would not open his attack until he saw that the Russian left was hopelessly committed. Then he struck. In the same book, Murat’s cavalry gave a decisive stroke that day, as it did at Jena and Eylau. Soult asked afterwards to be Duke of Austerlitz, and was refused.",
        evidence: "fact",
        refs: [{ source: 0, locator: "chs. II, V" }],
      },
      episodes: [
        {
          title: "Austerlitz: judgement under the eye",
          text: "Soult’s delay is the rare case in Dunn-Pattison of a marshal judging the moment himself while the Emperor watched, and being right. The design was Napoleon’s: the right drawn back under Davout, the centre held for the stroke. Within it, Soult read the signs of the fight and chose when to strike, the same quality, Dunn-Pattison says, that had first brought him forward at Fleurus.",
          evidence: "fact",
          refs: [{ source: 0, locator: "chs. V, VI" }],
          battleSlugs: ["austerlitz"],
        },
        {
          title: "Jena: one corps too early",
          text: "At Jena in 1806 Ney advanced, Dunn-Pattison writes, out of rashness and jealousy of his fellow marshals, before the other corps had taken up their positions. His isolated attack was beaten back by the Prussians, and Lannes and Soult together had to rally his battalions before the battle was won. The same campaign brought Ney a new sobriquet from Napoleon, which Dunn-Pattison gives as the Bravest of the Brave.",
          evidence: "fact",
          refs: [{ source: 0, locator: "ch. VII" }],
          battleSlugs: ["jena-auerstedt"],
        },
        {
          title: "Eylau and Friedland",
          text: "At Eylau Murat’s great cavalry charge saved Augereau’s shattered corps; Ney arrived only at nightfall and, Dunn-Pattison writes, looked at the field and called it a massacre without result. At Friedland Lannes, arriving first, saw the Russians across the Alle with the river at their backs and chose to hold them, through the night and the next morning, until the main army arrived; then Ney’s corps, ordered against the enemy’s left, drove them back into the town and the river. Both days rested on a marshal holding or striking at the moment Napoleon chose.",
          evidence: "fact",
          refs: [{ source: 0, locator: "chs. II, VI, VII" }],
          battleSlugs: ["eylau", "friedland"],
        },
        {
          title: "The Guard held back",
          text: "Bessières commanded the cavalry of the Guard and did his greatest work, Dunn-Pattison says, in an office in Paris, organising and disciplining it. At Borodino, the army believed, it was his appeal, that the Emperor was seven hundred leagues from Paris, that kept Napoleon from sending in the Guard, and so let the Russians escape destruction. The first volume’s lesson on the last reserve reads the same decision from Napoleon’s side.",
          evidence: "fact",
          refs: [{ source: 0, locator: "ch. XVIII" }],
          battleSlugs: ["borodino"],
        },
      ],
      witnesses: [
        {
          who: "Napoleon at St Helena, as Dunn-Pattison quotes him",
          stake:
            "The commander judging the men who served him, after his fall.",
          says: "Murat was a paladin in the field and devoted to him, but without him he was nothing: left to himself, a man without judgement.",
          refs: [{ source: 0, locator: "ch. II" }],
        },
        {
          who: "Jomini, Ney’s former chief of staff, as Dunn-Pattison quotes him",
          stake:
            "A staff officer and military theorist who had served under Ney.",
          says: "Ney’s best qualities diminished in proportion as the extent of his command increased his responsibility; admirable on the battlefield, he was less sure of himself away from the enemy.",
          refs: [{ source: 0, locator: "ch. VII" }],
        },
        {
          who: "Dunn-Pattison on Bessières",
          stake:
            "A British biographer, more sympathetic to Bessières than to most.",
          says: "As a subordinate he was sound; as an independent commander he failed, and his reputation suffered whenever his chief was not close at hand to stiffen him.",
          refs: [{ source: 0, locator: "ch. XVIII" }],
        },
        {
          who: "Napoleon, as Keefe reports him",
          stake: "The commander explaining why his lieutenants failed alone.",
          says: "They had lost their self-confidence.",
          refs: [{ source: 1, locator: "introduction" }],
        },
      ],
      strategist: [
        {
          text: "In the battles from 1805 to 1807 Napoleon chose the ground, the moment and the use of the reserve; the corps commanders fought their corps within his design, and his aides watched them for him. Judged by what each marshal had to decide, the work was hard but bounded: hold until he comes, strike when he says, pursue. Keefe’s conclusion about 1813 is the other side of this: the later war needed men who could detach themselves from lower-level command, and none of the marshals had been prepared for it.",
          evidence: "interpretation",
          refs: [
            { source: 1, locator: "conclusion" },
            { source: 0, locator: "chs. II, V, VI, VII" },
          ],
        },
        {
          text: "What the marshals did when left alone is the better evidence of their judgement. Dunn-Pattison records Murat failing to find the enemy before Ulm and making no headway against the Russians beyond the Vistula; Bessières unable in Spain to commit his whole force; but Lannes winning his first independent fight at Montebello in 1800 against a larger force. The record under the eye did not predict these results in either direction.",
          evidence: "interpretation",
          refs: [{ source: 0, locator: "chs. II, VI, XVIII" }],
        },
      ],
      psychologist: [
        {
          mechanism: "None offered",
          base: "none",
          text: "Research on how close direction by a leader affects subordinates’ initiative and confidence might bear on Napoleon’s own explanation, that his lieutenants lost their self-confidence, but none was read for this volume. The lesson rests on the historians’ accounts.",
          evidence: "interpretation",
          refs: [],
          limit:
            "No mechanism is offered; ‘lost self-confidence’ is Napoleon’s explanation as Keefe reports it, not a finding.",
        },
      ],
      shadow: {
        text: "The claim can become Napoleon’s own excuse: ‘without me he was nothing’ is a verdict of St Helena, by a man explaining his fall. Under his eye the marshals did make judgements, as Soult did at Austerlitz and Lannes at Friedland, and some were strong alone: Lannes at Montebello, and Davout at Auerstedt, the next lesson. And these portraits come from one British biographer quoting Napoleon and Jomini, both with their own reasons.",
        evidence: "interpretation",
        refs: [
          { source: 0, locator: "chs. II, V, VI" },
          { source: 1, locator: "introduction" },
        ],
        battleSlugs: ["jena-auerstedt"],
      },
      counterCase: {
        text: "James Longstreet served under a chief who heard argument. Piston writes that he was Lee’s second-in-command and intimate confidant, with few peers and no superiors as a corps commander; at Gettysburg he urged Lee to disengage after the first day, and on 3 July Lee countermanded his efforts to manoeuvre round the Union left and ordered the assault on the centre. Sent west in 1863, he drove half the Union army from the field at Chickamauga, then quarrelled with Bragg and, as an independent commander, failed to take Knoxville. A chief who allowed open dissent still produced a corps commander who did not succeed alone, so the pattern is not only Napoleon’s system.",
        evidence: "interpretation",
        refs: [{ source: 2 }],
        commanderSlug: "james-longstreet",
        battleSlugs: ["gettysburg"],
      },
      cost: {
        text: "The battles fought this way were costly as well as brilliant. Ney’s exclamation over the field of Eylau, a massacre without result, is Dunn-Pattison’s; Augereau’s corps was shattered there before Murat’s charge; at Friedland the Russians were driven into the river with the town at their backs. The corps that held and struck on Napoleon’s timing paid for each stroke.",
        evidence: "fact",
        refs: [{ source: 0, locator: "chs. II, VI, VII" }],
      },
      transfer: {
        holdsWhen: [
          "Your senior people have succeeded mostly on work you planned and timed.",
          "You are about to give one of them a whole operation of their own.",
        ],
        failsWhen: [
          "They have already run something alone, where nobody was watching.",
          "The new task is the same in kind as the part they ran before.",
        ],
        questions: [
          "Which of your best people have only succeeded on your plans?",
          "When did each last make a hard decision you did not see first?",
          "How could you test their judgement before the stakes are high?",
        ],
      },
      bearsOn:
        "This lesson sharpens the volume’s question. Under Napoleon’s eye the marshals won, but the hardest judgements were his, so their success there is weak evidence of talent for independent command; Napoleon’s own explanation, lost self-confidence, places the fault in them. Longstreet’s case suggests that the step from a part to the whole was hard under any chief, which points to the problem, not only the system.",
      questions: [
        {
          prompt:
            "What did Soult do at Austerlitz, according to Dunn-Pattison?",
          choices: [
            "He attacked at dawn as ordered.",
            "He refused to open his attack, despite entreaties and even the Emperor’s commands, until he saw the Russian left committed.",
            "He retreated.",
          ],
          answer: 1,
          explanation:
            "A judgement made under the eye, within Napoleon’s design, and right.",
        },
        {
          prompt: "What does Jomini say of Ney, as Dunn-Pattison quotes him?",
          choices: [
            "That his best qualities diminished as the extent of his command increased his responsibility.",
            "That he was a great strategist.",
            "That he should never have been a marshal.",
          ],
          answer: 0,
          explanation:
            "Jomini had been Ney’s chief of staff; his view anticipates Dennewitz.",
        },
        {
          prompt: "Why does the lesson use Longstreet as a counter-case?",
          choices: [
            "Because he never served under Lee.",
            "Because under a chief who heard argument he was an excellent corps commander but failed alone at Knoxville, so the pattern is not only Napoleon’s.",
            "Because he won every independent command.",
          ],
          answer: 1,
          explanation:
            "Piston’s account shows the same gap between corps and independent command in another army.",
        },
      ],
      sourceCheck: {
        question: "Why did the marshals who shone under Napoleon fail alone?",
        witnesses: [
          {
            label: "Napoleon, as Keefe reports him",
            claim: "They had lost their self-confidence.",
          },
          {
            label: "Chandler, as Keefe reports him",
            claim: "Napoleon failed to train his subordinates.",
          },
          {
            label: "Jomini on Ney, as Dunn-Pattison quotes him",
            claim: "His best qualities diminished as his responsibility grew.",
          },
        ],
        prompt:
          "What can the record under his eye tell you about this question?",
        options: [
          {
            text: "That they were good commanders, so the failures must be bad luck.",
            feedback:
              "Their success under his eye was real, but it was success at a part of the battle he had designed.",
          },
          {
            text: "Little on its own: it shows them executing his designs well, so their independent commands are the evidence that decides between the explanations.",
            feedback:
              "The record under the eye cannot distinguish lost confidence, missing training and limited talent; the independent commands can.",
            best: true,
          },
          {
            text: "That Napoleon was right: they had lost their confidence.",
            feedback:
              "That is Napoleon’s explanation of his own lieutenants, and he had reasons to prefer it.",
          },
        ],
        battleSlug: "austerlitz",
      },
      seminar: {
        prompt:
          "Choose one marshal and write two short reports on him for Napoleon in 1807: one on his conduct in battle, one on whether he should be given an independent command. Say what evidence you would need for the second that you do not have.",
        guidance:
          "Use Dunn-Pattison’s chapters on Soult, Murat, Lannes, Ney or Bessières up to 1807. Do not use what happened later except to check your second report afterwards.",
      },
      sources: [s.dp, s.keefe, s.pistonLongstreet],
    },
    {
      slug: "alone-at-auerstedt",
      title:
        "Alone at Auerstedt: the marshal who won and the marshal who marched away",
      part: "Under his eye",
      themes: ["judgement", "communication"],
      people: [
        "louis-nicolas-davout",
        "jean-baptiste-bernadotte",
        "joachim-murat",
        "emmanuel-de-grouchy",
      ],
      claim:
        "When a subordinate is left alone against a stronger enemy because his chief has misread the situation, his own preparation and judgement decide the day, while a colleague who keeps to the letter of his orders may be blameless and still absent; and the chief’s account may then share out credit and blame to suit himself.",
      inBrief: {
        strength:
          "Davout, isolated with one corps, reconnoitred his ground himself, held the main Prussian army and beat it.",
        shadow:
          "Napoleon played down Davout’s victory in his bulletins and blamed Bernadotte with an order that, Dunn-Pattison says, the despatches show he never sent.",
      },
      moment: {
        text: "On 14 October 1806 Napoleon attacked at Jena what he believed was the whole Prussian army. It was not: the main Prussian force was at Auerstedt, and in its path stood Davout’s corps alone, ordered to push forward and get astride the enemy’s line of retreat. Davout had crossed the Saale at Kösen in the morning fog and seized the defile beyond; the night before, Dunn-Pattison writes, he had reconnoitred the line of advance himself and seen that the village of Hassenhausen was the key. Bernadotte, with his own corps, was within reach.",
        evidence: "fact",
        refs: [{ source: 0, locator: "chs. IV, VIII" }, { source: 1 }],
      },
      episodes: [
        {
          title: "Hassenhausen",
          text: "Blücher charged again and again with the Prussian cavalry; then the whole army came on against a corps half its size, caught deploying out of a defile. Dunn-Pattison credits the result to Davout himself: his reconnaissance, his eye for Hassenhausen, his crowning of the heights, his line massed against the cavalry and yet stretched to threaten the Prussian flanks, his last reserve thrown in, and his counter-attack the moment the Prussians wavered. Galloping from square to square, he told his men that Frederick had lied: it is the obstinate who win.",
          evidence: "fact",
          refs: [{ source: 0, locator: "ch. VIII" }, { source: 2 }],
          battleSlugs: ["jena-auerstedt"],
        },
        {
          title: "The marshal who marched away",
          text: "Dunn-Pattison says Napoleon, believing the Prussians cornered at Jena, ordered Bernadotte to leave Naumburg and get across their line of retreat; Bernadotte marched for Apolda, which he reached in the afternoon. Davout sent to ask his help, and Bernadotte, keeping to Napoleon’s definite orders, went on his way. In his chapter on Davout, the same book says Napoleon had summoned Bernadotte to his own aid. The 1911 Britannica records only that Napoleon severely reproached Bernadotte for taking no part in either battle, though he was close at hand.",
          evidence: "fact",
          refs: [{ source: 0, locator: "chs. IV, VIII" }, { source: 1 }],
          battleSlugs: ["jena-auerstedt"],
        },
        {
          title: "The bulletin",
          text: "Napoleon was pleased with the victory, Dunn-Pattison writes, and admired how his subordinate had copied his own methods; but it did not suit his policy that a subordinate should win the admiration of the army, so his bulletins glossed over Davout’s part. His private letters praised the marshal, and at Berlin he gave Davout’s corps the place of honour in the march past. Bernadotte was blamed: Napoleon asserted that he had ordered him to Davout’s aid, though Dunn-Pattison says the despatches show no such order and exonerate him.",
          evidence: "fact",
          refs: [{ source: 0, locator: "chs. IV, VIII" }],
          battleSlugs: ["jena-auerstedt"],
        },
        {
          title: "Few of my colleagues pardon me",
          text: "The victory brought Davout jealousy. Dunn-Pattison quotes him writing to his wife that he needed the Emperor’s goodwill more than ever, because few of his colleagues forgave him. He was made Duke of Auerstedt in 1808. The same book calls Bernadotte’s ill luck persistent: at Eylau the officers sent to call him to the field were captured, and again Napoleon let the blame stand.",
          evidence: "fact",
          refs: [{ source: 0, locator: "chs. IV, VIII" }],
          battleSlugs: ["eylau"],
        },
      ],
      witnesses: [
        {
          who: "Napoleon’s bulletins, as Dunn-Pattison describes them",
          stake:
            "The Emperor’s public record of a victory he had not foreseen.",
          says: "Davout’s part was minor; the day belonged to Jena and to Napoleon.",
          refs: [{ source: 0, locator: "ch. VIII" }],
        },
        {
          who: "Dunn-Pattison, 1909",
          stake:
            "A British biographer who admires Davout and defends Bernadotte against Napoleon.",
          says: "Auerstedt was won by Davout’s character; Bernadotte obeyed his orders, and the despatches exonerate him.",
          refs: [{ source: 0, locator: "chs. IV, VIII" }],
        },
        {
          who: "Robert Nisbet Bain, in the 1911 Britannica",
          stake: "A historian of Sweden writing the life of its king.",
          says: "Napoleon severely reproached Bernadotte for not joining either battle, though close at hand; Bain does not judge the reproach.",
          refs: [{ source: 1 }],
        },
        {
          who: "Davout, to his wife, as Dunn-Pattison quotes him",
          stake: "The victor, writing privately.",
          says: "He needed the Emperor’s goodwill more than ever, because few of his colleagues forgave him.",
          refs: [{ source: 0, locator: "ch. VIII" }],
        },
      ],
      strategist: [
        {
          text: "The situation was made by Napoleon’s misreading of where the Prussian army was. What each marshal could know was local: Davout saw the enemy coming out of the fog at Hassenhausen; Bernadotte had orders that made sense only if Napoleon was right. Davout’s orders, to push forward and get astride the line of retreat, left him room to fight; Bernadotte’s, to march for Apolda, did not obviously allow him to turn aside. The difference between them was less in their orders than in what each did when the orders and the situation came apart.",
          evidence: "interpretation",
          refs: [{ source: 0, locator: "chs. IV, VIII" }],
        },
        {
          text: "Davout’s victory rested on work done before the fight: the reconnaissance he made himself the evening before, true, Dunn-Pattison says, to his habit of never leaving to another what he could do himself. The same book closes Davout’s chapter with Napoleon’s own account of his method: if he was always prepared, it was because he had thought long beforehand about what might happen. The same dilemma, orders against the sound of a battle, would face Grouchy in 1815, and Napoleon’s account at St Helena would blame him for it.",
          evidence: "interpretation",
          refs: [
            { source: 0, locator: "ch. VIII" },
            { source: 3, locator: "pp. 298–299" },
          ],
        },
      ],
      psychologist: [
        {
          mechanism: "None offered",
          base: "none",
          text: "Research on obedience to the letter of instructions, and on how people act when instructions and circumstances diverge, might bear on Bernadotte’s march, but none was read for this volume. The lesson rests on the historians’ accounts, which disagree about him.",
          evidence: "interpretation",
          refs: [],
          limit:
            "No mechanism is offered; what Bernadotte intended is not recorded in anything read.",
        },
      ],
      shadow: {
        text: "Auerstedt is the best case for the talent answer, and it can be pressed too far. Dunn-Pattison himself adds an exceptional run of good fortune to Davout’s gifts, and concedes that the French soldier, staff and morale of 1806 were superior to the Prussian. The losses of Davout’s corps were so heavy that it could not pursue. And the case against Bernadotte rests on Napoleon’s word, which Dunn-Pattison rejects and Bain neither confirms nor refutes.",
        evidence: "interpretation",
        refs: [{ source: 0, locator: "ch. VIII" }, { source: 1 }],
      },
      counterCase: {
        text: "Blücher led the Prussian cavalry against Davout at Auerstedt, charging repeatedly without success, the 1911 Britannica says. Nine years later, after his army was beaten at Ligny, it marched to Wellington’s aid and, after a hard march, intervened with decisive effect at Waterloo. The Britannica adds that, given the complicated relations between the Prussian and British headquarters, it is uncertain whether the decision was Blücher’s own. An army that turned towards an ally’s battle, whoever decided it, did what Bernadotte did not do at Auerstedt.",
        evidence: "interpretation",
        refs: [{ source: 2 }],
        commanderSlug: "gebhard-leberecht-von-blucher",
        battleSlugs: ["waterloo"],
      },
      cost: {
        text: "Davout’s corps paid for its victory with losses so heavy, by Dunn-Pattison’s account, that it was in no condition to pursue. Napoleon later told the corps at Berlin that he regretted the men he had lost as if they were his own children. The Prussian soldiers caught in the defile and broken at Hassenhausen paid for their commanders’ hesitation.",
        evidence: "fact",
        refs: [{ source: 0, locator: "ch. VIII" }],
      },
      transfer: {
        holdsWhen: [
          "A plan rests on an assumption about where the main problem is, and the assumption may be wrong.",
          "Two people with separate instructions are close enough to help each other.",
        ],
        failsWhen: [
          "Instructions say what to do if the assumption proves wrong.",
          "The leader’s account of events is checked against the orders actually sent.",
        ],
        questions: [
          "What would your people do if your reading of the situation proved wrong?",
          "Do your instructions tell them when to set the instructions aside?",
          "When credit is shared out after a success, who checks the account against the record?",
        ],
      },
      bearsOn:
        "Auerstedt answers the volume’s question from both sides. It shows a marshal winning alone, so the talent was there; and it shows how much the record depended on Napoleon, who played down a victory he had not planned and blamed a marshal with an order the despatches do not contain. How much of the answer Napoleon wrote himself begins here.",
      questions: [
        {
          prompt:
            "Why was Davout alone at Auerstedt, according to Dunn-Pattison?",
          choices: [
            "Napoleon believed the whole Prussian army was before him at Jena.",
            "Davout disobeyed orders.",
            "Bernadotte had been sent to Berlin.",
          ],
          answer: 0,
          explanation:
            "Napoleon’s misreading put the main Prussian army in Davout’s path.",
        },
        {
          prompt:
            "What does Dunn-Pattison say about Napoleon’s claim that he had ordered Bernadotte to help Davout?",
          choices: [
            "That it is confirmed by the despatches.",
            "That no such document existed and the official despatches exonerate Bernadotte.",
            "That Bernadotte admitted it.",
          ],
          answer: 1,
          explanation:
            "The 1911 Britannica records only the reproach; the two sources differ in judgement.",
        },
        {
          prompt: "How did Napoleon treat Davout’s victory in public?",
          choices: [
            "He made it the centre of his bulletins.",
            "His bulletins glossed over it, though his private letters praised Davout and his corps had the place of honour at Berlin.",
            "He gave Davout command of the army.",
          ],
          answer: 1,
          explanation:
            "Dunn-Pattison says it did not suit Napoleon’s policy that a subordinate should win the army’s admiration.",
        },
      ],
      sourceCheck: {
        question: "Was Bernadotte to blame for staying away from Auerstedt?",
        witnesses: [
          {
            label: "Napoleon, as Dunn-Pattison reports him",
            claim: "He had ordered Bernadotte to go to Davout’s assistance.",
          },
          {
            label: "Dunn-Pattison, 1909",
            claim:
              "No such order existed; Bernadotte followed Napoleon’s definite orders to march on Apolda.",
          },
          {
            label: "Bain, 1911 Britannica",
            claim:
              "Napoleon severely reproached him for taking no part in either battle, though close at hand.",
          },
        ],
        prompt: "What can a reader conclude?",
        options: [
          {
            text: "Bernadotte disobeyed: Napoleon said he had ordered him to help.",
            feedback:
              "Napoleon had reasons to place the blame elsewhere, and Dunn-Pattison says the despatches contain no such order.",
          },
          {
            text: "Bernadotte probably obeyed his orders; whether he should have turned towards the guns is a separate question the orders do not settle.",
            feedback:
              "This keeps apart what he was told, what he could hear and what he chose.",
            best: true,
          },
          {
            text: "Nothing: the sources disagree, so the question cannot be discussed.",
            feedback: "Disagreement narrows the question; it does not end it.",
          },
        ],
        battleSlug: "jena-auerstedt",
      },
      seminar: {
        prompt:
          "You are Bernadotte on the morning of 14 October 1806. A messenger from Davout asks for help; your orders send you to Apolda. Write what you do and why, using only what you could know.",
        guidance:
          "Then compare your choice with what Bernadotte did, and with Grouchy’s position in 1815 as Las Cases records Napoleon’s account of it.",
      },
      sources: [s.dp, s.ebCharlesXIV, s.ebBlucher, s.lasCases3],
    },
    {
      slug: "zurich-and-genoa",
      title: "Zurich and Genoa: Masséna on his own",
      part: "Out of his sight",
      themes: ["judgement", "adaptation"],
      people: [
        "andre-massena",
        "jean-de-dieu-soult",
        "edouard-mortier",
        "nicolas-charles-oudinot",
        "louis-gabriel-suchet",
        "jean-baptiste-bernadotte",
      ],
      claim:
        "When a commander is left alone with a problem he understands and the freedom to choose his moment, he can win without his chief; when the same commander is given a part in his chief’s plan without the means he was promised, his success is measured by how long he endures, and others pay for it.",
      inBrief: {
        strength:
          "Masséna, alone in Switzerland while Bonaparte was in Egypt, chose his moment and broke the allied line at Zurich; at Genoa he held out longer than he was asked.",
        shadow:
          "At Genoa he held on by starving a city and ordering troops to fire on gatherings in its streets.",
      },
      moment: {
        text: "In September 1799 the allied courts ordered the Archduke Charles to leave Switzerland for the Rhine, leaving Korsakov’s Russians before Zurich and Hotze’s Austrians on the Linth while Suvorov marched up from Italy. Masséna, with Bonaparte in Egypt and the Directory far away, saw that the gap would not last. He fixed his attack for 25 September, before Suvorov could arrive, crossed the Limmat at Dietikon behind a feint downstream, and left the Linth to Soult to manage as he judged best.",
        evidence: "fact",
        refs: [
          { source: 0, locator: "ch. III" },
          { source: 2, locator: "ch. VII" },
        ],
      },
      episodes: [
        {
          title: "Zurich",
          text: "The boats were brought secretly to the crossing; before dawn on the 25th the first landing parties crossed, the bridge was built within hours, and Oudinot, Masséna’s chief of staff, led the troops on the far bank. Korsakov took the crossing for a feint and sent his troops against Mortier before the city; by evening the Russians were shut in Zurich, and they broke out the next day with heavy losses. On the Linth Soult crossed and Hotze was killed at the start of the day. Suvorov forced the St Gotthard only to find the army he had come to join gone.",
          evidence: "fact",
          refs: [
            { source: 2, locator: "ch. VII" },
            { source: 3, locator: "§§ 72–73" },
          ],
          battleSlugs: ["zurich-1799"],
          campaignSlugs: ["swiss-campaign-of-1799"],
        },
        {
          title: "A plan of his own",
          text: "Masséna had refused, Dunn-Pattison writes, to accept the Directors’ plan that his army form part of another commander’s, and Koch says the war minister, Bernadotte, intrigued against him in Paris. Clausewitz, reading the campaign from outside, finds no clear plan behind the battle and faults Masséna for what he did after it; he quotes Bonaparte’s remark that away from battle Masséna was the most confused man in the world. The victory was Masséna’s own; so, by Clausewitz’s account, was the lost chance to follow it up against Suvorov.",
          evidence: "interpretation",
          refs: [
            { source: 0, locator: "ch. III" },
            { source: 2, locator: "ch. VII" },
            { source: 3, locator: "§ 84" },
          ],
          battleSlugs: ["zurich-1799"],
        },
        {
          title: "Genoa: a part in another’s plan",
          text: "In 1800 the First Consul sent Masséna to the Army of Italy with carte blanche and a promise that it would be his first care. At Genoa, Dunn-Pattison writes, Masséna found an army in rags, hospitals full and whole battalions trying to desert; Bonaparte’s promises were not kept. With Soult and Suchet he could not hold the Austrians in the field and was driven into the city, where for two months he held out against famine and assault, expecting every day to hear the First Consul’s guns behind the enemy. He capitulated on 4 June on favourable terms, having held the main Austrian force, Dunn-Pattison says, ten days longer than he had been asked.",
          evidence: "fact",
          refs: [{ source: 0, locator: "ch. III" }],
          battleSlugs: ["marengo"],
          campaignSlugs: ["marengo-campaign"],
        },
      ],
      witnesses: [
        {
          who: "Koch, editing Masséna’s papers (in French)",
          stake: "The marshal’s own memorial, written to defend him.",
          says: "Zurich was a model campaign, praised by Jomini; Masséna’s critics, Bernadotte among them, were wrong.",
          refs: [{ source: 2, locator: "ch. VII" }],
        },
        {
          who: "Clausewitz, in 1834 (in German)",
          stake: "A Prussian critic writing from outside the French camp.",
          says: "Masséna was a resolute divisional general but not a decisive strategist; there was no clear plan behind the battle.",
          refs: [{ source: 3, locator: "§ 84" }],
        },
        {
          who: "Dunn-Pattison, 1909",
          stake:
            "A British biographer who admires Masséna’s generalship and condemns his greed.",
          says: "Genoa was not suffered in vain: Masséna held the Austrians long enough for the First Consul’s plan.",
          refs: [{ source: 0, locator: "ch. III" }],
        },
        {
          who: "Lord Keith, as Dunn-Pattison quotes him",
          stake: "The British admiral who blockaded Genoa.",
          says: "The defence had been so heroic that the allies could refuse Masséna nothing.",
          refs: [{ source: 0, locator: "ch. III" }],
        },
      ],
      strategist: [
        {
          text: "At Zurich Masséna’s problem was his own and he could see it whole: the archduke gone, Korsakov and Hotze apart, Suvorov days away. He had the freedom to choose the moment and the crossing, and he trusted Soult with the Linth. Judged by what he could know, the decision to strike before Suvorov arrived was the right one, and it was made far from any chief.",
          evidence: "interpretation",
          refs: [
            { source: 2, locator: "ch. VII" },
            { source: 0, locator: "ch. III" },
          ],
        },
        {
          text: "At Genoa the problem was Bonaparte’s. Masséna’s task was to hold the Austrians while the First Consul crossed the Alps behind them, and his success was the length of his endurance. He was not told when relief would come, and the means promised did not arrive; the decision to hold on, day after day, was his, and so was the price inside the walls.",
          evidence: "interpretation",
          refs: [{ source: 0, locator: "ch. III" }],
        },
      ],
      psychologist: [
        {
          mechanism: "None offered",
          base: "none",
          text: "Research on autonomy and performance might bear on the contrast between Zurich and Genoa, but none was read for this volume. The lesson rests on the historians’ accounts.",
          evidence: "interpretation",
          refs: [],
          limit: "No mechanism is offered.",
        },
      ],
      shadow: {
        text: "The freedom that made Zurich possible was partly an accident of the allies’ choices: Dunn-Pattison says the Aulic Council at Vienna saved France twice by moving its armies away. Clausewitz, writing as a critic, doubts that Masséna had a plan at all beyond the battle. And the same independence served Masséna’s greed: Dunn-Pattison records that in 1798 his own troops at Rome accused him of extortion and robbery wherever he had commanded, and he had to give up the command.",
        evidence: "interpretation",
        refs: [
          { source: 0, locator: "ch. III" },
          { source: 3, locator: "§ 84" },
        ],
      },
      counterCase: {
        text: "The Archduke Charles, who had beaten Masséna at the first battle of Zurich in June 1799, was the commander whose freedom was taken away. Dunn-Pattison writes that the court at Vienna ordered him out of Switzerland, and that his protests were met with an order to carry out its will without further objection. Allmayer-Beck’s German biography describes his long tension with the Vienna court, which sought to keep him from any political influence, and his resignation of command in March 1800 because of it. Masséna’s victory was made possible by the freedom his opponent lacked.",
        evidence: "interpretation",
        refs: [{ source: 0, locator: "ch. III" }, { source: 1 }],
        commanderSlug: "archduke-charles",
        battleSlugs: ["zurich-1799"],
      },
      cost: {
        text: "Genoa paid for its defence. Dunn-Pattison writes that while the inhabitants starved, the soldiers lived on scraps of horse-flesh and a bread made of sawdust, starch and worse; when the people threatened to rise, Masséna ordered troops to fire on any gathering of more than five and placed guns to command the streets. His soldiers said he would make them eat his boots before he surrendered. In Switzerland, Dunn-Pattison writes, the Swiss peasantry rose against the French that summer, and the excesses of the French troops there owed much to Masséna’s callousness.",
        evidence: "fact",
        refs: [{ source: 0, locator: "ch. III" }],
      },
      transfer: {
        holdsWhen: [
          "Someone far from you faces a problem they can see better than you can.",
          "You ask someone to hold a position while you act elsewhere.",
        ],
        failsWhen: [
          "The local commander cannot see the whole problem.",
          "You give the means you promised and say when relief will come.",
        ],
        questions: [
          "Which of your people are solving their own problem, and which are holding a position for your plan?",
          "What did you promise the second kind, and have you delivered it?",
          "Who pays while they hold on?",
        ],
      },
      bearsOn:
        "Masséna is the strongest evidence against the talent answer: alone, with his own problem, he won one of the great campaigns of the wars. Genoa adds the problem answer: given a part in Bonaparte’s plan without the means promised, he could only endure. The system that later failed the marshals was not yet in place in 1799.",
      questions: [
        {
          prompt: "Why did Masséna attack at Zurich on 25 September 1799?",
          choices: [
            "Bonaparte ordered it from Egypt.",
            "The archduke had left and Suvorov had not yet arrived, so the allies were apart.",
            "He had been reinforced from the Rhine.",
          ],
          answer: 1,
          explanation:
            "He struck while the gap lasted, before the allied armies could unite.",
        },
        {
          prompt:
            "What did Dunn-Pattison say Masséna found when he reached Genoa in 1800?",
          choices: [
            "A well-supplied army as promised.",
            "An army in rags, full hospitals and battalions trying to desert; Bonaparte’s promises unkept.",
            "No army at all.",
          ],
          answer: 1,
          explanation:
            "He was given a part in another’s plan without the means he had been promised.",
        },
        {
          prompt: "What does the counter-case of the Archduke Charles show?",
          choices: [
            "That the archduke never fought Masséna.",
            "That his court ordered him out of Switzerland over his protests, and that this lack of freedom gave Masséna his chance.",
            "That he won the second battle of Zurich.",
          ],
          answer: 1,
          explanation:
            "Freedom from the centre mattered on both sides of the same battle.",
        },
      ],
      seminar: {
        prompt:
          "You are Masséna in Genoa in May 1800. The city is starving and you have heard nothing of the First Consul’s army. Write the reasoning for holding on one more week, and the reasoning for asking terms.",
        guidance:
          "Use what Dunn-Pattison says of the city, the garrison and the promises made. Say who bears the cost of each choice.",
      },
      sources: [s.dp, s.ndbKarl, s.koch, s.clausewitz],
    },
    {
      slug: "spain-without-a-master",
      title: "Spain without a master: many marshals, no commander",
      part: "Out of his sight",
      themes: ["organisation", "communication"],
      people: [
        "jean-baptiste-jourdan",
        "jean-baptiste-bessieres",
        "andre-massena",
        "louis-gabriel-suchet",
        "jean-de-dieu-soult",
        "auguste-de-marmont",
        "claude-victor-perrin",
        "louis-alexandre-berthier",
      ],
      claim:
        "When several senior commanders share a theatre with no one on the spot whom all will obey, and their orders come from a distant chief, each tends to fight his own war; a commander with authority over all of them can do more with less.",
      inBrief: {
        strength:
          "In Aragon Suchet, left to himself, restored an army’s discipline, held his province and won; Jourdan and Bessières diagnosed the failure in writing.",
        shadow:
          "Elsewhere the marshals in Spain would not obey the king, quarrelled with each other and left one another unsupported, while Napoleon directed from Paris.",
      },
      moment: {
        text: "When Napoleon left Spain in 1809, Dunn-Pattison writes, he made Jourdan chief of staff to his brother, King Joseph. Jourdan had no executive authority: he could advise the king and pass on orders, but neither he nor Joseph could enforce them, because the corps commanders still reported to Berthier in Paris and took the Emperor’s orders through him. Napoleon made no secret of his contempt for Joseph’s generalship and left Jourdan’s name out of the published list of French marshals, so the other marshals paid little attention to either of them.",
        evidence: "fact",
        refs: [{ source: 0, locator: "ch. XIV" }],
      },
      episodes: [
        {
          title: "Talavera",
          text: "At Talavera in 1809, Dunn-Pattison writes, Jourdan’s advice was utterly disregarded and his orders entirely neglected, yet he bore the blame and the whole of Napoleon’s anger. Broken in health, he asked to be relieved and went home.",
          evidence: "fact",
          refs: [{ source: 0, locator: "ch. XIV" }],
          battleSlugs: ["talavera-1809"],
        },
        {
          title: "Bessières’s letter",
          text: "In 1811 Bessières, sent to Spain with the Young Guard, wrote to Berthier that everyone knew the vicious system of their operations: they were too scattered, held too much country, exhausted their resources and clung to dreams; they should concentrate and treat two-thirds of Spain as a battlefield that a single victory could win or lose. Dunn-Pattison adds that there was no commander-in-chief on the spot and no marshal whom all the others would obey. Then Bessières quarrelled with Masséna over supplies and failed to support him at Fuentes de Oñoro; in Wellington’s opinion, Dunn-Pattison says, that refusal alone lost the French the battle.",
          evidence: "fact",
          refs: [{ source: 0, locator: "ch. XVIII" }],
          battleSlugs: ["bussaco-torres-vedras-1810"],
          campaignSlugs: ["peninsular-war"],
        },
        {
          title: "Aragon",
          text: "Suchet took over the shaken army of Aragon after the siege of Saragossa with no magazines, pay months in arrears and orders to live off the province, and was told to listen to Madrid but obey Paris. Dunn-Pattison writes that he visited his troops in their quarters, restored their morale and discipline, and punished every outrage his soldiers committed with great severity. He won where others lost, and Napoleon later told O’Meara that two marshals like Suchet would have conquered Spain and kept it; Dunn-Pattison warns that Suchet was then the only bright spot in a failing war.",
          evidence: "fact",
          refs: [{ source: 0, locator: "ch. XI" }],
          battleSlugs: [],
        },
        {
          title: "Jourdan’s memoir and Vitoria",
          text: "Sent back to Spain in 1812, Jourdan wrote a clear memoir for Joseph on what was wrong; Dunn-Pattison says no memoir could cure evils that came from Napoleon’s breach of the rule of unity of command. Three practically independent commanders refused the king’s authority and were too jealous to work together; their brief cooperation drove Wellington back to Portugal at the end of 1812. In 1813 Joseph fought at Vitoria, with Jourdan down with fever, and with subordinates who despised and disobeyed him in the presence of the enemy. Defeat became rout, and Jourdan lost his baton to a British regiment.",
          evidence: "fact",
          refs: [{ source: 0, locator: "ch. XIV" }],
          battleSlugs: ["burgos-1812", "vitoria-1813"],
        },
      ],
      witnesses: [
        {
          who: "Bessières, to Berthier in 1811, as Dunn-Pattison quotes him",
          stake: "A marshal newly arrived, who would soon fail his colleague.",
          says: "The French were too scattered and clung to dreams; they should concentrate and seek a decisive victory.",
          refs: [{ source: 0, locator: "ch. XVIII" }],
        },
        {
          who: "Jourdan’s memoir of 1812, as Dunn-Pattison describes it",
          stake:
            "The king’s chief of staff, without authority, explaining the failure.",
          says: "The system in Spain was at fault, and he set out what was wrong.",
          refs: [{ source: 0, locator: "ch. XIV" }],
        },
        {
          who: "Napoleon, to O’Meara at St Helena, as Dunn-Pattison quotes him",
          stake: "The Emperor explaining the loss of Spain.",
          says: "With two marshals like Suchet he would have conquered Spain and kept it.",
          refs: [{ source: 0, locator: "ch. XI" }],
        },
        {
          who: "Dunn-Pattison, 1909",
          stake: "A British biographer sympathetic to Jourdan.",
          says: "Napoleon himself was responsible for the Spanish disaster; Jourdan had done all that was possible.",
          refs: [{ source: 0, locator: "ch. XIV" }],
        },
      ],
      strategist: [
        {
          text: "The structure produced the behaviour. Each marshal commanded an army with its own province to feed it, reported to Paris and owed the king only courtesy. Cooperation required each to give up resources to a colleague he envied, for a plan nobody on the spot could impose. Dunn-Pattison’s account of Soult in Portugal in 1809, intriguing for a crown of his own until Napoleon wrote that the marshal was working for himself and not for France, shows how far a marshal’s war could drift from the Emperor’s.",
          evidence: "interpretation",
          refs: [{ source: 0, locator: "chs. V, XIV, XVIII" }],
        },
        {
          text: "The marshals were also asked to do something new. Dunn-Pattison writes that in Spain the French met a nation, not a government, with guerrillas everywhere, and that making the war pay for itself destroyed the army’s discipline. Napoleon then withdrew his best troops for Russia in 1812 and again after it. A single commander would not have removed these problems, but nobody on the spot could set priorities among them.",
          evidence: "interpretation",
          refs: [{ source: 0, locator: "introduction; ch. XIV" }],
        },
      ],
      psychologist: [
        {
          mechanism: "Conflict in teams",
          base: "meta-analysis",
          text: "A meta-analysis found that conflict within teams, whether personal or about the task, was strongly associated with worse team performance and satisfaction, and more so in complex work such as decision making than in simple production. The marshals in Spain had both kinds, personal jealousy and disputes over supplies and plans, in about as complex a task as a theatre of war can be.",
          evidence: "interpretation",
          refs: [{ source: 1 }],
          limit:
            "The studies concern teams in organisations, read here only in abstract, and are correlational; the marshals were rival commanders, not a team, and the finding cannot show that their conflicts caused the defeats.",
        },
      ],
      shadow: {
        text: "Unity of command is not the whole explanation. Suchet succeeded inside the same divided system, so talent mattered; Spain was a war against a people and a British army, and Napoleon took away troops for Russia. Dunn-Pattison is sympathetic to Jourdan and hostile to Napoleon, and the memoir and the letter reach us through him. And Joseph was a single commander on paper, without the authority or, by Napoleon’s judgement, the ability to make it real.",
        evidence: "interpretation",
        refs: [{ source: 0, locator: "introduction; chs. XI, XIV" }],
      },
      counterCase: {
        text: "Wellington held a single command. Before the campaign of 1813, the 1911 Britannica writes, he was invested with the supreme command of the Spanish armies, and in May 1813, against a weakened adversary, he took the field with greatly increased numbers and with confidence; the advance was irresistible and ended at Vitoria. The same entry adds that he never won the affection of his officers and men and inspired few disciples outside his staff: a single command was effective, but it formed no independent commanders of its own.",
        evidence: "interpretation",
        refs: [{ source: 2 }],
        commanderSlug: "arthur-wellesley",
        battleSlugs: ["vitoria-1813"],
      },
      cost: {
        text: "The Spanish people paid for armies that lived off their country. Dunn-Pattison writes that the scheme of making war support war subverted French discipline; Bessières, frightened, issued terrible decrees against the guerrillas; and Suchet’s severity towards his own soldiers’ outrages is recorded because it was rare. The French soldiers paid too, at Talavera, at Fuentes de Oñoro and in the rout at Vitoria.",
        evidence: "fact",
        refs: [{ source: 0, locator: "chs. XI, XIV, XVIII" }],
      },
      transfer: {
        holdsWhen: [
          "Several senior people share one problem, each with their own resources and reporting line.",
          "The person with authority over all of them is far away.",
        ],
        failsWhen: [
          "One person on the spot has the authority to set priorities and move resources.",
          "Each part of the problem can be solved separately, as Suchet’s province largely could.",
        ],
        questions: [
          "Who on the spot can tell your senior people to give up resources to one another?",
          "Which report diagnosing the problem have you received and not acted on?",
          "Where are you directing from too far away?",
        ],
      },
      bearsOn:
        "Spain is the plainest case for the system answer: Jourdan and Bessières saw the failure, wrote it down and could not change it, because nobody on the spot could command the marshals. Suchet shows that talent could still succeed in a separate province, and Dunn-Pattison places the blame on Napoleon himself, against Napoleon’s own explanation, which praised one marshal to excuse the rest.",
      questions: [
        {
          prompt:
            "Why could Jourdan not enforce orders as Joseph’s chief of staff, according to Dunn-Pattison?",
          choices: [
            "He was too ill.",
            "He had no executive authority, and the corps commanders still reported to Berthier in Paris.",
            "The king forbade it.",
          ],
          answer: 1,
          explanation: "Dunn-Pattison calls the result a dual authority.",
        },
        {
          prompt: "What did Bessières urge in his letter to Berthier in 1811?",
          choices: [
            "To spread the army more widely.",
            "To concentrate, hold a few bases and treat most of Spain as one battlefield for a decisive victory.",
            "To withdraw from Spain.",
          ],
          answer: 1,
          explanation: "He then failed to support Masséna at Fuentes de Oñoro.",
        },
        {
          prompt: "What does the meta-analysis read for this lesson suggest?",
          choices: [
            "That task conflict always helps teams.",
            "That both personal and task conflict were associated with worse team performance, more so in complex work.",
            "That conflict has no effect.",
          ],
          answer: 1,
          explanation:
            "It is correlational and concerns teams in organisations, not rival marshals.",
        },
      ],
      seminar: {
        prompt:
          "You are Jourdan in 1812, writing your memoir for King Joseph. In one page, say what is wrong in Spain and the one change you would ask Napoleon for.",
        guidance:
          "Use Dunn-Pattison’s account of the dual authority, Bessières’s letter and the withdrawals for Russia. Then say why Napoleon might refuse.",
      },
      sources: [s.dp, s.deDreu, s.ebWellington],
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
