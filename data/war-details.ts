import type { Chronology, WarDetails } from "../lib/types";

const t = (...rows: [string, string][]): Chronology =>
  rows.map(([date, event]) => ({ date, event }));

// Editorial orientation for each war: principal participants, geographic scope and
// a short chronology of well-established events. Dates of contested events say so.
export const warDetails: Record<string, WarDetails> = {
  "greco-persian": {
    participants: [
      "Athens",
      "Sparta",
      "Other Greek poleis",
      "Ionian Greek cities",
      "Achaemenid Persian Empire",
    ],
    geography:
      "Western Anatolia, the Aegean islands, mainland Greece and the sea lanes between them.",
    developments: t(
      ["499 BCE", "Ionian cities revolt against Persian rule"],
      ["490 BCE", "Persian expedition; Eretria sacked; battle of Marathon"],
      ["480 BCE", "Xerxes invades; Thermopylae and Salamis"],
      ["479 BCE", "Greek victories at Plataea and Mycale"],
      ["478/477 BCE", "Delian League formed under Athenian leadership"],
      ["c. 449 BCE", "Reported Peace of Callias (its historicity is debated)"],
    ),
    bibliography: [
      {
        title:
          "Herodotus, The History of Herodotus, vol. 2 (trans. G. C. Macaulay)",
        url: "https://www.gutenberg.org/ebooks/2456",
        publisher: "Project Gutenberg",
        note: "Books 5–9 of the only continuous ancient narrative of the wars, from the Ionian revolt through Marathon, Thermopylae, Salamis and Plataea to the Athenians’ return from Sestos. Book 6 tells the campaign of 490 BCE from the Athenian side, with the generals divided until Miltiades wins the polemarch Callimachus’s vote for battle. Later accounts depend on it.",
      },
      {
        title:
          "Pausanias, Description of Greece 1.32.3–7, trans. W. H. S. Jones",
        url: "https://www.perseus.tufts.edu/hopper/text?doc=Perseus:text:1999.01.0160:book=1:chapter=32",
        publisher: "Perseus Digital Library, Tufts University",
        note: "A traveller’s description of the battlefield in the second century CE: the grave of the Athenians with their names listed by tribe, and a second grave for the Plataeans and for slaves, who, he says, then fought beside their masters for the first time. A witness to memory and monuments rather than to the battle.",
      },
      {
        title: "“Marathon”, Encyclopædia Britannica, 11th ed. (1911)",
        url: "https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Marathon",
        publisher: "Wikisource",
        note: "A modern synthesis by M. O. B. Caspari that follows Herodotus, gives Miltiades the leading part and repeats the figures of 6,400 Persian and 192 Athenian dead, with E. A. Gardner on the excavation of the burial mound in 1891–1892. It warns that the ancient sources leave the details of the battle and the Persian plan unclear.",
      },
    ],
  },
  alexander: {
    participants: [
      "Macedon",
      "Greek allies of the League of Corinth",
      "Achaemenid Empire",
      "Local rulers and communities from Anatolia to the Indus",
    ],
    geography:
      "Anatolia, the Levant, Egypt, Mesopotamia, the Iranian plateau, Central Asia and the Indus basin.",
    developments: t(
      ["335 BCE", "Thebes revolts and is destroyed"],
      [
        "334 BCE",
        "Crossing into Asia; battle at the Granicus; siege of Halicarnassus",
      ],
      ["333 BCE", "Battle of Issus"],
      ["332 BCE", "Sieges of Tyre and Gaza; Egypt occupied"],
      ["331 BCE", "Battle of Gaugamela"],
      ["330 BCE", "Persepolis burned; Darius III killed by his own officers"],
      ["326 BCE", "Battle at the Hydaspes; the army refuses to go farther"],
      ["325 BCE", "Alexander gravely wounded at a Mallian town"],
      ["323 BCE", "Alexander dies at Babylon"],
    ),
    bibliography: [
      {
        title:
          "Arrian, The Anabasis of Alexander, trans. E. J. Chinnock (1884)",
        url: "https://en.wikisource.org/wiki/The_Anabasis_of_Alexander",
        publisher: "Wikisource",
        note: "The fullest surviving campaign narrative, in seven books from Alexander’s accession to his death. Arrian wrote in the second century CE and chose the eyewitness accounts of Ptolemy and Aristobulus as his main sources; Ptolemy enlarged his own role, and Aristobulus usually gave the version kinder to Alexander. The Wikisource transcription is incomplete.",
      },
      {
        title:
          "Diodorus Siculus, Library of History, Book 17 (Loeb Classical Library, vol. VIII, 1963)",
        url: "https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Diodorus_Siculus/17A%2A.html",
        publisher: "LacusCurtius, University of Chicago",
        note: "A narrative of the whole reign written in the first century BCE, in six web parts from the accession to Alexander’s death. It belongs to the “vulgate” tradition descended from Cleitarchus, whose history mixed eyewitness detail with romance and errors. Read alongside Arrian, it represents the other main tradition.",
      },
      {
        title: "Plutarch, Life of Alexander, trans. B. Perrin (Loeb, 1919)",
        url: "https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Plutarch/Lives/Alexander%2A/home.html",
        publisher: "LacusCurtius, University of Chicago",
        note: "A biography rather than a campaign history. The LacusCurtius edition divides it into pages matched to the books of Curtius Rufus.",
      },
      {
        title: "Alexander the Great — Pierre Briant",
        url: "https://www.iranicaonline.org/articles/alexander-the-great-356-23-bc/",
        publisher: "Encyclopaedia Iranica",
        note: "The conquest seen from the Achaemenid side: the resistance that continued after each victory, the continuity of Achaemenid administration and Alexander’s use of royal ideology. Published in 1985 and updated in 2018; it cites ancient passages and modern studies for its points.",
      },
      {
        title: "Alexander the Great (multi-part biography)",
        url: "https://www.livius.org/articles/person/alexander-the-great/",
        publisher: "Livius.org (Jona Lendering)",
        note: "A dated narrative of the campaigns in short parts, with discussion of where the ancient accounts differ. The campaign narratives on this site draw on its parts 2.3 to 2.14.",
      },
      {
        title: "Alexander 3.2: The Vulgate",
        url: "https://www.livius.org/articles/person/alexander-the-great/alexander-3.2-the-vulgate/",
        publisher: "Livius.org (Jona Lendering)",
        note: "How the lost history of Cleitarchus shaped Diodorus and Curtius Rufus, and why modern criticism of Diodorus has been overdone.",
      },
      {
        title: "Alexander 3.3: Arrian’s sources",
        url: "https://www.livius.org/articles/person/alexander-the-great/alexander-3.3-arrians-sources/",
        publisher: "Livius.org (Jona Lendering)",
        note: "Arrian’s life and his reliance on Ptolemy and Aristobulus, with the biases of each.",
      },
      {
        title: "Astronomical Diaries",
        url: "https://www.livius.org/articles/concept/astronomical-diaries/",
        publisher: "Livius.org (Jona Lendering)",
        note: "Babylonian records of observations and events. Lendering calls the entry for Gaugamela the only contemporary account of the battle; it says Darius’s army was deserting on its eve, against the Greek picture of a king who abandoned his men.",
      },
    ],
  },
  punic: {
    participants: [
      "Roman Republic and its Italian allies",
      "Carthage",
      "Numidian kingdoms",
      "Iberian and Celtic communities",
      "Macedon (allied with Carthage from 215 BCE)",
    ],
    geography: "Iberia, southern Gaul, Italy, Sicily and North Africa.",
    developments: t(
      ["219 BCE", "Hannibal takes Saguntum"],
      [
        "218 BCE",
        "Hannibal crosses the Alps; cavalry battle on the Ticinus; battle of the Trebia",
      ],
      ["217 BCE", "Battle of Lake Trasimene"],
      ["216 BCE", "Battle of Cannae"],
      ["212–211 BCE", "Rome takes Syracuse and recovers Capua"],
      ["210 or 209 BCE", "Scipio takes New Carthage"],
      ["209 or 208 BCE", "Scipio defeats Hasdrubal Barca at Baecula"],
      ["207 BCE", "Hasdrubal defeated at the Metaurus"],
      ["206 BCE", "Scipio's victory at Ilipa"],
      ["202 BCE", "Battle of Zama; peace follows in 201 BCE"],
    ),
    bibliography: [
      {
        title: "Polybius, Histories, Book 3 (Loeb translation)",
        url: "https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Polybius/3%2A.html",
        publisher: "LacusCurtius",
        note: "The fullest narrative of the Hannibalic War to Cannae, by a historian who criticizes his predecessors, argues about the causes of the war and takes Hannibal’s troop figures from his inscription at the Lacinian promontory.",
      },
      {
        title: "Polybius, Histories, Book 10 (Loeb translation)",
        url: "https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Polybius/10%2A.html",
        publisher: "LacusCurtius",
        note: "Scipio’s war in Spain, from New Carthage to Baecula, opened by a portrait of Scipio that Polybius says rests on the testimony of his friend Laelius and argues for calculation against fortune.",
      },
      {
        title: "Polybius, Histories, Book 15 (Loeb translation)",
        url: "https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Polybius/15%2A.html",
        publisher: "LacusCurtius",
        note: "The account of Zama and the peace with Carthage, with a judgement of Hannibal’s conduct of the battle; it survives among the fragmentary later books.",
      },
      {
        title: "Livy, The History of Rome, Books 9–26 (trans. Cyrus Edmonds)",
        url: "https://www.gutenberg.org/ebooks/10907",
        publisher: "Project Gutenberg",
        note: "The continuous Roman narrative of the war’s first years, valuable for the politics at Rome and for the variant figures it reports, though it draws in part on unreliable annalists.",
      },
      {
        title: "“Punic Wars”, Encyclopædia Britannica, 11th ed. (1911)",
        url: "https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Punic_Wars",
        publisher: "Wikisource",
        note: "A compact military history of all three wars, with a section explaining Hannibal’s failure by Roman tenacity and the cohesion of the Italian confederacy, and a useful guide to the older scholarship.",
      },
    ],
  },
  "macedonian-wars": {
    participants: [
      "Roman Republic",
      "Antigonid Macedon",
      "Aetolian League",
      "Achaean League and other Greek states",
      "Pergamon and Rhodes",
    ],
    geography:
      "Macedonia, Thessaly and mainland Greece, with the Adriatic and Aegean coasts.",
    developments: t(
      ["214–205 BCE", "First Macedonian War, fought while Rome faced Hannibal"],
      ["197 BCE", "Battle of Cynoscephalae"],
      ["196 BCE", "Flamininus proclaims the freedom of the Greeks"],
      [
        "168 BCE",
        "Battle of Pydna; the Antigonid monarchy ends and Macedonia is divided into four republics",
      ],
      ["148 BCE", "Macedonia annexed as a Roman province"],
    ),
    bibliography: [
      {
        title: "Polybius, Histories, Book 18 (Loeb translation)",
        url: "https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Polybius/18%2A.html",
        publisher: "LacusCurtius",
        note: "The account of Cynoscephalae, the famous comparison of legion and phalanx, and the terms of peace and proclamation of Greek freedom in 196 BCE.",
      },
      {
        title: "Livy, The History of Rome, Books 27–36 (trans. Cyrus Edmonds)",
        url: "https://www.gutenberg.org/ebooks/12582",
        publisher: "Project Gutenberg",
        note: "Livy’s narrative of the Second Macedonian War, notable for naming and criticizing the inflated casualty figures of Valerius Antias and Claudius.",
      },
      {
        title:
          "Livy, The History of Rome, Books 37 to the End (trans. W. A. McDevitte)",
        url: "https://www.gutenberg.org/ebooks/44318",
        publisher: "Project Gutenberg",
        note: "The main surviving narrative of the war against Perseus and of the settlement that divided Macedonia into four districts.",
      },
      {
        title: "Plutarch, Life of Aemilius Paulus (Loeb translation)",
        url: "https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Plutarch/Lives/Aemilius%2A.html",
        publisher: "LacusCurtius",
        note: "A biography of the victor of Pydna that preserves conflicting testimony from Polybius, Poseidonius and Nasica’s own letter, and dwells on the sack of Epirus and the triumph.",
      },
      {
        title: "Macedonia (8)",
        url: "https://www.livius.org/articles/place/macedonia/macedonia-8/",
        publisher: "Livius.org (Jona Lendering)",
        note: "A brief modern overview of Macedonia’s wars with Rome from the treaty with Hannibal to annexation in 148 BCE.",
      },
    ],
  },
  gallic: {
    participants: [
      "Roman Republic",
      "Gallic peoples and confederations, including the Helvetii, Belgae and Arverni",
      "Germanic groups east of the Rhine",
      "Britons",
    ],
    geography:
      "Gaul (modern France, Belgium and adjoining regions), with crossings of the Rhine and expeditions to Britain.",
    developments: t(
      ["58 BCE", "Campaigns against the Helvetii (Bibracte) and Ariovistus"],
      [
        "57 BCE",
        "Campaign against the Belgae; battle with the Nervii on the Sabis",
      ],
      ["55–54 BCE", "Rhine bridge; expeditions to Britain"],
      ["52 BCE", "Revolt under Vercingetorix; Gergovia; siege of Alesia"],
      ["51 BCE", "Last major resistance ends at Uxellodunum"],
    ),
    bibliography: [
      {
        title: "Caesar, The Gallic War, Book 1 (Loeb translation)",
        url: "https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Caesar/Gallic_War/1A%2A.html",
        publisher: "LacusCurtius",
        note: "Caesar’s account of the first year of his command, the migration of the Helvetii and the battle near Bibracte, written for readers in Rome who would judge his conduct.",
      },
      {
        title: "Caesar, The Gallic War, Book 7 (Loeb translation)",
        url: "https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Caesar/Gallic_War/7A%2A.html",
        publisher: "LacusCurtius",
        note: "The commander’s own narrative of the revolt of 52 BCE, the only contemporary account of Avaricum, Gergovia and Alesia, and necessarily the victor’s version.",
      },
      {
        title:
          "“Caesar, Gaius Julius”, Encyclopædia Britannica, 11th ed. (1911)",
        url: "https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Caesar,_Gaius_Julius",
        publisher: "Wikisource",
        note: "A modern outline of Caesar’s career that sets the Gallic revolt in the context of his conquest of Gaul and the coming civil war.",
      },
      {
        title: "Cassius Dio, Roman History, Book 40 (Loeb translation)",
        url: "https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Cassius_Dio/40%2A.html",
        publisher: "LacusCurtius",
        note: "A later Greek narrative of the revolt that adds its own account of Vercingetorix’s surrender and reasons for it.",
      },
    ],
  },
  "roman-parthian": {
    participants: [
      "Roman Republic, then the Roman Empire",
      "Parthian (Arsacid) Empire",
      "Armenia and client kingdoms of the frontier",
    ],
    geography:
      "Upper Mesopotamia, Armenia and Syria along the Euphrates frontier.",
    developments: t(
      ["53 BCE", "Crassus defeated at Carrhae"],
      ["36 BCE", "Mark Antony's invasion ends in a costly retreat"],
      [
        "20 BCE",
        "Peace negotiated through Tiberius; the standards lost at Carrhae are returned",
      ],
      [
        "116–117 CE",
        "Trajan takes Ctesiphon; Hadrian gives up the new provinces",
      ],
      ["165 and 198 CE", "Roman armies take Ctesiphon again"],
      [
        "224–226 CE",
        "Ardashir overthrows the Arsacids and founds the Sasanian dynasty",
      ],
    ),
    bibliography: [
      {
        title: "Plutarch, Life of Crassus (Loeb translation)",
        url: "https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Plutarch/Lives/Crassus%2A.html",
        publisher: "LacusCurtius",
        note: "The most detailed surviving story of the Carrhae campaign, strongly moralizing about Crassus’s greed and rashness.",
      },
      {
        title: "Cassius Dio, Roman History, Book 40 (Loeb translation)",
        url: "https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Cassius_Dio/40%2A.html",
        publisher: "LacusCurtius",
        note: "A second narrative of the expedition and its aftermath, which names Abgarus of Osroëne as the traitor and follows the Parthian raids into Syria.",
      },
      {
        title: "Carrhae (53 BCE)",
        url: "https://www.livius.org/articles/battle/carrhae-53-bce/",
        publisher: "Livius.org (Jona Lendering)",
        note: "A short modern article on the battle that rejects the ancient explanations of treachery and hostile terrain in favour of Parthian numbers, quality and supply.",
      },
    ],
  },
  "roman-civil-wars": {
    participants: [
      "Caesar and his supporters",
      "Pompey and the senatorial cause",
      "Brutus, Cassius and the other assassins of Caesar",
      "Octavian",
      "Mark Antony and Cleopatra VII of Egypt",
    ],
    geography:
      "Italy, Spain, Greece, Egypt, North Africa and the eastern Mediterranean.",
    developments: t(
      ["49 BCE", "Caesar crosses the Rubicon; Ilerda campaign in Spain"],
      ["48 BCE", "Dyrrhachium; battle of Pharsalus; Pompey killed in Egypt"],
      ["45 BCE", "Battle of Munda"],
      ["44 BCE", "Caesar assassinated"],
      ["42 BCE", "Battles of Philippi"],
      ["31 BCE", "Battle of Actium"],
      [
        "30 BCE",
        "Octavian takes Alexandria; Antony and Cleopatra kill themselves",
      ],
    ),
    bibliography: [
      {
        title: "Caesar, The Civil Wars, Book 1 (Loeb translation)",
        url: "https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Caesar/Civil_Wars/1B%2A.html",
        publisher: "LacusCurtius",
        note: "Caesar’s narrative of the Ilerda campaign of 49 BCE, which he presents as a victory won by supply and restraint rather than battle.",
      },
      {
        title: "Caesar, The Civil Wars, Book 3 (Loeb translation)",
        url: "https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Caesar/Civil_Wars/3A%2A.html",
        publisher: "LacusCurtius",
        note: "Caesar’s account of Dyrrhachium and Pharsalus, with detailed dispositions and casualty figures that other sources contradict.",
      },
      {
        title: "Appian, The Civil Wars, Book 2 (Loeb translation)",
        url: "https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Appian/Civil_Wars/2%2A.html",
        publisher: "LacusCurtius",
        note: "A Greek narrative of the war between Caesar and Pompey that preserves the lower Pharsalus casualty figure of Asinius Pollio.",
      },
      {
        title: "Plutarch, Life of Antony (Loeb translation)",
        url: "https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Plutarch/Lives/Antony%2A.html",
        publisher: "LacusCurtius",
        note: "The principal biography of Antony, with figures for his forces at Actium and a vivid picture of Cleopatra’s influence on his decisions.",
      },
      {
        title: "Cassius Dio, Roman History, Book 50 (Loeb translation)",
        url: "https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Cassius_Dio/50%2A.html",
        publisher: "LacusCurtius",
        note: "The fullest continuous account of the Actium campaign, including Agrippa’s operations against Antony’s communications.",
      },
      {
        title: "Actium (31 BCE)",
        url: "https://www.livius.org/articles/battle/actium-31-bce/",
        publisher: "Livius.org (Jona Lendering)",
        note: "A modern reconstruction that reads Cleopatra’s and Antony’s escape as a planned break-out and notes the battle’s place in Augustan propaganda.",
      },
    ],
  },
  "roman-germanic": {
    participants: [
      "Roman Empire",
      "Cherusci",
      "Chatti, Bructeri, Marsi and other Germanic peoples",
    ],
    geography:
      "The Rhine frontier and the lands between the Rhine, Weser and Elbe.",
    developments: t(
      ["12–9 BCE", "Drusus campaigns east of the Rhine, reaching the Elbe"],
      ["4–5 CE", "Tiberius renews the conquest and advances to the Elbe"],
      ["9 CE", "Varus's three legions destroyed in the Teutoburg Forest"],
      ["14–16 CE", "Germanicus campaigns east of the Rhine"],
      ["16 CE", "Battle of Idistaviso; Germanicus recalled soon after"],
    ),
    bibliography: [
      {
        title: "Cassius Dio, Roman History, Book 56 (Loeb translation)",
        url: "https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Cassius_Dio/56%2A.html",
        publisher: "LacusCurtius",
        note: "The only ancient overview of the fighting in the Teutoburg Forest, though its forests and ravines owe much to literary convention.",
      },
      {
        title:
          "Velleius Paterculus on the Battle in the Teutoburg Forest (2.117–120, trans. F. W. Shipley)",
        url: "https://www.livius.org/sources/content/paterculus-on-the-battle-in-the-teutoburg-forest/",
        publisher: "Livius.org (Jona Lendering)",
        note: "A short and sharply critical account of Varus, useful on the conspiracy, Segestes’s warning and the conduct of the officers.",
      },
      {
        title: "Tacitus, Annals 1.55–71 (Loeb translation)",
        url: "https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Tacitus/Annals/1D%2A.html",
        publisher: "LacusCurtius",
        note: "Describes Germanicus’s visit to the battlefield with its bones and camps, without narrating the battle itself.",
      },
      {
        title: "Teutoburg Forest (5)",
        url: "https://www.livius.org/articles/battle/teutoburg-forest-9-ce/teutoburg-forest-5/",
        publisher: "Livius.org (Jona Lendering)",
        note: "A modern step-by-step reconstruction that weighs Dio, Velleius, Florus and Tacitus against the archaeology.",
      },
      {
        title: "Kalkriese",
        url: "https://www.livius.org/articles/battle/teutoburg-forest-9-ce/kalkriese/",
        publisher: "Livius.org (Jona Lendering)",
        note: "A short description of the excavated battle site north of Osnabrück and of the narrows that gave the battle its name.",
      },
    ],
  },
  "roman-britain": {
    participants: [
      "Roman Empire",
      "Catuvellauni and other southern British peoples",
      "Iceni and Trinovantes",
      "Peoples of Wales and the north, including the Caledonians",
    ],
    geography:
      "Lowland Britain, Wales and northern Britain as far as the Scottish Highlands.",
    developments: t(
      ["43 CE", "Claudian invasion"],
      ["Late 40s–50s CE", "Campaigns in Wales and against the Brigantes"],
      [
        "60 or 61 CE",
        "Boudica's revolt destroys Camulodunum, Londinium and Verulamium before Roman victory",
      ],
      ["78 CE", "Agricola brings northern England under Roman control"],
      ["78–84 CE", "Agricola campaigns in the Scottish Highlands"],
    ),
    bibliography: [
      {
        title: "Tacitus, Annals 14.29–39 (Loeb translation)",
        url: "https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Tacitus/Annals/14B%2A.html",
        publisher: "LacusCurtius",
        note: "The main narrative of the Boudican revolt, with the causes, the sack of the towns, the final battle and useful editorial notes on the likely route.",
      },
      {
        title: "Cassius Dio, Roman History, Book 62 (Loeb translation)",
        url: "https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Cassius_Dio/62%2A.html",
        publisher: "LacusCurtius",
        note: "A later and more rhetorical account that adds Seneca’s loans and a speech for Boudica, and differs from Tacitus on her death.",
      },
      {
        title: "“Boadicea”, Encyclopædia Britannica, 11th ed. (1911)",
        url: "https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Boadicea",
        publisher: "Wikisource",
        note: "A short modern synthesis by F. J. Haverfield that combines Tacitus and Dio and places the rising in the context of Roman taxation and annexation.",
      },
    ],
  },
  "jewish-roman": {
    participants: [
      "Roman Empire",
      "Judaean rebel factions",
      "Agrippa II and other client rulers allied with Rome",
    ],
    geography:
      "Judaea, Galilee and Jerusalem, with the fortress of Masada in the Judaean desert.",
    developments: t(
      ["66 CE", "Revolt breaks out; Legion XII Fulminata defeated"],
      ["67 CE", "Vespasian campaigns in Galilee; Jotapata falls"],
      ["69 CE", "Vespasian proclaimed emperor"],
      ["70 CE", "Titus besieges and takes Jerusalem; the Temple is destroyed"],
      ["73 or 74 CE", "Masada falls"],
    ),
    bibliography: [
      {
        title:
          "Flavius Josephus, The Wars of the Jews (trans. William Whiston)",
        url: "https://www.gutenberg.org/ebooks/2850",
        publisher: "Project Gutenberg",
        note: "The indispensable narrative by a Jewish commander who went over to the Romans; detailed but partisan, favourable to Titus and hostile to the rebel leaders.",
      },
      {
        title: "Tacitus, Histories 5.1–13 (Loeb translation)",
        url: "https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Tacitus/Histories/5A%2A.html",
        publisher: "LacusCurtius",
        note: "A short and hostile Roman account of the Jews and of the opening of the siege of Jerusalem, with the Roman figure for the besieged.",
      },
      {
        title: "Jewish War (66–70)",
        url: "https://www.livius.org/articles/concept/roman-jewish-wars/roman-jewish-wars-3/",
        publisher: "Livius.org (Jona Lendering)",
        note: "A modern narrative of the outbreak and the campaign in Galilee, which stresses the economic causes of the revolt and its divisions.",
      },
    ],
  },
  han: {
    participants: [
      "Han court",
      "Yellow Turban rebels",
      "Regional warlords including Cao Cao, Sun Quan and Liu Bei",
    ],
    geography: "The North China Plain, the Yangtze valley and Sichuan.",
    developments: t(
      ["184 CE", "Yellow Turban rebellion"],
      ["189–190 CE", "Court crisis; Dong Zhuo seizes control of the capital"],
      ["200 CE", "Cao Cao defeats Yuan Shao at Guandu"],
      ["208–209 CE", "Battle of Red Cliffs"],
      ["220 CE", "End of the Han; Cao Pi proclaims the Wei dynasty"],
    ),
    bibliography: [
      {
        title:
          "Chen Shou, Records of the Three Kingdoms (Sanguozhi) 1, Annals of Emperor Wu, in Chinese",
        url: "https://zh.wikisource.org/wiki/%E4%B8%89%E5%9C%8B%E5%BF%97/%E5%8D%B701",
        publisher: "Wikisource (Chinese)",
        note: "Cao Cao’s annals in Chen Shou’s third-century history give his defeat in a line: he fought Liu Bei at Red Cliffs without success, plague killed many of his men, and he withdrew. Pei Songzhi’s fifth-century notes add the burned fleet and the march by Huarong, and a dispute over whether Sun Quan attacked Hefei before or after the battle. In Classical Chinese.",
      },
      {
        title:
          "Chen Shou, Records of the Three Kingdoms (Sanguozhi) 54, Biography of Zhou Yu, in Chinese",
        url: "https://zh.wikisource.org/wiki/%E4%B8%89%E5%9C%8B%E5%BF%97/%E5%8D%B754",
        publisher: "Wikisource (Chinese)",
        note: "The southern side: Zhou Yu’s biography tells the alliance with Liu Bei and Huang Gai’s fire ships sent under a false offer of surrender, and Pei Songzhi’s notes quote Cao Cao’s letter claiming that he burned his own ships because of sickness. Read with volume 1, it gives each side’s version of the defeat. In Classical Chinese.",
      },
      {
        title: "Battle of Red Cliffs — Joshua J. Mark",
        url: "https://www.worldhistory.org/Battle_of_Red_Cliffs/",
        publisher: "World History Encyclopedia",
        note: "A general overview that sets Red Cliffs in the decline of the Han, from the court eunuchs and the Yellow Turban rising to the Three Kingdoms. It was sponsored by a video-game publisher, and its reading list mixes histories with the novel Romance of the Three Kingdoms, so it serves for orientation only.",
      },
    ],
  },
  "tetrarchy-civil-wars": {
    participants: [
      "Constantine",
      "Maxentius",
      "Licinius",
      "Maximinus Daia",
      "Galerius and Severus in the early phase",
    ],
    geography: "Italy, Gaul, the Balkans and Asia Minor.",
    developments: t(
      [
        "306 CE",
        "Constantine proclaimed at York; Maxentius seizes power in Rome",
      ],
      ["312 CE", "Battle of the Milvian Bridge"],
      ["313 CE", "Edict of Milan; Licinius takes Maximinus Daia's lands"],
      ["314 and 316 CE", "Constantine invades Licinius's territory"],
      ["324 CE", "Constantine defeats Licinius and rules the whole empire"],
    ),
    bibliography: [
      {
        title:
          "Lactantius, Of the Manner in Which the Persecutors Died (trans. William Fletcher)",
        url: "https://www.newadvent.org/fathers/0705.htm",
        publisher: "New Advent",
        note: "A near-contemporary Christian polemic and the earliest account read here of Constantine’s dream before the Milvian Bridge.",
      },
      {
        title:
          "Eusebius, Life of Constantine, Book 1 (trans. Ernest C. Richardson)",
        url: "https://www.newadvent.org/fathers/25021.htm",
        publisher: "New Advent",
        note: "The source of the story of the vision of the cross, written after the emperor’s death and openly panegyric.",
      },
      {
        title:
          "Zosimus, New History, Book 2 (anonymous translation, London, 1814)",
        url: "https://www.tertullian.org/fathers/zosimus02_book2.htm",
        publisher: "The Tertullian Project",
        note: "A later history that gives troop numbers for both sides and the story of Maxentius’s trap bridge, with no Christian miracle.",
      },
      {
        title: "“Constantine”, Encyclopædia Britannica, 11th ed. (1911)",
        url: "https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Constantine_(emperors)",
        publisher: "Wikisource",
        note: "A modern account of the campaign of 312 that compares the sources for the vision and discusses the size of Constantine’s army.",
      },
    ],
  },
  "gothic-war": {
    participants: [
      "Eastern Roman Empire",
      "Western Roman Empire",
      "Tervingi and Greuthungi Goths",
      "Alan and Hunnic allies of the Goths",
    ],
    geography: "Thrace and the lower Danube frontier.",
    developments: t(
      ["376 CE", "Goths cross the Danube into the empire and revolt"],
      ["9 August 378 CE", "Battle of Adrianople; Valens killed"],
      ["382 CE", "Peace with the Goths under Valens's successor Theodosius"],
    ),
    bibliography: [
      {
        title:
          "Ammianus Marcellinus, Roman History, Book 31 (Loeb translation)",
        url: "https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Ammian/31%2A.html",
        publisher: "LacusCurtius",
        note: "The essential narrative of the Gothic crossing and the battle of Adrianople, ending with the battle and its immediate aftermath.",
      },
      {
        title:
          "Jordanes, The Origin and Deeds of the Goths (trans. Charles C. Mierow)",
        url: "https://www.gutenberg.org/ebooks/14809",
        publisher: "Project Gutenberg",
        note: "A history of the Goths that gives the Gothic version of the abuses of 376 and the later agreements with Rome.",
      },
      {
        title: "“Goths”, Encyclopædia Britannica, 11th ed. (1911)",
        url: "https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Goths",
        publisher: "Wikisource",
        note: "A general modern history of the Goths that sets the war of 376–382 in the longer story of their movements and settlement.",
      },
      {
        title:
          "Zosimus, New History, Book 4 (anonymous translation, London, 1814)",
        url: "https://www.tertullian.org/fathers/zosimus04_book4.htm",
        publisher: "The Tertullian Project",
        note: "A later account, useful for Sebastianus’s advice to Valens before Adrianople.",
      },
    ],
  },
  "hunnic-invasions": {
    participants: [
      "Hunnic empire and subject peoples, including Ostrogoths and Gepids",
      "Eastern Roman Empire",
      "Western Roman Empire",
      "Visigoths and other federates in Gaul",
    ],
    geography: "The Danube basin, the Balkans, Gaul and northern Italy.",
    developments: t(
      ["440 CE", "Huns begin raiding the Balkans"],
      [
        "447 CE",
        "Attila invades the Balkans; the eastern empire raises its payments",
      ],
      ["451 CE", "Invasion of Gaul; siege of Orléans; Catalaunian Plains"],
      ["452 CE", "Invasion of northern Italy; Aquileia sacked"],
      ["453 CE", "Attila dies"],
      ["454 CE", "Aetius assassinated"],
    ),
    bibliography: [
      {
        title:
          "J. B. Bury, History of the Later Roman Empire (1923), ch. IX: The Empire of Attila",
        url: "https://penelope.uchicago.edu/Thayer/E/Roman/Texts/secondary/BURLAT/9%2A.html",
        publisher: "LacusCurtius",
        note: "A classic modern account of Attila’s invasions that argues the campaign was decided at Orléans and that the battle near Troyes has been much overrated.",
      },
      {
        title:
          "Jordanes, The Origin and Deeds of the Goths (trans. Charles C. Mierow)",
        url: "https://www.gutenberg.org/ebooks/14809",
        publisher: "Project Gutenberg",
        note: "The fullest narrative of the battle of the Catalaunian Plains, written long afterward by a historian of the Goths.",
      },
      {
        title: "“Attila”, Encyclopædia Britannica, 11th ed. (1911)",
        url: "https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Attila",
        publisher: "Wikisource",
        note: "A short modern biography that treats the Gallic campaign as a rescue of Europe, a view Bury’s later account directly challenges.",
      },
    ],
  },
  "byzantine-sasanian-527": {
    participants: [
      "Eastern Roman (Byzantine) Empire under Justinian I",
      "Sasanian Iran under Kavad I and Khosrow I",
      "Herul and Massagetae contingents in Roman service",
    ],
    geography: "Lazica, Armenia, northern Mesopotamia and Syria.",
    developments: t(
      [
        "527 CE",
        "Justinian becomes sole emperor; Belisarius commands the troops at Dara",
      ],
      [
        "After 527 CE",
        "Persians stop the Roman fort at Mindouos, defeat its defenders and raze it",
      ],
      ["530 CE", "Battle of Dara"],
      [
        "531 CE",
        "Belisarius defeated at Sura (Callinicum); Khosrow I succeeds Kavad",
      ],
      ["532 CE", "Unlimited peace between Khosrow I and Justinian"],
    ),
    bibliography: [
      {
        title:
          "Procopius, History of the Wars, Books I and II (trans. H. B. Dewing)",
        url: "https://www.gutenberg.org/ebooks/16764",
        publisher: "Project Gutenberg",
        note: "The main narrative, by the adviser of Belisarius, who says he saw most of what he describes. Book 1 runs from the earlier wars to Dara, Callinicum and the “endless peace” of 532 with its terms; book 2 covers the war Khosrow renewed in 540. Written close to Belisarius, and to be read with that in mind.",
      },
      {
        title:
          "The Syriac Chronicle known as that of Zachariah of Mitylene, trans. F. J. Hamilton and E. W. Brooks (London: Methuen, 1899)",
        url: "https://archive.org/details/syriacchroniclek00zachuoft",
        publisher: "Internet Archive",
        note: "A Syriac church chronicle whose ninth book covers the first years of Justinian’s reign and gives a local view of the same war: Belisarius’s defeat at Thannuris, his care for the peasants and the death of the Romans’ Saracen ally Atafar, often differing in detail from Procopius.",
      },
      {
        title: "Byzantine-Iranian relations",
        url: "https://www.iranicaonline.org/articles/byzantine-iranian-relations/",
        publisher: "Encyclopaedia Iranica (A. Shapur Shahbazi)",
        note: "A survey of Roman and Persian relations from the third century to the Islamic conquest that places the war of 527–532 in that long rivalry. It summarises the peace of 532 from Procopius and Malalas: Dara stayed Byzantine but ceased to be the military headquarters, and Byzantium paid towards the Persian defence of the Caucasus.",
      },
    ],
  },
  "byzantine-arab": {
    participants: [
      "Eastern Roman (Byzantine) Empire",
      "Rashidun, later Umayyad, Caliphate",
      "Ghassanid and other Arab allies of Byzantium",
    ],
    geography:
      "Syria, Palestine, Egypt, Anatolia and the eastern Mediterranean.",
    developments: t(
      ["634 CE", "Battle of Ajnadayn (traditional date)"],
      ["636 CE", "Battle of the Yarmouk"],
      ["637/638 CE", "Jerusalem capitulates"],
      ["640–642 CE", "Conquest of Egypt"],
      [
        "674–678 CE",
        "Umayyad attacks on Constantinople (dating and scale are debated)",
      ],
      ["717–718 CE", "Umayyad siege of Constantinople fails"],
    ),
    bibliography: [
      {
        title:
          "al-Baladhuri, The Origins of the Islamic State (Kitab Futuh al-Buldan), trans. Philip K. Hitti, vol. 1 (New York: Columbia University, 1916)",
        url: "https://archive.org/details/originsofislamic01albauoft",
        publisher: "Internet Archive",
        note: "The ninth-century Arabic history of the conquests in full translation. Its part on Syria follows Khalid ibn al-Walid’s march, the battles of Ajnadayn, Fihl and Marj al-Suffar, the taking of Damascus and Hims, and the Yarmouk, in short reports each passed down through named narrators, which often disagree. Hitti’s introduction explains that method.",
      },
      {
        title: "Yarmuk (Encyclopaedia Judaica, 2nd ed.)",
        url: "https://www.encyclopedia.com/religion/encyclopedias-almanacs-transcripts-and-maps/yarmuk",
        publisher:
          "Encyclopedia.com (Michael Avi-Yonah, Abraham J. Brawer and Shaked Gilboa)",
        note: "A reference entry chiefly on the river, its gorge and its tributaries, which explains the ground. Its paragraph on the battle has the Byzantine army outflanked from the north-east, blinded by a wind from the south and lost in the ravines.",
      },
      {
        title: "Battle of Yarmouk",
        url: "https://www.britannica.com/topic/Battle-of-Yarmouk-636",
        publisher: "Encyclopaedia Britannica (Tony Bunting)",
        note: "A short modern account of six days’ fighting under Khalid against Heraclius’s army, which ended Byzantine rule in Syria. It gives losses of 40,000 on the Byzantine side and 5,000 Arab, where al-Baladhuri claims 70,000 enemy dead, and states without a source that Heraclius was allied with the Sasanians.",
      },
    ],
  },
  norman: {
    participants: [
      "Duchy of Normandy and its allies",
      "Kingdom of England under Harold II",
      "Norwegian army of Harald Hardrada",
    ],
    geography: "Northern and southern England and the Channel crossing.",
    developments: t(
      ["January 1066", "Edward the Confessor dies; Harold is crowned"],
      [
        "25 September 1066",
        "Harold defeats the Norwegian invasion at Stamford Bridge",
      ],
      ["28 September 1066", "William lands at Pevensey"],
      ["14 October 1066", "Battle of Hastings"],
      ["25 December 1066", "William crowned at Westminster"],
      ["1069–1070", "Harrying of the North"],
      ["1071", "Resistance at Ely ends"],
    ),
    bibliography: [
      {
        title:
          "The Anglo-Saxon Chronicle, ed. and trans. Benjamin Thorpe, vol. 2, Translation (London: Longman, 1861)",
        url: "https://archive.org/details/anglosaxonchron02thor",
        publisher: "Internet Archive",
        note: "The English annals in Thorpe’s translation of the several manuscripts. Their entries for 1066 run from Edward’s death and Harold’s coronation through Stamford Bridge and William’s landing to the submission at Berkhamsted; one says that William caught Harold before his army was in order, another that the French held the field for the people’s sins. Brief, but the English view.",
      },
      {
        title: "William of Malmesbury: The Battle of Hastings, 1066",
        url: "https://sourcebooks.fordham.edu/source/1066malmesbury.asp",
        publisher: "Internet History Sourcebooks (Fordham University)",
        note: "A twelfth-century English historian writing two generations after the battle: the shield wall, the Normans’ feigned flight, Harold killed by an arrow, and a lament for the fatal day that changed England’s lords. Vivid but literary, with speeches and anecdotes such as William’s hauberk put on back to front.",
      },
      {
        title: "What is the Bayeux Tapestry about? The story of the Tapestry",
        url: "https://www.bayeuxmuseum.com/en/the-bayeux-tapestry/discover-the-bayeux-tapestry/what-is-the-bayeux-tapestry-about/",
        publisher: "Bayeux Museum",
        note: "The museum’s account of the Tapestry, probably made for Bishop Odo’s cathedral in 1077, which tells the Norman case from Harold’s mission to Normandy in 1064 to the English flight at Hastings as a story of perjury punished. It notes that the makers are unknown and may have been English.",
      },
    ],
  },
  crusades: {
    participants: [
      "Latin crusader states and Western crusaders",
      "Military orders",
      "Fatimid, Seljuk, Zengid, Ayyubid and Mamluk powers",
      "Byzantine Empire",
    ],
    geography: "The Levant, Egypt, Anatolia and the eastern Mediterranean.",
    developments: t(
      ["1099", "Crusaders take Jerusalem and massacre many of its inhabitants"],
      ["1144", "Zengi takes Edessa"],
      ["1187", "Battle of Hattin; Saladin takes Jerusalem"],
      ["1191", "Third Crusade takes Acre"],
      ["7 September 1191", "Battle of Arsuf"],
      ["1204", "Fourth Crusade sacks Constantinople"],
      ["1291", "Mamluks take Acre, the last major crusader stronghold"],
    ),
    bibliography: [
      {
        title: "“Crusades”, Encyclopædia Britannica, 11th ed. (1911)",
        url: "https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Crusades",
        publisher: "Wikisource",
        note: "Ernest Barker’s long survey of the crusades from their meaning to their end. He treats Hattin briefly, as the defeat of a kingdom that had lost the crusading spirit, and the Third Crusade as a war of kings in which Richard’s year of negotiation with Saladin mattered more than Arsuf. Written in the idiom of 1911.",
      },
      {
        title:
          "De Expugnatione Terrae Sanctae per Saladinum: The Battle of Hattin, 1187",
        url: "https://sourcebooks.web.fordham.edu/source/1187hattin.asp",
        publisher: "Internet History Sourcebooks (Fordham University)",
        note: "A Latin account of Saladin’s campaign of 1187 from the Christian side, adapted from Brundage’s translation. It gives the army 1,200 knights and 18,000 or more foot and presents the defeat as punishment for the army’s pride.",
      },
      {
        title:
          "The Battle of Hattin (1187): three accounts (trans. Peter W. Edbury)",
        url: "https://www.deremilitari.org/RESOURCES/SOURCES/ctit2.htm",
        publisher: "De Re Militari",
        note: "Peter Edbury’s translations of three Christian accounts of Hattin: two versions of the Old French continuation of William of Tyre, written in the early thirteenth century, which blame the bad advice the king took on the march, and a letter to the Hospitallers in Italy written within two months of the battle.",
      },
      {
        title: "Behâ ed-Dîn, The Life of Saladin",
        url: "https://archive.org/details/lifesaladin00condgoog",
        publisher: "Palestine Pilgrims' Text Society, 1897 (Internet Archive)",
        note: "The life of Saladin by a member of his court, the Muslim witness to the Third Crusade. It tells Arsuf from the sultan’s camp and records the negotiations and the peace terms of 1192. It admires its subject.",
      },
      {
        title:
          "Itinerary of Richard I, attributed to Geoffrey de Vinsauf, in Chronicles of the Crusades (London: Bohn, 1848)",
        url: "https://archive.org/details/chroniclesofcrus00join",
        publisher: "Internet Archive",
        note: "A Latin narrative of Richard I’s crusade from inside his army, which tells the march down the coast and the battle of Arsuf from the Christian side and centres the story on the king’s own charges.",
      },
    ],
  },
  "mongol-jin": {
    participants: [
      "Mongol Empire under Genghis Khan",
      "Jin dynasty (Jurchen) of northern China",
      "Qara Kitat (Khitan) and Jurchen troops in Jin service",
    ],
    geography:
      "The Jin frontier, the passes north of Zhongdu and the north China plain.",
    developments: t(
      [
        "Before 1211",
        "Mongol campaign against the Tangut kingdom of Xixia secures the western flank",
      ],
      ["1211", "Mongol vanguard surprises the Jin at Wushabu"],
      [
        "8th month, 1211",
        "Jin defeat at Yehuling and Huihechuan; Mongol raiders enter the Juyong Pass",
      ],
      ["1214", "The Jin ruler buys peace with a princess and gifts"],
      ["1215", "Zhongdu (Beijing) taken"],
    ),
    bibliography: [
      {
        title: "The Secret History of the Mongols, trans. Igor de Rachewiltz",
        url: "https://archive.org/details/the-secret-history-of-the-mongols-a-mongolian-epic-chronicle-of",
        publisher: "Western Washington University, 2015 (Internet Archive)",
        note: "The Mongols’ own thirteenth-century account of Genghis Khan’s rise, in the shorter edition of de Rachewiltz’s translation. Its sections on the Jin war tell the campaign of 1211 and the siege of Zhongdu, with a Jin minister urging submission because the Mongols had crushed the Jin’s best troops.",
      },
      {
        title: "Yuan Shi 119, biography of Muqali, in Chinese",
        url: "https://zh.wikisource.org/wiki/%E5%85%83%E5%8F%B2/%E5%8D%B7119",
        publisher: "Wikisource (Chinese)",
        note: "Muqali’s biography in the official history of the Yuan dynasty, the Mongol side as later recorded: the Jin army said to number 400,000 at Yehuling, Muqali’s charge, a pursuit with the dead strewn for a hundred li, and his later campaigns in north China. In Classical Chinese.",
      },
      {
        title: "Jin Shi 93, biographies including Wanyan Chengyu, in Chinese",
        url: "https://zh.wikisource.org/wiki/%E9%87%91%E5%8F%B2/%E5%8D%B793",
        publisher: "Wikisource (Chinese)",
        note: "Biographies in the official history of the Jin of the commanders who lost the frontier in 1211, Dugi Sizhong and Wanyan Chengyu: the unready fort at Wusha and Chengyu’s defeat at Huihe. The Jin side of the opening campaign, in Classical Chinese.",
      },
    ],
  },
  "mongol-europe": {
    participants: [
      "Mongol Empire under Batu",
      "Volga Bulghars and Cumans",
      "Rus' principalities",
      "Duchy of Silesia",
      "Kingdom of Hungary",
    ],
    geography:
      "The middle Volga, the Rus' principalities, Poland and the Hungarian plain.",
    developments: t(
      ["Autumn 1237", "Mongols take Bulghar on the Volga"],
      [
        "21 December 1237",
        "Ryazan falls, followed by Vladimir, Suzdal and Moscow",
      ],
      ["Easter 1239", "Béla IV receives the Cuman leader Koten into Hungary"],
      ["6 December 1240", "Kiev falls after a nine-day siege"],
      [
        "9 April 1241",
        "Mongol victory over Henry II of Silesia at Liegnitz (Legnica)",
      ],
      ["10–11 April 1241", "Battle of Mohi on the Sajó"],
      ["11 December 1241", "Death of the Great Khan Ögedei"],
      ["May 1242", "Mongol withdrawal from Hungary completed"],
    ),
    bibliography: [
      {
        title:
          "Master Roger, Carmen miserabile, in Chronica minora, ed. M. Florianus, Historiae Hungaricae fontes domestici 4 (Budapest, 1885), in Latin",
        url: "https://archive.org/details/ChronicaMinora",
        publisher: "Internet Archive",
        note: "The lament of a churchman of Várad who lived through the invasion, in Latin, cast as a letter to a prelate. It names Batu and his commanders, follows the Mongols from Rus’ into Hungary, and gives them an incredible 500,000 men.",
      },
      {
        title: "Denis Sinor, The Mongols in the West",
        url: "https://deremilitari.org/2014/07/the-mongols-in-the-west/",
        publisher: "De Re Militari",
        note: "A historian’s short narrative, first published in 1999, of the Mongol advance into Iran and eastern Europe, which treats the western conquests as a by-product of rulers’ choices rather than a plan. On Mohi it describes Batu’s night attack across the Sajó on 11 April 1241 and doubts that any feudal levy could have matched the Mongol army.",
      },
      {
        title:
          "Stephen Pow and József Laszlovszky, “Finding Batu’s Hill at Muhi” (Hungarian Historical Review)",
        url: "https://hunghist.org/83-articles/564-2019-2-laszlovszky",
        publisher: "Hungarian Historical Review",
        note: "A study of 2019 that reconstructs the eve of the battle from two unrelated sources in which Batu climbs a hill, and argues from the landscape and archaeology that he probably climbed two: a burial mound near the field and a higher point about thirty kilometres away.",
      },
    ],
  },
  mongol: {
    participants: [
      "Mamluk Sultanate",
      "Mongol Ilkhanate",
      "Armenian Cilicia and other occasional allies of the Mongols",
    ],
    geography: "Syria, Palestine and the Euphrates frontier.",
    developments: t(
      ["1258", "Mongols sack Baghdad"],
      ["1260", "Aleppo and Damascus fall; Mamluk victory at Ain Jalut"],
      ["1281", "Mamluk victory at the Second Battle of Homs"],
      ["1299", "Ilkhanid victory at Wadi al-Khazandar"],
      ["1303", "Mamluk victory at Marj al-Saffar"],
      ["1323", "Treaty of Aleppo ends the conflict"],
    ),
    bibliography: [
      {
        title:
          "Rashid al-Din, Jamiʿ al-Tawarikh: the battle of ʿAyn Jalut (trans. W. M. Thackston)",
        url: "https://deremilitari.org/2013/03/jumiut-tawarikh-the-battle-of-ayn-jalut-september-8-1260/",
        publisher: "De Re Militari",
        note: "The account of the Ilkhans’ own historian, written in Persian in the early fourteenth century, in Thackston’s translation: the Mongol side of the defeat, ending on Kitbuqa’s devotion and Hulagu’s favour to those he left.",
      },
      {
        title:
          "al-Maqrizi, Histoire des sultans mamlouks de l'Égypte, trans. Quatremère, vol. 1 (Paris: Oriental Translation Fund, 1837), in French",
        url: "https://archive.org/details/bub_gb_y1QoAAAAYAAJ",
        publisher: "Internet Archive",
        note: "A fifteenth-century Egyptian history of the Mamluk sultans in Quatremère’s French: Qutuz’s march, his demand that the Franks of Acre stay neutral, Baybars’s vanguard and the battle on 25 Ramadan, told from the Mamluk side.",
      },
      {
        title: "Baybars I",
        url: "https://www.britannica.com/biography/Baybars-I",
        publisher: "Encyclopaedia Britannica (Hassanein Muhammad Rabie)",
        note: "A biography of the Mamluk commander who led the vanguard at Ain Jalut, then killed Qutuz and took the throne. It carries the conflict beyond 1260: Baybars rebuilt the Syrian fortresses and fought the Mongols of Persia in nine battles during his seventeen-year reign.",
      },
    ],
  },
  "hundred-years": {
    participants: [
      "Kingdom of England",
      "Kingdom of France",
      "Burgundy",
      "Brittany, Scotland and other allies",
    ],
    geography: "France, the Low Countries and the Channel.",
    developments: t(
      [
        "1337",
        "War begins over Gascony and Edward III's claim to the French throne",
      ],
      ["1346", "Battle of Crécy"],
      ["1356", "Battle of Poitiers"],
      ["1415", "Battle of Agincourt"],
      ["1420", "Treaty of Troyes"],
      ["1429", "Siege of Orléans lifted"],
      ["1453", "Battle of Castillon; English hold only Calais"],
    ),
    bibliography: [
      {
        title:
          "Sir John Froissart, Chronicles of England, France, Spain and the Adjoining Countries, trans. Thomas Johnes, vol. 1 (London: William Smith, 1844)",
        url: "https://archive.org/details/chroniclesofengl01froi1",
        publisher: "Internet Archive",
        note: "The great chronicle of the war’s first half, from the 1320s, in Johnes’s translation: Crécy, Calais, Poitiers and the Black Prince’s campaigns. Froissart wrote to preserve deeds of arms as examples for brave men and built his early chapters on Jean le Bel. Chivalric and partial, it is the indispensable narrative before 1400.",
      },
      {
        title:
          "The Chronicles of Enguerrand de Monstrelet, vol. 4 (trans. Thomas Johnes)",
        url: "https://www.gutenberg.org/cache/epub/52889/pg52889-images.html",
        publisher: "Project Gutenberg",
        note: "The continuation of Froissart from 1400 by a French chronicler. Volume 4 sets Henry V’s campaign of 1415 inside the civil war between Orléans and Burgundy: the French council at Rouen that resolved to fight, the battle, the long list of the dead and captured, and the burial of the dead.",
      },
      {
        title: "“Agincourt”, Encyclopædia Britannica, 11th ed. (1911)",
        url: "https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Agincourt",
        publisher: "Wikisource",
        note: "A short modern account of 25 October 1415 with the figures most often repeated in English: about 1,000 English men-at-arms and 6,000 archers against a French army at least four times larger, and thirteen English men-at-arms killed. It explains the defeat by the mud and the narrow ground and records Henry’s order to kill the prisoners.",
      },
    ],
  },
  ottoman: {
    participants: [
      "Ottoman state",
      "Byzantine Empire",
      "Serbia, Hungary and other Balkan powers",
      "Venice and Genoa",
      "Anatolian beyliks and the Timurids",
      "Mamluk Sultanate",
    ],
    geography:
      "Anatolia, the Balkans, the coasts of the Aegean and Black Sea, and from 1516 Syria and Egypt.",
    developments: t(
      ["1354", "Ottomans occupy Gallipoli"],
      ["1389", "Battle of Kosovo"],
      ["1396", "Crusade defeated at Nicopolis"],
      ["1402", "Timur defeats Bayezid I at Ankara"],
      ["1444", "Battle of Varna"],
      ["1453", "Fall of Constantinople"],
      [
        "1516–1517",
        "Selim I conquers Syria and Egypt at Marj Dabiq and Raydaniyya",
      ],
      ["1526", "Battle of Mohács"],
    ),
    bibliography: [
      {
        title:
          "Edwin Pears, The Destruction of the Greek Empire and the Story of the Capture of Constantinople by the Turks (London: Longmans, Green, 1903)",
        url: "https://archive.org/details/destructionofgr00pearuoft",
        publisher: "Internet Archive",
        note: "A history of the Byzantine Empire’s last two and a half centuries and of the Ottoman advance that ended it, from the Latin conquest of 1204 to the fall of Constantinople, with a full account of the siege. Pears wrote to use sources that Gibbon lacked and to correct what he saw as Gibbon’s bias.",
      },
      {
        title: "The Siege of Constantinople in 1453, according to Kritovoulos",
        url: "https://deremilitari.org/2016/08/the-siege-of-constantinople-in-1453-according-to-kritovoulos/",
        publisher: "De Re Militari",
        note: "The siege told by a Greek in Ottoman service, Kritovoulos of Imbros, who later governed his island for Mehmed II and wrote a history of 1451–1467. The Greek account most favourable to the Ottomans, it is detailed on the besiegers’ tactics and their cannon.",
      },
      {
        title:
          "The Siege of Constantinople in 1453, according to Nicolo Barbaro",
        url: "https://deremilitari.org/2016/08/the-siege-of-constantinople-in-1453-according-to-nicolo-barbaro/",
        publisher: "De Re Militari",
        note: "The diary of a Venetian surgeon inside the city, with daily entries from the arrival of the Ottoman army on 5 April. It says much about the fleet and the Venetians’ part, sometimes at the expense of the Greeks and Genoese.",
      },
      {
        title: "Historiographical texts of the 15th century",
        url: "https://fhw.gr/chronos/10/en/pl/pn/pnc2b.html",
        publisher: "Foundation of the Hellenic World",
        note: "A short guide to the four Greek historians of the fall, Chalkokondyles, Doukas, Kritovoulos and Sphrantzes: what period each covers, from which side, and in what form each survives. It helps in weighing the narratives above.",
      },
      {
        title:
          "Herbert Adams Gibbons, The Foundation of the Ottoman Empire (New York: Century, 1916)",
        url: "https://archive.org/details/foundationofotto00gibb",
        publisher: "Internet Archive",
        note: "An American historian’s account of the first Ottoman century, from Osman to Bayezid I. Its last chapter compares the Ottoman, Persian and Western accounts of Ankara; its idea of an Ottoman people formed largely from converts has been much disputed.",
      },
      {
        title:
          "Ibn Iyas, An Account of the Ottoman Conquest of Egypt in the Year A.H. 922 (A.D. 1516), trans. W. H. Salmon (London: Royal Asiatic Society, 1921)",
        url: "https://archive.org/details/39020024827787-anaccountoftheo",
        publisher: "Internet Archive",
        note: "A Cairo chronicler’s record, almost day by day, of the last Mamluk army’s departure, the news of Marj Dabiq, the fall of the city and the first months of Ottoman rule, from the side of the conquered.",
      },
      {
        title:
          "Joseph von Hammer-Purgstall, Histoire de l’empire ottoman, trans. Dochez (Paris: Parent-Desbarres, 1840), in French",
        url: "https://archive.org/details/bub_gb_DQspAAAAYAAJ",
        publisher: "Internet Archive",
        note: "The great nineteenth-century history from Ottoman manuscripts, here in French. Book XXIV follows Selim I to Cairo through his own court’s histories and the Egyptian Ibn Zunbul.",
      },
    ],
  },
  mughal: {
    participants: [
      "Babur's Timurid army",
      "Lodi sultanate of Delhi",
      "Rajput confederacy under Rana Sanga",
      "Afghan rulers in the east",
    ],
    geography: "The Punjab, the Ganges–Yamuna Doab and Rajputana.",
    developments: t(
      ["21 April 1526", "First Battle of Panipat"],
      ["1527", "Battle of Khanwa against Rana Sanga"],
      ["1528", "Siege of Chanderi"],
      ["1529", "Battle of the Ghaghra against Afghan forces"],
      ["1530", "Babur dies; Humayun succeeds"],
    ),
    bibliography: [
      {
        title:
          "The Bābur-nāma in English (Memoirs of Bābur), trans. Annette Susannah Beveridge (1922)",
        url: "https://www.gutenberg.org/ebooks/44608",
        publisher: "Project Gutenberg",
        note: "Babur’s own memoirs, year by year from 1494, translated from the Turki: his loss of Central Asia, the turn to Hindustan, Panipat and the war with Rana Sanga. Vivid and frank, but with gaps of several years, and written by the conqueror about his enemies.",
      },
      {
        title:
          "L. F. Rushbrook Williams, An Empire Builder of the Sixteenth Century (London: Longmans, Green, 1918)",
        url: "https://archive.org/details/dli.bengal.10689.19774",
        publisher: "Internet Archive",
        note: "A historian’s study of Babur’s career that opens with a critical list of the authorities, noting the three gaps in the memoirs and the bias of Babur’s cousin Mirza Haidar. It dates Panipat to 21 April 1526, a day later than Iranica.",
      },
      {
        title: "Bābor, Ẓahīr-al-Dīn Moḥammad",
        url: "https://www.iranicaonline.org/articles/babor-zahir-al-din/",
        publisher: "Encyclopaedia Iranica (Fritz Lehmann)",
        note: "Fritz Lehmann’s signed entry on Babur’s whole life, which calls him a military genius. Drawing on the memoirs, it explains how he drew Ibrahim Lodi into attacking a prepared position at Panipat and then had to persuade his troops to stay in India.",
      },
    ],
  },
  sengoku: {
    participants: [
      "Rival daimyō houses",
      "Ashikaga shogunate",
      "Oda, Toyotomi and Tokugawa coalitions",
      "Ikkō-ikki religious leagues",
    ],
    geography: "Honshu, Kyushu and Shikoku; from 1592 also Korea.",
    developments: t(
      ["1467", "Ōnin War begins"],
      ["1543", "Portuguese firearms reach Tanegashima"],
      ["1560", "Battle of Okehazama"],
      ["1575", "Battle of Nagashino"],
      ["1582", "Oda Nobunaga dies at Honnōji"],
      ["1590", "Toyotomi Hideyoshi completes unification"],
      ["1592–1598", "Invasions of Korea"],
      ["1600", "Battle of Sekigahara"],
      ["1615", "Fall of Osaka castle"],
    ),
    bibliography: [
      {
        title:
          "James Murdoch with Isoh Yamagata, A History of Japan during the Century of Early Foreign Intercourse (1542–1651) (Kobe: Chronicle, 1903)",
        url: "https://archive.org/details/historyofjapan02murd",
        publisher: "Internet Archive",
        note: "An English history of the unification under Nobunaga, Hideyoshi and Ieyasu, through Sekigahara to the early Tokugawa. Written with Isoh Yamagata, who translated Japanese authorities and manuscripts for it, and with maps from the Japanese General Staff’s military history.",
      },
      {
        title:
          "Kōyō gunkan (甲陽軍鑑), chapter 52, attributed to Kōsaka Danjō, in Japanese",
        url: "https://ja.wikisource.org/wiki/%E7%94%B2%E9%99%BD%E8%BB%8D%E9%91%91/%E5%93%81%E7%AC%AC%E4%BA%94%E5%8D%81%E4%BA%8C",
        publisher: "Wikisource (Japanese)",
        note: "The Takeda house chronicle. Chapter 52 tells the relief of Nagashino in 1575 from the Takeda side, from Ieyasu’s pressure on Nobunaga to march to the Takeda elders’ advice against giving battle. In Japanese.",
      },
      {
        title:
          "Nagashino kassen monogatari (長篠合戦物語), memorandum of Obata Kagenori, in Japanese",
        url: "https://ja.wikisource.org/wiki/%E9%95%B7%E7%AF%A0%E5%90%88%E6%88%A6%E7%89%A9%E8%AA%9E",
        publisher: "Wikisource (Japanese)",
        note: "A memorandum on the battle of 1575 attributed to Obata Kagenori, printed in the Shiseki shūran collection, which gives a second early account beside the Kōyō gunkan. In Japanese.",
      },
      {
        title: "Sekigahara Campaign",
        url: "https://www.nps.gov/gett/learn/historyculture/sekigahara-campaign.htm",
        publisher: "U.S. National Park Service",
        note: "The Park Service’s account, in its series on Sekigahara, of the campaign of 1600: the regency left by Hideyoshi in 1598, Ieyasu’s moves for power, Ishida Mitsunari’s coalition and the march against Uesugi Kagekatsu that set up the battle.",
      },
    ],
  },
  imjin: {
    participants: ["Joseon Korea", "Toyotomi Japan", "Ming China"],
    geography: "The Korean peninsula and the waters off its southern coast.",
    developments: t(
      [
        "4th lunar month 1592",
        "Japanese forces land at Busan; the invasion begins",
      ],
      [
        "5th–6th lunar months 1592",
        "Joseon naval victories at Okpo, Sacheon, Dangpo, Danghangpo and Yulpo",
      ],
      ["7th lunar month 1592", "Battle of Hansan Island, followed by Angolpo"],
      ["9th lunar month 1592", "Yi Sun-sin attacks the Japanese base at Busan"],
      ["10th lunar month 1592", "Defence of Jinju"],
      ["2nd lunar month 1593", "Victory at Haengju"],
      ["1593", "Yi Sun-sin given command of the entire Korean fleet"],
      [
        "2nd–3rd lunar months 1597",
        "Second invasion; Yi Sun-sin charged and removed, and Won Gyun given the fleet",
      ],
      ["7th lunar month 1597", "The Korean fleet destroyed at Chilcheollyang"],
      [
        "8th–9th lunar months 1597",
        "Yi reinstated; he holds the strait of Myeongnyang",
      ],
      [
        "11th lunar month 1598 (16 December)",
        "Yi Sun-sin killed off Noryang in the final campaign",
      ],
    ),
    bibliography: [
      {
        title:
          "W. G. Aston, “Hideyoshi's Invasion of Korea”, chapter I, Transactions of the Asiatic Society of Japan, vol. 6, part 1 (1878)",
        url: "https://archive.org/details/in.gov.ignca.26012",
        publisher: "Internet Archive",
        note: "The first scholarly account of the war in English, read to the Asiatic Society of Japan in 1878 and continued in later volumes of its Transactions. Chapter I traces relations between Korea and Japan and Hideyoshi’s embassies before the invasion.",
      },
      {
        title:
          "Kawaguchi Chōju, Seikan iryaku (征韓偉略, 1831), vol. 1, in Classical Chinese",
        url: "https://zh.wikisource.org/wiki/%E5%BE%81%E9%9F%93%E5%81%89%E7%95%A5/%E5%8D%B7%E4%B9%8B%E4%B8%80",
        publisher: "Wikisource (Chinese)",
        note: "A Japanese history of the invasions by Kawaguchi Chōju of the Mito domain’s historiographical office, compiled from Japanese and Chinese records and published in 1831. Volume 1 opens with Japan’s relations with Korea and Hideyoshi’s plans in 1586. The Japanese side, in Classical Chinese.",
      },
      {
        title:
          "Yi Sun-sin, Nanjung ilgi (war diary), 5th month of 1592 (壬辰五月), in Yi chungmugong jeonseo (Complete Works of Yi Sun-sin, 1795), vol. 5, in Classical Chinese",
        url: "https://db.itkc.or.kr/dir/item?itemId=MO#/dir/node?dataId=ITKC_MO_0232A_0080_010_0050",
        publisher:
          "Korean Classics Database (Institute for the Translation of Korean Classics)",
        note: "The Korean admiral’s own diary of the naval war, kept day by day. Its first month breaks off on the 5th and resumes on the 29th with the fight at Sacheon, where he was wounded in the shoulder. In Classical Chinese.",
      },
      {
        title:
          "Ming shi, vol. 247, biographies of Chen Lin and Deng Zilong, in Classical Chinese",
        url: "https://zh.wikisource.org/wiki/%E6%98%8E%E5%8F%B2/%E5%8D%B7247",
        publisher: "Wikisource (Chinese)",
        note: "Biographies of Ming commanders in Korea, Liu Ting and the admiral Chen Lin among them, in the official history of the Ming. It tells the last naval battle of 1598 from the Chinese side, ranks Chen Lin first in merit and names Yi Sun-sin only as the Korean commander sent out with Deng Zilong.",
      },
    ],
  },
  "thirty-years": {
    participants: [
      "Holy Roman Emperor and the Catholic League",
      "Bohemian estates and Protestant princes",
      "Denmark",
      "Sweden",
      "France",
      "Spain",
      "Dutch Republic",
    ],
    geography:
      "Central Europe, above all the Holy Roman Empire, with connected fighting in the Low Countries.",
    developments: t(
      ["1618", "Defenestration of Prague"],
      ["1620", "Battle of the White Mountain"],
      ["1625–1629", "Danish intervention"],
      ["1630", "Swedish landing in Pomerania"],
      ["1631", "Sack of Magdeburg; battle of Breitenfeld"],
      ["1635", "France enters the war openly"],
      ["1648", "Peace of Westphalia"],
    ),
    bibliography: [
      {
        title: "“Thirty Years’ War”, Encyclopædia Britannica, 11th ed. (1911)",
        url: "https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Thirty_Years%27_War",
        publisher: "Wikisource",
        note: "Charles Francis Atkinson’s narrative of the whole war, from 1618 to the peace of Westphalia, as a religious war interwoven with political and feudal quarrels and fought by plundering armies. It follows Gustavus Adolphus from his landing to Breitenfeld and gives dates in both calendars.",
      },
      {
        title:
          "Theodore Ayrault Dodge, Gustavus Adolphus (Boston and New York: Houghton, Mifflin, 1895)",
        url: "https://archive.org/details/gustavusadolphu00dodggoog",
        publisher: "Internet Archive",
        note: "A volume of Dodge’s history of the art of war through its great captains, centred on Gustavus: the Swedish army, the German campaigns and two chapters on Breitenfeld. Dodge chooses events by their influence on the art of war and admires his subject.",
      },
      {
        title: "“Breitenfeld”, Encyclopædia Britannica, 11th ed. (1911)",
        url: "https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Breitenfeld",
        publisher: "Wikisource",
        note: "A tactical account of 17 September 1631 that contrasts the Swedes’ small, handy brigades of pike and musket with Tilly’s deep masses, and estimates at least 32,000 Imperialists against 22,000 Swedes and 15,000 Saxons.",
      },
    ],
  },
  "maratha-bijapur": {
    participants: [
      "Shivaji's Maratha forces",
      "Adil Shahi Sultanate of Bijapur",
      "Maval deshmukhs on both sides",
    ],
    geography: "The Western Ghats, the Konkan and the Kolhapur country.",
    developments: t(
      ["c. 1655", "Shivaji begins seizing Bijapur outposts"],
      ["1659", "Afzal Khan marches from Bijapur to Wai"],
      ["10 November 1659", "Afzal Khan killed at Pratapgad; his army routed"],
      [
        "December 1659 – February 1660",
        "Marathas take Panhala and overrun South Konkan and the Kolhapur country",
      ],
      ["2 March 1660", "Siddi Jauhar besieges Shivaji in Panhala"],
    ),
    bibliography: [
      {
        title:
          "Krishnaji Anant Sabhasad, Sabhasad Bakhar, in Siva Chhatrapati (trans. Surendranath Sen)",
        url: "https://archive.org/details/sivachhatrapatib00sensuoft",
        publisher: "Internet Archive",
        note: "The Sabhasad chronicle of Shivaji in Surendranath Sen’s literal translation (Calcutta, 1920), with extracts from the later Chitnis and Shivadigvijaya chronicles, which Sarkar rejects as nineteenth-century fabrications. It tells the meeting with Afzal Khan from the Maratha side.",
      },
      {
        title: "Jadunath Sarkar, Shivaji and His Times",
        url: "https://archive.org/details/in.ernet.dli.2015.52382",
        publisher: "1929 edition (Internet Archive)",
        note: "Jadunath Sarkar’s life of Shivaji in its largely rewritten third edition: it rejects the nineteenth-century chronicles, uses the eighteenth-century ones with caution and adds French and Portuguese sources. Its account of Afzal Khan has an appendix weighing the evidence.",
      },
      {
        title:
          "James Grant Duff, A History of the Mahrattas, vol. 1 (London, 1826)",
        url: "https://archive.org/details/in.ernet.dli.2015.62851",
        publisher: "Internet Archive",
        note: "The first full English history of the Marathas, by a Company officer who held the Satara government’s records and was given the Peshwas’ state papers after their fall. Volume 1 covers Shivaji’s rise and his war with Bijapur.",
      },
    ],
  },
  "spanish-succession": {
    participants: [
      "Grand Alliance: England (from 1707 Britain), the Dutch Republic, Habsburg Austria and others",
      "France",
      "Bourbon Spain",
      "Bavaria",
    ],
    geography:
      "The Low Countries, the Rhine and Danube, Italy, Spain and overseas colonies.",
    developments: t(
      ["1701", "War begins over the Spanish succession"],
      ["1704", "Battle of Blenheim; Gibraltar taken"],
      ["1706", "Battles of Ramillies and Turin"],
      ["1707", "Battle of Almansa"],
      ["1709", "Battle of Malplaquet"],
      ["1713–1714", "Treaties of Utrecht and Rastatt"],
    ),
    bibliography: [
      {
        title:
          "William Coxe, Memoirs of the Duke of Marlborough, with his Original Correspondence, vol. 1 (London: H. G. Bohn, 1847)",
        url: "https://archive.org/details/memoirsofdukeofm01coxeiala",
        publisher: "Internet Archive",
        note: "The standard life of Marlborough, built on the family papers at Blenheim and quoting many letters. Volume 1 carries his war from 1702 through the march to the Danube and Blenheim, where Coxe sets the allied and French figures side by side and treats Tallard’s count as an excuse for defeat. An admirer’s work.",
      },
      {
        title:
          "Maximilian II. Emanuel (Ludwig Hüttl, NDB 16, 1990; Karl Theodor von Heigel, ADB 21, 1885)",
        url: "https://www.deutsche-biographie.de/sfz59368.html",
        publisher:
          "Neue Deutsche Biographie and Allgemeine Deutsche Biographie (Deutsche Biographie), in German",
        note: "The two German biographies of the elector of Bavaria, France’s ally: his hopes of the Spanish inheritance, the defeat at Höchstädt in 1704 that stopped work on his new palace at Schleissheim, and Ramillies. The Bavarian side of the war, in German.",
      },
      {
        title: "“Blenheim”, Encyclopædia Britannica, 11th ed. (1911)",
        url: "https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Blenheim",
        publisher: "Wikisource",
        note: "A short account of 13 August 1704 that explains why the English call the battle Blenheim where the Germans say Höchstädt, and distinguishes it from the Bavarian victory on the same ground in 1703. It gives the allied losses and the 11,000 French and Bavarian prisoners.",
      },
    ],
  },
  "nader-india": {
    participants: [
      "Afsharid Iran under Nader Shah",
      "Mughal Empire under Muhammad Shah",
      "Afghan contingents in Nader's army",
    ],
    geography:
      "Qandahar, the Mughal north-west frontier and the plain north of Delhi.",
    developments: t(
      [
        "1738",
        "Nader destroys Qandahar and pursues Afghan fugitives across the Mughal frontier",
      ],
      ["24 February 1739", "Battle of Karnal"],
      [
        "1739",
        "Delhi occupied; after attacks on Persian troops, Nader permits plunder and massacre",
      ],
      [
        "1739",
        "Treaty restores Muhammad Shah as Nader's vassal; the Peacock Throne and the Koh-i-Noor go to Iran",
      ],
      ["On the return", "Nader campaigns against Khwarazm and Bukhara"],
    ),
    bibliography: [
      {
        title:
          "James Fraser, The History of Nadir Shah, formerly called Thamas Kuli Khan (London, 1742)",
        url: "https://archive.org/details/b30502214",
        publisher: "Internet Archive",
        note: "A contemporary English history published three years after the invasion by a Briton who had lived more than ten years in India. Fraser compiled it from Persian chronicles and manuscripts and from letters exchanged with Persians and Mughals in India about the expedition.",
      },
      {
        title: "Jadunath Sarkar, Nadir Shah in India (1925; 1973 reprint)",
        url: "https://archive.org/details/in.ernet.dli.2015.107791",
        publisher: "Internet Archive",
        note: "Jadunath Sarkar’s lectures of 1922, compressed into three chapters: the decay of the Mughal court, Nader’s rise, the march from Peshawar, Karnal on 13 February 1739, the detention of the emperor and nobles, the Delhi massacre and the ransom.",
      },
      {
        title: "Nāder Shah — Ernest Tucker",
        url: "https://www.iranicaonline.org/articles/nader-shah/",
        publisher: "Encyclopaedia Iranica",
        note: "Ernest Tucker’s signed entry on Nader’s career, the Persian side: an invasion that grew from pursuing Afghans across the Mughal frontier, his ambition to emulate Timur, the massacre at Delhi and a treaty that left Muhammad Shah on the throne as his vassal.",
      },
    ],
  },
  "seven-years": {
    participants: [
      "Prussia",
      "Great Britain and Hanover",
      "Austria",
      "France",
      "Russia",
      "Sweden",
      "Saxony and the Army of the Reich",
    ],
    geography:
      "Central Europe, with colonial theatres in North America and India.",
    developments: t(
      ["29 August 1756", "Frederick II invades Saxony"],
      ["6 May 1757", "Prussian victory at Prague"],
      ["18 June 1757", "Austrian victory at Kolín"],
      ["30 August 1757", "Russian victory at Gross-Jägerndorf"],
      ["5 November 1757", "Prussian victory at Rossbach"],
      ["5 December 1757", "Battle of Leuthen"],
      ["10 February 1763", "Treaty of Paris between Britain, France and Spain"],
      [
        "15 February 1763",
        "Treaty of Hubertusburg between Austria, Prussia and Saxony",
      ],
    ),
    bibliography: [
      {
        title:
          "Frederick II, The History of the Seven Years War, trans. Thomas Holcroft, in Posthumous Works of Frederic II, vol. 2 (London: G. G. J. and J. Robinson, 1789)",
        url: "https://archive.org/details/bim_eighteenth-century_histoire-de-la-guerre-d_frederick-ii-king-of-p_1789_2",
        publisher: "Internet Archive",
        note: "Frederick’s own history of the war, written in French and translated among his posthumous works: the causes as he saw them, including the papers taken at Dresden that he called a mystery of iniquity, and his campaigns, Leuthen among them. The king’s case for himself.",
      },
      {
        title:
          "Seven Years’ War: The course of the Seven Years’ War (Encyclopaedia Britannica)",
        url: "https://www.britannica.com/event/Seven-Years-War/The-course-of-the-Seven-Years-War",
        publisher: "Encyclopaedia Britannica",
        note: "A year-by-year account of the war from Frederick’s invasion of Saxony in 1756, with Leuthen as his greatest victory, 43,000 Prussians against 72,000 Austrians. It dates the Austrian capture of Breslau to 22 November 1757, where the German biography of Charles of Lorraine gives the 24th.",
      },
      {
        title:
          "Karl (Karl Alexander), Prinz von Lothringen (Deutsche Biographie)",
        url: "https://www.deutsche-biographie.de/sfz70325.html",
        publisher: "Deutsche Biographie",
        note: "The German biography of Charles of Lorraine, the Austrian commander beaten at Prague and at Leuthen in 1757 and then relieved, who returned to govern the Austrian Netherlands. The Austrian side of the campaign, in German.",
      },
    ],
  },
  "american-revolution": {
    participants: [
      "Thirteen Colonies / United States",
      "Great Britain",
      "Loyalists",
      "France (from 1778)",
      "Spain (from 1779)",
      "Native nations allied with each side",
    ],
    geography: "North America, the Caribbean and the wider Atlantic.",
    developments: t(
      ["1775", "Fighting at Lexington and Concord"],
      ["1776", "Declaration of Independence"],
      ["1777", "British surrender at Saratoga"],
      ["1778", "Franco-American alliance"],
      ["1781", "British surrender at Yorktown"],
      ["1783", "Treaty of Paris"],
    ),
    bibliography: [
      {
        title:
          "French Alliance, French Assistance, and European Diplomacy during the American Revolution",
        url: "https://history.state.gov/milestones/1776-1783/french-alliance",
        publisher: "U.S. Department of State, Office of the Historian",
        note: "The war’s diplomacy in the State Department’s retired Milestones series: France’s secret aid through Silas Deane, Franklin’s mission and Vergennes’s hesitation, ended by news of the British surrender at Saratoga in December 1777 and the treaties of February 1778. A short official overview, no longer maintained.",
      },
      {
        title:
          "A State of the Expedition from Canada, as Laid before the House of Commons (1780)",
        url: "https://archive.org/details/stateofexpeditio00burg",
        publisher:
          "Internet Archive (John Burgoyne; University of Pittsburgh copy)",
        note: "Burgoyne’s defence of his campaign before the House of Commons, with the evidence of his officers and his own commentary. His introduction says he writes to justify himself, and it is to be read as his apologia.",
      },
      {
        title:
          "Max von Eelking, Memoirs, and Letters and Journals, of Major General Riedesel during his Residence in America, trans. William L. Stone, vol. 1 (Albany: J. Munsell, 1868)",
        url: "https://archive.org/details/memoirslettersjo01eelkuoft",
        publisher: "Internet Archive",
        note: "Max von Eelking’s life of the commander of Burgoyne’s German troops, built on the journals of Riedesel and his officers, in William L. Stone’s translation. Stone, who walked the battlefields with the journals and the British engineer’s maps, judged it the fullest account of the campaign.",
      },
    ],
  },
  "russo-turkish-1787": {
    participants: [
      "Russian Empire",
      "Habsburg Monarchy (from 1788)",
      "Ottoman Empire",
    ],
    geography:
      "The northern Black Sea coast, Moldavia, Wallachia and the lower Danube.",
    developments: t(
      ["16 August 1787", "Ottoman Empire declares war on Russia"],
      ["9 February 1788", "Austria announces that it will join Russia"],
      ["September 1788", "Iași and Khotyn fall; Moldavia is occupied"],
      ["17 December 1788", "Russians take Ochakov (Özü)"],
      ["7 April 1789", "Selim III becomes sultan"],
      ["1 August 1789", "Allied victory at Focșani"],
      ["22 September 1789", "Battle of Rymnik"],
      ["27 July 1790", "Reichenbach Convention pushes Austria toward peace"],
    ),
    bibliography: [
      {
        title:
          "A. F. Petrushevsky, Generalissimus knyaz Suvorov (Генералиссимус князь Суворов), vol. 1 (1884), in Russian",
        url: "https://archive.org/details/generalisimusknjazsuvorovt182",
        publisher: "Internet Archive",
        note: "The standard nineteenth-century Russian life of Suvorov, whose first volume follows his part in the war of 1787–1791 from Kinburn and Ochakov to Rymnik and Izmail. In Russian.",
      },
      {
        title:
          "Alexander Suvorov, Автобиография (Autobiography, 1790), in Russian",
        url: "https://ru.wikisource.org/wiki/%D0%90%D0%B2%D1%82%D0%BE%D0%B1%D0%B8%D0%BE%D0%B3%D1%80%D0%B0%D1%84%D0%B8%D1%8F_(%D0%A1%D1%83%D0%B2%D0%BE%D1%80%D0%BE%D0%B2)",
        publisher: "Wikisource (Russian)",
        note: "Suvorov’s own statement of his family and services, written at Maximeni in Moldavia in October 1790 for the diploma that made him Count Suvorov-Rymniksky. Brief and self-presented, it is his record of the war to that date. In Russian.",
      },
      {
        title:
          "Friedrich Josias, Prinz von Sachsen-Coburg-Saalfeld (Deutsche Biographie)",
        url: "https://www.deutsche-biographie.de/sfz17465.html",
        publisher: "Deutsche Biographie",
        note: "The German biography of Prince Josias of Coburg, the Austrian commander who fought beside Suvorov: the capture of Khotyn in 1788, Focșani with Suvorov, the victory it calls Martinestie in September 1789, credited to the prince, and his entry into Bucharest. The Austrian side, in German.",
      },
    ],
  },
  "french-revolutionary": {
    participants: [
      "Revolutionary France and allied sister republics",
      "Austria",
      "Prussia (until 1795)",
      "Britain",
      "Spain, Piedmont-Sardinia, Russia, the Ottoman Empire and other coalition members",
    ],
    geography:
      "The Low Countries, the Rhine, northern Italy, Egypt and Syria, and the seas around Europe.",
    developments: t(
      ["April 1792", "France declares war on Austria"],
      [
        "1793",
        "Royalists hand Toulon to an Anglo-Spanish fleet; siege of Toulon",
      ],
      ["October 1795", "Royalist rising in Paris crushed (13 Vendémiaire)"],
      ["1796–1797", "Bonaparte's Italian campaign; Mantua surrenders"],
      ["1798–1799", "Expedition to Egypt and Syria"],
      [
        "September 1799",
        "Masséna defeats Korsakov at Zurich; Suvorov retreats over the Alps",
      ],
      ["November 1799", "Bonaparte seizes power in the coup of 18 Brumaire"],
      ["June 1800", "Battle of Marengo"],
      ["March 1802", "Peace of Amiens"],
    ),
    bibliography: [
      {
        title:
          "“French Revolutionary Wars” — Charles Francis Atkinson and David Hannay, Encyclopædia Britannica, 11th ed., vol. 11 (1911)",
        url: "https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/French_Revolutionary_Wars",
        publisher: "Wikisource",
        note: "A long military history of the war from 1792 to 1801, strongest on the Italian campaign of 1796–1797 and the Marengo campaign, which it follows day by day with figures for each side. It argues with the conventional verdicts, defending Wurmser’s aims and criticizing Bonaparte’s march on Milan in 1800, but treats Toulon, Vendémiaire and Egypt only in passing.",
      },
      {
        title:
          "J. Holland Rose, The Life of Napoleon I, 2 vols (London: G. Bell, 1910 reprint of the 1907 fourth edition)",
        url: "https://archive.org/details/thelifeofnapoleo14300gut",
        publisher: "Internet Archive (Project Gutenberg text)",
        note: "A political and military biography by a Cambridge historian who used the British Foreign Office and Admiralty records. Its chapters on Toulon, Vendémiaire, the Italian campaign, Egypt, Syria and Marengo weigh Napoleon’s later claims against the documents, and it is especially useful on British policy; it writes from a British point of view.",
      },
      {
        title:
          "The Memoirs of Baron Thiébault, trans. A. J. Butler, vol. 1 (London: Smith, Elder, 1896)",
        url: "https://archive.org/details/memoirsofbaronth01thiuoft",
        publisher: "Internet Archive",
        note: "An abridged English translation of a French general’s memoirs. Thiébault served on the Convention’s side on 13 Vendémiaire and gives a street-by-street account of the day, including the forces engaged; his memory sometimes differs from the documents Rose cites.",
      },
      {
        title:
          "Journal d’Abdurrahman Gabarti pendant l’occupation française en Égypte, trans. Alexandre Cardin (Paris, 1838)",
        url: "https://archive.org/details/journaldabdurra00cardgoog",
        publisher: "Internet Archive",
        note: "A French translation of the Cairo scholar al-Jabarti’s account of the occupation, with a summary of the Lebanese Christian Niqula al-Turki’s narrative. It shows the invasion as Cairo experienced it, from the flight after Embabeh to the revolt of October 1798. The translator warns that it often distorts the facts; it is hostile to the French and should be read alongside the French accounts.",
      },
      {
        title:
          "Melas, Michael Freiherr von — Peter Broucek (Neue Deutsche Biographie 17, 1994)",
        url: "https://www.deutsche-biographie.de/sfz61357.html",
        publisher: "Deutsche Biographie",
        note: "A short Austrian biography of the commander in Italy in 1799–1800, giving the Austrian view of the Marengo campaign: the plan against Genoa and the Var, the fall of Genoa on 4 June and the Austrian strength at Marengo.",
      },
      {
        title:
          "Karl, Erzherzog von Österreich — Johann Christoph Allmayer-Beck (Neue Deutsche Biographie 11, 1977)",
        url: "https://www.deutsche-biographie.de/sfz57317.html",
        publisher: "Deutsche Biographie",
        note: "A biography of the Austrian commander, covering his campaigns on the Rhine, his retreat before Bonaparte into Styria and the contacts that led to Leoben in 1797, and his long conflict with the Vienna court. The page also carries Adam Wolf’s older ADB article of 1882.",
      },
    ],
  },
  "second-anglo-maratha": {
    participants: [
      "East India Company",
      "Daulat Rao Sindia",
      "Raghuji Bhonsle, Raja of Berar",
      "Yashvantrao Holkar (from 1804)",
      "The Peshwa Bajirao, restored at Poona by the Company",
      "The Nizam of Hyderabad, whose territories the Company defended",
    ],
    geography:
      "The Deccan and Berar, and northern India from Aligarh to Delhi and Bharatpur.",
    developments: t(
      [
        "March–April 1803",
        "Arthur Wellesley marches from Mysore and restores the Peshwa at Poona",
      ],
      ["6 August 1803", "War declared on Sindia and the Raja of Berar"],
      [
        "September 1803",
        "Lake takes Aligarh and enters Delhi; Wellesley wins at Assaye",
      ],
      ["November 1803", "Lake wins at Laswadi; Wellesley wins at Argaum"],
      [
        "December 1803",
        "Gawilghur stormed; treaties of Devgaon with the Raja of Berar and of Surji-Anjangaon with Sindia",
      ],
      ["1804", "War declared on Holkar; Monson retreats from Malwa"],
      [
        "1805",
        "Lake fails before Bharatpur; Lord Wellesley resigns; Holkar makes peace at Rajghat",
      ],
    ),
    bibliography: [
      {
        title:
          "Govind Sakharam Sardesai, New History of the Marathas, vol. III: Sunset over Maharashtra, 1772–1848 (Bombay: Phoenix Publications, 1948)",
        url: "https://archive.org/details/dli.ernet.236034",
        publisher: "Internet Archive (Digital Library of India)",
        note: "The Maratha side of the war in the last volume of G. S. Sardesai’s history, from 1772 to the end of the Peshwas: Bajirao II, the British alliances and, in 1803, Wellesley’s capture of Ahmednagar and his victories at Assaye and Argaon.",
      },
      {
        title:
          "The Dispatches of Field Marshal the Duke of Wellington, comp. John Gurwood, new ed., vol. II (London: John Murray, 1837)",
        url: "https://archive.org/details/in.ernet.dli.2015.76894",
        publisher: "Internet Archive (Digital Library of India)",
        note: "Arthur Wellesley’s own letters and orders from the Deccan, including his despatch on Assaye: how he found the Maratha infantry by the Kaitna, crossed at a ford beyond their left and formed his lines. The British commander’s account, written at the time.",
      },
      {
        title:
          "James Grant Duff, A History of the Mahrattas, vol. III (1826; Calcutta: R. Cambray, 1918)",
        url: "https://archive.org/details/historyofthemahr030602mbp",
        publisher: "Internet Archive",
        note: "The last volume of Grant Duff’s history, built on the Maratha state papers he was given after 1818, which narrates the war of 1803 and Assaye.",
      },
    ],
  },
  napoleonic: {
    participants: [
      "France and its allies and client states",
      "Britain",
      "Austria",
      "Russia",
      "Prussia",
      "Spain and Portugal",
      "Sweden and other coalition members",
    ],
    geography:
      "Europe from Iberia to Russia, with naval and colonial theaters.",
    developments: t(
      ["1805", "Trafalgar; Ulm; Austerlitz"],
      ["1806", "Jena–Auerstedt"],
      ["1807", "Eylau and Friedland; Treaties of Tilsit"],
      [
        "1808",
        "Peninsular War begins; Dupont capitulates at Bailén; Napoleon retakes Madrid",
      ],
      [
        "1809",
        "Corunna; Eckmühl, Aspern-Essling and Wagram; Talavera; Peace of Vienna (Schönbrunn)",
      ],
      ["1810", "Masséna invades Portugal; Bussaco; the Lines of Torres Vedras"],
      [
        "1812",
        "Badajoz stormed; Salamanca; invasion of Russia; Smolensk and Borodino; siege of Burgos; retreat and the Berezina",
      ],
      ["1813", "Lützen and Bautzen; Vitoria; Dresden; Battle of Leipzig"],
      ["1814", "Campaign in France; Paris capitulates; Napoleon abdicates"],
      ["1815", "Hundred Days; Ligny and Waterloo"],
    ),
    bibliography: [
      {
        title:
          "“Napoleonic Campaigns” — Frederic Natusch Maude and David Hannay, Encyclopædia Britannica, 11th ed., vol. 19 (1911)",
        url: "https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Napoleonic_Campaigns",
        publisher: "Wikisource",
        note: "A military history of Napoleon’s campaigns from 1805 to 1814 in numbered sections, whose bibliography rests on the French and German general staff histories. It is strongest on movements and the working of armies, defends Mack, blames the retreat from Moscow on march discipline more than weather, and ends with an essay on Napoleon’s generalship. The Peninsular War and Waterloo have their own articles.",
      },
      {
        title:
          "“Waterloo Campaign, 1815” — Archibald Frank Becke, Encyclopædia Britannica, 11th ed., vol. 28 (1911)",
        url: "https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Waterloo_Campaign,_1815",
        publisher: "Wikisource",
        note: "A detailed account of the Hundred Days in Belgium, from the concentration of the Army of the North to Grouchy’s retreat, with strengths and losses for each battle. Becke is sharply critical of Ney, Grouchy and Gneisenau, and gives full weight to Blücher’s march to Waterloo.",
      },
      {
        title:
          "J. Holland Rose, The Life of Napoleon I, 2 vols (London: G. Bell, 1910 reprint of the 1907 fourth edition)",
        url: "https://archive.org/details/thelifeofnapoleo14300gut",
        publisher: "Internet Archive (Project Gutenberg text)",
        note: "A political and military biography using the British official records, with a chapter for each campaign from Ulm to Waterloo and close attention to the diplomacy that made and broke the coalitions. It argues with Napoleon’s St Helena accounts and with Thiers, and writes from a British point of view.",
      },
      {
        title:
          "Sir Robert Wilson, Narrative of Events during the Invasion of Russia by Napoleon Bonaparte, ed. H. Randolph, 2nd ed. (London: John Murray, 1860)",
        url: "https://archive.org/details/narrativeofevent00wils",
        publisher: "Internet Archive",
        note: "The account of the British commissioner at Russian headquarters in 1812, edited by his nephew and published in 1860. It gives the Russian side of the campaign day by day, including the councils of war, and is bitterly critical of Kutuzov.",
      },
      {
        title:
          "Mack Freiherr von Leiberich, Karl — Peter Broucek (Neue Deutsche Biographie 15, 1987)",
        url: "https://www.deutsche-biographie.de/sfz55447.html",
        publisher: "Deutsche Biographie",
        note: "A short Austrian biography of the commander who surrendered at Ulm, explaining the court politics that put him in charge in 1805 and his court martial.",
      },
      {
        title:
          "Hohenlohe-Ingelfingen, Friedrich Ludwig Fürst zu — Günter Richter (Neue Deutsche Biographie 9, 1972)",
        url: "https://www.deutsche-biographie.de/sfz33338.html",
        publisher: "Deutsche Biographie",
        note: "The Prussian commander beaten at Jena and the surrender at Prenzlau, from the Prussian side.",
      },
      {
        title:
          "Karl, Erzherzog von Österreich — Johann Christoph Allmayer-Beck (Neue Deutsche Biographie 11, 1977)",
        url: "https://www.deutsche-biographie.de/sfz57317.html",
        publisher: "Deutsche Biographie",
        note: "Austria’s commander in 1809, his reluctance to go to war, his army reforms and his conflicts with the court. The page also carries Adam Wolf’s ADB article of 1882.",
      },
      {
        title:
          "Barclay de Tolly, Michael Andreas Fürst von — Georg von Rauch (Neue Deutsche Biographie 1, 1953)",
        url: "https://www.deutsche-biographie.de/sfz7305.html",
        publisher: "Deutsche Biographie",
        note: "A brief article on the Russian commander of 1812, whose strategy of retreat made him unpopular as a foreigner and who commanded the Russo-Prussian forces in 1813–1814.",
      },
      {
        title:
          "Blücher von Wahlstatt, Gebhard Leberecht Fürst — Hans Haussherr (Neue Deutsche Biographie 2, 1955)",
        url: "https://www.deutsche-biographie.de/sfz35354.html",
        publisher: "Deutsche Biographie",
        note: "The Prussian field commander of 1813–1815, from Auerstedt and Lübeck to Leipzig, the campaign of 1814, Ligny and Waterloo, with the dates of his battles from the Prussian side.",
      },
      {
        title:
          "Gneisenau, August Wilhelm Anton Graf Neidhardt von — Hermann Teske (Neue Deutsche Biographie 6, 1964)",
        url: "https://www.deutsche-biographie.de/sfz69918.html",
        publisher: "Deutsche Biographie",
        note: "Blücher’s chief of staff and the Prussian army reformer, including his order to retreat on Wavre after Ligny, which the article defends against older criticism, and his part in the pursuit after Waterloo.",
      },
    ],
  },
  "civil-war": {
    participants: [
      "United States (the Union)",
      "Confederate States",
      "Formerly enslaved people who served in the Union army",
      "Native nations in the western theater",
    ],
    geography:
      "Eastern, western and trans-Mississippi theaters, with a naval blockade of Confederate coasts.",
    developments: t(
      ["April 1861", "Confederate attack on Fort Sumter"],
      ["February 1862", "Forts Henry and Donelson fall to Grant"],
      ["April 1862", "Battle of Shiloh"],
      ["September 1862", "Battle of Antietam"],
      ["January 1863", "Emancipation Proclamation takes effect"],
      [
        "May 1863",
        "Battle of Chancellorsville; Stonewall Jackson mortally wounded",
      ],
      ["July 1863", "Gettysburg; Vicksburg surrenders"],
      [
        "May–June 1864",
        "Overland campaign: the Wilderness, Spotsylvania, Cold Harbor",
      ],
      ["1864", "Atlanta falls; March to the Sea"],
      ["June 1864 – April 1865", "Siege of Petersburg"],
      ["April 1865", "Lee surrenders at Appomattox"],
      ["December 1865", "Thirteenth Amendment abolishes slavery"],
    ),
    bibliography: [
      {
        title: "“American Civil War”, Encyclopædia Britannica, 11th ed. (1911)",
        url: "https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/American_Civil_War",
        publisher: "Wikisource",
        note: "Charles Francis Atkinson’s military narrative of the whole war, from Fort Sumter to the surrenders of 1865, by a British writer who treats it as a struggle of armed nations. Its bibliography ranks the histories and memoirs of its day and warns that the contemporary accounts must be read with caution.",
      },
      {
        title: "Personal Memoirs of U. S. Grant, 2 vols. (1885–1886)",
        url: "https://en.wikisource.org/wiki/Personal_Memoirs_of_U._S._Grant",
        publisher: "Wikisource",
        note: "Grant’s own account to the end of the war, written in 1884–1885 as he was dying. His preface says his sons checked the facts against the records but that the comments are his own and show how he saw events. Five studies of this war cite its chapters.",
      },
      {
        title: "Memoirs of General William T. Sherman",
        url: "https://www.gutenberg.org/ebooks/4361",
        publisher: "Project Gutenberg",
        note: "Sherman’s memoirs in the revised second edition, through the Atlanta campaign and the march to the sea. His preface disclaims the role of historian, calls him a witness before the tribunal of history and invites others to publish their own versions.",
      },
      {
        title:
          "Jefferson Davis, The Rise and Fall of the Confederate Government, vol. 2 (1881)",
        url: "https://www.gutenberg.org/ebooks/42315",
        publisher: "Project Gutenberg",
        note: "The Confederate president’s history, whose second volume runs from the end of 1861 to the fall of the Confederacy. It argues the Confederate case and presents the war as Northern subjugation; it is a founding text of the Lost Cause view, which the site does not adopt.",
      },
    ],
  },
  "franco-prussian": {
    participants: [
      "Prussia and the North German Confederation",
      "Bavaria, Württemberg and Baden",
      "Second French Empire, then the Government of National Defense",
    ],
    geography:
      "Alsace, Lorraine and northern France, including the siege of Paris.",
    developments: t(
      ["19 July 1870", "France declares war"],
      ["August 1870", "Battles of Wörth, Spicheren and Gravelotte–St Privat"],
      ["1 September 1870", "Battle of Sedan; Napoleon III captured"],
      ["September 1870", "Siege of Paris begins"],
      ["October 1870", "Metz capitulates"],
      ["18 January 1871", "German Empire proclaimed at Versailles"],
      [
        "May 1871",
        "Treaty of Frankfurt; France cedes Alsace and part of Lorraine",
      ],
    ),
    bibliography: [
      {
        title:
          "The Franco-German War of 1870–71, translation revised by Archibald Forbes (1893)",
        url: "https://www.gutenberg.org/ebooks/36209",
        publisher: "Project Gutenberg (Helmuth von Moltke)",
        note: "Moltke’s own history of the war, written in 1887–1888 at Creisau, although he disliked memoirs and held that what mattered was in the General Staff’s archives. A brief, impersonal narrative by the Prussian chief of staff.",
      },
      {
        title:
          "Emmanuel-Félix de Wimpffen, Sedan (Paris: Librairie internationale, 1871), in French",
        url: "https://archive.org/details/sedan00wimp",
        publisher: "Internet Archive",
        note: "The defence of the general who took command at Sedan on the day of the battle. Wimpffen complains that his report was suppressed through Ducrot’s protector and that he was refused the court-martial he asked for. In French.",
      },
      {
        title:
          "Auguste Ducrot, La journée de Sedan (Paris: Dentu, 1871), in French",
        url: "https://archive.org/details/lajournedesedan00ducrgoog",
        publisher: "Internet Archive",
        note: "Ducrot’s reply of September 1871, answering Wimpffen’s charges point by point: that by false manoeuvres he had compromised the day, left the field early, disobeyed the commander-in-chief and urged the emperor to surrender. Read with Wimpffen, it shows the French commanders’ quarrel over who lost the battle. In French.",
      },
    ],
  },
  "italo-ethiopian-1895": {
    participants: [
      "Ethiopian Empire under Menelik II",
      "Kingdom of Italy",
      "African askari in Italian service",
    ],
    geography: "Eritrea and Tigray in northern Ethiopia.",
    developments: t(
      ["2 May 1889", "Treaty of Wichale (Ucciali)"],
      ["September 1893", "Menelik repudiates the treaty"],
      [
        "13–15 January 1895",
        "Italian victories over Ras Mangasha at Coatit and Senafe",
      ],
      ["March 1895", "Italians occupy Adigrat, Mekele, Adwa and Axum"],
      ["December 1895", "Italian force destroyed at Amba Alagi"],
      [
        "20 January 1896",
        "The besieged Italian fort at Mekele ends its resistance",
      ],
      ["1 March 1896", "Battle of Adwa"],
      ["October 1896", "Treaty of Addis Ababa"],
    ),
    bibliography: [
      {
        title:
          "Oreste Baratieri, Memorias: campaña italiana en África, 1892–1896, trans. Aurelio Garcialavín (Madrid, 1902), in Spanish",
        url: "https://archive.org/details/memoriascampaa00bara",
        publisher: "Internet Archive",
        note: "The Italian commander’s own history of the colony and the war, written in retirement after Adwa as, he says, an examination of conscience. The defeated general’s case, in the Spanish translation.",
      },
      {
        title:
          "Emperor Menelik II of Ethiopia and the Battle of Adwa: A Pictorial History",
        url: "https://blogs.loc.gov/international-collections/2020/03/emperor-menelik-ii-of-ethiopia-and-the-battle-of-adwa-a-pictorial-history/",
        publisher: "Library of Congress (Fentahun Tiruneh)",
        note: "Fentahun Tiruneh’s illustrated essay from the Library of Congress’s Ethiopian collection: Menelik’s coronation, the Treaty of Wuchale of 1889 whose failure led to war, and images of the battle, among them Shibru Nuru’s painting of 1975. The Ethiopian side and its memory.",
      },
      {
        title:
          "Baratieri, Oreste (Dizionario Biografico degli Italiani), in Italian",
        url: "https://www.treccani.it/enciclopedia/oreste-baratieri_(Dizionario-Biografico)/",
        publisher: "Treccani",
        note: "The Italian national biography of Baratieri, which follows his African command from Cassala through Coatit and Senafè to the advance on Adua, and the tension between Crispi’s colonial ambitions and Sonnino’s economies that bore on his decisions. In Italian.",
      },
    ],
  },
  "russo-japanese": {
    participants: [
      "Empire of Japan",
      "Russian Empire",
      "Korea and Manchuria as contested territory",
    ],
    geography: "Manchuria, Korea, the Yellow Sea and the Sea of Japan.",
    developments: t(
      ["February 1904", "Japanese attack on Port Arthur"],
      ["August 1904", "Battles of the Yellow Sea and Liaoyang"],
      ["August 1904 – January 1905", "Siege of Port Arthur"],
      [
        "5 December 1904",
        "The Japanese take 203 Metre Hill and shell the squadron in the harbour",
      ],
      ["2 January 1905", "Port Arthur surrenders"],
      ["February–March 1905", "Battle of Mukden"],
      ["May 1905", "Battle of Tsushima"],
      ["September 1905", "Treaty of Portsmouth"],
    ),
    bibliography: [
      {
        title: "“Russo-Japanese War”, Encyclopædia Britannica, 11th ed. (1911)",
        url: "https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Russo-Japanese_War",
        publisher: "Wikisource",
        note: "A narrative of the whole war on land and at sea, from Russia’s seizure of Port Arthur and the rivalry over Korea and Manchuria to Mukden, with the Baltic fleet’s voyage and the battle in the strait of Tsushima, where Togo concentrated his fire on each Russian ship in turn.",
      },
      {
        title:
          "Vladimir Semenoff, The Battle of Tsu-shima between the Japanese and Russian Fleets, fought on 27th May 1905, trans. A. B. Lindsay (New York: Dutton, 1917)",
        url: "https://archive.org/details/battleoftsushima027406mbp",
        publisher: "Internet Archive",
        note: "The battle seen from the Russian flagship Suvorov by a naval officer who survived it, written from notes taken during the engagement and first published in English in 1906. Vivid on the damage and the crews’ endurance and, as its preface warns, vague on the fleets’ manoeuvres.",
      },
      {
        title: "The Battle of Tsushima and Okinoshima",
        url: "https://www.jacar.go.jp/wp/newsletter_en/newsletter_047e/newsletter_etc2_047e/",
        publisher:
          "JACAR Newsletter 47, Japan Center for Asian Historical Records (Kawano Yasuhiro, 2025)",
        note: "An archival feature of 2025 on Okinoshima, the island nearest the battle: the watch posts and cables that relayed the fight to Imperial Headquarters, and the accounts of people on the island who watched it. The Japanese side, from the shore.",
      },
      {
        title:
          "Committee of Imperial Defence, Official History of the Russo-Japanese War, part 3: The Siege of Port Arthur (London: HMSO, 1909)",
        url: "https://archive.org/details/russo-japanese-war-pt3",
        publisher: "Internet Archive",
        note: "The volume of the British official history on the siege, written for officers from observers’ reports, with tables of guns and losses, the terms of capitulation and the verdict of the Russian court martial.",
      },
      {
        title:
          "B. W. Nørregaard, The Great Siege: The Investment and Fall of Port Arthur (London: Methuen, 1906)",
        url: "https://archive.org/details/greatsiegeinvest01norr_0",
        publisher: "Internet Archive",
        note: "The siege watched from the Japanese lines by a Norwegian correspondent. Good on how the attackers learned from failure, and a balanced discussion of whether the surrender was needed.",
      },
    ],
  },
  ww1: {
    participants: [
      "Allied Powers, including Serbia, Montenegro, France, the British Empire, Russia, Italy and the United States",
      "Central Powers: Germany, Austria-Hungary, the Ottoman Empire and Bulgaria",
    ],
    geography:
      "Western and Eastern Fronts, Italy, the Balkans including Serbia and the Macedonian front, the Middle East, Africa and the oceans.",
    developments: t(
      [
        "28 July 1914",
        "Austria-Hungary declares war on Serbia; Belgrade is bombarded that evening",
      ],
      ["August 1914", "Serbian victory at Cer; battle of Tannenberg"],
      ["September 1914", "First Battle of the Marne"],
      [
        "October–November 1914",
        "First Battle of Ypres; trench warfare sets in on the Western Front",
      ],
      [
        "December 1914",
        "Serbian counter-offensive on the Kolubara drives the Austro-Hungarian army out of Serbia",
      ],
      [
        "February 1915 – January 1916",
        "Gallipoli campaign, ending in the Allied evacuation of the peninsula",
      ],
      [
        "April 1915",
        "First large-scale German chlorine attack opens the Second Battle of Ypres",
      ],
      [
        "October–November 1915",
        "German, Austro-Hungarian and Bulgarian invasion of Serbia; the Serbian army retreats through Montenegro and Albania",
      ],
      [
        "7 December 1915 – 29 April 1916",
        "Siege of Kut; the British garrison surrenders to the Ottoman Sixth Army",
      ],
      ["February–December 1916", "Battle of Verdun"],
      [
        "31 May – 1 June 1916",
        "Battle of Jutland, the only clash of the British and German battle fleets",
      ],
      [
        "June 1916",
        "Brusilov offensive breaks the Austro-Hungarian front in the east",
      ],
      ["1 July – 18 November 1916", "Battle of the Somme"],
      ["1917", "United States enters the war; revolutions in Russia"],
      ["31 July – 10 November 1917", "Third Battle of Ypres (Passchendaele)"],
      [
        "24 October 1917",
        "Austro-German breakthrough at Caporetto; the Italian army retreats to the Piave",
      ],
      ["20 November 1917", "British attack with massed tanks at Cambrai"],
      ["21 March 1918", "Operation Michael opens the German spring offensives"],
      [
        "26 March 1918",
        "Foch appointed to coordinate the Allied armies on the Western Front",
      ],
      [
        "18 July 1918",
        "French-led counter-attack on the Marne takes the initiative",
      ],
      ["8 August 1918", "Battle of Amiens opens the Allied Hundred Days"],
      [
        "September 1918",
        "Allied breakthrough at Dobro Pole; Bulgaria signs an armistice",
      ],
      [
        "19 September 1918",
        "Battle of Megiddo destroys the Ottoman armies in Palestine",
      ],
      [
        "26 September 1918",
        "American First Army opens the Meuse-Argonne offensive",
      ],
      ["30 October 1918", "Armistice of Mudros ends the Ottoman Empire's war"],
      ["By 1 November 1918", "All of pre-war Serbia is liberated"],
      ["11 November 1918", "Armistice"],
    ),
    bibliography: [
      {
        title:
          "Western Front — Jonathan Krause (1914-1918-online. International Encyclopedia of the First World War, 2015)",
        url: "https://encyclopedia.1914-1918-online.net/article/western-front/",
        publisher: "1914-1918-online",
        note: "A year-by-year account of the war in France and Belgium from the Schlieffen Plan to the Hundred Days, with casualty figures and a clear argument: the stalemate came from rapid innovation, not conservatism, and the front was finally won by Foch’s series of short attacks. It gives particular attention to the French army and to British command decisions.",
      },
      {
        title:
          "Eastern Front — Timothy C. Dowling (1914-1918-online. International Encyclopedia of the First World War, 2014)",
        url: "https://encyclopedia.1914-1918-online.net/article/eastern-front/",
        publisher: "1914-1918-online",
        note: "The war between Russia and the Central Powers from Tannenberg and Galicia to the Brusilov offensive and the Russian collapse, with detail on plans, tactics and losses. A few dates in the 1916 section are misprinted.",
      },
      {
        title:
          "Warfare 1914-1918 (South East Europe) — Dmitar Tasić (1914-1918-online. International Encyclopedia of the First World War, 2014)",
        url: "https://encyclopedia.1914-1918-online.net/article/warfare-1914-1918-south-east-europe/",
        publisher: "1914-1918-online",
        note: "A survey of the Balkan fronts, from the Austro-Hungarian invasions of 1914 to Dobro Pole, including Gallipoli, Romania and the irregular warfare and uprisings under occupation. It cites Austro-Hungarian General Staff figures for the losses of 1914.",
      },
      {
        title:
          "Serbia — Mile Bjelajac (1914-1918-online. International Encyclopedia of the First World War, 2015)",
        url: "https://encyclopedia.1914-1918-online.net/article/serbia/",
        publisher: "1914-1918-online",
        note: "Serbia’s war from the July crisis to liberation, with the state of the army in 1914, the retreat of 1915, the army in exile and the occupation and the Toplica uprising. Written from the Serbian side, it argues that Serbia neither wanted nor was ready for war.",
      },
      {
        title:
          "War in the Balkans — Richard C. Hall (1914-1918-online. International Encyclopedia of the First World War, 2018)",
        url: "https://encyclopedia.1914-1918-online.net/article/war-in-the-balkans-1-1/",
        publisher: "1914-1918-online",
        note: "An account of the whole Balkan war, from the Balkan Wars to Yugoslavia, giving due weight to Bulgaria, Greece, Romania and Albania; his companion article on Bulgaria explains the Bulgarian side of the Macedonian front.",
      },
      {
        title:
          "Italian Front — Vanda Wilcox (1914-1918-online. International Encyclopedia of the First World War, 2014)",
        url: "https://encyclopedia.1914-1918-online.net/article/italian-front/",
        publisher: "1914-1918-online",
        note: "A detailed narrative of Italy’s war by land and in the Adriatic, from the Isonzo battles to Vittorio Veneto, with casualty figures for each phase and a critical treatment of Cadorna and of the blame laid on the soldiers after Caporetto.",
      },
      {
        title:
          "Naval Warfare — Eric W. Osborne (1914-1918-online. International Encyclopedia of the First World War, 2014)",
        url: "https://encyclopedia.1914-1918-online.net/article/naval-warfare/",
        publisher: "1914-1918-online",
        note: "The surface and submarine war at sea, explaining why the pre-war strategies of both navies made a decisive battle unlikely, with the actions in the North Sea, Jutland and the end of the High Seas Fleet.",
      },
      {
        title:
          "Warfare 1914-1918 (Ottoman Empire/Middle East) — Mehmet Fatih Baş (1914-1918-online. International Encyclopedia of the First World War, 2019)",
        url: "https://encyclopedia.1914-1918-online.net/article/warfare-1914-1918-ottoman-empiremiddle-east/",
        publisher: "1914-1918-online",
        note: "A survey of the Ottoman army’s campaigns in the Caucasus, Mesopotamia, Palestine and at Gallipoli, giving Ottoman casualty figures and the Ottoman view of the main battles.",
      },
      {
        title:
          "Erich von Falkenhayn, General Headquarters, 1914–1916, and Its Critical Decisions (London: Hutchinson, 1919)",
        url: "https://archive.org/details/generalheadquart00falk",
        publisher: "Internet Archive",
        note: "The memoirs of the German chief of the General Staff from September 1914 to August 1916, reproducing his memorandum on the attack at Verdun and explaining his decisions on the Serbian campaign, Salonika and the Brusilov offensive. A self-justifying account; his claims about the losses at Verdun are not borne out by later figures.",
      },
      {
        title:
          "Erich Ludendorff, My War Memories, 1914–1918, vol. 1 (London: Hutchinson, 1919)",
        url: "https://archive.org/details/mywarmemories19101lude",
        publisher: "Internet Archive",
        note: "The first volume of the German quartermaster-general’s memoirs, covering Tannenberg and the Eastern Front to 1916, written soon after the defeat.",
      },
      {
        title:
          "Erich Ludendorff, My War Memories, 1914–1918, vol. 2 (London: Hutchinson, 1919)",
        url: "https://archive.org/details/mywarmemories19102lude",
        publisher: "Internet Archive",
        note: "Ludendorff’s account of 1917–1918, including the planning of Caporetto and the spring offensives and his description of 8 August as the black day of the German army. He blames defeat partly on the home front.",
      },
      {
        title:
          "Sir Douglas Haig’s Despatches (December 1915–April 1919), ed. J. H. Boraston (London: Dent, 1919)",
        url: "https://archive.org/details/sirdouglashaigsd00haiguoft",
        publisher: "Internet Archive",
        note: "The British commander-in-chief’s official despatches on the Somme, Arras, Messines, Ypres, Cambrai and 1918, giving his stated objectives and the forces engaged. They present his operations in the best light and claim enemy losses well above those given in the encyclopedia articles used here.",
      },
      {
        title:
          "Reinhard Scheer, Germany’s High Sea Fleet in the World War (London, 1920)",
        url: "https://archive.org/details/germanyshighseaf00sche",
        publisher: "Internet Archive",
        note: "The German fleet commander’s account of the North Sea war and Jutland, including his conclusion after the battle that only submarine warfare could defeat Britain.",
      },
      {
        title:
          "Otto Liman von Sanders, Five Years in Turkey, trans. Carl Reichmann (Annapolis: United States Naval Institute, 1927)",
        url: "https://archive.org/details/in.ernet.dli.2015.24341",
        publisher: "Internet Archive",
        note: "The memoirs of the head of the German military mission, who commanded at Gallipoli and in Palestine in 1918. Valuable on the Ottoman side of both campaigns, including the August landings and the collapse at Megiddo, but written to defend his command.",
      },
      {
        title:
          "Ian Hamilton, Gallipoli Diary, vol. 1 (New York: George H. Doran, 1920)",
        url: "https://archive.org/details/gallipolidiaryvo19317gut",
        publisher: "Internet Archive (Project Gutenberg text)",
        note: "The British commander’s diary of the Dardanelles campaign, published after the war, including his order on the night of the landing that the Anzacs dig in and hold on.",
      },
      {
        title:
          "F. J. Moberly, The Campaign in Mesopotamia, 1914–1918, vol. 2 (London: HMSO, 1924)",
        url: "https://archive.org/details/in.ernet.dli.2015.285005",
        publisher: "Internet Archive",
        note: "The British official history of the advance on Baghdad, Ctesiphon, the siege of Kut and the attempts to relieve it. It uses some Turkish and German accounts, corrects Townshend on his men and supplies, and is severe on the treatment of the prisoners.",
      },
      {
        title:
          "Zekeriya Türkmen, “Birinci Dünya Savaşı’nda Irak Cephesi ve 101. Yılında Kutü’l-Amare Zaferi”, Türk Dünyası Araştırmaları 116/228 (2017), in Turkish",
        url: "https://dergipark.org.tr/en/download/article-file/1541999",
        publisher: "DergiPark",
        note: "A Turkish military historian’s article on the Iraq front from the General Staff archive and Halil Pasha’s memoirs, with the quarrel between Nurettin and Goltz and the talks before the surrender. Written in praise of the victory. In Turkish.",
      },
    ],
  },
  ww2: {
    participants: [
      "Allied powers, including the United Kingdom, the Soviet Union, the United States, China and France",
      "Axis powers, including Germany, Japan and Italy",
    ],
    geography: "Europe, North Africa, the Atlantic, Asia and the Pacific.",
    developments: t(
      ["1 September 1939", "Germany invades Poland"],
      ["17 September 1939", "The Soviet Union invades Poland from the east"],
      [
        "10 May – 25 June 1940",
        "Germany conquers the Netherlands, Belgium and France",
      ],
      [
        "July – October 1940",
        "Battle of Britain; the invasion of Britain is postponed",
      ],
      ["22 June 1941", "Germany invades the Soviet Union"],
      ["5–6 December 1941", "Soviet counteroffensive before Moscow"],
      [
        "1941–1945",
        "Holocaust: Nazi Germany and its collaborators murder six million Jews",
      ],
      ["7–8 December 1941", "Japan attacks Pearl Harbor and invades Malaya"],
      ["15 February 1942", "Singapore surrenders"],
      [
        "March – May 1942",
        "Japan conquers Burma; Burma Corps withdraws to India",
      ],
      [
        "4–8 May 1942",
        "Battle of the Coral Sea turns back the invasion of Port Moresby",
      ],
      ["June 1942", "Battle of Midway"],
      [
        "August 1942 – February 1943",
        "Guadalcanal campaign ends in Japanese evacuation",
      ],
      ["November 1942–February 1943", "Stalingrad encirclement and surrender"],
      [
        "May 1943",
        "U-boats withdrawn from the North Atlantic after heavy losses",
      ],
      ["February 1944", "Japanese offensive in Arakan fails at the Admin Box"],
      ["March – July 1944", "Japanese offensive defeated at Imphal and Kohima"],
      ["June 1944", "Normandy landings"],
      [
        "22 June – 19 August 1944",
        "Operation Bagration destroys Army Group Centre",
      ],
      ["17–25 September 1944", "Operation Market Garden fails at Arnhem"],
      [
        "23–26 October 1944",
        "Battle of Leyte Gulf cripples the Japanese fleet",
      ],
      [
        "16 December 1944",
        "German offensive in the Ardennes opens the Battle of the Bulge",
      ],
      ["19 February – 26 March 1945", "Battle of Iwo Jima"],
      ["March 1945", "Meiktila and Mandalay taken in central Burma"],
      ["1 April – 21 June 1945", "Battle of Okinawa"],
      [
        "16 April – 2 May 1945",
        "Battle of Berlin; Hitler kills himself on 30 April",
      ],
      ["3 May 1945", "Rangoon reoccupied"],
      ["May 1945", "Germany surrenders"],
      ["August–September 1945", "Atomic bombings; Japan surrenders"],
    ),
    bibliography: [
      {
        title:
          "Earl F. Ziemke and Magna E. Bauer, Moscow to Stalingrad: Decision in the East (Washington: Center of Military History, 1987)",
        url: "https://www.ibiblio.org/hyperwar/USA/USA-EF-Decision/index.html",
        publisher: "HyperWar (ibiblio)",
        note: "The U.S. Army’s history of the German-Soviet war from Barbarossa to the encirclement at Stalingrad, built on captured German records and the Soviet official histories, which it quotes and argues with. Its conclusion weighs the battles of Moscow and Stalingrad as the turning points of the war in the East.",
      },
      {
        title:
          "Earl F. Ziemke, Stalingrad to Berlin: The German Defeat in the East (Washington: Center of Military History, 1987)",
        url: "https://www.ibiblio.org/hyperwar/USA/USA-EF-Defeat/index.html",
        publisher: "HyperWar (ibiblio)",
        note: "The sequel, from Stalingrad through Kursk, the collapse of Army Group Center and the fall of Berlin, seen largely from the German side. Its closing chapter sets out the scale and cost of the Eastern Front and Hitler’s responsibility for the German defeat.",
      },
      {
        title:
          "George E. Blau, The German Campaign in Russia: Planning and Operations (1940–1942) (Department of the Army Pamphlet 20-261a, 1955)",
        url: "https://archive.org/details/PAM20-261A",
        publisher: "Internet Archive",
        note: "An early Army study of German planning and operations in Russia to the high tide of 1942, drawing on German records and the postwar writings of Halder and other German generals, whose case against Hitler’s decisions it largely adopts.",
      },
      {
        title:
          "The Campaign in Poland, 1939 (West Point: Department of Military Art and Engineering, United States Military Academy, 1945)",
        url: "https://archive.org/details/CampaignInPoland1939",
        publisher: "Internet Archive",
        note: "A short account written for cadets from wartime intelligence material, when the Polish plans were still largely unknown; it follows the German armies day by day and closes with comments on why Poland fell and what the Allies failed to learn.",
      },
      {
        title:
          "L. F. Ellis, The War in France and Flanders, 1939–1940 (London: HMSO, 1954)",
        url: "https://www.ibiblio.org/hyperwar/UN/UK/UK-NWE-Flanders/index.html",
        publisher: "HyperWar (ibiblio)",
        note: "The British official history of the British Expeditionary Force from the first winter to Dunkirk and the evacuations south of the Somme. Its final chapter judges Gamelin, Georges, Weygand and Gort and traces the defeat to pre-war British policy.",
      },
      {
        title:
          "Basil Collier, The Defence of the United Kingdom (London: HMSO, 1957)",
        url: "https://www.ibiblio.org/hyperwar/UN/UK/UK-Defence-UK/index.html",
        publisher: "HyperWar (ibiblio)",
        note: "The British official history of home defence, from rearmament through the invasion threat of 1940, the Battle of Britain, the Blitz and the flying bombs and rockets. It sets out the German plans for Operation Sealion and closes with a summing-up of the air defences and radar.",
      },
      {
        title:
          "Denis Richards, Royal Air Force 1939–1945, vol. I: The Fight at Odds (London: HMSO, 1953)",
        url: "https://www.ibiblio.org/hyperwar/UN/UK/UK-RAF-I/index.html",
        publisher: "HyperWar (ibiblio)",
        note: "The first volume of the RAF’s official history, to the end of 1941, with a full chapter on the Battle of Britain that compares wartime claims with German records and weighs the controversy over Dowding and Park.",
      },
      {
        title:
          "Hilary St. George Saunders, Royal Air Force 1939–1945, vol. III: The Fight Is Won (London: HMSO, 1954)",
        url: "https://www.ibiblio.org/hyperwar/UN/UK/UK-RAF-III/index.html",
        publisher: "HyperWar (ibiblio)",
        note: "The final volume of the RAF history, covering 1943–1945 in Europe and Burma; its Burma chapters describe the air supply that sustained the defence of the Admin Box, Kohima and Imphal and the Chindit operations.",
      },
      {
        title:
          "S. W. Roskill, The War at Sea 1939–1945, vol. II: The Period of Balance (London: HMSO, 1956)",
        url: "https://www.ibiblio.org/hyperwar/UN/UK/UK-RN-II/index.html",
        publisher: "HyperWar (ibiblio)",
        note: "The British official naval history for 1942 to May 1943, including the U-boat campaign off the American coast and the convoy battles that ended in the defeat of the U-boats in May 1943. It is outspoken about American slowness to adopt convoy.",
      },
      {
        title:
          "United States Strategic Bombing Survey (Pacific), The Campaigns of the Pacific War",
        url: "https://www.ibiblio.org/hyperwar/AAF/USSBS/PTO-Campaigns/index.html",
        publisher: "HyperWar (ibiblio)",
        note: "A postwar naval analysis of the Pacific campaigns from Japanese planning and Pearl Harbor to Iwo Jima, based partly on interrogations of Japanese officers. It predates the release of the codebreaking story, and some of its chapters are not online.",
      },
      {
        title:
          "American Military History (Army Historical Series, Center of Military History)",
        url: "https://www.ibiblio.org/hyperwar/AMH/AMH/index.html",
        publisher: "HyperWar (ibiblio)",
        note: "The U.S. Army’s general history; its Second World War chapters give a compact overview of the defensive phase, the war against Germany and Italy and the war against Japan, with American strategy and its debates at the centre.",
      },
      {
        title:
          "Invasion of Poland, Fall 1939 (Holocaust Encyclopedia, United States Holocaust Memorial Museum)",
        url: "https://encyclopedia.ushmm.org/content/en/article/invasion-of-poland-fall-1939",
        publisher: "United States Holocaust Memorial Museum",
        note: "A short encyclopedia article on the diplomacy, the German and Soviet invasions and the partition and occupation of Poland, placing the campaign at the start of the Nazi occupation regime.",
      },
    ],
  },
  indochina: {
    participants: [
      "France and the State of Vietnam",
      "Viet Minh and the Democratic Republic of Vietnam",
      "People's Republic of China (aid to the Viet Minh)",
      "United States (aid to France)",
    ],
    geography:
      "Tonkin, Annam and Cochinchina, with fighting in Laos and Cambodia.",
    developments: t(
      ["September 1945", "Democratic Republic of Vietnam proclaimed"],
      ["December 1946", "War begins in Hanoi"],
      ["1950", "Border campaign; French posts on the Chinese frontier lost"],
      ["1951", "Viet Minh assaults in the Red River Delta repulsed"],
      ["March–May 1954", "Siege of Dien Bien Phu"],
      ["July 1954", "Geneva agreements"],
    ),
    bibliography: [
      {
        title:
          "Võ Nguyên Giáp, Dien Bien Phu, 3rd edition (Hanoi: Foreign Languages Publishing House, 1964)",
        url: "https://archive.org/details/dien-bien-phu-vo-nguyen-giap",
        publisher: "Internet Archive",
        note: "The Viet Minh commander’s own account, published in Hanoi ten years after the battle with a foreword presenting it as the leading actor’s answer to why a peasant army defeated a modern one. The victors’ official account, to be read with the American and French records.",
      },
      {
        title:
          "Foreign Relations of the United States, 1952–1954, Indochina, Volume XIII, Part 1",
        url: "https://history.state.gov/historicaldocuments/frus1952-54v13p1",
        publisher: "Office of the Historian, U.S. Department of State",
        note: "The State Department’s documentary edition, edited by Neil H. Petersen (1982): policy papers, telegrams, briefings and National Security Council meetings on Indochina, including the French requests for help during the siege. The American side.",
      },
      {
        title: "Dien Bien Phu & the Fall of French Indochina, 1954",
        url: "https://history.state.gov/milestones/1953-1960/dien-bien-phu",
        publisher: "U.S. Department of State, Office of the Historian",
        note: "A short overview from the State Department’s retired Milestones series that places the siege in France’s colonial retreat and the growth of American commitment. It says the siege was led by Ho Chi Minh; the commander in the field was Giáp.",
      },
    ],
  },
  "portuguese-morocco": {
    participants: [
      "Saadi Morocco under Abd al-Malik and Ahmad al-Mansur",
      "Kingdom of Portugal under Sebastian",
      "Muhammad al-Mutawakkil and his followers",
      "German, Spanish and Italian contingents in Portuguese service",
    ],
    geography:
      "Northern Morocco between Tangier, Arzila, Larache and Ksar el-Kebir.",
    developments: t(
      ["1576", "Abd al-Malik drives out his nephew Muhammad al-Mutawakkil"],
      ["July 1578", "Sebastian lands at Arzila"],
      ["29 July 1578", "The Portuguese army marches inland"],
      [
        "4 August 1578",
        "Battle of Alcácer Quibir; Ahmad al-Mansur becomes sultan",
      ],
      ["1580", "The Portuguese crown passes to Philip II of Spain"],
    ),
    bibliography: [
      {
        title:
          "Henry de Castries (ed.), Les sources inédites de l’histoire du Maroc, 1st series, France, vol. 1 (Paris: Leroux, 1905), with the relation of Fray Luis Nieto, in French",
        url: "https://archive.org/details/s1p1lessourcesindi01cast",
        publisher: "Internet Archive",
        note: "Castries’s collection of European documents on Saadi Morocco, with a critical note on how few accounts of the battle exist and Fray Luis Nieto’s relation, printed in the French translation of 1579. In French.",
      },
      {
        title:
          "Muhammad al-Ifrani, Nozhet-Elhâdi: histoire de la dynastie saadienne au Maroc (1511–1670), trans. O. Houdas (Paris: Leroux, 1889), in French",
        url: "https://archive.org/details/dli.ministry.17967",
        publisher: "Internet Archive",
        note: "The Moroccan history of the Saadi dynasty: the exile’s bargain with Portugal, Abd al-Malik’s letters to Sebastian, the cut bridge and the hidden death. In Houdas’s French translation.",
      },
      {
        title:
          "Girolamo Conestaggio, The Historie of the Uniting of the Kingdom of Portugall to the Crowne of Castill (London, 1600)",
        url: "https://archive.org/details/bim_early-english-books-1475-1640_the-historie-of-the-unit_conestaggio-g_1600",
        publisher: "Internet Archive",
        note: "A Genoese history of how Portugal passed to Spain, in the English of 1600. Its second book follows the council of war, the march and the battle and judges Sebastian’s rashness severely.",
      },
    ],
  },
  "moroccan-songhay": {
    participants: [
      "Saadi Morocco under Ahmad al-Mansur",
      "Songhay Empire under Askia Ishaq II",
      "Renegade and Andalusian soldiers in Moroccan service",
    ],
    geography:
      "The western Sahara from the Draa to the middle Niger between Timbuktu and Gao.",
    developments: t(
      ["1580s", "Moroccan forces occupy the oases of Tuat and Gurara"],
      ["16 October 1590", "Judar Pasha’s army leaves Marrakesh"],
      ["28 February 1591", "The army reaches the Niger near Kabara"],
      ["13 March 1591", "Battle of Tondibi"],
      ["30 May 1591", "Judar enters Timbuktu"],
      ["October 1591", "Mahmud ben Zarqun defeats the Askia near Bamba"],
      ["1595", "The conquest is complete, by Dubois’s reckoning"],
    ),
    bibliography: [
      {
        title:
          "Abd al-Rahman al-Sadi, Tarikh es-Soudan, trans. O. Houdas (Paris: Leroux, 1900), in French",
        url: "https://archive.org/details/tarikhessoudanpa00sadauoft",
        publisher: "Internet Archive",
        note: "The history of the Sudan by a seventeenth-century scholar of Timbuktu: the causes of the invasion, the battle, the flight across the Niger and the disorder that followed. In Houdas’s French translation.",
      },
      {
        title:
          "Muhammad al-Ifrani, Nozhet-Elhâdi: histoire de la dynastie saadienne au Maroc (1511–1670), trans. O. Houdas (Paris: Leroux, 1889), in French",
        url: "https://archive.org/details/dli.ministry.17967",
        publisher: "Internet Archive",
        note: "The Moroccan court’s side: the demand for a tax on salt, al-Mansur’s speech to his council, the march and the gold that gave him the surname al-Dhahabi. In Houdas’s French translation.",
      },
      {
        title:
          "Henry de Castries, “La conquête du Soudan par El-Mansour (1591)”, Hespéris 3 (1923), with the relation of an anonymous Spaniard, in French",
        url: "https://archive.org/details/hesperis-tamuda-1923",
        publisher: "Internet Archive",
        note: "Castries’s study of the campaign, its route and its dates, printed with the relation that an anonymous Spaniard wrote in Marrakesh in 1591 from returning soldiers. In French.",
      },
      {
        title:
          "Félix Dubois, Timbuctoo the Mysterious, trans. Diana White (New York: Longmans, Green, 1896)",
        url: "https://archive.org/details/timbuctoomysteri00duborich",
        publisher: "Internet Archive",
        note: "A French journalist’s book of the 1890s. Its chapter on the Moors in the Sudan follows the garrisons after the conquest until they ceased to obey Morocco; it shares the assumptions of its colonial time.",
      },
    ],
  },
  "anglo-asante-1873": {
    participants: [
      "Asante Empire under Kofi Karikari",
      "British Empire",
      "Fante, Assin and other peoples allied with Britain",
      "Hausa and other African troops in British service",
    ],
    geography:
      "The Gold Coast from Cape Coast and Elmina across the Pra to Kumasi, in today’s Ghana.",
    developments: t(
      ["1872", "The Dutch cede Elmina to Britain"],
      ["Early 1873", "The Asante army crosses the Pra"],
      ["2 October 1873", "Wolseley lands at Cape Coast"],
      ["31 January 1874", "Battle of Amoaful"],
      ["4 February 1874", "Battle of Ordahsu; the British enter Kumasi"],
      ["6 February 1874", "Kumasi is burned"],
      ["13 February 1874", "Draft treaty at Fomena"],
    ),
    bibliography: [
      {
        title:
          "Henry Brackenbury, The Ashanti War: A Narrative, vol. 2 (Edinburgh: Blackwood, 1874)",
        url: "https://archive.org/details/in.ernet.dli.2015.91119",
        publisher: "Internet Archive",
        note: "The narrative of an officer of Wolseley’s staff, written in 1874 from official papers, with the orders, dispatches, strengths and casualties of Amoaful and the text of the treaty.",
      },
      {
        title:
          "W. Walton Claridge, A History of the Gold Coast and Ashanti, vol. 2 (London: John Murray, 1915)",
        url: "https://archive.org/details/in.ernet.dli.2015.148432",
        publisher: "Internet Archive",
        note: "A colonial history of 1915 that weighs the causes of the war and finds the Asante grievances over the fugitive and over Elmina just. It calls the war the sixth, not the third.",
      },
      {
        title:
          "Friedrich August Ramseyer and Johannes Kühne, Four Years in Ashantee (New York: Robert Carter, 1875)",
        url: "https://archive.org/details/fouryearsinashan1875rams",
        publisher: "Internet Archive",
        note: "The journal of two missionaries held in Kumasi from 1869 to January 1874, with what they learned of the Asante court, its generals and its losses, seen through strong religious convictions.",
      },
      {
        title:
          "Henry M. Stanley, Coomassie and Magdala: The Story of Two British Campaigns in Africa (London: Sampson Low, 1874)",
        url: "https://archive.org/details/coomassieandmag00stangoog",
        publisher: "Internet Archive",
        note: "The dispatches of the New York Herald’s correspondent, who marched with headquarters and describes the battle hour by hour. Vivid, and contemptuous of Africans in the manner of its time.",
      },
    ],
  },
  "anglo-zulu": {
    participants: [
      "Zulu Kingdom under Cetshwayo",
      "British Empire",
      "African troops raised in Natal",
    ],
    geography:
      "Zululand and its border with Natal and the Transvaal, in today’s South Africa.",
    developments: t(
      ["December 1878", "A British ultimatum is read to the Zulu deputies"],
      ["11 January 1879", "British columns cross the border"],
      [
        "22 January 1879",
        "Battle of Isandlwana; night attack on Rorke’s Drift",
      ],
      ["29 March 1879", "The Zulu army is beaten at Kambula"],
      ["2 April 1879", "British victory at Gingindlovu"],
      ["4 July 1879", "Battle of Ulundi"],
      ["August 1879", "Cetshwayo is captured"],
      ["1 September 1879", "Zululand is divided among thirteen chiefs"],
    ),
    bibliography: [
      {
        title:
          "War Office, Intelligence Branch, Narrative of the Field Operations Connected with the Zulu War of 1879 (London: HMSO, 1881)",
        url: "https://archive.org/details/zuluwar1879",
        publisher: "Internet Archive",
        note: "The British official narrative, compiled by the intelligence branch in 1881, with the movements of each column, strengths, losses and a Zulu statement on Isandlwana.",
      },
      {
        title:
          "James Young Gibson, The Story of the Zulus (London: Longmans, Green, 1911)",
        url: "https://archive.org/details/storyzulus00gibsgoog",
        publisher: "Internet Archive",
        note: "A colonial magistrate’s history built partly on Zulu recollections, from Shaka to the civil wars after 1879. It explains the military system from within and follows the kingdom’s division.",
      },
      {
        title:
          "Frances E. Colenso and Edward Durnford, History of the Zulu War and Its Origin (London: Chapman and Hall, 1880)",
        url: "https://archive.org/details/historyofzuluwar00colerich",
        publisher: "Internet Archive",
        note: "The case against the war and in defence of Colonel Durnford, by the bishop of Natal’s daughter and the colonel’s brother, with survivors’ statements and a criticism of the court of inquiry.",
      },
      {
        title:
          "Cornelius Vijn, Cetshwayo’s Dutchman, trans. and ed. J. W. Colenso (London: Longmans, Green, 1880)",
        url: "https://archive.org/details/cetshwayosdutchm00cornrich",
        publisher: "Internet Archive",
        note: "The journal of a young trader held in Zululand during the invasion, translated by Bishop Colenso, whose notes set out the Zulu king’s case and compare the evidence on Isandlwana.",
      },
    ],
  },
  "byzantine-seljuk": {
    participants: [
      "Byzantine Empire",
      "Seljuk Sultanate",
      "Armenian lords",
      "Norman, Uze and Pecheneg troops in Byzantine service",
    ],
    geography:
      "Armenia, eastern Anatolia and northern Syria, and later most of Asia Minor.",
    developments: t(
      ["1068", "Romanus IV Diogenes becomes emperor and campaigns in the east"],
      ["13 March 1071", "Romanus leaves Constantinople"],
      ["26 August 1071", "Battle of Manzikert; the emperor is captured"],
      ["1072", "Romanus is blinded and dies"],
      ["1071–1081", "Byzantine civil wars; Turkish bands settle in Asia Minor"],
    ),
    bibliography: [
      {
        title:
          "Joseph Laurent, Byzance et les Turcs seldjoucides dans l’Asie occidentale jusqu’en 1081 (Nancy, 1919), in French",
        url: "https://archive.org/details/LaurentByzanceTurcs",
        publisher: "Internet Archive",
        note: "A French thesis of 1919 on the first Turkish settlement in Asia Minor to 1081. It argues that Byzantine civil war, more than the sultans’ armies, delivered the country to the Turks. In French.",
      },
      {
        title: "Michael Psellus, Chronographia, trans. E. R. A. Sewter",
        url: "https://archive.org/details/michael-psellus-chronographia",
        publisher: "Internet Archive",
        note: "The memoirs of a courtier and philosopher, hostile to Romanus and close to the Ducas family that brought him down. It says little of the battle and much about the politics around it.",
      },
      {
        title:
          "Matthew of Edessa, Chronique, trans. Édouard Dulaurier (Paris: Durand, 1858), in French",
        url: "https://archive.org/details/bub_gb_YlkuAAAAQAAJ",
        publisher: "Internet Archive",
        note: "An Armenian chronicle of the twelfth century, bitter about Byzantine treatment of the Armenians and generous to Alp Arslan. In Dulaurier’s French translation.",
      },
      {
        title:
          "Bar Hebraeus, The Chronography of Gregory Abû’l Faraj, trans. E. A. Wallis Budge, vol. 1 (London: Oxford University Press, 1932)",
        url: "https://archive.org/details/b31365334",
        publisher: "Internet Archive",
        note: "A Syriac history of the thirteenth century by a bishop who read Arabic and Persian books. Its account of the battle and of the captive emperor preserves the Muslim tradition.",
      },
      {
        title:
          "John Haldon, Vince Gaffney, Georgios Theodoropoulos and Phil Murgatroyd, “Marching across Anatolia: Medieval Logistics and Modeling the Mantzikert Campaign”, Dumbarton Oaks Papers 65–66 (2011)",
        url: "https://archive.org/details/DOP65-66_10_Haldon_Gaffney_Theodoropoulos_and_Murgatroyd",
        publisher: "Internet Archive",
        note: "A study of what an army could carry, eat and do on the road from Constantinople to Lake Van, with a sober estimate of the numbers at Manzikert.",
      },
    ],
  },
  "vijayanagara-sultanates": {
    participants: [
      "Vijayanagara Empire",
      "Bijapur",
      "Ahmadnagar",
      "Golkonda",
      "Bidar",
    ],
    geography:
      "The Deccan plateau, above all the country between the Krishna and the Tungabhadra.",
    developments: t(
      ["c. 1336", "Foundation of Vijayanagara"],
      ["1520", "Krishnadevaraya of Vijayanagara takes Raichur"],
      [
        "1557",
        "Ali Adil Shah of Bijapur becomes sultan and seeks Rama Raya’s alliance",
      ],
      ["1564", "Bijapur, Ahmadnagar, Golkonda and Bidar form a league"],
      ["23 January 1565", "Battle of Talikota; Rama Raya is killed"],
      ["1565", "Sack of Vijayanagara; the court withdraws to Penukonda"],
    ),
    bibliography: [
      {
        title:
          "Robert Sewell, A Forgotten Empire (Vijayanagar) (London: Swan Sonnenschein, 1900)",
        url: "https://archive.org/details/aforgottenempir00paesgoog",
        publisher: "Internet Archive",
        note: "The book that made the ruined city known to English readers. It translates the Portuguese chronicles of Paes and Nuniz and tells the wars with the sultans from Firishta and Couto; its picture of a Hindu bulwark against Islam has been much argued over.",
      },
      {
        title:
          "Henry Heras, The Aravidu Dynasty of Vijayanagara, vol. 1 (Madras: B. G. Paul, 1927)",
        url: "https://archive.org/details/india.history.resource.106169",
        publisher: "Internet Archive",
        note: "A history of the last dynasty of Vijayanagara from inscriptions, Telugu poems and Jesuit letters. It gives the fullest account here of Rama Raya’s rule and of what survived after 1565.",
      },
      {
        title:
          "Firishta, History of the Rise of the Mahomedan Power in India, trans. John Briggs, vol. 3 (Calcutta: R. Cambray, 1910 reprint)",
        url: "https://archive.org/details/historyofriseofm03feri",
        publisher: "Internet Archive",
        note: "Firishta’s histories of Bijapur, Ahmadnagar and Golkonda, written at the Bijapur court about 1600. The same battle is told more than once in it, each time from another sultan’s side.",
      },
      {
        title:
          "Jadunath Sarkar, Military History of India (Orient Longmans, 1960; 1969 impression)",
        url: "https://archive.org/details/dli.ernet.505817",
        publisher: "Internet Archive",
        note: "Short studies of Indian battles by a leading historian of the twentieth century. The chapter on Talikota compares the Persian accounts and tries to bring the numbers down to earth.",
      },
    ],
  },
  "mughal-mewar": {
    participants: [
      "Mughal Empire",
      "Kingdom of Mewar",
      "Kachhwahas of Amber and other Rajput houses in Mughal service",
      "Bhils of the Aravalli hills",
    ],
    geography:
      "Southern Rajasthan: the plain around Chitor in the east and the Aravalli hills in the west.",
    developments: t(
      ["October 1567 – February 1568", "Akbar besieges and takes Chitor"],
      ["1572", "Pratap Singh becomes Rana"],
      ["18 June 1576", "Battle of Haldighati"],
      ["1578", "Shahbaz Khan takes Kumbhalgarh"],
      ["1597", "Pratap dies; Amar Singh succeeds"],
      ["1614–1615", "Amar Singh makes peace with Jahangir"],
    ),
    bibliography: [
      {
        title:
          "Vincent A. Smith, Akbar the Great Mogul, 1542–1605 (Oxford: Clarendon Press, 1917)",
        url: "https://archive.org/details/cu31924024056503",
        publisher: "Internet Archive",
        note: "A critical life of Akbar from Persian chronicles and Jesuit letters. It describes the siege of Chitor and the campaign of 1576 and takes the Rana’s side against the court historian.",
      },
      {
        title:
          "James Tod, Annals and Antiquities of Rajasthan, ed. William Crooke, vol. 1 (London: Oxford University Press, 1920)",
        url: "https://archive.org/details/annalsantiquitie01todj",
        publisher: "Internet Archive",
        note: "The great collection of Rajput tradition by a British officer who knew Mewar in the 1820s. Stirring and often wrong on numbers and persons; Crooke’s notes correct it, and it prints Jahangir’s own account of the peace.",
      },
      {
        title:
          "Abu’l-Fazl, The Akbarnama, vol. 3, trans. H. Beveridge (Calcutta: Asiatic Society of Bengal, from 1907)",
        url: "https://archive.org/details/in.ernet.dli.2015.55650",
        publisher: "Internet Archive",
        note: "The official history of the reign by Akbar’s friend and secretary. It tells every campaign against Mewar as the punishment of disobedience.",
      },
      {
        title:
          "Abd al-Qadir Badauni, Muntakhab ut-Tawarikh, vol. 2, trans. W. H. Lowe (Calcutta: Asiatic Society of Bengal, 1884)",
        url: "https://archive.org/details/in.ernet.dli.2015.196147",
        publisher: "Internet Archive",
        note: "A secret history by a court cleric who disliked Akbar’s religious policy. He fought at Haldighati and left the only eyewitness account of it.",
      },
    ],
  },
  "afghan-maratha": {
    participants: [
      "Durrani Empire",
      "Maratha Confederacy",
      "Rohillas under Najib-ud-daula",
      "Oudh under Shuja-ud-daula",
      "Jats of Bharatpur",
    ],
    geography:
      "The Punjab, Delhi and the plain between the Jumna and the Ganges.",
    developments: t(
      ["April 1758", "Raghunathrao’s Marathas occupy Lahore"],
      ["1759", "Ahmad Shah reconquers the Punjab"],
      ["9 January 1760", "Dattaji Sindia is killed at Barari Ghat, near Delhi"],
      ["August 1760", "Sadashivrao Bhau takes Delhi"],
      ["17 October 1760", "The Marathas storm Kunjpura"],
      ["14 January 1761", "Third Battle of Panipat"],
      ["22 March 1761", "Ahmad Shah leaves Delhi for home"],
    ),
    bibliography: [
      {
        title:
          "Jadunath Sarkar, Fall of the Mughal Empire, vol. 2 (Calcutta: M. C. Sarkar, 1934)",
        url: "https://archive.org/details/fall-of-the-mughal-empire-02",
        publisher: "Internet Archive",
        note: "The standard history of these years from Persian and Marathi papers, day by day where the letters allow. Its long account of Panipat weighs each witness and rebuilds the numbers and the order of battle.",
      },
      {
        title:
          "Kashi Raj, An Account of the Last Battle of Panipat, trans. James Browne, ed. H. G. Rawlinson (London: Oxford University Press for the University of Bombay, 1926)",
        url: "https://archive.org/details/dli.csl.6002",
        publisher: "Internet Archive",
        note: "The narrative of an official of the Nawab of Oudh who carried letters between the two camps and saw the battle. The most detailed account by anyone who was there, critical of the Bhau and horrified by the massacre.",
      },
      {
        title:
          "James Grant Duff, A History of the Mahrattas, vol. 2 (London: Longman, Rees, Orme, Brown and Green, 1826)",
        url: "https://archive.org/details/ahistorymahratt06duffgoog",
        publisher: "Internet Archive",
        note: "A history of the Marathas by a British officer who had access to their state papers and family records. It tells the campaign from the Maratha camp; its date for the battle is a week early.",
      },
      {
        title:
          "Muhammad Jafar Shamlu, Manazilu-l Futuh, trans. Major Fuller, in Elliot and Dowson, The History of India as Told by Its Own Historians, vol. 8 (London: Trübner, 1877)",
        url: "https://archive.org/details/in.ernet.dli.2015.22817",
        publisher: "Internet Archive",
        note: "Extracts from the story of a soldier in the Afghan vanguard. It is good on small actions and the mood of the camp, and useless for the strength of the enemy.",
      },
    ],
  },
  "indian-rebellion-1857": {
    participants: [
      "British Empire and the East India Company",
      "Sikh, Punjabi, Gurkha and other Indian troops in British service",
      "Mutinied regiments of the Bengal army",
      "The Mughal court at Delhi",
      "Oudh, Jhansi and other rebel states and landholders",
    ],
    geography: "The Ganges plain from Delhi to Bihar, Oudh, and central India.",
    developments: t(
      ["10 May 1857", "Indian soldiers rise at Meerut"],
      ["11 May 1857", "The rebels enter Delhi and proclaim Bahadur Shah"],
      ["8 June – 20 September 1857", "Siege and capture of Delhi"],
      ["March 1858", "Colin Campbell takes Lucknow"],
      ["17 June 1858", "The Rani of Jhansi is killed near Gwalior"],
      [
        "1858–1859",
        "The last rebel forces are hunted down in central India and on the border of Nepal",
      ],
    ),
    bibliography: [
      {
        title:
          "Surendra Nath Sen, Eighteen Fifty-Seven (Delhi: Publications Division, 1957)",
        url: "https://archive.org/details/dli.csl.7286",
        publisher: "Internet Archive",
        note: "The Indian government’s centenary history, by a historian who used both British and Indian papers. It asks who rebelled, where and why, and refuses simple answers about mutiny and national war.",
      },
      {
        title:
          "John Kaye and G. B. Malleson, History of the Indian Mutiny of 1857–8, vol. 4 (London: Longmans, Green, 1898)",
        url: "https://archive.org/details/kayesmallesonshi04kaye_0",
        publisher: "Internet Archive",
        note: "A volume of the standard Victorian history, detailed on operations and full of praise for British officers, yet ready to condemn some of what they did after the victory.",
      },
      {
        title:
          "George Forrest, A History of the Indian Mutiny, vol. 1 (Edinburgh: Blackwood, 1904; reprint)",
        url: "https://archive.org/details/historyofindianm01geor",
        publisher: "Internet Archive",
        note: "A history by the editor of the Indian government’s military papers, strong on orders, numbers and letters and firmly on the British side.",
      },
      {
        title:
          "Charles Metcalfe (trans.), Two Native Narratives of the Mutiny in Delhi (Westminster: Constable, 1898)",
        url: "https://archive.org/details/in.ernet.dli.2015.211113",
        publisher: "Internet Archive",
        note: "Two accounts from inside Delhi, translated by a British official of the city. Jiwan Lal’s diary, by a man who informed for the British, shows the court short of money and command.",
      },
    ],
  },
  "goguryeo-sui": {
    participants: [
      "Goguryeo",
      "Sui dynasty",
      "Mohe allies of Goguryeo",
      "Baekje, which promised the Sui help and kept out",
    ],
    geography:
      "The Liao valley, the walled towns east of it, and the road over the Yalu and the Salsu to Pyongyang.",
    developments: t(
      [
        "598 CE",
        "Goguryeo raids west of the Liao; the first Sui expedition fails",
      ],
      [
        "607 CE",
        "Emperor Yang meets envoys of Goguryeo at a Turkic court and orders their king to attend him",
      ],
      [
        "612 CE",
        "Siege of Liaodong city; destruction of the Sui army at the Salsu",
      ],
      [
        "613 CE",
        "A second invasion under Emperor Yang breaks off when Yang Xuangan rebels",
      ],
      [
        "614 CE",
        "A third campaign ends with an offer of submission that is not kept",
      ],
    ),
    bibliography: [
      {
        title:
          "Kim Busik, Samguk Sagi (1145), book 20, annals of King Yeongyang of Goguryeo, in classical Chinese",
        url: "https://zh.wikisource.org/wiki/%E4%B8%89%E5%9C%8B%E5%8F%B2%E8%A8%98/%E5%8D%B720",
        publisher: "Wikisource",
        note: "The annals of the Korean king who fought all four Sui expeditions. Written down in 1145 and largely taken from Chinese histories; the fullest continuous story of the war that is told from the Korean side.",
      },
      {
        title:
          "Book of Sui (seventh century), book 81, account of Goguryeo, in classical Chinese",
        url: "https://zh.wikisource.org/wiki/%E9%9A%8B%E6%9B%B8/%E5%8D%B781",
        publisher: "Wikisource",
        note: "The account of Goguryeo in the official history of the Sui. It is short and blunt about the emperor’s order that cost his army the summer of 612.",
      },
      {
        title:
          "Book of Sui (seventh century), book 61, life of Yuwen Shu, in classical Chinese",
        url: "https://zh.wikisource.org/wiki/%E9%9A%8B%E6%9B%B8/%E5%8D%B761",
        publisher: "Wikisource",
        note: "The life of the general who led the march over the Yalu, with the order of events on the retreat and the number of men who came back.",
      },
      {
        title:
          "Choi Jin Yeoul, “The Recruitment of Soldiers and Transportation of Military Supplies of the Goguryo-Sui War in 612”, International Journal of Glocal Language and Literary Studies 18 (2024), abstract",
        url: "https://journal.kci.go.kr/glocal/archive/articleView?artiId=ART003156510",
        publisher: "Korea Citation Index",
        note: "A summary of recent research on how the host of 612 was raised and fed. It explains why years of preparation ended with soldiers carrying their own grain.",
      },
      {
        title:
          "Homer B. Hulbert, History of Korea, vol. 1 (1905), ed. Clarence Norwood Weems",
        url: "https://archive.org/details/in.ernet.dli.2015.500099",
        publisher: "Internet Archive",
        note: "The first full history of Korea in English, by an American teacher in Seoul, drawn from Korean chronicles. Lively and careless with geography; the later editor’s notes correct it.",
      },
    ],
  },
  "mongol-japan": {
    participants: [
      "Kamakura shogunate and the vassals of Kyushu",
      "Yuan dynasty",
      "Goryeo",
      "Soldiers of the former Song empire in Yuan service",
    ],
    geography:
      "The strait between Korea and Kyushu, with the islands of Tsushima and Iki, and the coast from Hakata Bay to Hirado.",
    developments: t(
      ["1266", "Kublai Khan writes to Japan"],
      [
        "November 1274",
        "First invasion: Tsushima, Iki and Hakata are attacked",
      ],
      ["1275", "Work begins on a stone wall round Hakata Bay"],
      [
        "June – August 1281",
        "Second invasion; a typhoon destroys most of the fleet",
      ],
      ["1286", "Kublai gives up a third expedition"],
    ),
    bibliography: [
      {
        title:
          "Yuan Shi, the history of the Yuan dynasty (1370), book 208, account of Japan, in classical Chinese",
        url: "https://zh.wikisource.org/wiki/%E5%85%83%E5%8F%B2/%E5%8D%B7208",
        publisher: "Wikisource",
        note: "The Yuan dynasty’s own account of its dealings with Japan: the letters, the two expeditions, the quarrels of the generals and the tale of a soldier who escaped. The best starting point from the invaders’ side.",
      },
      {
        title:
          "James Murdoch, A History of Japan, vol. 1 (third impression, London: Routledge & Kegan Paul, 1949)",
        url: "https://archive.org/details/murdoch-a-history-of-japan-v-1",
        publisher: "Internet Archive",
        note: "A Scottish historian’s critical narrative, which warns where Japanese, Korean and Chinese records fail to agree. It leads from the first letters to the troubles of the shogunate afterwards.",
      },
      {
        title:
          "Thomas D. Conlan, Scrolls of the Mongol Invasions of Japan, with the scrolls of Takezaki Suenaga",
        url: "https://digital.princeton.edu/mongol-invasions/",
        publisher: "Princeton University",
        note: "The scrolls that a warrior who fought in both invasions had painted of his deeds, in several copies, with maps and a guide. Conlan argues that the Japanese did not need a miracle.",
      },
      {
        title:
          "Nakaba Yamada, Ghenko, the Mongol Invasion of Japan (London: Smith, Elder, 1916)",
        url: "https://archive.org/details/ghenkomongolinva00yamarich",
        publisher: "Internet Archive",
        note: "The first book on the subject in English by a Japanese author. It prints traditions and heroic stories which later historians treat with caution.",
      },
      {
        title:
          "Haruko Wakabayashi, review of Thomas Conlan, In Little Need of Divine Intervention, Japanese Journal of Religious Studies 31/1 (2004)",
        url: "https://nirc.nanzan-u.ac.jp/journal/6/article/1142/pdf/download",
        publisher: "Nanzan Institute for Religion and Culture",
        note: "A review that sets Conlan’s argument beside the work of a historian of the Mongols and asks how temples used the story of the divine wind.",
      },
    ],
  },
  "mongol-dai-viet": {
    participants: [
      "Đại Việt under the Trần dynasty",
      "Mongol Empire and Yuan dynasty",
      "Champa, invaded by the Yuan in the same years",
      "Trần princes who went over to the Yuan",
    ],
    geography:
      "The Red River delta from the passes on the Chinese border to the sea, and the coast to the south.",
    developments: t(
      [
        "Winter 1257–1258",
        "Uriyangkhadai’s army comes down from Yunnan and is driven back",
      ],
      [
        "1285",
        "Toghan takes Thăng Long and is forced to retreat; Sogetu is killed",
      ],
      [
        "Winter 1287–1288",
        "Third invasion; Trần Khánh Dư destroys the grain fleet",
      ],
      ["1288", "The Yuan fleet is destroyed on the Bạch Đằng"],
      ["1294", "Kublai dies, and his successor cancels a new expedition"],
    ),
    bibliography: [
      {
        title:
          "Ngô Sĩ Liên, Đại Việt sử ký toàn thư (1479), basic annals, book 5, in classical Chinese",
        url: "https://zh.wikisource.org/wiki/%E5%A4%A7%E8%B6%8A%E5%8F%B2%E8%A8%98%E5%85%A8%E6%9B%B8/%E6%9C%AC%E7%B4%80%E5%8D%B7%E4%B9%8B%E4%BA%94",
        publisher: "Wikisource",
        note: "The great Vietnamese chronicle, finished in 1479. Year by year it tells the councils, defeats and victories of the Trần, and its author does not hesitate to criticise them.",
      },
      {
        title:
          "Yuan Shi, the history of the Yuan dynasty (1370), book 209, account of Annam, in classical Chinese",
        url: "https://zh.wikisource.org/wiki/%E5%85%83%E5%8F%B2/%E5%8D%B7209",
        publisher: "Wikisource",
        note: "The Yuan account of Annam, with the diplomacy of thirty years and the orders and marches of 1284–1288. It passes over the disaster on the river.",
      },
      {
        title:
          "Constantin d’Ohsson, Histoire des Mongols, vol. 2 (The Hague and Amsterdam: Van Cleef, 1834), in French",
        url: "https://archive.org/details/histoiredesmongo02ohss",
        publisher: "Internet Archive",
        note: "A nineteenth-century history of the Mongols from Persian and Chinese materials. It shows what European readers knew of these wars before Vietnamese sources were used.",
      },
      {
        title:
          "Mark Staniforth, “The original kamikaze: Kublai Khan’s invasion shipwreck found?” (4 November 2011), with a report on the survey at the Bạch Đằng",
        url: "https://theconversation.com/the-original-kamikaze-kublai-khans-invasion-shipwreck-found-4132",
        publisher: "The Conversation",
        note: "An archaeologist’s report on the survey of the Bạch Đằng stake fields, written when a wreck from the Japanese expedition had just been found.",
      },
    ],
  },
  "spanish-mexico": {
    participants: [
      "Spain",
      "Tlaxcala",
      "Texcoco, divided until 1521",
      "Mexica of Tenochtitlan and Tlatelolco",
      "Towns of the lakes, which changed sides during the war",
    ],
    geography:
      "The road from the Gulf coast by Tlaxcala to the valley of Mexico, and the lakes in the middle of the valley.",
    developments: t(
      [
        "1519",
        "Cortés lands, allies himself with Tlaxcala and is received in Tenochtitlan",
      ],
      [
        "1520",
        "Massacre at a festival in the city; the Mexica rise and drive the Spaniards out",
      ],
      ["Autumn 1520", "Smallpox in the valley of Mexico"],
      ["28 April 1521", "Thirteen brigantines are launched at Texcoco"],
      ["30 May 1521", "The siege begins"],
      [
        "30 June 1521",
        "The Mexica defeat an attack on the market of Tlatelolco",
      ],
      ["13 August 1521", "Cuauhtemoc is taken and the city falls"],
    ),
    bibliography: [
      {
        title:
          "Florentine Codex, book 12, compiled by Bernardino de Sahagún with Nahua authors (finished 1577), trans. from the Nahuatl by James Lockhart, Digital Florentine Codex (2023)",
        url: "https://florentinecodex.getty.edu/en/book/12/folio/54r",
        publisher: "Getty Research Institute",
        note: "The war as Nahua men of the sixteenth century told it to a Franciscan, in their own language and with pictures. Lockhart’s translation can be read page by page beside the manuscript; no other source says so much about life in the besieged city.",
      },
      {
        title:
          "Hernán Cortés, Letters of Cortes, trans. and ed. Francis Augustus MacNutt, vol. 2 (New York and London: G. P. Putnam’s Sons, 1908)",
        url: "https://archive.org/details/lettersofcorts02cortuoft",
        publisher: "Internet Archive",
        note: "Cortés’s reports to Charles V, written to win approval. The third letter tells the whole siege, and more than once it shows how much depended on the allies.",
      },
      {
        title:
          "Bernal Díaz del Castillo, The True History of the Conquest of New Spain, trans. Alfred Percival Maudslay, vol. 4 (London: Hakluyt Society, 1912)",
        url: "https://archive.org/details/in.ernet.dli.2015.181593",
        publisher: "Internet Archive",
        note: "The memories of a soldier in Alvarado’s camp, full of names, fear and grumbling about his commander. This volume covers the siege.",
      },
      {
        title:
          "Fernando de Alva Ixtlilxóchitl, Cruautés horribles des conquérants du Mexique, trans. Henri Ternaux-Compans (Paris: A. Bertrand, 1838), in French",
        url: "https://archive.org/details/cruauteshorribles00alva",
        publisher: "Internet Archive",
        note: "A Texcocan nobleman’s version, written to have his family’s service paid for. It puts Ixtlilxochitl, his ancestor, where the Spaniards put Cortés, and needs the same caution.",
      },
    ],
  },
  "haitian-revolution": {
    participants: [
      "Enslaved people and free people of colour of Saint-Domingue",
      "France",
      "Britain",
      "Spain",
      "Planters and royalists of the colony",
    ],
    geography:
      "The western third of the island of Hispaniola: sugar plains near the ports and steep mountains behind them.",
    developments: t(
      ["1791", "Slaves rise in the north of the colony"],
      [
        "1794",
        "Toussaint Louverture is in arms in the north and takes Dessalines into his guides",
      ],
      ["1801", "A constitution makes Toussaint governor for life"],
      ["Early 1802", "Leclerc’s fleet arrives, and Le Cap is burned"],
      ["March 1802", "Siege of Crête-à-Pierrot"],
      ["April 1803", "Toussaint dies in prison in France"],
      [
        "October – November 1803",
        "The French leave their last towns in the west",
      ],
      ["1 January 1804", "Independence of Haiti is proclaimed"],
    ),
    bibliography: [
      {
        title:
          "Thomas Madiou, Histoire d’Haïti, vol. 2 (Port-au-Prince: J. Courtois, 1847), in French",
        url: "https://archive.org/details/histoiredhaiti02madi",
        publisher: "Internet Archive",
        note: "The first full history of the country by a Haitian, from documents and from the memories of old soldiers. This volume runs from Toussaint’s rule to the death of Leclerc’s expedition, and its author argues with the French writers at every turn.",
      },
      {
        title:
          "Pamphile de Lacroix, Mémoires pour servir à l’histoire de la révolution de Saint-Domingue, vol. 2 (Paris: Pillet aîné, 1819), in French",
        url: "https://archive.org/details/mmoirespourser02lacr",
        publisher: "Internet Archive",
        note: "A French general’s account of the revolution and of the campaign he fought in. He is often prejudiced and unusually honest about defeats, and he prints letters that are found nowhere else.",
      },
      {
        title:
          "Antoine Métral, Histoire de l’expédition des Français à Saint-Domingue, with the memoirs of Isaac Louverture (Paris: Fanjat aîné and A.-A. Renouard, 1825), in French",
        url: "https://archive.org/details/histoiredelexpdi00mtra_0",
        publisher: "Internet Archive",
        note: "A French liberal’s history of the expedition, hostile to Bonaparte and full of admiration for Toussaint. Its appendix has the memoir of Toussaint’s son Isaac, the family’s own story.",
      },
      {
        title:
          "Michel Étienne Descourtilz, Voyages d’un naturaliste, vol. 3 (Paris: Dufart père, 1809), in French",
        url: "https://archive.org/details/voyagesdunnatura03desc",
        publisher: "Internet Archive",
        note: "A naturalist’s travels, which turn into a prisoner’s diary in 1802. He saw Dessalines and the inside of the fort. His contempt for black people marks every page and has to be read as evidence too.",
      },
    ],
  },
  "spanish-american-independence": {
    participants: [
      "Republic of Colombia",
      "Peru",
      "Chile",
      "United Provinces of the Río de la Plata",
      "Spain and American royalists",
    ],
    geography:
      "The Andes from Venezuela to Upper Peru, the coast of Chile and Peru, and the plains of the Orinoco and the Río de la Plata.",
    developments: t(
      ["19 April 1810", "Caracas sets up its own government"],
      ["25 July 1819", "Battle of the Pantano de Vargas"],
      ["7 August 1819", "Bolívar wins at Boyacá"],
      ["24 June 1821", "Bolívar wins at Carabobo"],
      [
        "Early 1824",
        "Callao returns to the royalists; Olañeta breaks with the viceroy",
      ],
      ["6 August 1824", "Cavalry fight at Junín"],
      ["9 December 1824", "Battle of Ayacucho"],
      ["April 1825", "Olañeta is mortally wounded by his own men"],
      ["19 January 1826", "The castles of Callao surrender"],
    ),
    bibliography: [
      {
        title:
          "John Miller, Memoirs of General Miller, in the Service of the Republic of Peru, vol. 2, 2nd edn (London: Longman, Rees, Orme, Brown, and Green, 1829)",
        url: "https://archive.org/details/memoirsofgeneral02milliala",
        publisher: "Internet Archive",
        note: "The adventures of an English officer who served under San Martín, Bolívar and Sucre. This volume takes in the war in Peru and Bolivia, with a sketch of Bolívar’s life; lively, partial and good on how the soldiers lived.",
      },
      {
        title:
          "Andrés García Camba, Memorias del general García Camba para la historia de las armas españolas en el Perú, vol. 2 (Madrid: Editorial-América, 1916), in Spanish",
        url: "https://archive.org/details/memoriasdelgener02garc",
        publisher: "Internet Archive",
        note: "The royalist side by an officer of the Army of Peru, with a large appendix of letters, proclamations and reports from both camps. It lays the defeat at Olañeta’s door.",
      },
      {
        title:
          "Jerónimo Valdés, reply to the critics of the campaign, in Conde de Torata, Documentos para la historia de la guerra separatista del Perú, vol. 3 (Madrid: Viuda de M. Minuesa de los Ríos, 1896), in Spanish",
        url: "https://archive.org/details/bub_gb_6zsTAAAAYAAJ",
        publisher: "Internet Archive",
        note: "Papers of the royalist general Valdés, published by his son. Written to answer the charge of treachery, they are the best source for the state of the viceroy’s army.",
      },
      {
        title:
          "Antonio José de Sucre, report on the battle of Ayacucho, 11 December 1824, printed as document 31 in the appendix to García Camba’s Memorias, vol. 2, in Spanish",
        url: "https://archive.org/details/memoriasdelgener02garc/page/488",
        publisher: "Internet Archive",
        note: "The victor’s own report, two days after the battle: short, clear and generous to his officers. Its figure for the enemy was contested by the other side.",
      },
      {
        title:
          "Daniel Florencio O’Leary, Bolívar y la emancipación de Sur América: memorias del general O’Leary, vol. 1, ed. R. Blanco-Fombona (Madrid: Sociedad Española de Librería, 1915), in Spanish",
        url: "https://archive.org/details/bolvarylaemanc01olea",
        publisher: "Internet Archive",
        note: "The memoirs of an officer of Bolívar’s staff, built on his great collection of documents; this volume runs from the conquest to Boyacá and the shooting of the prisoners, which he condemns.",
      },
      {
        title:
          "Mariano Torrente, Historia de la revolución hispano-americana, vol. 2 (Madrid: León Amarita, 1830), in Spanish",
        url: "https://archive.org/details/bub_gb_5-d5Gkwp1_4C",
        publisher: "Internet Archive",
        note: "The history of a Spanish royalist, written in Madrid within a few years of the events. It judges the patriot leaders harshly and its own generals hardly less so.",
      },
    ],
  },
  "mexican-american": {
    participants: ["United States", "Mexico", "Texas, annexed in 1845"],
    geography:
      "The lower Rio Grande and northern Mexico, California and New Mexico, and the road from Veracruz to Mexico City.",
    developments: t(
      ["1845", "The United States annexes Texas"],
      [
        "May 1846",
        "First battles near the Rio Grande at Palo Alto and the Resaca",
      ],
      [
        "22–23 February 1847",
        "Battle of Buena Vista, called La Angostura in Mexico",
      ],
      ["29 March 1847", "Scott occupies Veracruz"],
      ["18 April 1847", "Battle of Cerro Gordo"],
      ["19–20 August 1847", "Padierna and Churubusco"],
      [
        "8–14 September 1847",
        "Molino del Rey, Chapultepec and the fall of Mexico City",
      ],
      ["2 February 1848", "Treaty of Guadalupe Hidalgo"],
      ["30 May 1848", "Ratifications are exchanged"],
    ),
    bibliography: [
      {
        title:
          "Ramón Alcaraz and others, The Other Side: or, Notes for the History of the War between Mexico and the United States, trans. Albert C. Ramsey (New York: John Wiley, 1850)",
        url: "https://archive.org/details/othersideornotes00alca",
        publisher: "Internet Archive",
        note: "The first Mexican history of the war, put together by a group of writers from their own notes and those of witnesses. It is hard on Mexican generals and politicians, and it begins with a long statement of the case over Texas.",
      },
      {
        title:
          "Justin H. Smith, The War with Mexico, vol. 2 (New York: Macmillan, 1919)",
        url: "https://archive.org/details/warwithmexico02smituoft",
        publisher: "Internet Archive",
        note: "The most detailed history in English, from archives in both countries, with a huge apparatus of notes. Smith defends American policy almost without reserve, and his facts are more useful than his judgements.",
      },
      {
        title:
          "José María Roa Bárcena, Obras, vol. 3: Recuerdos de la invasión norteamericana (Mexico: V. Agüeros, 1897), in Spanish",
        url: "https://archive.org/details/obrasroa03roab",
        publisher: "Internet Archive",
        note: "A Mexican writer’s patient comparison of the reports on both sides, with returns of strength and losses. This volume covers the fighting in the valley of Mexico.",
      },
      {
        title:
          "Winfield Scott, Memoirs of Lieut.-General Scott, written by himself, vol. 2 (New York: Sheldon, 1864)",
        url: "https://archive.org/details/memlieutgen02scotrich",
        publisher: "Internet Archive",
        note: "Scott’s own story, vain and informative. It reprints his dispatches on the landing, Cerro Gordo and the battles before the capital, and the long quarrel with his own government.",
      },
    ],
  },
  "new-zealand-wars": {
    participants: [
      "British Army and colonial forces",
      "Māori King movement and its allies",
      "Tribes that fought with the government",
    ],
    geography:
      "The North Island: the far north, Taranaki, the Waikato basin and the Bay of Plenty.",
    developments: t(
      ["1845", "War in the far north"],
      ["1857", "Pōtatau te Wherowhero is chosen as Māori King at Pukawa"],
      ["1860", "War in Taranaki over the Waitara purchase"],
      [
        "24 March 1863",
        "Rewi Maniapoto’s men carry off the government press at Te Awamutu",
      ],
      [
        "12 July 1863",
        "Cameron’s troops cross the Mangatāwhiri into the Waikato",
      ],
      ["20 November 1863", "Battle of Rangiriri"],
      ["21 February 1864", "Rangiaowhia"],
      ["31 March – 2 April 1864", "Siege of Ōrākau"],
    ),
    bibliography: [
      {
        title:
          "James Cowan, The New Zealand Wars: A History of the Maori Campaigns and the Pioneering Period, vol. 1 (Wellington: Government Printer, 1922)",
        url: "https://archive.org/details/newzealandwarshi01cowa",
        publisher: "Internet Archive",
        note: "The government’s own history of the wars, by a writer who grew up on the battlefield of Ōrākau and collected the stories of Māori and British veterans. This volume runs to 1864; it is long, generous to both sides and the fullest account in English.",
      },
      {
        title:
          "John Eldon Gorst, The Maori King; or, The Story of Our Quarrel with the Natives of New Zealand (London: Macmillan, 1864)",
        url: "https://archive.org/details/maorikingorstor00gorsgoog",
        publisher: "Internet Archive",
        note: "The book of the government’s commissioner in the Waikato, written just after Rewi Maniapoto drove him out. It explains the King movement from close by.",
      },
      {
        title:
          "George William Rusden, History of New Zealand, vol. 2 (London: Chapman and Hall, 1883)",
        url: "https://archive.org/details/historyofnewzeal02rusdiala",
        publisher: "Internet Archive",
        note: "A history that takes the side of the Māori against the colonial ministers, from the parliamentary papers. Partisan and well documented.",
      },
      {
        title:
          "James Edward Alexander, Bush Fighting: Illustrated by Remarkable Actions and Incidents of the Maori War in New Zealand (London: Sampson Low, 1873)",
        url: "https://archive.org/details/bushfightingill01alexgoog",
        publisher: "Internet Archive",
        note: "A British general’s collection of actions of the war, close to the official reports. Useful for the army’s view, and for the admiration it could not hide.",
      },
    ],
  },
  paraguayan: {
    participants: ["Paraguay", "Empire of Brazil", "Argentina", "Uruguay"],
    geography:
      "The rivers Paraná and Paraguay, the marshes of south-west Paraguay around Humaitá, and later the interior of the country.",
    developments: t(
      [
        "November 1864",
        "Paraguay seizes the Brazilian steamer Marquês de Olinda",
      ],
      [
        "April 1865",
        "Paraguayan troops take two Argentine steamers and invade Corrientes",
      ],
      [
        "1 May 1865",
        "Treaty of alliance between Brazil, Argentina and Uruguay",
      ],
      ["11 June 1865", "Battle of Riachuelo on the Paraná"],
      ["April 1866", "The allies cross the Paraná into Paraguay"],
      ["24 May 1866", "Battle of Tuyutí"],
      ["22 September 1866", "The allies are repulsed at Curupayty"],
      ["1 March 1870", "López is killed at Aquidabán"],
    ),
    bibliography: [
      {
        title:
          "George Thompson, The War in Paraguay, with a Historical Sketch of the Country and its People (London: Longmans, Green, 1869)",
        url: "https://archive.org/details/warinparaguaywit00thom",
        publisher: "Internet Archive",
        note: "The history by an officer of López’s engineers who saw most of the war from the Paraguayan side and is critical of López. Clear, technical and indispensable.",
      },
      {
        title:
          "Louis Schneider, A guerra da tríplice alliança contra o governo da República do Paraguay (1864–1870), vol. 2, trans. Manoel Thomaz Alves Nogueira, with notes by J. M. da Silva Paranhos (Rio de Janeiro: H. Garnier, 1902), in Portuguese",
        url: "https://archive.org/details/guerradatrplic02schnuoft",
        publisher: "Internet Archive",
        note: "A German history of the war in Portuguese, whose Brazilian editor added notes from the returns of the allied armies. The notes often argue with the text and with Thompson.",
      },
      {
        title:
          "Juan Crisóstomo Centurión, Memorias del coronel Juan Crisóstomo Centurión, ó sea reminiscencias históricas sobre la guerra del Paraguay, vol. 2 (Buenos Aires: J. A. Berra, 1894), in Spanish",
        url: "https://archive.org/details/memoriasdelcoro01centgoog",
        publisher: "Internet Archive",
        note: "The memoirs of a Paraguayan officer who served to the end, critical of López’s decisions. This volume covers the battles of 1866.",
      },
      {
        title:
          "George Frederick Masterman, Seven Eventful Years in Paraguay: A Narrative of Personal Experience amongst the Paraguayans (London: Sampson Low, 1870)",
        url: "https://archive.org/details/seveneventfulyea00mast",
        publisher: "Internet Archive",
        note: "An Englishman’s account of his years in Paraguay during the war and of the end of López. Vivid, bitter and prejudiced.",
      },
      {
        title:
          "José Ignacio Garmendia, Recuerdos de la guerra del Paraguay, 3rd edn (Buenos Aires: J. Peuser, 1889), in Spanish",
        url: "https://archive.org/details/recuerdosdelague00garmuoft",
        publisher: "Internet Archive",
        note: "Sketches by an Argentine officer of the battles he fought in, with careful descriptions of the ground.",
      },
    ],
  },
  korean: {
    participants: [
      "North Korea",
      "South Korea",
      "United States and other United Nations contingents",
      "Chinese People’s Volunteers",
    ],
    geography:
      "The Korean peninsula, from the Busan perimeter in the south to the Yalu on the Chinese border.",
    developments: t(
      ["25 June 1950", "North Korea invades the South"],
      ["September 1950", "Landing at Inchon"],
      ["25 October 1950", "The Chinese People’s Volunteers enter the war"],
      ["22–25 April 1951", "Battle of the Imjin River"],
      ["10 July 1951", "Armistice talks begin"],
      ["27 July 1953", "Armistice signed at Panmunjom (Panmunjeom)"],
    ),
    bibliography: [
      {
        title:
          "Billy C. Mossman, Ebb and Flow, November 1950 – July 1951, United States Army in the Korean War (Washington: Center of Military History, 1990)",
        url: "https://archive.org/details/DTIC_ADA232745",
        publisher: "Internet Archive",
        note: "The official American history of the war’s most fluid months, from the retreat of winter 1950 to the start of the talks. Detailed to the company and frank about mistakes.",
      },
      {
        title:
          "John J. McGrath, The Korean War: Restoring the Balance, 25 January – 8 July 1951, CMH Pub 19-9 (Washington: Center of Military History, 2001)",
        url: "https://archive.org/details/CMHPub19-9",
        publisher: "Internet Archive",
        note: "A short official summary of the first half of 1951, with maps.",
      },
      {
        title:
          "Peng Dehuai, report on the work of the Chinese People’s Volunteers, 12 September 1953, in Chinese",
        url: "https://zh.wikisource.org/wiki/%E9%97%9C%E6%96%BC%E4%B8%AD%E5%9C%8B%E4%BA%BA%E6%B0%91%E5%BF%97%E9%A1%98%E8%BB%8D%E6%8A%97%E7%BE%8E%E6%8F%B4%E6%9C%9D%E5%B7%A5%E4%BD%9C%E5%A0%B1%E5%91%8A",
        publisher: "Wikisource",
        note: "The Chinese commander’s report to his government after the armistice, setting out the war as China’s leaders wished it remembered.",
      },
      {
        title:
          "Emanuel Shinwell, Minister of Defence, statement on operations in Korea, House of Commons, 2 May 1951 (HC Deb vol. 487, cols 1189–1198)",
        url: "https://api.parliament.uk/historic-hansard/commons/1951/may/02/korea-operations-1",
        publisher: "UK Parliament, Hansard 1803–2005",
        note: "The British Minister of Defence reporting to the House of Commons in the week after the Imjin, with the first casualty figures.",
      },
    ],
  },
};
