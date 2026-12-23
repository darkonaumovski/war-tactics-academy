import type { CampaignDetails, Source } from "../lib/types";

// Campaign narratives, keyed by campaign slug. Only sources that were opened
// and read for the narrative are cited; see docs/SOURCE_AUDIT.md.

const livius = "Livius.org (Jona Lendering)";
const lendering = (part: string, title: string): Source => ({
  title: `Alexander ${part}: ${title}`,
  url: `https://www.livius.org/articles/person/alexander-the-great/alexander-${part}/`,
  publisher: livius,
});
const arrian = (book: string, chapter: string, label: string): Source => ({
  title: `Arrian, Anabasis of Alexander ${label} (trans. E. J. Chinnock)`,
  url: `https://en.wikisource.org/wiki/The_Anabasis_of_Alexander/Book_${book}/Chapter_${chapter}`,
  publisher: "Wikisource",
});
const briant: Source = {
  title: "Alexander the Great — Pierre Briant",
  url: "https://www.iranicaonline.org/articles/alexander-the-great-356-23-bc/",
  publisher: "Encyclopaedia Iranica",
};

// Napoleon, 1793–1809 (batch K2).
const rose: Source = {
  title:
    "J. Holland Rose, The Life of Napoleon I, 2 vols (London: G. Bell, 1910 reprint of the 1907 fourth edition)",
  url: "https://archive.org/details/thelifeofnapoleo14300gut",
  publisher: "Internet Archive (Project Gutenberg text)",
};
const ebRevolutionary: Source = {
  title:
    "“French Revolutionary Wars” — Charles Francis Atkinson and David Hannay, Encyclopædia Britannica, 11th ed., vol. 11 (1911)",
  url: "https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/French_Revolutionary_Wars",
  publisher: "Wikisource",
};
const roseHood: Source = {
  title:
    "J. Holland Rose, Lord Hood and the Defence of Toulon (Cambridge: Cambridge University Press, 1922)",
  url: "https://archive.org/details/lordhooddefenceo00roseuoft",
  publisher: "Internet Archive",
};
const ebNapoleonic: Source = {
  title:
    "“Napoleonic Campaigns” — Frederic Natusch Maude and David Hannay, Encyclopædia Britannica, 11th ed., vol. 19 (1911)",
  url: "https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Napoleonic_Campaigns",
  publisher: "Wikisource",
};
// Napoleon, 1812–1815 (batch K3).
const ebWaterloo: Source = {
  title:
    "“Waterloo Campaign, 1815” — Archibald Frank Becke, Encyclopædia Britannica, 11th ed., vol. 28 (1911)",
  url: "https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Waterloo_Campaign,_1815",
  publisher: "Wikisource",
};
const wilson: Source = {
  title:
    "Sir Robert Wilson, Narrative of Events during the Invasion of Russia by Napoleon Bonaparte, ed. H. Randolph, 2nd ed. (London: John Murray, 1860)",
  url: "https://archive.org/details/narrativeofevent00wils",
  publisher: "Internet Archive",
};
const ndb = (sfz: string, title: string): Source => ({
  title,
  url: `https://www.deutsche-biographie.de/sfz${sfz}.html`,
  publisher: "Deutsche Biographie",
});
// First World War and the Serbian Front (batch K4).
const ie = (
  slug: string,
  title: string,
  author: string,
  year: number,
): Source => ({
  title: `${title} — ${author} (1914-1918-online. International Encyclopedia of the First World War, ${year})`,
  url: `https://encyclopedia.1914-1918-online.net/article/${slug}/`,
  publisher: "1914-1918-online",
});
const bjelajac = ie("serbia", "Serbia", "Mile Bjelajac", 2015);
const tasic = ie(
  "warfare-1914-1918-south-east-europe",
  "Warfare 1914-1918 (South East Europe)",
  "Dmitar Tasić",
  2014,
);
const hallBalkans = ie(
  "war-in-the-balkans-1-1",
  "War in the Balkans",
  "Richard C. Hall",
  2018,
);
const hallBulgaria = ie("bulgaria", "Bulgaria", "Richard C. Hall", 2016);
const raspopovic = ie("montenegro", "Montenegro", "Radoslav Raspopović", 2014);
const ristovic = ie(
  "occupation-during-and-after-the-war-south-east-europe",
  "Occupation during and after the War (South East Europe)",
  "Milan Ristović",
  2014,
);
const krause = ie("western-front", "Western Front", "Jonathan Krause", 2015);
const dowling = ie(
  "eastern-front",
  "Eastern Front",
  "Timothy C. Dowling",
  2014,
);
const steinberg = ie(
  "warfare-1914-1918-russian-empire",
  "Warfare 1914-1918 (Russian Empire)",
  "John W. Steinberg",
  2015,
);
const leGall = ie(
  "marne-battles-of-the-1-1",
  "Marne, Battles of the",
  "Erwan Le Gall",
  2023,
);
const philpott = ie(
  "somme-battles-of",
  "Somme, Battles of",
  "William Philpott",
  2014,
);
const wilcox = ie("italian-front", "Italian Front", "Vanda Wilcox", 2014);
const salvador = ie(
  "isonzo-battles-of",
  "Isonzo, Battles of",
  "Alessandro Salvador",
  2016,
);
const osborne = ie("naval-warfare", "Naval Warfare", "Eric W. Osborne", 2014);
const epkenhans = ie(
  "jutland-battle-of",
  "Jutland, Battle of",
  "Michael Epkenhans",
  2016,
);
const skinner = ie(
  "gallipoli-campaign-and-battle-of",
  "Gallipoli, Campaign and Battle of",
  "Harold Allen Skinner Jr.",
  2023,
);
const bas = ie(
  "warfare-1914-1918-ottoman-empiremiddle-east",
  "Warfare 1914-1918 (Ottoman Empire/Middle East)",
  "Mehmet Fatih Baş",
  2019,
);
const kitchen = ie(
  "egyptian-expeditionary-force",
  "Egyptian Expeditionary Force",
  "James E. Kitchen",
  2017,
);
const lloyd = ie(
  "hundred-days-offensive",
  "Hundred Days Offensive",
  "Nicholas Lloyd",
  2014,
);
const watson = ie(
  "german-spring-offensives-1918",
  "German Spring Offensives 1918",
  "Alexander Watson",
  2016,
);
const falkenhayn: Source = {
  title:
    "Erich von Falkenhayn, General Headquarters, 1914–1916, and Its Critical Decisions (London: Hutchinson, 1919)",
  url: "https://archive.org/details/generalheadquart00falk",
  publisher: "Internet Archive",
};
const falkenhaynChristmas: Source = {
  title:
    "Erich von Falkenhayn, “Christmas Memorandum” (December 1915), trans. Jeffrey Verhey",
  url: "https://germanhistorydocs.org/en/wilhelmine-germany-and-the-first-world-war-1890-1918/ghdi:document-812",
  publisher: "German History in Documents and Images",
};
const secondYpresCwm: Source = {
  title: "Second Ypres (Canada and the First World War)",
  url: "https://www.warmuseum.ca/firstworldwar/history/battles-and-fighting/land-battles/second-ypres/",
  publisher: "Canadian War Museum",
};
const ludendorff1: Source = {
  title:
    "Erich Ludendorff, My War Memories, 1914–1918, vol. 1 (London: Hutchinson, 1919)",
  url: "https://archive.org/details/mywarmemories19101lude",
  publisher: "Internet Archive",
};
const ludendorff2: Source = {
  title:
    "Erich Ludendorff, My War Memories, 1914–1918, vol. 2 (London: Hutchinson, 1919)",
  url: "https://archive.org/details/mywarmemories19102lude",
  publisher: "Internet Archive",
};
const haigDespatches: Source = {
  title:
    "Sir Douglas Haig’s Despatches (December 1915–April 1919), ed. J. H. Boraston (London: Dent, 1919)",
  url: "https://archive.org/details/sirdouglashaigsd00haiguoft",
  publisher: "Internet Archive",
};
const scheer: Source = {
  title:
    "Reinhard Scheer, Germany’s High Sea Fleet in the World War (London, 1920)",
  url: "https://archive.org/details/germanyshighseaf00sche",
  publisher: "Internet Archive",
};
const liman: Source = {
  title:
    "Otto Liman von Sanders, Five Years in Turkey, trans. Carl Reichmann (Annapolis: United States Naval Institute, 1927)",
  url: "https://archive.org/details/in.ernet.dli.2015.24341",
  publisher: "Internet Archive",
};
const hamilton: Source = {
  title:
    "Ian Hamilton, Gallipoli Diary, vol. 1 (New York: George H. Doran, 1920)",
  url: "https://archive.org/details/gallipolidiaryvo19317gut",
  publisher: "Internet Archive (Project Gutenberg text)",
};
const blucher = ndb(
  "35354",
  "Blücher von Wahlstatt, Gebhard Leberecht Fürst — Hans Haussherr (Neue Deutsche Biographie 2, 1955)",
);
const gneisenau = ndb(
  "69918",
  "Gneisenau, August Wilhelm Anton Graf Neidhardt von — Hermann Teske (Neue Deutsche Biographie 6, 1964)",
);

// Second World War (batch K5).
const hyperwar = "HyperWar (ibiblio)";
const ukOfficial = (path: string, title: string): Source => ({
  title: `${title} (History of the Second World War, United Kingdom Military Series)`,
  url: `https://www.ibiblio.org/hyperwar/UN/UK/${path}.html`,
  publisher: hyperwar,
});
const ellis = ukOfficial(
  "UK-NWE-Flanders/UK-NWE-Flanders-23",
  "L. F. Ellis, The War in France and Flanders, 1939–1940 (London: HMSO, 1954), ch. XXIII: Conduct and Consequences of the Campaign",
);
const collierSealion = ukOfficial(
  "UK-Defence-UK/UK-DefenseOfUK-11",
  "Basil Collier, The Defence of the United Kingdom (London: HMSO, 1957), ch. XI: Operation ‘Sealion’",
);
const collierLastPhase = ukOfficial(
  "UK-Defence-UK/UK-DefenseOfUK-15",
  "Basil Collier, The Defence of the United Kingdom (London: HMSO, 1957), ch. XV: The Battle of Britain: The Last Phase",
);
const collierSumming = ukOfficial(
  "UK-Defence-UK/UK-DefenseOfUK-26",
  "Basil Collier, The Defence of the United Kingdom (London: HMSO, 1957), ch. XXVI: A Summing-Up",
);
const richardsBritain = ukOfficial(
  "UK-RAF-I/UK-RAF-I-6",
  "Denis Richards, Royal Air Force 1939–1945, vol. I: The Fight at Odds (London: HMSO, 1953), ch. VI: The Battle of Britain",
);
const richardsSingapore = ukOfficial(
  "UK-RAF-II/UK-RAF-II-2",
  "Denis Richards and Hilary St. George Saunders, Royal Air Force 1939–1945, vol. II: The Fight Avails (London: HMSO, 1954), ch. II: The Fall of Singapore",
);
const richardsAlamein = ukOfficial(
  "UK-RAF-II/UK-RAF-II-11",
  "Denis Richards and Hilary St. George Saunders, Royal Air Force 1939–1945, vol. II: The Fight Avails (London: HMSO, 1954), ch. XI: ‘Middle East’: The Alamein Line and Decisive Victory",
);
const saundersImphal = ukOfficial(
  "UK-RAF-III/UK-RAF-III-15",
  "Hilary St. George Saunders, Royal Air Force 1939–1945, vol. III: The Fight Is Won (London: HMSO, 1954), ch. XV: Arakan, Kohima, and Imphal",
);
const roskillAmerica = ukOfficial(
  "UK-RN-II/UK-RN-II-4",
  "S. W. Roskill, The War at Sea 1939–1945, vol. II: The Period of Balance (London: HMSO, 1956), ch. IV: The Battle of the Atlantic: The Campaign in American Waters",
);
const roskillEscorts = ukOfficial(
  "UK-RN-II/UK-RN-II-14",
  "S. W. Roskill, The War at Sea 1939–1945, vol. II: The Period of Balance (London: HMSO, 1956), ch. XIV: The Battle of the Atlantic: The Triumph of the Escorts",
);
const amh = (chapter: number, title: string): Source => ({
  title: `American Military History (Army Historical Series, Center of Military History), ch. ${chapter}: ${title}`,
  url: `https://www.ibiblio.org/hyperwar/AMH/AMH/AMH-${chapter}.html`,
  publisher: hyperwar,
});
const amhDefensive = amh(20, "World War II: The Defensive Phase");
const amhGermany = amh(22, "World War II: The War Against Germany and Italy");
const amhJapan = amh(23, "World War II: The War Against Japan");
const ussbs = (chapter: number, title: string): Source => ({
  title: `United States Strategic Bombing Survey (Pacific), The Campaigns of the Pacific War, ch. ${chapter}: ${title}`,
  url: `https://www.ibiblio.org/hyperwar/AAF/USSBS/PTO-Campaigns/USSBS-PTO-${chapter}.html`,
  publisher: hyperwar,
});
const ussbsPlanning = ussbs(1, "Japanese Naval Planning");
const ussbsPearl = ussbs(
  2,
  "The Japanese Attack on Pearl Harbor, Planning and Execution",
);
const ussbsSouth = ussbs(
  3,
  "The Japanese Invasion of the Philippines, the Dutch East Indies, and Southeast Asia",
);
const ussbsCoral = ussbs(4, "The Battle of the Coral Sea");
const ussbsMidway = ussbs(5, "The Battle of Midway");
const ussbsSolomons = ussbs(7, "The Solomons Campaign");
const ussbsIwo = ussbs(13, "The Iwo Jima Campaign");
const ziemkeBauer = (chapter: number, title: string): Source => ({
  title: `Earl F. Ziemke and Magna E. Bauer, Moscow to Stalingrad: Decision in the East (Washington: Center of Military History, 1987), ch. ${title}`,
  url: `https://www.ibiblio.org/hyperwar/USA/USA-EF-Decision/USA-EF-Decision-${chapter}.html`,
  publisher: hyperwar,
});
const zbBarbarossa = ziemkeBauer(2, "II: The Blitzkrieg");
const zbMoscow = ziemkeBauer(3, "III: To Moscow");
const zbCounter = ziemkeBauer(4, "IV: The Counteroffensive: First Phase");
const zbFinale = ziemkeBauer(23, "XXIII: Stalingrad, Finale");
const zbConclusion = ziemkeBauer(24, "XXIV: Conclusion");
const ziemke = (chapter: number, title: string): Source => ({
  title: `Earl F. Ziemke, Stalingrad to Berlin: The German Defeat in the East (Washington: Center of Military History, 1987), ch. ${title}`,
  url: `https://www.ibiblio.org/hyperwar/USA/USA-EF-Defeat/USA-EF-Defeat-${chapter}.html`,
  publisher: hyperwar,
});
const zZitadelle = ziemke(7, "VII: Operation ZITADELLE");
const zSummer = ziemke(8, "VIII: The First Soviet Summer Offensive");
const zCenter = ziemke(15, "XV: The Collapse of the Center");
const zBerlin = ziemke(21, "XXI: Berlin");
const zConclusion = ziemke(22, "XXII: Conclusion");
const archive = (id: string, title: string): Source => ({
  title,
  url: `https://archive.org/details/${id}`,
  publisher: "Internet Archive",
});
const pamPoland = archive(
  "PAM20-255",
  "Robert M. Kennedy, The German Campaign in Poland (1939) (Department of the Army Pamphlet 20-255, 1956)",
);
const westPoint = archive(
  "CampaignInPoland1939",
  "The Campaign in Poland, 1939 (West Point: Department of Military Art and Engineering, United States Military Academy, 1945)",
);
const pamRussia = archive(
  "PAM20-261A",
  "George E. Blau, The German Campaign in Russia: Planning and Operations (1940–1942) (Department of the Army Pamphlet 20-261a, 1955)",
);
const cmh = (id: string, title: string, author: string, year: number) =>
  archive(
    id,
    `${title}: The U.S. Army Campaigns of World War II — ${author} (Center of Military History, ${year})`,
  );
const cmhPapua = cmh("Papua", "Papua", "Center of Military History", 1992);
const cmhGuadalcanal = cmh(
  "Guadalcanal",
  "Guadalcanal",
  "Charles R. Anderson",
  1993,
);
const cmhEgypt = cmh("Egypt-Libya", "Egypt-Libya", "Clayton R. Newell", 1993);
const cmhIndiaBurma = cmh("IndiaBurma", "India-Burma", "David W. Hogan", 1992);
const cmhCentralBurma = cmh(
  "CentralBurma",
  "Central Burma",
  "George L. MacGarrigle",
  1996,
);
const kirbyJapan = (
  vol: number,
  title: string,
  year: number,
  chapters: string,
) =>
  archive(
    `war-against-japan-vol-${vol}`,
    `S. Woodburn Kirby, The War Against Japan, vol. ${["", "I", "II", "III", "IV", "V"][vol]}: ${title} (London: HMSO, ${year}), ${chapters} (History of the Second World War, United Kingdom Military Series)`,
  );
const kirbyDangerous = kirbyJapan(
  2,
  "India's Most Dangerous Hour",
  1958,
  "ch. IX–XII, XV, XIX–XX",
);
const kirbyDecisive = kirbyJapan(
  3,
  "The Decisive Battles",
  1961,
  "ch. X, XII and XXXII",
);
const kirbyReconquest = kirbyJapan(
  4,
  "The Reconquest of Burma",
  1965,
  "ch. XV, XXIII–XXXII",
);
const saundersRisingSun = ukOfficial(
  "UK-RAF-III/UK-RAF-III-16",
  "Hilary St. George Saunders, Royal Air Force 1939–1945, vol. III: The Fight Is Won (London: HMSO, 1954), ch. XVI: The Rising Sun Sets",
);
const playfairEastAfrica = ukOfficial(
  "UK-Med-I/UK-Med-I-21",
  "I. S. O. Playfair, The Mediterranean and Middle East, vol. I: The Early Successes against Italy (London: HMSO, 1954), ch. XXI: The Italians Lose the Initiative in East Africa",
);
const eastAfricaIndian: Source = {
  title:
    "East African Campaign, 1940–41, ch. III: The First Encounters (Official History of the Indian Armed Forces in the Second World War, general editor Bisheshwar Prasad, 1963)",
  url: "https://www.ibiblio.org/hyperwar/UN/India/EAfrica/EAfrica-3.html",
  publisher:
    "Combined Inter-Services Historical Section, India and Pakistan (HyperWar)",
};
const cmhNormandy = cmh(
  "NormandyCmh72-18",
  "Normandy",
  "William M. Hammond",
  1994,
);
const cmhNorthernFrance = cmh(
  "NorthernFrance",
  "Northern France",
  "David W. Hogan",
  1995,
);
const cmhRhineland = cmh("RhinelandCmh72-25", "Rhineland", "Ted Ballard", 1995);
const cmhArdennes = cmh(
  "Ardennes-Alsace",
  "Ardennes-Alsace",
  "Roger Cirillo",
  1995,
);
const cmhLeyte = cmh("Leyte", "Leyte", "Charles R. Anderson", 1994);
const cmhRyukyus = cmh("Ryukus", "Ryukyus", "Arnold G. Fisch", 2004);
const cmhWesternPacific = cmh(
  "WesternPacific",
  "Western Pacific",
  "Charles R. Anderson",
  1994,
);
const ushmmPoland: Source = {
  title:
    "Invasion of Poland, Fall 1939 (Holocaust Encyclopedia, United States Holocaust Memorial Museum)",
  url: "https://encyclopedia.ushmm.org/content/en/article/invasion-of-poland-fall-1939",
  publisher: "United States Holocaust Memorial Museum",
};
const rundstedt = ndb(
  "109048",
  "Rundstedt, Karl Rudolf Gerd von — Sönke Neitzel (Neue Deutsche Biographie 22, 2005)",
);
const manstein = ndb(
  "57890",
  "Manstein, Erich von Lewinski genannt von — Ernst Klink (Neue Deutsche Biographie 16, 1990)",
);
const guderian = ndb(
  "69951",
  "Guderian, Heinz Wilhelm — Thilo Vogelsang (Neue Deutsche Biographie 7, 1966)",
);
const raeder = ndb(
  "104204",
  "Raeder, Erich — Michael Salewski (Neue Deutsche Biographie 21, 2003)",
);
const paulus = ndb(
  "94261",
  "Paulus, Friedrich Wilhelm Ernst — Manfred Kehrig (Neue Deutsche Biographie 20, 2001)",
);
const rommel = ndb(
  "107896",
  "Rommel, Eugen Johannes Erwin — Sönke Neitzel (Neue Deutsche Biographie 22, 2005)",
);
const model = ndb(
  "63801",
  "Model, Walter — Dermot Bradley (Neue Deutsche Biographie 17, 1994)",
);

// Rome (batch K6).
const thayer = (path: string, title: string): Source => ({
  title,
  url: `https://penelope.uchicago.edu/Thayer/E/Roman/Texts/${path}%2A.html`,
  publisher: "LacusCurtius",
});
const eb1911 = (page: string, title: string): Source => ({
  title: `“${title}”, Encyclopædia Britannica, 11th ed. (1911)`,
  url: `https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/${page}`,
  publisher: "Wikisource",
});
const liviusRome = (path: string, title: string): Source => ({
  title,
  url: `https://www.livius.org/articles/${path}/`,
  publisher: livius,
});
const gutenberg = (id: number, title: string): Source => ({
  title,
  url: `https://www.gutenberg.org/ebooks/${id}`,
  publisher: "Project Gutenberg",
});
const polybius3 = thayer(
  "Polybius/3",
  "Polybius, Histories, Book 3 (Loeb translation)",
);
const polybius10 = thayer(
  "Polybius/10",
  "Polybius, Histories, Book 10 (Loeb translation)",
);
const polybius11 = thayer(
  "Polybius/11",
  "Polybius, Histories, Book 11 (Loeb translation)",
);
const livyWikisource = (book: number): Source => ({
  title: `Livy, History of Rome, Book ${book} (trans. Canon Roberts, 1905)`,
  url: `https://en.wikisource.org/wiki/From_the_Founding_of_the_City/Book_${book}`,
  publisher: "Wikisource",
});
const ebScipio = eb1911("Scipio", "Scipio");
const polybius14 = thayer(
  "Polybius/14",
  "Polybius, Histories, Book 14 (Loeb translation)",
);
const polybius15 = thayer(
  "Polybius/15",
  "Polybius, Histories, Book 15 (Loeb translation)",
);
const polybius18 = thayer(
  "Polybius/18",
  "Polybius, Histories, Book 18 (Loeb translation)",
);
const livy926 = gutenberg(
  10907,
  "Livy, The History of Rome, Books 9–26 (trans. Cyrus Edmonds)",
);
const livy2736 = gutenberg(
  12582,
  "Livy, The History of Rome, Books 27–36 (trans. Cyrus Edmonds)",
);
const livy3745 = gutenberg(
  44318,
  "Livy, The History of Rome, Books 37 to the End (trans. W. A. McDevitte)",
);
const ebPunic = eb1911("Punic_Wars", "Punic Wars");
const ebJulius = eb1911("Caesar,_Gaius_Julius", "Caesar, Gaius Julius");
const ebBoadicea = eb1911("Boadicea", "Boadicea");
const ebConstantine = eb1911("Constantine_(emperors)", "Constantine");
const ebGoths = eb1911("Goths", "Goths");
const ebAttila = eb1911("Attila", "Attila");
const plutarchFlamininus = thayer(
  "Plutarch/Lives/Flamininus",
  "Plutarch, Life of Flamininus (Loeb translation)",
);
const plutarchAemilius = thayer(
  "Plutarch/Lives/Aemilius",
  "Plutarch, Life of Aemilius Paulus (Loeb translation)",
);
const plutarchCrassus = thayer(
  "Plutarch/Lives/Crassus",
  "Plutarch, Life of Crassus (Loeb translation)",
);
const plutarchCaesar = thayer(
  "Plutarch/Lives/Caesar",
  "Plutarch, Life of Caesar (Loeb translation)",
);
const plutarchAntony = thayer(
  "Plutarch/Lives/Antony",
  "Plutarch, Life of Antony (Loeb translation)",
);
const dio40 = thayer(
  "Cassius_Dio/40",
  "Cassius Dio, Roman History, Book 40 (Loeb translation)",
);
const dio50 = thayer(
  "Cassius_Dio/50",
  "Cassius Dio, Roman History, Book 50 (Loeb translation)",
);
const dio51 = thayer(
  "Cassius_Dio/51",
  "Cassius Dio, Roman History, Book 51 (Loeb translation)",
);
const dio56 = thayer(
  "Cassius_Dio/56",
  "Cassius Dio, Roman History, Book 56 (Loeb translation)",
);
const dio62 = thayer(
  "Cassius_Dio/62",
  "Cassius Dio, Roman History, Book 62 (Loeb translation)",
);
const caesarGallic1 = thayer(
  "Caesar/Gallic_War/1A",
  "Caesar, The Gallic War 1.1–29 (Loeb translation)",
);
const caesarGallic2 = thayer(
  "Caesar/Gallic_War/2",
  "Caesar, The Gallic War, Book 2 (Loeb translation)",
);
const caesarGallic7 = thayer(
  "Caesar/Gallic_War/7A",
  "Caesar, The Gallic War, Book 7 (Loeb translation)",
);
const caesarCivil1 = thayer(
  "Caesar/Civil_Wars/1A",
  "Caesar, The Civil Wars, Book 1 (Loeb translation)",
);
const caesarCivil3 = thayer(
  "Caesar/Civil_Wars/3A",
  "Caesar, The Civil Wars, Book 3 (Loeb translation)",
);
const appianCivil2 = thayer(
  "Appian/Civil_Wars/2",
  "Appian, The Civil Wars, Book 2 (Loeb translation)",
);
const tacitusAnnals1 = thayer(
  "Tacitus/Annals/1D",
  "Tacitus, Annals 1.55–71 (Loeb translation)",
);
const tacitusAnnals14 = thayer(
  "Tacitus/Annals/14B",
  "Tacitus, Annals 14.29–39 (Loeb translation)",
);
const tacitusHistories5 = thayer(
  "Tacitus/Histories/5A",
  "Tacitus, Histories 5.1–13 (Loeb translation)",
);
const tacitusFragments = thayer(
  "Tacitus/Histories/Fragments",
  "Tacitus, Histories, fragments (Loeb translation)",
);
const ammianus31 = thayer(
  "Ammian/31",
  "Ammianus Marcellinus, Roman History, Book 31 (Loeb translation)",
);
const buryAttila = thayer(
  "secondary/BURLAT/9",
  "J. B. Bury, History of the Later Roman Empire (1923), ch. IX: The Empire of Attila",
);
const velleius: Source = {
  title:
    "Velleius Paterculus on the Battle in the Teutoburg Forest (2.117–120, trans. F. W. Shipley)",
  url: "https://www.livius.org/sources/content/paterculus-on-the-battle-in-the-teutoburg-forest/",
  publisher: livius,
};
const josephus = gutenberg(
  2850,
  "Flavius Josephus, The Wars of the Jews (trans. William Whiston)",
);
const lactantius: Source = {
  title:
    "Lactantius, Of the Manner in Which the Persecutors Died (trans. William Fletcher)",
  url: "https://www.newadvent.org/fathers/0705.htm",
  publisher: "New Advent",
};
const eusebiusLife: Source = {
  title: "Eusebius, Life of Constantine, Book 1 (trans. Ernest C. Richardson)",
  url: "https://www.newadvent.org/fathers/25021.htm",
  publisher: "New Advent",
};
const zosimus2: Source = {
  title: "Zosimus, New History, Book 2 (anonymous translation, London, 1814)",
  url: "https://www.tertullian.org/fathers/zosimus02_book2.htm",
  publisher: "The Tertullian Project",
};
const zosimus4: Source = {
  title: "Zosimus, New History, Book 4 (anonymous translation, London, 1814)",
  url: "https://www.tertullian.org/fathers/zosimus04_book4.htm",
  publisher: "The Tertullian Project",
};
const jordanes = gutenberg(
  14809,
  "Jordanes, The Origin and Deeds of the Goths (trans. Charles C. Mierow)",
);
const liviusMacedonia = liviusRome(
  "place/macedonia/macedonia-8",
  "Macedonia (8)",
);
const liviusCarrhae = liviusRome("battle/carrhae-53-bce", "Carrhae (53 BCE)");
const liviusSabis = liviusRome("battle/sabis-57-bce", "Sabis (57 BCE)");
const liviusActium = liviusRome("battle/actium-31-bce", "Actium (31 BCE)");
const liviusTeutoburg = liviusRome(
  "battle/teutoburg-forest-9-ce/teutoburg-forest-5",
  "Teutoburg Forest (5)",
);
const liviusKalkriese = liviusRome(
  "battle/teutoburg-forest-9-ce/kalkriese",
  "Kalkriese",
);
const liviusJewishWar = liviusRome(
  "concept/roman-jewish-wars/roman-jewish-wars-3",
  "Jewish War (66–70)",
);
const liviusJerusalem = liviusRome(
  "concept/roman-jewish-wars/roman-jewish-wars-4",
  "Titus’ Siege of Jerusalem",
);
const liviusJewishChronology = liviusRome(
  "concept/roman-jewish-wars/roman-jewish-wars-5",
  "Chronology of the Jewish War, 66–70",
);
const liviusAdrianople = liviusRome("battle/adrianople", "Adrianople (378 CE)");

// Short contexts for the one-engagement campaigns (batch K7).
const site =
  (publisher: string) =>
  (url: string, title: string): Source => ({
    title,
    url,
    publisher,
  });
const britannica = (path: string, title: string): Source => ({
  title: `${title} (Encyclopaedia Britannica)`,
  url: `https://www.britannica.com/${path}`,
  publisher: "Encyclopaedia Britannica",
});
const wikisourceZh = site("Wikisource (Chinese)");
const fordham = site("Internet History Sourcebooks (Fordham University)");
const deRe = site("De Re Militari");
const worldHistory = site("World History Encyclopedia");
const ebsco = site("EBSCO Research Starters");
const nps = site("U.S. National Park Service");
const battlefields = site("American Battlefield Trust");
const stateDept = site("U.S. Department of State, Office of the Historian");
const herodotus = gutenberg(
  2456,
  "Herodotus, The History of Herodotus, vol. 2 (trans. G. C. Macaulay)",
);
const ebMarathon = eb1911("Marathon", "Marathon");
const ebAgincourt = eb1911("Agincourt", "Agincourt");
const ebBreitenfeld = eb1911("Breitenfeld", "Breitenfeld");
const ebThirtyYears = eb1911("Thirty_Years%27_War", "Thirty Years’ War");
const ebBlenheim = eb1911("Blenheim", "Blenheim");
const ebCrusades = eb1911("Crusades", "Crusades");
const redCliffsWh = worldHistory(
  "https://www.worldhistory.org/Battle_of_Red_Cliffs/",
  "Battle of Red Cliffs — Joshua J. Mark",
);
const sanguozhi1 = wikisourceZh(
  "https://zh.wikisource.org/wiki/%E4%B8%89%E5%9C%8B%E5%BF%97/%E5%8D%B701",
  "Chen Shou, Records of the Three Kingdoms (Sanguozhi) 1, Annals of Emperor Wu, in Chinese",
);
const sanguozhi54 = wikisourceZh(
  "https://zh.wikisource.org/wiki/%E4%B8%89%E5%9C%8B%E5%BF%97/%E5%8D%B754",
  "Chen Shou, Records of the Three Kingdoms (Sanguozhi) 54, Biography of Zhou Yu, in Chinese",
);
const procopius = gutenberg(
  16764,
  "Procopius, History of the Wars, Books I and II (trans. H. B. Dewing)",
);
const baladhuri = fordham(
  "https://sourcebooks.web.fordham.edu/source/yarmuk.asp",
  "Al-Baladhuri: The Battle of the Yarmuk (636) and After",
);
const yarmoukWh = worldHistory(
  "https://www.worldhistory.org/article/1563/battle-of-yarmouk/",
  "Battle of Yarmouk — Syed Muhammad Khan",
);
const englishHeritage: Source = {
  title: "History of Battle Abbey and Battlefield",
  url: "https://www.english-heritage.org.uk/visit/places/1066-battle-of-hastings-abbey-and-battlefield/history-and-stories/history/",
  publisher: "English Heritage",
};
const bayeuxMuseum: Source = {
  title: "What is the Bayeux Tapestry about? The story of the Tapestry",
  url: "https://www.bayeuxmuseum.com/en/the-bayeux-tapestry/discover-the-bayeux-tapestry/what-is-the-bayeux-tapestry-about/",
  publisher: "Bayeux Museum",
};
const malmesbury = fordham(
  "https://sourcebooks.fordham.edu/source/1066malmesbury.asp",
  "William of Malmesbury: The Battle of Hastings, 1066",
);
// Antiquity and the early Middle Ages (batch K8).
const pausaniasMarathon: Source = {
  title: "Pausanias, Description of Greece 1.32.3–7 (trans. W. H. S. Jones)",
  url: "https://www.perseus.tufts.edu/hopper/text?doc=Perseus:text:1999.01.0160:book=1:chapter=32",
  publisher: "Perseus Digital Library, Tufts University",
};
const iranicaDatis: Source = {
  title: "Datis — Rüdiger Schmitt (1994)",
  url: "https://www.iranicaonline.org/articles/datis/",
  publisher: "Encyclopaedia Iranica",
};
const suShiRedCliff: Source = {
  title: "Excerpts from The Red Cliff, Part I, by Su Shi",
  url: "https://afe.easia.columbia.edu/ps/china/sushi_redcliff.pdf",
  publisher: "Asia for Educators, Columbia University",
};
const zachariah = archive(
  "syriacchroniclek00zachuoft",
  "The Syriac Chronicle known as that of Zachariah of Mitylene, trans. F. J. Hamilton and E. W. Brooks (London: Methuen, 1899)",
);
const belisariusBr = britannica(
  "biography/Belisarius",
  "Belisarius — John Walton Barker",
);
const iranicaByzantine: Source = {
  title: "Byzantine-Iranian relations — A. Shapur Shahbazi (1990)",
  url: "https://www.iranicaonline.org/articles/byzantine-iranian-relations/",
  publisher: "Encyclopaedia Iranica",
};
const yarmukJudaica: Source = {
  title:
    "Yarmuk — Michael Avi-Yonah, Abraham J. Brawer and Shaked Gilboa (Encyclopaedia Judaica, 2nd ed.)",
  url: "https://www.encyclopedia.com/religion/encyclopedias-almanacs-transcripts-and-maps/yarmuk",
  publisher: "Encyclopedia.com",
};
const yarmoukBr = britannica(
  "topic/Battle-of-Yarmouk-636",
  "Battle of Yarmouk — Tony Bunting",
);
const angloSaxonChronicle = archive(
  "anglosaxonchron02thor",
  "The Anglo-Saxon Chronicle, ed. and trans. Benjamin Thorpe, vol. 2, Translation (London: Longman, 1861)",
);
const hattinFordham = fordham(
  "https://sourcebooks.web.fordham.edu/source/1187hattin.asp",
  "De Expugnatione Terrae Sanctae per Saladinum: The Battle of Hattin, 1187",
);
const hattinDeRe = deRe(
  "https://www.deremilitari.org/RESOURCES/SOURCES/ctit2.htm",
  "The Battle of Hattin (1187): three accounts (trans. Peter W. Edbury)",
);
const arsufEbsco = ebsco(
  "https://www.ebsco.com/research-starters/military-history-and-science/battle-arsuf",
  "Battle of Arsuf",
);
const yuanshi119 = wikisourceZh(
  "https://zh.wikisource.org/wiki/%E5%85%83%E5%8F%B2/%E5%8D%B7119",
  "Yuan Shi 119, biography of Muqali, in Chinese",
);
const jinshi93 = wikisourceZh(
  "https://zh.wikisource.org/wiki/%E9%87%91%E5%8F%B2/%E5%8D%B793",
  "Jin Shi 93, biographies including Wanyan Chengyu, in Chinese",
);
const sinor = deRe(
  "https://deremilitari.org/2014/07/the-mongols-in-the-west/",
  "Denis Sinor, The Mongols in the West",
);
const powLaszlovszky: Source = {
  title:
    "Stephen Pow and József Laszlovszky, “Finding Batu’s Hill at Muhi” (Hungarian Historical Review)",
  url: "https://hunghist.org/83-articles/564-2019-2-laszlovszky",
  publisher: "Hungarian Historical Review",
};
const rashid = deRe(
  "https://deremilitari.org/2013/03/jumiut-tawarikh-the-battle-of-ayn-jalut-september-8-1260/",
  "Rashid al-Din, Jamiʿ al-Tawarikh: the battle of ʿAyn Jalut (trans. W. M. Thackston)",
);
// The Crusades and the Mongols (batch K9).
const ibnShaddad = archive(
  "libraryofpalesti13paleuoft",
  "Bahāʾ al-Dīn Ibn Shaddād, The Life of Saladin, trans. C. W. Wilson and C. R. Conder (London: Palestine Pilgrims’ Text Society, 1897)",
);
const jerusalem1187 = fordham(
  "https://sourcebooks.web.fordham.edu/med/salahdin.asp",
  "Hadia Dajani-Shakeel, Some Medieval Accounts of Salah al-Din’s Recovery of Jerusalem (Al-Quds)",
);
const omanArtOfWar = archive(
  "historyofartofwa0001char",
  "Charles Oman, A History of the Art of War in the Middle Ages, 2nd ed., vol. 1 (London: Methuen, 1924)",
);
const itinerary = archive(
  "chroniclesofcrus00join",
  "Itinerary of Richard I, attributed to Geoffrey de Vinsauf, in Chronicles of the Crusades (London: Bohn, 1848)",
);
const secretHistory = archive(
  "the-secret-history-of-the-mongols-a-mongolian-epic-chronicle-of",
  "The Secret History of the Mongols, trans. Igor de Rachewiltz, shorter version ed. John C. Street (2015)",
);
const genghisBr = britannica(
  "biography/Genghis-Khan/Rise-to-power",
  "Genghis Khan: Rise to power — Charles R. Bawden",
);
const rogerius = archive(
  "ChronicaMinora",
  "Master Roger, Carmen miserabile, in Chronica minora, ed. M. Florianus, Historiae Hungaricae fontes domestici 4 (Budapest, 1885), in Latin",
);
const yuanshi121 = wikisourceZh(
  "https://zh.wikisource.org/wiki/%E5%85%83%E5%8F%B2/%E5%8D%B7121",
  "Yuan Shi 121, biography of Subutai, in Chinese",
);
const belaBr = britannica("biography/Bela-IV", "Béla IV");
const maqrizi = archive(
  "bub_gb_y1QoAAAAYAAJ",
  "al-Maqrizi, Histoire des sultans mamlouks de l’Égypte, trans. Étienne Quatremère, vol. 1 (Paris: Oriental Translation Fund, 1837), in French",
);
const aynJalutBr = britannica(
  "event/Battle-of-Ayn-Jalut",
  "Battle of ʿAyn Jālūt — Charles Phillips",
);
const baybarsBr = britannica(
  "biography/Baybars-I",
  "Baybars I — Hassanein Muhammad Rabie",
);
const southampton: Source = {
  title: "The truth about Agincourt (University of Southampton)",
  url: "https://www.southampton.ac.uk/news/2016/05/the-truth-about-agincourt.page",
  publisher: "University of Southampton",
};
const monstrelet: Source = {
  title:
    "The Chronicles of Enguerrand de Monstrelet, vol. 4 (trans. Thomas Johnes)",
  url: "https://www.gutenberg.org/cache/epub/52889/pg52889-images.html",
  publisher: "Project Gutenberg",
};
// 1415–1600 (batch K10).
const southamptonSoldier: Source = {
  title:
    "The soldier in later medieval England and the battle of Agincourt (University of Southampton)",
  url: "https://www.southampton.ac.uk/humanities/research/impact/the_soldier_in_later_medieval_england_and_the_battle_of_agincourt.page",
  publisher: "University of Southampton",
};
const pears = archive(
  "destructionofgr00pearuoft",
  "Edwin Pears, The Destruction of the Greek Empire and the Story of the Capture of Constantinople by the Turks (London: Longmans, Green, 1903)",
);
const fhwHistorians: Source = {
  title: "Historiographical texts of the 15th century",
  url: "https://fhw.gr/chronos/10/en/pl/pn/pnc2b.html",
  publisher: "Foundation of the Hellenic World",
};
const baburnama = gutenberg(
  44608,
  "The Bābur-nāma in English (Memoirs of Bābur), trans. Annette Susannah Beveridge (1922)",
);
const rushbrookWilliams = archive(
  "dli.bengal.10689.19774",
  "L. F. Rushbrook Williams, An Empire Builder of the Sixteenth Century (London: Longmans, Green, 1918)",
);
const iranicaBabor: Source = {
  title: "Bābor, Ẓahīr-al-Dīn Moḥammad — Fritz Lehmann (1988)",
  url: "https://www.iranicaonline.org/articles/babor-zahir-al-din/",
  publisher: "Encyclopaedia Iranica",
};
const shinchoKoki: Source = {
  title: "Ōta Gyūichi, Shinchō kōki (信長公記), book 8, in Japanese",
  url: "https://ja.wikisource.org/wiki/%E4%BF%A1%E9%95%B7%E5%85%AC%E8%A8%98",
  publisher: "Wikisource (Japanese)",
};
const koyoGunkan52: Source = {
  title: "Kōyō gunkan (甲陽軍鑑), chapter 52, in Japanese",
  url: "https://ja.wikisource.org/wiki/%E7%94%B2%E9%99%BD%E8%BB%8D%E9%91%91/%E5%93%81%E7%AC%AC%E4%BA%94%E5%8D%81%E4%BA%8C",
  publisher: "Wikisource (Japanese)",
};
const nagashinoMonogatari: Source = {
  title:
    "Nagashino kassen monogatari (長篠合戦物語), memorandum of Obata Kagenori, in Japanese",
  url: "https://ja.wikisource.org/wiki/%E9%95%B7%E7%AF%A0%E5%90%88%E6%88%A6%E7%89%A9%E8%AA%9E",
  publisher: "Wikisource (Japanese)",
};
const shitaraStockade: Source = {
  title:
    "設楽原の馬防柵と河岸段丘 (The Shitaragahara stockade and river terraces), in Japanese",
  url: "https://www.pref.aichi.jp/shinshiroshitara/nature/geo/data/1-10_landform.html",
  publisher: "Aichi Prefecture",
};
const murdochJapan = archive(
  "historyofjapan02murd",
  "James Murdoch with Isoh Yamagata, A History of Japan during the Century of Early Foreign Intercourse (1542–1651) (Kobe: Chronicle, 1903)",
);
const constantinopleBr = britannica(
  "event/Fall-of-Constantinople-1453",
  "Fall of Constantinople — Myles Hudson",
);
const kritovoulos = deRe(
  "https://deremilitari.org/2016/08/the-siege-of-constantinople-in-1453-according-to-kritovoulos/",
  "The Siege of Constantinople in 1453, according to Kritovoulos",
);
const barbaro = deRe(
  "https://deremilitari.org/2016/08/the-siege-of-constantinople-in-1453-according-to-nicolo-barbaro/",
  "The Siege of Constantinople in 1453, according to Nicolo Barbaro",
);
const panipatBr = britannica(
  "event/First-Battle-of-Panipat-1526",
  "First Battle of Panipat — Tamanna Nangia",
);
const nagashinoBr = britannica(
  "event/Battle-of-Nagashino",
  "Battle of Nagashino — Stephen Turnbull",
);
const nagashinoScreen: Source = {
  title:
    "戦国時代屈指の戦いを描いた「長篠合戦図屏風」 (The Nagashino battle screen), in Japanese",
  url: "https://www.nippon.com/ja/articles/-/3243",
  publisher: "nippon.com",
};
const yiBr = britannica("biography/Yi-Sun-shin", "Yi Sun-shin");
const hansanEk: Source = {
  title: "한산도대첩 (The great victory at Hansan Island), in Korean",
  url: "https://encykorea.aks.ac.kr/Article/E0061676",
  publisher: "Encyclopedia of Korean Culture",
};
// Yi Sun-sin's reports and diary in the 1795 Complete Works, and the Annals
// of King Seonjo, in the Korean Classics Database (Yi volume, Phase S).
const itkc =
  "Korean Classics Database (Institute for the Translation of Korean Classics)";
const itkcSource =
  (item: "MO" | "JT", prefix: string) =>
  (id: string, title: string): Source => ({
    title,
    url: `https://db.itkc.or.kr/dir/item?itemId=${item}#/dir/node?dataId=${prefix}${id}`,
    publisher: itkc,
  });
const yiWorks = itkcSource("MO", "ITKC_MO_0232A_");
const seonjoAnnals = itkcSource("JT", "ITKC_JT_");
const yiReportAid = yiWorks(
  "0050_010_0050",
  "Yi Sun-sin, report on going to the aid of Gyeongsang (1592), in Yi chungmugong jeonseo, vol. 2, in Classical Chinese",
);
const yiReportSecondSortie = yiWorks(
  "0050_010_0080",
  "Yi Sun-sin, report on the second sortie, from Sacheon to Yulpo (1592), in Yi chungmugong jeonseo, vol. 2, in Classical Chinese",
);
const yiReportBusan = yiWorks(
  "0050_010_0110",
  "Yi Sun-sin, report on the attack on Busan (1592), in Yi chungmugong jeonseo, vol. 2, in Classical Chinese",
);
const yiDiary1597Ninth = yiWorks(
  "0110_010_0060",
  "Yi Sun-sin, war diary, 9th month of 1597, in Yi chungmugong jeonseo, vol. 8, in Classical Chinese",
);
const yiDiary1598Eleventh = yiWorks(
  "0110_010_0130",
  "Yi Sun-sin, war diary, 11th month of 1598, in Yi chungmugong jeonseo, vol. 8, in Classical Chinese",
);
const annals1592Okpo: Source = {
  title:
    "Seonjo sujeong sillok (revised Annals of King Seonjo), 25th year, 5th month, 1st day: Yi Sun-sin defeats the Japanese off Geoje, in Korean translation",
  url: "https://sillok.history.go.kr/id/knb_12505001_020",
  publisher:
    "Veritable Records of the Joseon Dynasty, National Institute of Korean History",
};
const annals1592JointReport = seonjoAnnals(
  "N1_A25_06A_01A_00030",
  "Seonjo sujeong sillok, 25th year, 6th month, 1st day [3]: Won Gyun proposes a joint report, in Korean translation",
);
const annals1592Busan = seonjoAnnals(
  "N1_A25_08A_01A_00020",
  "Seonjo sujeong sillok, 25th year, 8th month, 1st day [2]: the attack on Busan, in Korean translation",
);
const annals1597Charges = seonjoAnnals(
  "N0_A30_03A_13A_00020",
  "Seonjo sillok (Annals of King Seonjo), 30th year, 3rd month, 13th day [2]: Yi Sun-sin’s punishment, in Korean translation",
);
const annals1597Defeat = seonjoAnnals(
  "N0_A30_07A_22A_00030",
  "Seonjo sillok, 30th year, 7th month, 22nd day [3]: the court discusses the fleet’s defeat, in Korean translation",
);
const annals1597Dispatch = seonjoAnnals(
  "N0_A30_11A_10A_00050",
  "Seonjo sillok, 30th year, 11th month, 10th day [5]: dispatch to the Ming commander’s headquarters, in Korean translation",
);
const annals1598Noryang = seonjoAnnals(
  "N0_A31_11A_27A_00050",
  "Seonjo sillok, 31st year, 11th month, 27th day [5]: Yi Deok-hyeong’s report on the navy, with the historians’ comment, in Korean translation",
);
const yiEk: Source = {
  title: "이순신 (Yi Sun-sin), by Lee Jang-hee, in Korean",
  url: "https://encykorea.aks.ac.kr/Article/E0044900",
  publisher: "Encyclopedia of Korean Culture",
};
const mingShiChenLin: Source = {
  title:
    "Ming shi, vol. 247, biographies of Chen Lin and Deng Zilong, in Classical Chinese",
  url: `https://zh.wikisource.org/wiki/${encodeURI("明史/卷247")}`,
  publisher: "Wikisource (Chinese)",
};
const sekigaharaBr = britannica(
  "event/Battle-of-Sekigahara",
  "Battle of Sekigahara — Myles Hudson",
);
const sekigaharaOsprey: Source = {
  title: "The battle of Sekigahara – what went right?",
  url: "https://www.ospreypublishing.com/uk/osprey-blog/2019/the-battle-of-sekigahara-what-went-right",
  publisher: "Osprey Publishing",
};
const sekigaharaNps = nps(
  "https://www.nps.gov/gett/learn/historyculture/sekigahara-campaign.htm",
  "Sekigahara Campaign",
);
const sekigaharaBattleNps = nps(
  "https://www.nps.gov/gett/learn/historyculture/battle-of-sekigahara.htm",
  "Battle of Sekigahara",
);
const breitenfeldHw: Source = {
  title: "Battle of Breitenfeld, 17 September 1631",
  url: "https://www.historyofwar.org/articles/battles_breitenfeld.html",
  publisher: "History of War",
};
// 1631–1757 (batch K11).
const dodgeGustavus = archive(
  "gustavusadolphu00dodggoog",
  "Theodore Ayrault Dodge, Gustavus Adolphus (Boston and New York: Houghton, Mifflin, 1895)",
);
const gustavusBr = britannica(
  "biography/Gustav-II-Adolf",
  "Gustavus Adolphus — Michael Roberts",
);
const crisis1629Br = britannica(
  "topic/history-of-Europe/The-crisis-of-the-war-1629-35",
  "History of Europe: The crisis of the war, 1629–35",
);
const sarkarShivaji = archive(
  "in.ernet.dli.2015.52382",
  "Jadunath Sarkar, Shivaji and His Times, 3rd ed.",
);
const grantDuff1 = archive(
  "in.ernet.dli.2015.62851",
  "James Grant Duff, A History of the Mahrattas, vol. 1 (London, 1826)",
);
const coxeMarlborough = archive(
  "memoirsofdukeofm01coxeiala",
  "William Coxe, Memoirs of the Duke of Marlborough, with his Original Correspondence, vol. 1 (London: H. G. Bohn, 1847)",
);
const maxEmanuelNdb = ndb(
  "59368",
  "Maximilian II. Emanuel — Ludwig Hüttl (Neue Deutsche Biographie 16, 1990)",
);
const bavariaHdbg: Source = {
  title: "The Electorate of Bavaria (1623–1806)",
  url: "https://hdbg.de/geschichte-bayerns/en-02-die-geschichte-04.php",
  publisher: "Haus der Bayerischen Geschichte",
};
const fraserNadir = archive(
  "b30502214",
  "James Fraser, The History of Nadir Shah, formerly called Thamas Kuli Khan, 2nd ed. (London: A. Millar, 1742)",
);
const iranicaNader: Source = {
  title: "Nāder Shah — Ernest Tucker (2006)",
  url: "https://www.iranicaonline.org/articles/nader-shah/",
  publisher: "Encyclopaedia Iranica",
};
const frederickSevenYears = archive(
  "bim_eighteenth-century_histoire-de-la-guerre-d_frederick-ii-king-of-p_1789_2",
  "Frederick II, The History of the Seven Years War, trans. Thomas Holcroft, in Posthumous Works of Frederic II, vol. 2 (London: G. G. J. and J. Robinson, 1789)",
);
const leuthenEbsco = ebsco(
  "https://www.ebsco.com/research-starters/military-history-and-science/battle-leuthen",
  "Battle of Leuthen — Hermann H. Beck (2019)",
);
const shivajiBr = britannica(
  "biography/Shivaji",
  "Shivaji — Ranjit Ramchandra Desai",
);
const sabhasad: Source = {
  title:
    "Krishnaji Anant Sabhasad, Sabhasad Bakhar, in Siva Chhatrapati (trans. Surendranath Sen)",
  url: "https://archive.org/details/sivachhatrapatib00sensuoft",
  publisher: "Internet Archive",
};
const blenheimNam: Source = {
  title: "The Battle of Blenheim, 13 August 1704",
  url: "https://www.nam.ac.uk/explore/battle-blenheim-13-august-1704",
  publisher: "National Army Museum",
};
const karnalBr = britannica(
  "event/Battle-of-Karnal",
  "Battle of Karnal — Jacob F. Field",
);
const sarkarNadir: Source = {
  title: "Jadunath Sarkar, Nadir Shah in India (1925; 1973 reprint)",
  url: "https://archive.org/details/in.ernet.dli.2015.107791",
  publisher: "Internet Archive",
};
const sevenYearsBr = britannica(
  "event/Seven-Years-War/The-course-of-the-Seven-Years-War",
  "Seven Years’ War: The course of the Seven Years’ War",
);
const karlLothringen = ndb(
  "70325",
  "Karl (Karl Alexander), Prinz von Lothringen (Deutsche Biographie)",
);
// 1777–1896 (batch K12).
const saratogaHandbook: Source = {
  title:
    "Saratoga National Historical Park (NPS Historical Handbook No. 4, 1950, revised 1959)",
  url: "https://www.npshistory.com/handbooks/historical/4/hh4toc.htm",
  publisher: "NPS History",
};
const burgoyneState = archive(
  "stateofexpeditio00burg",
  "John Burgoyne, A State of the Expedition from Canada, as Laid before the House of Commons (London, 1780)",
);
const riedeselMemoirs = archive(
  "memoirslettersjo01eelkuoft",
  "Max von Eelking, Memoirs, and Letters and Journals, of Major General Riedesel during his Residence in America, trans. William L. Stone, vol. 1 (Albany: J. Munsell, 1868)",
);
const petrushevsky = archive(
  "generalisimusknjazsuvorovt182",
  "A. F. Petrushevsky, Generalissimus knyaz Suvorov (Генералиссимус князь Суворов), vol. 1 (St Petersburg, 1884), in Russian",
);
const gurwood2 = archive(
  "in.ernet.dli.2015.76894",
  "The Dispatches of Field Marshal the Duke of Wellington, comp. John Gurwood, new ed., vol. II (London: John Murray, 1837)",
);
const grantDuff3 = archive(
  "historyofthemahr030602mbp",
  "James Grant Duff, A History of the Mahrattas, vol. III (1826; Calcutta: R. Cambray, 1918)",
);
const stanhopeConversations = archive(
  "notesofconversat00stanuoft",
  "Philip Henry Stanhope, Notes of Conversations with the Duke of Wellington, 1831–1851 (London: John Murray, 1888)",
);
const moltke1870 = gutenberg(
  36209,
  "Helmuth von Moltke, The Franco-German War of 1870–71, translation revised by Archibald Forbes (1893)",
);
const wimpffenSedan = archive(
  "sedan00wimp",
  "Emmanuel-Félix de Wimpffen, Sedan (Paris: Librairie internationale, 1871), in French",
);
const ducrotSedan = archive(
  "lajournedesedan00ducrgoog",
  "Auguste Ducrot, La journée de Sedan (Paris: Dentu, 1871), in French",
);
const wyldeAbyssinia = archive(
  "modernabyssinia00wyldgoog",
  "Augustus B. Wylde, Modern Abyssinia (London: Methuen, 1901)",
);
const adwaLoc: Source = {
  title:
    "Emperor Menelik II of Ethiopia and the Battle of Adwa: A Pictorial History — Fentahun Tiruneh (2020)",
  url: "https://blogs.loc.gov/international-collections/2020/03/emperor-menelik-ii-of-ethiopia-and-the-battle-of-adwa-a-pictorial-history/",
  publisher: "Library of Congress",
};
const adowaEbsco = ebsco(
  "https://www.ebsco.com/research-starters/military-history-and-science/battle-adowa",
  "Battle of Adowa — Shumet Sishagne (2019)",
);
const saratogaAbt = battlefields(
  "https://www.battlefields.org/learn/articles/saratoga-campaign",
  "The Saratoga Campaign",
);
const frenchAlliance = stateDept(
  "https://history.state.gov/milestones/1776-1783/french-alliance",
  "French Alliance, French Assistance, and European Diplomacy during the American Revolution",
);
const coburg = ndb(
  "17465",
  "Friedrich Josias, Prinz von Sachsen-Coburg-Saalfeld (Deutsche Biographie)",
);
const yusufPasa: Source = {
  title: "Yûsuf Paşa, Koca (TDV İslâm Ansiklopedisi), in Turkish",
  url: "https://islamansiklopedisi.org.tr/yusuf-pasa-koca",
  publisher: "TDV İslâm Ansiklopedisi",
};
const vicksburgNps = nps(
  "https://www.nps.gov/vick/learn/historyculture/vicksburgsiege.htm",
  "Vicksburg Siege",
);
const mississippiCivilWar: Source = {
  title: "Civil War — Michael B. Ballard (Mississippi Encyclopedia)",
  url: "https://mississippiencyclopedia.org/overviews/civil-war/",
  publisher: "Mississippi Encyclopedia",
};
const gettysburgNps = nps(
  "https://www.nps.gov/gett/learn/historyculture/gettysburg-overview.htm",
  "Gettysburg Overview",
);
const leeReport: Source = {
  title: "Robert E. Lee’s Report of the Gettysburg Campaign, January 20, 1864",
  url: "https://explorepahistory.com/odocument.php?docId=1-4-F4",
  publisher: "ExplorePAhistory.com",
};
const civilWar1911: Source = {
  title: "“American Civil War”, Encyclopædia Britannica, 11th ed. (1911)",
  url: "https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/American_Civil_War",
  publisher: "Wikisource",
};
const wilderness1911: Source = {
  title: "“Wilderness”, Encyclopædia Britannica, 11th ed. (1911)",
  url: "https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Wilderness",
  publisher: "Wikisource",
};
const petersburg1911: Source = {
  title: "“Petersburg”, Encyclopædia Britannica, 11th ed. (1911)",
  url: "https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Petersburg",
  publisher: "Wikisource",
};
// The Civil War, 1862–1863 (batch K13).
const grantMemoirs = (chapters: string): Source => ({
  title: `Personal Memoirs of U. S. Grant, ${chapters}`,
  url: "https://en.wikisource.org/wiki/Personal_Memoirs_of_U._S._Grant",
  publisher: "Wikisource",
});
const fortDonelsonTennessee: Source = {
  title: "Fort Donelson — B. Franklin Cooling (Tennessee Encyclopedia)",
  url: "https://tennesseeencyclopedia.net/entries/fort-donelson/",
  publisher: "Tennessee Encyclopedia",
};
const davisRiseFall = gutenberg(
  42315,
  "Jefferson Davis, The Rise and Fall of the Confederate Government, vol. 2 (1881)",
);
const championHill: Source = {
  title: "Battle of Champion Hill — Ben Wynne (Mississippi Encyclopedia)",
  url: "https://mississippiencyclopedia.org/entries/battle-of-champions-hill/",
  publisher: "Mississippi Encyclopedia",
};
const hendersonJackson2 = archive(
  "stonewalljackso02hend",
  "G. F. R. Henderson, Stonewall Jackson and the American Civil War, vol. 2 (London: Longmans, Green, 1898)",
);
const longstreetMemoirs = archive(
  "frommanassastoap00long",
  "James Longstreet, From Manassas to Appomattox: Memoirs of the Civil War in America (Philadelphia: J. B. Lippincott, 1896)",
);
const hooker1911 = eb1911("Hooker,_Joseph", "Hooker, Joseph");
const gettysburgHandbook: Source = {
  title:
    "Gettysburg National Military Park (NPS Historical Handbook No. 9, Frederick Tilberg)",
  url: "https://npshistory.com/handbooks/historical/9/index.htm",
  publisher: "NPS History",
};
const meadeLetters = archive(
  "lifeandlettersg01meadgoog",
  "George Meade, The Life and Letters of George Gordon Meade, ed. George Gordon Meade, vol. 2 (New York: Charles Scribner’s Sons, 1913)",
);
const leeToDavis = battlefields(
  "https://www.battlefields.org/learn/primary-sources/letter-gen-robert-e-lee-confederate-president-jefferson-davis",
  "Letter from Gen. Robert E. Lee to Confederate President Jefferson Davis, 8 July 1863",
);
// The Civil War, 1864–1865 (batch K14).
const wildernessMertz: Source = {
  title: "Wilderness, Battle of the — Greg Mertz (Encyclopedia Virginia)",
  url: "https://encyclopediavirginia.org/entries/wilderness-battle-of-the/",
  publisher: "Encyclopedia Virginia",
};
const spotsylvaniaMertz: Source = {
  title:
    "Spotsylvania Court House, Battle of — Greg Mertz (Encyclopedia Virginia)",
  url: "https://encyclopediavirginia.org/entries/spotsylvania-court-house-battle-of/",
  publisher: "Encyclopedia Virginia",
};
const meadeRafuse: Source = {
  title:
    "George Gordon Meade (1815–1872) — Ethan S. Rafuse (Encyclopedia Virginia)",
  url: "https://encyclopediavirginia.org/entries/meade-george-gordon-1815-1872/",
  publisher: "Encyclopedia Virginia",
};
const shermanMemoirs = gutenberg(4361, "Memoirs of General William T. Sherman");
const johnstonNarrative = archive(
  "narrativeofmilit00john",
  "Joseph E. Johnston, Narrative of Military Operations, Directed, during the Late War between the States (New York: Appleton, 1874)",
);
const hoodAdvance = archive(
  "01090379.3186.emory.edu",
  "John B. Hood, Advance and Retreat: Personal Experiences (New Orleans: Hood Orphan Memorial Fund, 1880)",
);
const shilohTennessee: Source = {
  title: "Shiloh, Battle of — James L. McDonough (Tennessee Encyclopedia)",
  url: "https://tennesseeencyclopedia.net/entries/battle-of-shiloh/",
  publisher: "Tennessee Encyclopedia",
};
const jacksonVirginia: Source = {
  title:
    "Thomas J. “Stonewall” Jackson (1824–1863) — William Garrett Piston (Encyclopedia Virginia)",
  url: "https://encyclopediavirginia.org/entries/jackson-thomas-j-stonewall-1824-1863/",
  publisher: "Encyclopedia Virginia",
};
const leeVirginia: Source = {
  title:
    "Robert E. Lee (1807–1870) — Elizabeth Brown Pryor (Encyclopedia Virginia)",
  url: "https://encyclopediavirginia.org/entries/lee-robert-e-1807-1870/",
  publisher: "Encyclopedia Virginia",
};
const petersburgVirginia: Source = {
  title: "Petersburg Campaign — A. Wilson Greene (Encyclopedia Virginia)",
  url: "https://encyclopediavirginia.org/entries/petersburg-campaign/",
  publisher: "Encyclopedia Virginia",
};
const atlantaAbt = battlefields(
  "https://www.battlefields.org/learn/articles/atlanta-campaign",
  "The Atlanta Campaign",
);
const sedanBr = britannica(
  "event/Battle-of-Sedan",
  "Battle of Sedan — John Swift",
);
const sedanNapoleon: Source = {
  title: "The Battle of Sedan",
  url: "https://www.napoleon.org/en/history-of-the-two-empires/articles/the-battle-of-sedan/",
  publisher: "Fondation Napoléon",
};
const adwaBr = britannica("event/Battle-of-Adwa", "Battle of Adwa");
const baratieri: Source = {
  title: "Baratieri, Oreste (Dizionario Biografico degli Italiani), in Italian",
  url: "https://www.treccani.it/enciclopedia/oreste-baratieri_(Dizionario-Biografico)/",
  publisher: "Treccani",
};
// The twentieth century (batch K15).
const semenoffTsushima = archive(
  "battleoftsushima027406mbp",
  "Vladimir Semenoff, The Battle of Tsu-shima between the Japanese and Russian Fleets, fought on 27th May 1905, trans. A. B. Lindsay (New York: Dutton, 1917)",
);
const lloydTogo = archive(
  "admiraltogo00lloyrich",
  "Arthur Lloyd, Admiral Togo (Tokyo: Kinkodo, 1905)",
);
const russoJapanese1911 = eb1911("Russo-Japanese_War", "Russo-Japanese War");
const wavellDespatch: Source = {
  title:
    "Archibald Wavell, “Operations in East Africa, November, 1940 – July, 1941”, despatch of 21 May 1942, Supplement to the London Gazette, no. 37645, 10 July 1946",
  url: "https://www.thegazette.co.uk/London/issue/37645/data.pdf",
  publisher: "The Gazette",
};
const abyssinianCampaigns = archive(
  "abyssiniancampaigns",
  "The Abyssinian Campaigns: The Official Story of the Conquest of Italian East Africa (London: Ministry of Information, 1942)",
);
const giapDienBienPhu = archive(
  "dien-bien-phu-vo-nguyen-giap",
  "Võ Nguyên Giáp, Dien Bien Phu, 3rd ed. (Hanoi: Foreign Languages Publishing House, 1964)",
);
const frusIndochina = stateDept(
  "https://history.state.gov/historicaldocuments/frus1952-54v13p1",
  "Foreign Relations of the United States, 1952–1954, Indochina, vol. XIII, part 1, documents 499, 626, 686, 691, 705 and 789",
);
const tsushimaBr = britannica("event/Battle-of-Tsushima", "Battle of Tsushima");
const jacarTsushima: Source = {
  title:
    "The “Skirmishing” Ahead of the Battle of Tsushima: The Efforts by Diplomatic Officials",
  url: "https://www.jacar.go.jp/wp/newsletter_en/newsletter_047e/newsletter_etc1_047e/",
  publisher: "Japan Center for Asian Historical Records",
};
const dbpState = stateDept(
  "https://history.state.gov/milestones/1953-1960/dien-bien-phu",
  "Dien Bien Phu & the Fall of French Indochina, 1954",
);
const dbpDefense: Source = {
  title: "Indochine 1954 — Ivan Cadeau (2014), in French",
  url: "https://www.defense.gouv.fr/chemins-memoire/histoire-memoires/ressources-historiques/guerre-dindochine/indochine-1954",
  publisher: "Ministère des Armées (Chemins de mémoire)",
};
const frederickLeuthen: Source = {
  title:
    "Frederick II (“the Great”) on the Eve of the Battle of Leuthen (November 1757)",
  url: "https://germanhistorydocs.org/en/the-holy-roman-empire-1648-1815/ghdi:document-3585",
  publisher: "German History in Documents and Images",
};

// Africa outside the collections (coverage batch Y1): the campaigns share
// their studies' sources.
const alcacerSources: Source[] = [
  {
    title:
      "Henry de Castries (ed.), Les sources inédites de l’histoire du Maroc, 1st series, France, vol. 1 (Paris: Leroux, 1905), with the relation of Fray Luis Nieto, in French",
    url: "https://archive.org/details/s1p1lessourcesindi01cast",
    publisher: "Internet Archive",
  },
  {
    title:
      "Muhammad al-Ifrani, Nozhet-Elhâdi: histoire de la dynastie saadienne au Maroc (1511–1670), trans. O. Houdas (Paris: Leroux, 1889), in French",
    url: "https://archive.org/details/dli.ministry.17967",
    publisher: "Internet Archive",
  },
  {
    title:
      "Girolamo Conestaggio, The Historie of the Uniting of the Kingdom of Portugall to the Crowne of Castill (London, 1600)",
    url: "https://archive.org/details/bim_early-english-books-1475-1640_the-historie-of-the-unit_conestaggio-g_1600",
    publisher: "Internet Archive",
  },
  {
    title: "Battle of Ksar el-Kebir",
    url: "https://www.ebsco.com/research-starters/military-history-and-science/battle-ksar-el-kebir",
    publisher: "EBSCO Research Starters",
  },
];
const tondibiSources: Source[] = [
  {
    title:
      "Abd al-Rahman al-Sadi, Tarikh es-Soudan, trans. O. Houdas (Paris: Leroux, 1900), in French",
    url: "https://archive.org/details/tarikhessoudanpa00sadauoft",
    publisher: "Internet Archive",
  },
  {
    title:
      "Muhammad al-Ifrani, Nozhet-Elhâdi: histoire de la dynastie saadienne au Maroc (1511–1670), trans. O. Houdas (Paris: Leroux, 1889), in French",
    url: "https://archive.org/details/dli.ministry.17967",
    publisher: "Internet Archive",
  },
  {
    title:
      "Henry de Castries, “La conquête du Soudan par El-Mansour (1591)”, Hespéris 3 (1923), with the relation of an anonymous Spaniard, in French",
    url: "https://archive.org/details/hesperis-tamuda-1923",
    publisher: "Internet Archive",
  },
  {
    title:
      "Félix Dubois, Timbuctoo the Mysterious, trans. Diana White (New York: Longmans, Green, 1896)",
    url: "https://archive.org/details/timbuctoomysteri00duborich",
    publisher: "Internet Archive",
  },
];
const amoafulSources: Source[] = [
  {
    title:
      "Henry Brackenbury, The Ashanti War: A Narrative, vol. 2 (Edinburgh: Blackwood, 1874)",
    url: "https://archive.org/details/in.ernet.dli.2015.91119",
    publisher: "Internet Archive",
  },
  {
    title:
      "W. Walton Claridge, A History of the Gold Coast and Ashanti, vol. 2 (London: John Murray, 1915)",
    url: "https://archive.org/details/in.ernet.dli.2015.148432",
    publisher: "Internet Archive",
  },
  {
    title:
      "Friedrich August Ramseyer and Johannes Kühne, Four Years in Ashantee (New York: Robert Carter, 1875)",
    url: "https://archive.org/details/fouryearsinashan1875rams",
    publisher: "Internet Archive",
  },
  {
    title:
      "Henry M. Stanley, Coomassie and Magdala: The Story of Two British Campaigns in Africa (London: Sampson Low, 1874)",
    url: "https://archive.org/details/coomassieandmag00stangoog",
    publisher: "Internet Archive",
  },
];
const isandlwanaSources: Source[] = [
  {
    title:
      "War Office, Intelligence Branch, Narrative of the Field Operations Connected with the Zulu War of 1879 (London: HMSO, 1881)",
    url: "https://archive.org/details/zuluwar1879",
    publisher: "Internet Archive",
  },
  {
    title:
      "James Young Gibson, The Story of the Zulus (London: Longmans, Green, 1911)",
    url: "https://archive.org/details/storyzulus00gibsgoog",
    publisher: "Internet Archive",
  },
  {
    title:
      "Bertram Mitford, Through the Zulu Country: Its Battlefields and Its People (London: Kegan Paul, Trench, 1883)",
    url: "https://archive.org/details/throughzulucount00mitfrich",
    publisher: "Internet Archive",
  },
  {
    title:
      "Frances E. Colenso and Edward Durnford, History of the Zulu War and Its Origin (London: Chapman and Hall, 1880)",
    url: "https://archive.org/details/historyofzuluwar00colerich",
    publisher: "Internet Archive",
  },
  {
    title:
      "Cornelius Vijn, Cetshwayo’s Dutchman, trans. and ed. J. W. Colenso (London: Longmans, Green, 1880)",
    url: "https://archive.org/details/cetshwayosdutchm00cornrich",
    publisher: "Internet Archive",
  },
];
// The Middle East and Egypt (coverage batch Y2): the campaigns share their
// studies' sources.
const manzikertSources: Source[] = [
  {
    title:
      "Bar Hebraeus, The Chronography of Gregory Abû’l Faraj, trans. E. A. Wallis Budge, vol. 1 (London: Oxford University Press, 1932)",
    url: "https://archive.org/details/b31365334",
    publisher: "Internet Archive",
  },
  {
    title:
      "Matthew of Edessa, Chronique, trans. Édouard Dulaurier (Paris: Durand, 1858), in French",
    url: "https://archive.org/details/bub_gb_YlkuAAAAQAAJ",
    publisher: "Internet Archive",
  },
  {
    title: "Michael Psellus, Chronographia, trans. E. R. A. Sewter",
    url: "https://archive.org/details/michael-psellus-chronographia",
    publisher: "Internet Archive",
  },
  {
    title:
      "John Haldon, Vince Gaffney, Georgios Theodoropoulos and Phil Murgatroyd, “Marching across Anatolia: Medieval Logistics and Modeling the Mantzikert Campaign”, Dumbarton Oaks Papers 65–66 (2011)",
    url: "https://archive.org/details/DOP65-66_10_Haldon_Gaffney_Theodoropoulos_and_Murgatroyd",
    publisher: "Internet Archive",
  },
  {
    title:
      "Speros Vryonis, “The Greek and Arabic Sources on the Battle of Mantzikert, 1071 A.D.” (1992), trans. into Turkish by Sedat Kekeç, Ortaçağ Araştırmaları Dergisi 4/1 (2021)",
    url: "https://dergipark.org.tr/en/download/article-file/1754149",
    publisher: "DergiPark",
  },
  {
    title:
      "Joseph Laurent, Byzance et les Turcs seldjoucides dans l’Asie occidentale jusqu’en 1081 (Nancy, 1919), in French",
    url: "https://archive.org/details/LaurentByzanceTurcs",
    publisher: "Internet Archive",
  },
];
const ankaraSources: Source[] = [
  {
    title:
      "Ahmad ibn Arabshah, Tamerlane, or Timur the Great Amir, trans. J. H. Sanders (London: Luzac, 1936)",
    url: "https://archive.org/details/dli.pahar.2650",
    publisher: "Internet Archive",
  },
  {
    title:
      "Sharaf al-Din Ali Yazdi, Histoire de Timur-Bec, trans. François Pétis de la Croix, vol. 4 (Paris, 1722), in French",
    url: "https://archive.org/details/histoiredetimur00yazdgoog",
    publisher: "Internet Archive",
  },
  {
    title:
      "Johannes Schiltberger, The Bondage and Travels, trans. J. Buchan Telfer (London: Hakluyt Society, 1879)",
    url: "https://archive.org/details/bondagetravelsof00schirich",
    publisher: "Internet Archive",
  },
  {
    title:
      "Ruy González de Clavijo, Narrative of the Embassy to the Court of Timour, trans. Clements R. Markham (London: Hakluyt Society, 1859)",
    url: "https://archive.org/details/narrativeembass00markgoog",
    publisher: "Internet Archive",
  },
  {
    title:
      "Herbert Adams Gibbons, The Foundation of the Ottoman Empire (New York: Century, 1916)",
    url: "https://archive.org/details/foundationofotto00gibb",
    publisher: "Internet Archive",
  },
];
const marjDabiqSources: Source[] = [
  {
    title:
      "Ibn Iyas, An Account of the Ottoman Conquest of Egypt in the Year A.H. 922 (A.D. 1516), trans. W. H. Salmon (London: Royal Asiatic Society, 1921)",
    url: "https://archive.org/details/39020024827787-anaccountoftheo",
    publisher: "Internet Archive",
  },
  {
    title:
      "Joseph von Hammer-Purgstall, Histoire de l’empire ottoman, trans. Dochez (Paris: Parent-Desbarres, 1840), in French",
    url: "https://archive.org/details/bub_gb_DQspAAAAYAAJ",
    publisher: "Internet Archive",
  },
  {
    title:
      "William Muir, The Mameluke or Slave Dynasty of Egypt, 1260–1517 A.D. (London: Smith, Elder, 1896)",
    url: "https://archive.org/details/mamelukeorslaved00sirw",
    publisher: "Internet Archive",
  },
  {
    title:
      "Stanley Lane-Poole, A History of Egypt in the Middle Ages (New York: Scribner, 1901)",
    url: "https://archive.org/details/historyofegyptin00lane",
    publisher: "Internet Archive",
  },
  {
    title:
      "Edward S. Creasy, History of the Ottoman Turks (New York: Holt, 1878)",
    url: "https://archive.org/details/historyofottoman00creauoft",
    publisher: "Internet Archive",
  },
];
const kutSources: Source[] = [
  {
    title:
      "Charles V. F. Townshend, My Campaign, vol. 2 (New York: James A. McCann, 1920)",
    url: "https://archive.org/details/mycampaign00towngoog",
    publisher: "Internet Archive",
  },
  {
    title:
      "F. J. Moberly, The Campaign in Mesopotamia, 1914–1918, vol. 2 (London: HMSO, 1924)",
    url: "https://archive.org/details/in.ernet.dli.2015.285005",
    publisher: "Internet Archive",
  },
  {
    title:
      "Zekeriya Türkmen, “Birinci Dünya Savaşı’nda Irak Cephesi ve 101. Yılında Kutü’l-Amare Zaferi”, Türk Dünyası Araştırmaları 116/228 (2017), in Turkish",
    url: "https://dergipark.org.tr/en/download/article-file/1541999",
    publisher: "DergiPark",
  },
  {
    title:
      "Otto Liman von Sanders, Five Years in Turkey, trans. Carl Reichmann (Annapolis: United States Naval Institute, 1927)",
    url: "https://archive.org/details/in.ernet.dli.2015.24341",
    publisher: "Internet Archive",
  },
  {
    title:
      "E. W. C. Sandes, In Kut and Captivity with the Sixth Indian Division (London: John Murray, 1919)",
    url: "https://archive.org/details/inkutcaptivitywi00sand",
    publisher: "Internet Archive",
  },
];
// South Asia (coverage batch Y3): the campaigns share their studies’
// sources.
const talikotaSources: Source[] = [
  {
    title:
      "Firishta, History of the Rise of the Mahomedan Power in India, trans. John Briggs, vol. 3 (Calcutta: R. Cambray, 1910 reprint)",
    url: "https://archive.org/details/historyofriseofm03feri",
    publisher: "Internet Archive",
  },
  {
    title:
      "Robert Sewell, A Forgotten Empire (Vijayanagar) (London: Swan Sonnenschein, 1900)",
    url: "https://archive.org/details/aforgottenempir00paesgoog",
    publisher: "Internet Archive",
  },
  {
    title:
      "Henry Heras, The Aravidu Dynasty of Vijayanagara, vol. 1 (Madras: B. G. Paul, 1927)",
    url: "https://archive.org/details/india.history.resource.106169",
    publisher: "Internet Archive",
  },
  {
    title:
      "Jadunath Sarkar, Military History of India (Orient Longmans, 1960; 1969 impression)",
    url: "https://archive.org/details/dli.ernet.505817",
    publisher: "Internet Archive",
  },
];
const haldighatiSources: Source[] = [
  {
    title:
      "Abd al-Qadir Badauni, Muntakhab ut-Tawarikh, vol. 2, trans. W. H. Lowe (Calcutta: Asiatic Society of Bengal, 1884)",
    url: "https://archive.org/details/in.ernet.dli.2015.196147",
    publisher: "Internet Archive",
  },
  {
    title:
      "Abu’l-Fazl, The Akbarnama, vol. 3, trans. H. Beveridge (Calcutta: Asiatic Society of Bengal, from 1907)",
    url: "https://archive.org/details/in.ernet.dli.2015.55650",
    publisher: "Internet Archive",
  },
  {
    title:
      "Nizamuddin Ahmad, Tabakat-i Akbari, extracts trans. in Elliot and Dowson, The History of India (reprint; first published 1871–1877)",
    url: "https://archive.org/details/in.ernet.dli.2015.115998",
    publisher: "Internet Archive",
  },
  {
    title:
      "James Tod, Annals and Antiquities of Rajasthan, ed. William Crooke, vol. 1 (London: Oxford University Press, 1920)",
    url: "https://archive.org/details/annalsantiquitie01todj",
    publisher: "Internet Archive",
  },
  {
    title:
      "Vincent A. Smith, Akbar the Great Mogul, 1542–1605 (Oxford: Clarendon Press, 1917)",
    url: "https://archive.org/details/cu31924024056503",
    publisher: "Internet Archive",
  },
  {
    title:
      "Jadunath Sarkar, Military History of India (Orient Longmans, 1960; 1969 impression)",
    url: "https://archive.org/details/dli.ernet.505817",
    publisher: "Internet Archive",
  },
];
const panipat1761Sources: Source[] = [
  {
    title:
      "Kashi Raj, An Account of the Last Battle of Panipat, trans. James Browne, ed. H. G. Rawlinson (London: Oxford University Press for the University of Bombay, 1926)",
    url: "https://archive.org/details/dli.csl.6002",
    publisher: "Internet Archive",
  },
  {
    title:
      "Muhammad Jafar Shamlu, Manazilu-l Futuh, trans. Major Fuller, in Elliot and Dowson, The History of India as Told by Its Own Historians, vol. 8 (London: Trübner, 1877)",
    url: "https://archive.org/details/in.ernet.dli.2015.22817",
    publisher: "Internet Archive",
  },
  {
    title:
      "Jadunath Sarkar, Fall of the Mughal Empire, vol. 2 (Calcutta: M. C. Sarkar, 1934)",
    url: "https://archive.org/details/fall-of-the-mughal-empire-02",
    publisher: "Internet Archive",
  },
  {
    title:
      "James Grant Duff, A History of the Mahrattas, vol. 2 (London: Longman, Rees, Orme, Brown and Green, 1826)",
    url: "https://archive.org/details/ahistorymahratt06duffgoog",
    publisher: "Internet Archive",
  },
];
const delhi1857Sources: Source[] = [
  {
    title:
      "John Kaye and G. B. Malleson, History of the Indian Mutiny of 1857–8, vol. 4 (London: Longmans, Green, 1898)",
    url: "https://archive.org/details/kayesmallesonshi04kaye_0",
    publisher: "Internet Archive",
  },
  {
    title:
      "George Forrest, A History of the Indian Mutiny, vol. 1 (Edinburgh: Blackwood, 1904; reprint)",
    url: "https://archive.org/details/historyofindianm01geor",
    publisher: "Internet Archive",
  },
  {
    title:
      "Charles Metcalfe (trans.), Two Native Narratives of the Mutiny in Delhi (Westminster: Constable, 1898)",
    url: "https://archive.org/details/in.ernet.dli.2015.211113",
    publisher: "Internet Archive",
  },
  {
    title:
      "Surendra Nath Sen, Eighteen Fifty-Seven (Delhi: Publications Division, 1957)",
    url: "https://archive.org/details/dli.csl.7286",
    publisher: "Internet Archive",
  },
];
// East and South-east Asia (coverage batch Y4): the campaigns share their
// studies’ sources.
const salsuSources: Source[] = [
  {
    title:
      "Kim Busik, Samguk Sagi (1145), book 44, life of Eulji Mundeok, in classical Chinese",
    url: "https://zh.wikisource.org/wiki/%E4%B8%89%E5%9C%8B%E5%8F%B2%E8%A8%98/%E5%8D%B744",
    publisher: "Wikisource",
  },
  {
    title:
      "Kim Busik, Samguk Sagi (1145), book 20, annals of King Yeongyang of Goguryeo, in classical Chinese",
    url: "https://zh.wikisource.org/wiki/%E4%B8%89%E5%9C%8B%E5%8F%B2%E8%A8%98/%E5%8D%B720",
    publisher: "Wikisource",
  },
  {
    title:
      "Book of Sui (seventh century), book 61, life of Yuwen Shu, in classical Chinese",
    url: "https://zh.wikisource.org/wiki/%E9%9A%8B%E6%9B%B8/%E5%8D%B761",
    publisher: "Wikisource",
  },
  {
    title:
      "Book of Sui (seventh century), book 60, lives of Yu Zhongwen and Duan Wenzhen, in classical Chinese",
    url: "https://zh.wikisource.org/wiki/%E9%9A%8B%E6%9B%B8/%E5%8D%B760",
    publisher: "Wikisource",
  },
  {
    title:
      "Book of Sui (seventh century), book 81, account of Goguryeo, in classical Chinese",
    url: "https://zh.wikisource.org/wiki/%E9%9A%8B%E6%9B%B8/%E5%8D%B781",
    publisher: "Wikisource",
  },
  {
    title:
      "Choi Jin Yeoul, “The Recruitment of Soldiers and Transportation of Military Supplies of the Goguryo-Sui War in 612”, International Journal of Glocal Language and Literary Studies 18 (2024), abstract",
    url: "https://journal.kci.go.kr/glocal/archive/articleView?artiId=ART003156510",
    publisher: "Korea Citation Index",
  },
  {
    title:
      "Homer B. Hulbert, History of Korea, vol. 1 (1905), ed. Clarence Norwood Weems",
    url: "https://archive.org/details/in.ernet.dli.2015.500099",
    publisher: "Internet Archive",
  },
];
const hakata1281Sources: Source[] = [
  {
    title:
      "Yuan Shi, the history of the Yuan dynasty (1370), book 208, account of Japan, in classical Chinese",
    url: "https://zh.wikisource.org/wiki/%E5%85%83%E5%8F%B2/%E5%8D%B7208",
    publisher: "Wikisource",
  },
  {
    title: "Yuan Shi (1370), book 165, life of Zhang Xi, in classical Chinese",
    url: "https://zh.wikisource.org/wiki/%E5%85%83%E5%8F%B2/%E5%8D%B7165",
    publisher: "Wikisource",
  },
  {
    title: "Yuan Shi (1370), book 154, life of Hong Dagu, in classical Chinese",
    url: "https://zh.wikisource.org/wiki/%E5%85%83%E5%8F%B2/%E5%8D%B7154",
    publisher: "Wikisource",
  },
  {
    title:
      "Yuan Shi (1370), book 11, annals of Kublai Khan for 1280–1281, in classical Chinese",
    url: "https://zh.wikisource.org/wiki/%E5%85%83%E5%8F%B2/%E5%8D%B7011",
    publisher: "Wikisource",
  },
  {
    title:
      "Nakaba Yamada, Ghenko, the Mongol Invasion of Japan (London: Smith, Elder, 1916)",
    url: "https://archive.org/details/ghenkomongolinva00yamarich",
    publisher: "Internet Archive",
  },
  {
    title:
      "James Murdoch, A History of Japan, vol. 1 (third impression, London: Routledge & Kegan Paul, 1949)",
    url: "https://archive.org/details/murdoch-a-history-of-japan-v-1",
    publisher: "Internet Archive",
  },
  {
    title:
      "Thomas D. Conlan, Scrolls of the Mongol Invasions of Japan, with the scrolls of Takezaki Suenaga",
    url: "https://digital.princeton.edu/mongol-invasions/",
    publisher: "Princeton University",
  },
  {
    title:
      "Haruko Wakabayashi, review of Thomas Conlan, In Little Need of Divine Intervention, Japanese Journal of Religious Studies 31/1 (2004)",
    url: "https://nirc.nanzan-u.ac.jp/journal/6/article/1142/pdf/download",
    publisher: "Nanzan Institute for Religion and Culture",
  },
  {
    title:
      "Mark Staniforth, “The original kamikaze: Kublai Khan’s invasion shipwreck found?” (4 November 2011)",
    url: "https://theconversation.com/the-original-kamikaze-kublai-khans-invasion-shipwreck-found-4132",
    publisher: "The Conversation",
  },
];
const bachDang1288Sources: Source[] = [
  {
    title:
      "Ngô Sĩ Liên, Đại Việt sử ký toàn thư (1479), basic annals, book 5, in classical Chinese",
    url: "https://zh.wikisource.org/wiki/%E5%A4%A7%E8%B6%8A%E5%8F%B2%E8%A8%98%E5%85%A8%E6%9B%B8/%E6%9C%AC%E7%B4%80%E5%8D%B7%E4%B9%8B%E4%BA%94",
    publisher: "Wikisource",
  },
  {
    title:
      "Yuan Shi, the history of the Yuan dynasty (1370), book 209, account of Annam, in classical Chinese",
    url: "https://zh.wikisource.org/wiki/%E5%85%83%E5%8F%B2/%E5%8D%B7209",
    publisher: "Wikisource",
  },
  {
    title: "Yuan Shi (1370), book 166, life of Fan Ji, in classical Chinese",
    url: "https://zh.wikisource.org/wiki/%E5%85%83%E5%8F%B2/%E5%8D%B7166",
    publisher: "Wikisource",
  },
  {
    title: "Yuan Shi (1370), book 129, life of Abachi, in classical Chinese",
    url: "https://zh.wikisource.org/wiki/%E5%85%83%E5%8F%B2/%E5%8D%B7129",
    publisher: "Wikisource",
  },
  {
    title:
      "Mark Staniforth, “The original kamikaze: Kublai Khan’s invasion shipwreck found?” (4 November 2011), with a report on the survey at the Bạch Đằng",
    url: "https://theconversation.com/the-original-kamikaze-kublai-khans-invasion-shipwreck-found-4132",
    publisher: "The Conversation",
  },
  {
    title:
      "Heather Pringle, “The Khan’s Lost Fleet”, Archaeology 62/4 (July/August 2009)",
    url: "https://archive.archaeology.org/0907/underwater/vietnam.html",
    publisher: "Archaeological Institute of America",
  },
  {
    title:
      "Constantin d’Ohsson, Histoire des Mongols, vol. 2 (The Hague and Amsterdam: Van Cleef, 1834), in French",
    url: "https://archive.org/details/histoiredesmongo02ohss",
    publisher: "Internet Archive",
  },
  {
    title:
      "“Ancient war trap shows great campaign by Trần army in 13th century”, 26 December 2019",
    url: "https://vietnamnews.vn/life-style/570377/ancient-war-trap-shows-great-campaign-by-tran-army-in-13th-century.html",
    publisher: "Viet Nam News",
  },
];
const portArthurSources: Source[] = [
  {
    title:
      "Committee of Imperial Defence, Official History of the Russo-Japanese War, part 3: The Siege of Port Arthur (London: HMSO, 1909)",
    url: "https://archive.org/details/russo-japanese-war-pt3",
    publisher: "Internet Archive",
  },
  {
    title:
      "N. A. Tretyakov, My Experiences at Nan Shan and Port Arthur with the Fifth East Siberian Rifles, trans. A. C. Alford (London: Hugh Rees, 1911)",
    url: "https://archive.org/details/myexperiencesatn01tret_0",
    publisher: "Internet Archive",
  },
  {
    title:
      "Tadayoshi Sakurai, Human Bullets: A Soldier’s Story of Port Arthur, trans. Masujiro Honda (Boston: Houghton Mifflin, 1907)",
    url: "https://archive.org/details/humanbulletssold00sakuiala",
    publisher: "Internet Archive",
  },
  {
    title:
      "E. K. Nozhin, The Truth about Port Arthur, trans. A. B. Lindsay (London: John Murray, 1908)",
    url: "https://archive.org/details/truthaboutportar00nozh",
    publisher: "Internet Archive",
  },
  {
    title:
      "B. W. Nørregaard, The Great Siege: The Investment and Fall of Port Arthur (London: Methuen, 1906)",
    url: "https://archive.org/details/greatsiegeinvest01norr_0",
    publisher: "Internet Archive",
  },
];
// The Americas to 1847 (coverage batch Y5): the campaigns share their
// studies’ sources.
const tenochtitlan1521Sources: Source[] = [
  {
    title:
      "Florentine Codex, book 12, compiled by Bernardino de Sahagún with Nahua authors (finished 1577), trans. from the Nahuatl by James Lockhart, Digital Florentine Codex (2023)",
    url: "https://florentinecodex.getty.edu/en/book/12/folio/54r",
    publisher: "Getty Research Institute",
  },
  {
    title:
      "Hernán Cortés, Letters of Cortes, trans. and ed. Francis Augustus MacNutt, vol. 2 (New York and London: G. P. Putnam’s Sons, 1908)",
    url: "https://archive.org/details/lettersofcorts02cortuoft",
    publisher: "Internet Archive",
  },
  {
    title:
      "Bernal Díaz del Castillo, The True History of the Conquest of New Spain, trans. Alfred Percival Maudslay, vol. 4 (London: Hakluyt Society, 1912)",
    url: "https://archive.org/details/in.ernet.dli.2015.181593",
    publisher: "Internet Archive",
  },
  {
    title:
      "Fernando de Alva Ixtlilxóchitl, Cruautés horribles des conquérants du Mexique, trans. Henri Ternaux-Compans (Paris: A. Bertrand, 1838), in French",
    url: "https://archive.org/details/cruauteshorribles00alva",
    publisher: "Internet Archive",
  },
];
const creteAPierrotSources: Source[] = [
  {
    title:
      "Pamphile de Lacroix, Mémoires pour servir à l’histoire de la révolution de Saint-Domingue, vol. 2 (Paris: Pillet aîné, 1819), in French",
    url: "https://archive.org/details/mmoirespourser02lacr",
    publisher: "Internet Archive",
  },
  {
    title:
      "Thomas Madiou, Histoire d’Haïti, vol. 2 (Port-au-Prince: J. Courtois, 1847), in French",
    url: "https://archive.org/details/histoiredhaiti02madi",
    publisher: "Internet Archive",
  },
  {
    title:
      "Michel Étienne Descourtilz, Voyages d’un naturaliste, vol. 3 (Paris: Dufart père, 1809), in French",
    url: "https://archive.org/details/voyagesdunnatura03desc",
    publisher: "Internet Archive",
  },
  {
    title:
      "Antoine Métral, Histoire de l’expédition des Français à Saint-Domingue, with the memoirs of Isaac Louverture (Paris: Fanjat aîné and A.-A. Renouard, 1825), in French",
    url: "https://archive.org/details/histoiredelexpdi00mtra_0",
    publisher: "Internet Archive",
  },
];
const ayacuchoSources: Source[] = [
  {
    title:
      "John Miller, Memoirs of General Miller, in the Service of the Republic of Peru, vol. 2, 2nd edn (London: Longman, Rees, Orme, Brown, and Green, 1829)",
    url: "https://archive.org/details/memoirsofgeneral02milliala",
    publisher: "Internet Archive",
  },
  {
    title:
      "Antonio José de Sucre, report on the battle of Ayacucho, 11 December 1824, printed as document 31 in the appendix to García Camba’s Memorias, vol. 2, in Spanish",
    url: "https://archive.org/details/memoriasdelgener02garc/page/488",
    publisher: "Internet Archive",
  },
  {
    title:
      "Andrés García Camba, Memorias del general García Camba para la historia de las armas españolas en el Perú, vol. 2 (Madrid: Editorial-América, 1916), in Spanish",
    url: "https://archive.org/details/memoriasdelgener02garc",
    publisher: "Internet Archive",
  },
  {
    title:
      "Jerónimo Valdés, reply to the critics of the campaign, in Conde de Torata, Documentos para la historia de la guerra separatista del Perú, vol. 3 (Madrid: Viuda de M. Minuesa de los Ríos, 1896), in Spanish",
    url: "https://archive.org/details/bub_gb_6zsTAAAAYAAJ",
    publisher: "Internet Archive",
  },
];
const mexicoCity1847Sources: Source[] = [
  {
    title:
      "Ramón Alcaraz and others, The Other Side: or, Notes for the History of the War between Mexico and the United States, trans. Albert C. Ramsey (New York: John Wiley, 1850)",
    url: "https://archive.org/details/othersideornotes00alca",
    publisher: "Internet Archive",
  },
  {
    title:
      "Winfield Scott, Memoirs of Lieut.-General Scott, written by himself, vol. 2 (New York: Sheldon, 1864)",
    url: "https://archive.org/details/memlieutgen02scotrich",
    publisher: "Internet Archive",
  },
  {
    title:
      "José María Roa Bárcena, Obras, vol. 3: Recuerdos de la invasión norteamericana (Mexico: V. Agüeros, 1897), in Spanish",
    url: "https://archive.org/details/obrasroa03roab",
    publisher: "Internet Archive",
  },
  {
    title:
      "Justin H. Smith, The War with Mexico, vol. 2 (New York: Macmillan, 1919)",
    url: "https://archive.org/details/warwithmexico02smituoft",
    publisher: "Internet Archive",
  },
];
// Later wars and the south (coverage batch Y6): the campaigns share their
// studies’ sources.
const boyacaSources: Source[] = [
  {
    title:
      "Daniel Florencio O’Leary, Bolívar y la emancipación de Sur América: memorias del general O’Leary, vol. 1, ed. R. Blanco-Fombona (Madrid: Sociedad Española de Librería, 1915), in Spanish",
    url: "https://archive.org/details/bolvarylaemanc01olea",
    publisher: "Internet Archive",
  },
  {
    title:
      "Mariano Torrente, Historia de la revolución hispano-americana, vol. 2 (Madrid: León Amarita, 1830), in Spanish",
    url: "https://archive.org/details/bub_gb_5-d5Gkwp1_4C",
    publisher: "Internet Archive",
  },
  {
    title:
      "El general Simón Bolívar en la campaña de la Nueva Granada de 1819, a letter by a New Granadan attached to the staff, published by General Santander (Santa Fe: Nicomedes Lora, 1820), in Spanish",
    url: "https://archive.org/details/elgeneralsimonbo00sant",
    publisher: "Internet Archive",
  },
  {
    title:
      "[Richard Longeville Vowell], Campaigns and Cruises, in Venezuela and New Grenada, and in the Pacific Ocean, from 1817 to 1830 (London: Longman, 1831)",
    url: "https://archive.org/details/campaignsandcru00vowegoog",
    publisher: "Internet Archive",
  },
  {
    title:
      "José Manuel Restrepo, Historia de la revolución de la República de Colombia, vol. 2 (Besançon: José Jacquin, 1858), in Spanish",
    url: "https://archive.org/details/historiadelarevo02rest",
    publisher: "Internet Archive",
  },
];
const orakauSources: Source[] = [
  {
    title:
      "James Cowan, The New Zealand Wars: A History of the Maori Campaigns and the Pioneering Period, vol. 1 (Wellington: Government Printer, 1922)",
    url: "https://archive.org/details/newzealandwarshi01cowa",
    publisher: "Internet Archive",
  },
  {
    title:
      "James Edward Alexander, Bush Fighting: Illustrated by Remarkable Actions and Incidents of the Maori War in New Zealand (London: Sampson Low, 1873)",
    url: "https://archive.org/details/bushfightingill01alexgoog",
    publisher: "Internet Archive",
  },
  {
    title:
      "George William Rusden, History of New Zealand, vol. 2 (London: Chapman and Hall, 1883)",
    url: "https://archive.org/details/historyofnewzeal02rusdiala",
    publisher: "Internet Archive",
  },
  {
    title:
      "John Eldon Gorst, The Maori King; or, The Story of Our Quarrel with the Natives of New Zealand (London: Macmillan, 1864)",
    url: "https://archive.org/details/maorikingorstor00gorsgoog",
    publisher: "Internet Archive",
  },
  {
    title:
      "Thomas Wayth Gudgeon, Reminiscences of the War in New Zealand (London: Sampson Low, 1879)",
    url: "https://archive.org/details/reminiscenceswa00gudggoog",
    publisher: "Internet Archive",
  },
];
const tuyutiSources: Source[] = [
  {
    title:
      "George Thompson, The War in Paraguay, with a Historical Sketch of the Country and its People (London: Longmans, Green, 1869)",
    url: "https://archive.org/details/warinparaguaywit00thom",
    publisher: "Internet Archive",
  },
  {
    title:
      "Juan Crisóstomo Centurión, Memorias del coronel Juan Crisóstomo Centurión, ó sea reminiscencias históricas sobre la guerra del Paraguay, vol. 2 (Buenos Aires: J. A. Berra, 1894), in Spanish",
    url: "https://archive.org/details/memoriasdelcoro01centgoog",
    publisher: "Internet Archive",
  },
  {
    title:
      "Louis Schneider, A guerra da tríplice alliança contra o governo da República do Paraguay (1864–1870), vol. 2, trans. Manoel Thomaz Alves Nogueira, with notes by J. M. da Silva Paranhos (Rio de Janeiro: H. Garnier, 1902), in Portuguese",
    url: "https://archive.org/details/guerradatrplic02schnuoft",
    publisher: "Internet Archive",
  },
  {
    title:
      "José Ignacio Garmendia, Recuerdos de la guerra del Paraguay, 3rd edn (Buenos Aires: J. Peuser, 1889), in Spanish",
    url: "https://archive.org/details/recuerdosdelague00garmuoft",
    publisher: "Internet Archive",
  },
  {
    title:
      "George Frederick Masterman, Seven Eventful Years in Paraguay: A Narrative of Personal Experience amongst the Paraguayans (London: Sampson Low, 1870)",
    url: "https://archive.org/details/seveneventfulyea00mast",
    publisher: "Internet Archive",
  },
];
const imjin1951Sources: Source[] = [
  {
    title:
      "Billy C. Mossman, Ebb and Flow, November 1950 – July 1951, United States Army in the Korean War (Washington: Center of Military History, 1990)",
    url: "https://archive.org/details/DTIC_ADA232745",
    publisher: "Internet Archive",
  },
  {
    title:
      "John J. McGrath, The Korean War: Restoring the Balance, 25 January – 8 July 1951, CMH Pub 19-9 (Washington: Center of Military History, 2001)",
    url: "https://archive.org/details/CMHPub19-9",
    publisher: "Internet Archive",
  },
  {
    title:
      "Emanuel Shinwell, Minister of Defence, statement on operations in Korea, House of Commons, 2 May 1951 (HC Deb vol. 487, cols 1189–1198)",
    url: "https://api.parliament.uk/historic-hansard/commons/1951/may/02/korea-operations-1",
    publisher: "UK Parliament, Hansard 1803–2005",
  },
  {
    title:
      "People’s Daily, 1 May 1951, front page: Xinhua communiqué from the Korean front of 30 April, in Chinese",
    url: "https://zh.wikisource.org/wiki/%E4%BA%BA%E6%B0%91%E6%97%A5%E5%A0%B1/1951/05/01",
    publisher: "Wikisource",
  },
  {
    title:
      "People’s Daily, 3 May 1951: Xinhua article on the spring offensive, in Chinese",
    url: "https://zh.wikisource.org/wiki/%E4%BA%BA%E6%B0%91%E6%97%A5%E5%A0%B1/1951/05/03",
    publisher: "Wikisource",
  },
  {
    title:
      "Peng Dehuai, report on the work of the Chinese People’s Volunteers, 12 September 1953, in Chinese",
    url: "https://zh.wikisource.org/wiki/%E9%97%9C%E6%96%BC%E4%B8%AD%E5%9C%8B%E4%BA%BA%E6%B0%91%E5%BF%97%E9%A1%98%E8%BB%8D%E6%8A%97%E7%BE%8E%E6%8F%B4%E6%9C%9D%E5%B7%A5%E4%BD%9C%E5%A0%B1%E5%91%8A",
    publisher: "Wikisource",
  },
];
export const campaignDetails: Record<string, CampaignDetails> = {
  "balkan-and-greek-campaign-of-335": {
    summary:
      "Alexander’s first campaigns as king, in 335 BCE: the march to the Danube and into Illyria, the revolt and destruction of Thebes, and the settlement with Athens before the crossing to Asia.",
    narrative: [
      {
        title: "A new king",
        text: "When Philip II was murdered in 336 BCE, Diodorus says, the Aetolians, the Ambraciots and the Thebans moved against Macedonian control, the Thebans voting to drive out the garrison in their citadel, and Argos, Elis and Sparta sought their independence. Plutarch says Alexander’s Macedonian counsellors urged him to give up the Greek states and win back the tribes by mild measures, and that he chose boldness instead, judging that any sign of weakness would bring all his enemies upon him. A rapid march into Boeotia brought Athens to send envoys asking forgiveness.",
        evidence: "fact",
        studies: [],
        refs: [
          { source: 2, locator: "17.3–4" },
          { source: 3, locator: "11" },
        ],
      },
      {
        title: "The northern campaign",
        text: "In the spring of 335 Alexander marched north against the Thracians, the Triballians and the Illyrians, to show them, Lendering says, that the kingdom was still strong under a young king. Arrian follows the army through the Haemus to the Triballians, across the Danube against the Getae, and back west to Pelium, which the Illyrian Cleitus had seized while Glaucias of the Taulantians came to his aid.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 4 }, { source: 0, locator: "1.1–6" }],
      },
      {
        title: "Thebes",
        text: "While he was in Illyria, Theban exiles returned, killed two officers of the garrison and persuaded the city to revolt, claiming that Alexander was dead. He reached Boeotia before the Thebans knew he had passed Thermopylae, waited outside the city for envoys who did not come, and took it in a single day’s fighting. The allies who had fought with him voted to raze Thebes and sell its people into slavery.",
        evidence: "fact",
        studies: ["thebes-335-bce"],
        refs: [
          { source: 1, locator: "1.7–9" },
          { source: 2, locator: "17.8–14" },
          { source: 4 },
        ],
      },
      {
        title: "Athens and the crossing",
        text: "The other Greek states hurried to make their peace. Arrian says the Athenians congratulated Alexander on his return and his punishment of Thebes; he demanded the surrender of Demosthenes, Lycurgus and other leaders and then relented, either from respect for Athens or from eagerness to begin the expedition into Asia, banishing only Charidemus, who went to Darius. Plutarch says he even told Athens to look to its affairs, since it would rule Greece if anything happened to him. Lendering says the League of Corinth ratified his acts.",
        evidence: "fact",
        studies: [],
        refs: [
          { source: 1, locator: "1.10" },
          { source: 3, locator: "13" },
          { source: 4 },
        ],
      },
      {
        title: "Where the sources disagree",
        text: "The narratives disagree over who decided what at Thebes. Arrian, following Ptolemy, has Perdiccas begin the assault without orders and leaves the sentence to the allies; Diodorus has Alexander decide to destroy the city and order the attack; Plutarch says he did it to terrify the Greeks and to satisfy the Phocians and Plataeans.",
        evidence: "uncertainty",
        studies: [],
        refs: [
          { source: 1, locator: "1.8–9" },
          { source: 2, locator: "17.9, 17.12" },
          { source: 3, locator: "11" },
        ],
      },
    ],
    sources: [
      arrian("I", "I", "1.1–6"),
      arrian("I", "VII", "1.7–10"),
      {
        title:
          "Diodorus Siculus, Library of History 17.3–4, 17.8–14 (Loeb translation)",
        url: "https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Diodorus_Siculus/17A%2A.html",
        publisher: "LacusCurtius, University of Chicago",
      },
      {
        title: "Plutarch, Life of Alexander 11–13 (Loeb translation)",
        url: "https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Plutarch/Lives/Alexander%2A/3.html",
        publisher: "LacusCurtius, University of Chicago",
      },
      {
        title: "Alexander 2.2",
        url: "https://www.livius.org/articles/person/alexander-the-great/alexander-2.2/",
        publisher: livius,
      },
    ],
  },
  "peninsular-war": {
    summary:
      "The war in Spain and Portugal from 1808: the Spanish rising, Dupont's capitulation at Bailén, Moore's retreat to Corunna, Talavera, Masséna's invasion of Portugal stopped at Bussaco and the Lines of Torres Vedras, the storm of Badajoz, Salamanca, the failed siege of Burgos and Wellington's victory at Vitoria.",
    narrative: [
      {
        title: "Bayonne and the rising",
        text: "Tilsit left Napoleon free, Britannica says, to complete the Continental System against Britain. When Portugal was slow to close its ports, Junot marched through Spain and took Lisbon in November 1807, and French troops occupied northern Spain. At Bayonne in May 1808 Napoleon forced Charles IV and Ferdinand VII to give up the throne and named his brother Joseph king. Madrid had risen on 2 May; the rising was put down, but the provinces rose in turn, set up juntas and asked Britain for help.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 0 }, { source: 1 }],
      },
      {
        title: "Bailén",
        text: "Dupont, sent to subdue Andalusia, let his three divisions be spread along the Guadalquivir, and in July 1808 Castaños's army caught his main body between two forces at Bailén. After failing to break through, Dupont capitulated with both his corps. The capitulation promised the prisoners passage home by sea and was never carried out. Joseph left Madrid, and the French fell back behind the Ebro.",
        evidence: "fact",
        studies: ["bailen-1808"],
        refs: [{ source: 2, locator: "pp. 176–205" }, { source: 1 }],
      },
      {
        title: "Napoleon in Spain and the road to Corunna",
        text: "In the autumn Napoleon came with a far larger army, routed the Spanish armies and retook Madrid on 3 December. Sir John Moore, advancing from Portugal, struck at Soult's corps to threaten the French communications; Napoleon turned north after him, and Moore retreated through the Galician mountains in winter to his ships at Corunna, where he beat off Soult's attack on 16 January 1809 and was killed. The army embarked for England.",
        evidence: "fact",
        studies: ["corunna-1809"],
        refs: [{ source: 1 }, { source: 2, locator: "pp. 583–602" }],
      },
      {
        title: "Talavera",
        text: "Wellesley returned to Lisbon in April 1809, drove Soult from Oporto and in July marched into Spain with Cuesta's army. At Talavera on 27 and 28 July they beat off King Joseph's attacks, but the Spanish arrangements had failed, the army was short of food, and Soult came through the mountains behind it. Wellesley retreated across the Tagus to Portugal, and from then on, the 1911 Britannica says, he refused large joint operations with Spanish armies he did not command.",
        evidence: "fact",
        studies: ["talavera-1809"],
        refs: [
          { source: 1 },
          { source: 3, locator: "pp. 507–558" },
          { source: 0 },
        ],
      },
      {
        title: "Bussaco and the Lines of Torres Vedras",
        text: "In 1810 Masséna invaded Portugal with three corps. Wellington had ordered the country in front of him emptied and had secretly fortified the hills north of Lisbon. At Bussaco on 27 September Masséna attacked the ridge head-on and was beaten off; he turned it the next day, and Wellington fell back into the Lines. Masséna reconnoitred them, judged them too strong to attack, and stayed before them until hunger drove him back to Santarém in November.",
        evidence: "fact",
        studies: ["bussaco-torres-vedras-1810"],
        refs: [{ source: 4, locator: "pp. 341–481" }, { source: 1 }],
      },
      {
        title: "Ciudad Rodrigo and Badajoz",
        text: "Britannica judges the fighting of 1810–11 numerous but inconclusive; it wore down the French, and when Napoleon turned to Russia the armies in Spain were not reinforced. In January 1812 Wellington stormed Ciudad Rodrigo, then marched south in secret and besieged Badajoz, the two gates into Spain in the 1911 Britannica's phrase. With Soult coming to relieve it, he ordered the storm on the night of 6 April. The attack on the three breaches failed against mines and obstacles, but Picton's division escaladed the castle and Leith's the bastion of San Vicente, and the town fell. The troops then sacked it for most of a day, until Wellington ordered the plunder stopped.",
        evidence: "fact",
        studies: ["badajoz-1812"],
        refs: [
          { source: 0 },
          { source: 1 },
          { source: 5, locator: "pp. 217–264" },
        ],
      },
      {
        title: "Salamanca",
        text: "Wellington then advanced into Leon. On 22 July, south of Salamanca, Marmont's left wing marched across his front to turn him; Wellington struck it while it was strung out and routed the Army of Portugal, then entered Madrid.",
        evidence: "fact",
        studies: ["salamanca-1812"],
        refs: [{ source: 0 }, { source: 5, locator: "pp. 418–474" }],
      },
      {
        title: "Burgos and the retreat",
        text: "When Clausel rallied the Army of Portugal, Wellington marched north with part of his army and in September besieged the castle of Burgos with three heavy guns. Five assaults failed against Dubreton's garrison, and in October, with the French armies of the north and south converging, he raised the siege, evacuated Madrid and retreated to the Portuguese frontier. Discipline broke down on the way, and in November he censured his officers for it. Oman blames the failure largely on Wellington's own decisions: too few guns, and storming parties too small. The year that began with Ciudad Rodrigo still ended in retreat, though the south of Spain was free.",
        evidence: "fact",
        studies: ["burgos-1812"],
        refs: [{ source: 1 }, { source: 6, locator: "pp. 1–180" }],
      },
      {
        title: "Vitoria",
        text: "In 1813 Wellington turned each French line in turn until King Joseph stood behind the Zadorra in front of Vitoria. On 21 June four allied columns broke his army, which fled toward Pamplona, leaving its guns, its baggage and the plunder of Spain. Britannica says the victory decided the issue in the Peninsula. Within weeks the French had withdrawn across the Pyrenees, and Ferdinand VII returned to the throne in 1814.",
        evidence: "fact",
        studies: ["vitoria-1813"],
        refs: [
          { source: 0 },
          { source: 6, locator: "pp. 384–450" },
          { source: 1 },
        ],
      },
    ],
    sources: [
      {
        title: "Peninsular War",
        url: "https://www.britannica.com/event/Peninsular-War",
        publisher: "Encyclopaedia Britannica",
      },
      {
        title:
          "“Peninsular War” — Charles Walker Robinson, Encyclopædia Britannica, 11th ed., vol. 21 (1911)",
        url: "https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Peninsular_War",
        publisher: "Wikisource",
      },
      {
        title:
          "Charles Oman, A History of the Peninsular War, vol. I: 1807–1809 (Oxford: Clarendon Press, 1902)",
        url: "https://www.gutenberg.org/ebooks/53264",
        publisher: "Project Gutenberg",
      },
      {
        title:
          "Charles Oman, A History of the Peninsular War, vol. II: January–September 1809 (Oxford: Clarendon Press, 1903)",
        url: "https://www.gutenberg.org/ebooks/54279",
        publisher: "Project Gutenberg",
      },
      {
        title:
          "Charles Oman, A History of the Peninsular War, vol. III: September 1809–December 1810 (Oxford: Clarendon Press, 1908)",
        url: "https://archive.org/details/ahistoryofthepen55231gut",
        publisher: "Internet Archive",
      },
      {
        title:
          "Charles Oman, A History of the Peninsular War, vol. V: October 1811–August 1812 (Oxford: Clarendon Press, 1914)",
        url: "https://archive.org/details/historyofpeninsu05oman",
        publisher: "Internet Archive",
      },
      {
        title:
          "Charles Oman, A History of the Peninsular War, vol. VI: September 1812–August 1813 (Oxford: Clarendon Press, 1922)",
        url: "https://archive.org/details/historyofpeninsu06oman",
        publisher: "Internet Archive",
      },
    ],
  },
  "macedonian-invasion-of-persia": {
    summary:
      "Alexander’s war against Darius III from the crossing into Asia in 334 BCE to Darius’s death in 330: three pitched battles, a long contest for the coast and the surrender of the Achaemenid capitals.",
    narrative: [
      {
        title: "Into Asia Minor",
        text: "The main Macedonian army crossed the Hellespont in 334 BCE, where a force sent in 336 still held Abydos. Briant notes that Darius had not yet fully mobilized the royal army. The satraps of western Asia Minor chose to fight at the Granicus, against Memnon of Rhodes’s advice to lay waste the country, and were beaten. Sardis surrendered. At Miletus, Alexander’s admiral Nicanor seized the island of Lade with 160 ships before the Persian fleet arrived, so the fleet could not relieve the city, and it fell to the siege engines. In the Greek cities Alexander set up democracies, but he also appointed Macedonian satraps and levied “contributions”, which Lendering reads as tribute.",
        evidence: "fact",
        studies: ["granicus"],
        refs: [{ source: 0 }, { source: 1 }],
      },
      {
        title: "A war for the coast",
        text: "Arrian says Alexander disbanded his fleet, partly for lack of money and partly because it was no match for the Persian one, reasoning that if he took the coastal cities the Persian navy would have nowhere to recruit crews or land. Briant calls this the strategy planned at Miletus in the summer of 334: to capture the whole Aegean front of the empire. Darius made Memnon supreme commander in the west. Memnon held Halicarnassus, whose new walls were exceptionally strong, and withdrew the garrison by sea when he chose; Lendering counts it a costly siege that the ancient sources call a victory. While the army moved through Lycia, Pamphylia and Phrygia to meet Parmenion at Gordion in April 333, Memnon took the war into the Aegean and threatened the Hellespont. Alexander ordered Antipater to raise a new fleet. Memnon died in August 333, and Pharnabazus continued his offensive.",
        evidence: "fact",
        studies: ["halicarnassus-334-bce"],
        refs: [
          { source: 9, locator: "1.20" },
          { source: 0 },
          { source: 2 },
          { source: 3 },
        ],
      },
      {
        title: "Darius takes the field",
        text: "In late July 333 the army followed the Royal Road through Cappadocia and turned south. A night attack carried the poorly defended Cilician Gate, and Tarsus was Alexander’s base from August to October. Darius left Babylon in July with the royal army, crossed the Amanus mountains and took Issus, behind the Macedonians, cutting their supply line. Alexander turned back and defeated him in November 333. Darius’s mother, wife and children were captured, and Parmenion seized the royal treasure at Damascus. Briant notes that Darius’s first offers conceded wide powers but no legal sovereignty over territory; Lendering records a later offer of everything west of the Euphrates. Alexander refused, and both authors read the refusals as a claim to rule the whole empire.",
        evidence: "fact",
        studies: ["issus"],
        refs: [{ source: 3 }, { source: 4 }, { source: 0 }],
      },
      {
        title: "The Levant and Egypt",
        text: "After Issus Alexander could march to the Euphrates or to the Nile. Briant says he chose the Nile, at the cost of giving Darius time to raise a new army, because it completed the capture of the Aegean front. The Phoenician cities surrendered and recalled their ships from the Persian fleet. Tyre refused to let Alexander sacrifice in the temple of Melqart and was besieged from January to July 332; when its fleet was destroyed, the Persian offensive in the Aegean came to an end. Gaza fell in the autumn. In December 332 Egypt surrendered at Pelusium without a fight. Alexander founded Alexandria, visited the oracle of Ammon at Siwa, and left in the spring of 331 when Samaria revolted.",
        evidence: "fact",
        studies: ["tyre", "gaza-332-bce"],
        refs: [{ source: 0 }, { source: 5 }, { source: 6 }, { source: 7 }],
      },
      {
        title: "Gaugamela and the capitals",
        text: "At the end of July 331 the army crossed the Euphrates at Thapsacus. Mazaeus, the satrap of Babylonia, stripped the country in front of it, and Alexander turned north rather than follow the river to Babylon. He crossed the Tigris on 18 September, and on 1 October he met Darius at Gaugamela, on ground the king had chosen and levelled for his chariots. Darius was defeated but escaped. Mazaeus surrendered Babylon, which Alexander entered in October; he made Mazaeus its satrap, the first of several Persians to hold high office under him. Susa and its treasure followed in December. Briant links the easy surrender of Babylon to the hostility of the Babylonian priesthood towards the last Achaemenid kings.",
        evidence: "fact",
        studies: ["gaugamela"],
        refs: [{ source: 7 }, { source: 0 }],
      },
      {
        title: "Persepolis and the death of Darius",
        text: "The road to Persepolis was harder. In mid-winter the Uxians and Ariobarzanes, the satrap of Persis, resisted; at the Persian Gate a frontal attack failed with heavy losses before the position was turned. Persepolis was entered in January 330 and looted, except for the palace, and Alexander stayed over four months. The palace was then burned: Ptolemy, through Arrian, calls it revenge for Athens, while Cleitarchus’s tradition blames a drunken party, and Lendering reads the archaeology as a planned fire. Alexander marched on Ecbatana, where Darius had wintered, but the king had gone. In July 330 Bessus, the satrap of Bactria, and his fellow conspirators arrested him; Arrian says Nabarzanes and Barsaentes wounded him and that he died before Alexander saw him.",
        evidence: "fact",
        studies: ["persian-gate"],
        refs: [{ source: 0 }, { source: 8 }, { source: 10, locator: "3.21" }],
      },
      {
        title: "Victories were not yet conquest",
        text: "Briant warns that overemphasizing the Granicus, Issus and Gaugamela underestimates the resistance organized by the Achaemenid authorities. Halicarnassus, Tyre and Gaza held out for long periods; Issus did not bring the empire’s structures down, and Persian counter-attacks struck Alexander’s rear in Anatolia in 332. After Gaugamela Darius was still alive and raising another army, and Lendering stresses that Alexander had failed to kill or capture him. On this reading the campaign was won as much by sieges, the surrender of satraps who expected to be reappointed and the collapse of the Persian fleet as by the three pitched battles.",
        evidence: "interpretation",
        studies: [],
        refs: [{ source: 0 }, { source: 7 }],
      },
      {
        title: "Where the sources disagree",
        text: "Briant dates the Granicus to May 334 and Lendering to June. Briant says Tyre held out for seven months and Gaza for several weeks; Lendering gives Tyre from January to July and Gaza a four-month siege ending in October 332. The order and content of Darius’s peace offers are unclear. The motive for burning the palace at Persepolis is disputed, and Briant places the fire in the spring of 330 without a firmer date.",
        evidence: "uncertainty",
        studies: [],
        refs: [
          { source: 0 },
          { source: 1 },
          { source: 5 },
          { source: 4 },
          { source: 8 },
        ],
      },
    ],
    sources: [
      briant,
      lendering("2.3", "Asia Minor"),
      lendering("2.4", "Halicarnassus"),
      lendering("2.5", "Anatolia"),
      lendering("2.6", "Issus"),
      lendering("2.7", "The Levant"),
      lendering("2.8", "Egypt"),
      lendering("2.9", "Gaugamela"),
      lendering("2.10", "Persia"),
      arrian("I", "XX", "1.20"),
      arrian("III", "XXI", "3.21"),
    ],
  },
  "campaigns-in-bactria-and-sogdiana": {
    summary:
      "Three years of fighting in eastern Iran and Central Asia, 330–327 BCE: the pursuit of Bessus, the Sogdian revolt under Spitamenes and the garrisons and marriages that ended it.",
    narrative: [
      {
        title: "After Darius",
        text: "Darius’s death did not end the war. Bessus proclaimed himself king as Artaxerxes, which, Briant notes, let Alexander present himself as the avenger of Darius. The army invaded Hyrcania, and when Satibarzanes, the satrap of Areia and one of Darius’s killers, turned on a Macedonian detachment, Alexander took his capital and refounded it as an Alexandria. In Drangiana in October 330 Philotas, the commander of the Companion cavalry, was tried and executed for failing to report a plot, and his father Parmenion was killed at Ecbatana in December. Through Arachosia and snow-covered roads the army reached the Kabul valley in April 329 and refounded a town there as Alexandria in the Caucasus, a base for the north.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 0 }, { source: 1 }],
      },
      {
        title: "Across the Hindu Kush",
        text: "In May 329 the army crossed the Hindu Kush through snow and over glaciers, so short of food that the soldiers ate their pack animals, and took Drapsaca and Bactra. Bessus’s men deserted him and he fled north of the Oxus, burning the boats. The army crossed a waterless desert and then the river on rafts of hides stuffed with hay. Spitamenes and Datames handed Bessus over to Ptolemy; he was mutilated and sent to be executed. Alexander went on through Maracanda to the Jaxartes, where in July 329 he founded Alexandria Eschate, “the furthest Alexandria”, as a garrison against the Sacae.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 2 }],
      },
      {
        title: "The Sogdian revolt",
        text: "The Sogdians then rose under Spitamenes, the man who had betrayed Bessus. His cavalry besieged the garrison of Maracanda while Alexander stormed seven Sogdian forts and the Sacae threatened from beyond the river. A relief force of mercenaries sent to Maracanda was destroyed. Alexander crossed the Jaxartes, defeated the Sacae and rode to relieve Maracanda, but Spitamenes escaped. Briant explains the strength of the revolt: the Bactrian and Sogdian nobles were defending the privileged position they had held under the Achaemenids, they had military and financial resources, and both Bessus and Spitamenes could count on long-standing alliances with the Sacae chiefs beyond the Syr Darya.",
        evidence: "fact",
        studies: ["jaxartes"],
        refs: [{ source: 2 }, { source: 0 }],
      },
      {
        title: "Dividing the army",
        text: "In 328 Alexander divided his forces: columns under Artabazus and Coenus in the north, Hephaestion among the garrison towns, Craterus in Margiana, and Alexander himself with Ptolemy and Perdiccas in the mountains. Spitamenes kept up a guerrilla war and came close to Bactra. The army wintered at Nautaca and Maracanda, and neighbouring peoples such as the Chorasmians sent envoys to make treaties. In December 328 Spitamenes’s allies deserted him, and his head was sent to Nautaca. That winter Alexander killed Cleitus at a dinner.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 2 }],
      },
      {
        title: "The rocks and the settlement",
        text: "In 327 Alexander took the Sogdian Rock and then the rock of Sisimithres, and married Roxane, the daughter of a Sogdian leader captured on the Rock. Before leaving he ordered a levy of 30,000 young Iranians, who served, as Briant puts it, both as soldiers and as hostages. Briant also describes the settlement of thousands of Greco-Macedonian colonists in garrisons, citadels and new towns, which ended the dominance of the Sogdo-Bactrian nobility; Lendering counts at least 11,000 men left as garrison. At court the same year, the attempt to introduce the Persian greeting of proskynesis met Macedonian and Greek refusal, and a conspiracy of the royal pages ended in executions, including that of Callisthenes.",
        evidence: "fact",
        studies: ["sogdian-rock"],
        refs: [{ source: 2 }, { source: 0 }],
      },
      {
        title: "A different kind of war",
        text: "Lendering calls this a completely new phase of the war, fought in steppe country unsuited to the phalanx, against guerrillas and mounted archers; Alexander reorganized his cavalry and enlisted Iranian horsemen, and the army was never smaller than in the last months of 329. Briant attributes the three years of heavy fighting to a virtual parity of forces, and notes that Alexander changed his tactics and logistics and used indiscriminate terror to make the nobles change sides. The same years saw open resentment among the Macedonian nobles at Alexander’s adoption of Persian court ways: Philotas and Parmenion in 330, Cleitus in 328–327 and the dispute over proskynesis in 327.",
        evidence: "interpretation",
        studies: [],
        refs: [{ source: 2 }, { source: 0 }],
      },
    ],
    sources: [
      briant,
      lendering("2.11", "King of Asia"),
      lendering("2.12", "Sogdia"),
    ],
  },
  "indian-campaign": {
    summary:
      "Alexander’s invasion of the Indus lands, 327–325 BCE: the Hydaspes, the army’s refusal at the Hyphasis, the voyage down the Indus and the march through the Gedrosian desert.",
    narrative: [
      {
        title: "Into Gandara",
        text: "Briant notes that the Indian lands Darius I had conquered were by then practically out of Achaemenid control and divided among independent kingdoms. Lendering calls the invasion unnecessary; one Indian prince at Alexander’s court, Omphis (Ambhi) of Taxila, wanted help against his rival Porus. Early in 326 two armies entered Gandara: Perdiccas and Hephaestion took the main road by the Khyber Pass to bridge the Indus, while Alexander fought the hill peoples to the north. The campaign was brutal; the mercenaries of Massaga were killed after they had surrendered, and the mountain refuge of Aornus was taken. The armies met in April 326, crossed the Indus and were welcomed at Taxila.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 0 }, { source: 1 }],
      },
      {
        title: "The Hydaspes",
        text: "Porus, king of the Pauravas, refused to submit and held the line of the Hydaspes. In the spring of 326 Alexander crossed the river in a thunderstorm and defeated him. Porus, wounded, surrendered only when his army had been destroyed, and was restored as ruler of his kingdom. Alexander founded Nicaea and Bucephala at the battlefield.",
        evidence: "fact",
        studies: ["hydaspes"],
        refs: [{ source: 1 }, { source: 0 }],
      },
      {
        title: "The Hyphasis",
        text: "The army crossed the Acesines and the Hydraotes and took Sangala. At the end of July 326, on the Hyphasis (Beas), it refused to go on. Lendering notes that the men were being asked to fight in distant Magadha during the monsoon. Arrian describes their flagging spirit and a council at which Alexander failed to persuade his officers; annoyed, he still sacrificed for the crossing, and when the omens were unfavourable he announced that he would march back. He set up twelve altars, extended Porus’s kingdom to the Hyphasis and returned to the Hydaspes, where Nicaea and Bucephala were repaired and a fleet was built.",
        evidence: "fact",
        studies: [],
        refs: [
          { source: 1 },
          { source: 3, locator: "5.25" },
          { source: 4, locator: "5.28" },
          { source: 5, locator: "5.29" },
          { source: 2 },
        ],
      },
      {
        title: "Down the Indus",
        text: "In November 326 the fleet under Nearchus set out down the rivers, with armies under Craterus and Hephaestion on the banks. The Mallians and Oxydracae resisted, and at the siege of one of their towns Alexander was shot through the lung and nearly killed. Further south, Musicanus submitted and then rose with the Brahmans, who were hanged; Musicanus was crucified. Craterus took about a third of the army and the elephants west by an inland route, and the rest reached the Ocean and founded a base at Patala.",
        evidence: "fact",
        studies: ["malli-town-325-bce"],
        refs: [{ source: 2 }],
      },
      {
        title: "Gedrosia and the fleet",
        text: "Briant says Nearchus was to sail along the coast to the Persian Gulf, following Darius I’s fleet of 518, surveying the coast and landing supplies for the army crossing Gedrosia. Arrian gives two reasons for Alexander’s route: a wish to outdo Cyrus and Semiramis, whose crossings of that desert were remembered as disasters, and, on Nearchus’s account, the need to supply the fleet. In August 325 Alexander and most of the army left Patala. Arrian says heat and thirst destroyed a great part of the army and most of the baggage animals. After about sixty days in the desert the survivors reached Pura in early December, and at the end of 325 they met Craterus in Carmania.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 0 }, { source: 6, locator: "6.24" }, { source: 2 }],
      },
      {
        title: "Costs and limits",
        text: "Lendering judges the war against the Mallians merciless, the desert march a disaster that may not have been foreseen, and Alexander’s hold on the eastern satrapies weak; Seleucus later gave them up. He also notes the new towns and dockyards of the Indus valley as signs of a plan to develop it. Briant sets the fleet in a longer design: to open sea communication between the Persian Gulf and the Red Sea and Mediterranean, as Darius I had attempted.",
        evidence: "interpretation",
        studies: [],
        refs: [{ source: 1 }, { source: 2 }, { source: 0 }],
      },
      {
        title: "Where the sources disagree",
        text: "Lendering has Alexander meet Nearchus in Carmania and fix Susa as their next meeting place; Briant says the fleet and army linked up in Lower Mesopotamia in January 324. Arrian’s two motives for the Gedrosian route come from different authorities, and how far Alexander foresaw its cost is a matter of judgement.",
        evidence: "uncertainty",
        studies: [],
        refs: [{ source: 2 }, { source: 0 }, { source: 6, locator: "6.24" }],
      },
    ],
    sources: [
      briant,
      lendering("2.13", "The Punjab"),
      lendering("2.14", "The Indus valley"),
      arrian("V", "XXV", "5.25"),
      arrian("V", "XXVIII", "5.28"),
      arrian("V", "XXIX", "5.29"),
      arrian("VI", "XXIV", "6.24"),
    ],
  },
  "siege-of-toulon": {
    summary:
      "The recapture of Toulon from the French royalists and their British and Spanish allies, August to December 1793: the siege in which Bonaparte first commanded artillery against a fortress.",
    narrative: [
      {
        title: "The revolt in the south",
        text: "On 2 June 1793 the Mountain, backed by the Paris crowd, overthrew the Girondins, and most departments of France took up arms against the new government. In July Toulon joined the other towns of the south in declaring against it, and on 28 August its royalists admitted British and Spanish squadrons to hold the port for Louis XVII. Rose sets this among a run of disasters for the Republic: Lyons had raised the white flag, the Vendéans were beating the National Guards, Spaniards were crossing the eastern Pyrenees and Piedmontese threatened Grenoble. The 1911 Britannica counts the counter-revolution in the south, with the sieges of Lyons and Toulon, as more serious than the fighting on the Spanish and Italian frontiers, and notes that it made a French offensive in the Alps impossible that year.",
        evidence: "fact",
        studies: [],
        refs: [
          { source: 0, locator: "ch. 3" },
          { source: 1, locator: "1793" },
        ],
      },
      {
        title: "Guns for the besiegers",
        text: "Bonaparte, then on administrative duty in Provence, reached the republican camp near Ollioules in mid-September. Carteaux, a painter turned general, held the hills west of Toulon with about 8,000 men and Lapoype watched the east side with 3,000. The artillery commander had been wounded, and the representative Salicetti had Bonaparte take his place on 16 September. Rose describes him collecting cannon from the coast forts and the Army of Italy, setting up an arsenal at Ollioules and requisitioning horses and gabions across Provence; he was soon promoted chef de bataillon. The defenders were too few for the ring of forts the town depended on, and General Grey told Pitt that 50,000 men were needed. Lyons fell to the republicans on 9 October, and Austria never sent the 5,000 regulars it had promised.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 0, locator: "ch. 3" }],
      },
      {
        title: "The Little Gibraltar",
        text: "The key was Fort Mulgrave, the redoubt the British called Little Gibraltar on the heights above L’Eguillette: whoever held it could fire on the allied ships in the roads. On 15 November an outpost fight near the fort grew into an attack, which Doppet, Carteaux’s successor, called off; Dugommier then took command, the besiegers grew to 37,000 men, and the British commander O’Hara was captured in a sortie. On the night of 16–17 December, in a storm, the redoubt fell to the reserve column after two waves had been thrown back. The Neapolitans abandoned the neighbouring forts and the allied fleet prepared to leave.",
        evidence: "fact",
        studies: ["toulon"],
        refs: [{ source: 0, locator: "ch. 3" }],
      },
      {
        title: "Leaving Toulon",
        text: "On the afternoon of 17 December a council of war under Hood decided to give the town up, with only 1,500 effective troops left in it; the Sardinian Revel told him that all Europe knew he had taken Toulon, but nobody could accuse him of losing it. In his later study of the defence Rose describes the Neapolitans abandoning their forts and crowding the quays, and the allied troops taken off from the rocky shore near Fort La Malgue on the night of the 19th while British and Sardinian rearguards held the forts. Sidney Smith’s parties burned nine French ships of the line, but the Spaniards blew up two powder ships instead of scuttling them, and eight of the thirteen French ships that fought at the Nile in 1798 had escaped the fire. Rose puts the refugees carried away at about 7,500, not the 14,000 later ascribed to Hood, and cites the representative Fréron boasting a fortnight later that two hundred royalists were dying every day.",
        evidence: "fact",
        studies: ["toulon"],
        refs: [
          { source: 2, locator: "ch. 6" },
          { source: 0, locator: "ch. 3" },
        ],
      },
      {
        title: "Whose plan?",
        text: "Napoleon’s admirers credited him with the plan of attacking the heights to drive away the fleet; Barras, in his memoirs, made him a mere subordinate. Rose rejects both. A letter of the Convention’s representatives dated 13 September, three days before Bonaparte arrived, already proposed burning the enemy fleet with red-hot shot instead of besieging the town, and Hood and Mulgrave had begun fortifying the heights early that month: every experienced officer on both sides saw where the defence was weak. What Rose does credit to Bonaparte is the artillery that made the attack possible and his leadership in the batteries and in the final assault.",
        evidence: "uncertainty",
        studies: ["toulon"],
        refs: [{ source: 0, locator: "ch. 3" }],
      },
      {
        title: "Did Britain mean to keep Toulon?",
        text: "French writers charged the Pitt ministry with planning to keep Toulon. Rose, working from the British official records, argues that it did not: Britain sent only about 2,200 soldiers alongside 6,900 Spaniards, 4,900 Neapolitans, 1,600 Piedmontese and 1,600 French royalists, pressed Austria for 5,000 more, and kept the Comte de Provence away because a regency would have divided the royalists. The despatches speak of an indemnity elsewhere, such as Corsica or a French West Indian island, not of Toulon itself. In his study of 1922 he lays the failure on the coalition instead: Prussian jealousy of Austria and Austria’s quarrel with Sardinia starved the war on the Riviera, and the republican reinforcements from the Alps decided the city’s fate. Rose writes as a British historian, and the case rests on what the despatches do not say.",
        evidence: "interpretation",
        studies: [],
        refs: [
          { source: 0, locator: "ch. 3" },
          { source: 2, locator: "ch. 7" },
        ],
      },
      {
        title: "After Toulon",
        text: "With the southern revolt crushed, the government turned to the Italian frontier in 1794. The Britannica notes that the troops sent against the rebels had stripped the lower Rhône of food, so that the Army of Italy depended on supplies from the Genoese Riviera, exposed to the corsairs of Oneglia and the British fleet. Bonaparte was made general commanding the artillery of the Army of Italy in February 1794 and served on its staff in the spring offensive that took Oneglia and the Col di Tenda.",
        evidence: "fact",
        studies: [],
        refs: [
          { source: 1, locator: "The War in Italy" },
          { source: 0, locator: "ch. 4" },
        ],
      },
    ],
    sources: [rose, ebRevolutionary, roseHood],
  },
  "paris-insurrection-of-1795": {
    summary:
      "The rising of the Paris sections against the National Convention in October 1795, put down on 13 Vendémiaire with cannon commanded by Bonaparte.",
    narrative: [
      {
        title: "The decree of the two-thirds",
        text: "In the summer of 1795 the reaction against the Terror was running strong. Rose notes that an émigré landing in Brittany had been crushed by Hoche and that the boy called Louis XVII had died in the Temple, leaving royalist hopes with the unpopular Comte de Provence. The Convention drafted the Constitution of the Year III: two councils, the Ancients and the Five Hundred, a third of whose members would retire each year, and an executive Directory of five. It was proclaimed on 22 September 1795, 1 Vendémiaire Year IV. A further decree required two-thirds of the new councils to be drawn from the Convention itself. Thiébault records that the armies and departments accepted the constitution by large majorities, but in Paris the sections, led by Le Peletier, rejected the decrees, and young men in the streets shouted “Down with the two-thirds!”",
        evidence: "fact",
        studies: [],
        refs: [
          { source: 0, locator: "ch. 4" },
          { source: 1, locator: "ch. 15" },
        ],
      },
      {
        title: "The sections take up arms",
        text: "Rose judges the movement more generally malcontent than royalist, fed by dearth and the failure of the Revolution to bring cheap bread, though royalists tried to steer it. On 10 Vendémiaire, Thiébault writes, the section Le Peletier set up a committee of government with thirty-two sections adhering; on the 12th sixteen sections declared themselves in rebellion and named General Danican their commander. The Convention armed about 1,500 “patriots” expelled from the sections, over the objection of General Menou. That evening Menou, ordered to disarm Le Peletier, crowded his column into a single street, parleyed, and let the section’s battalion keep its arms. The Convention replaced him with Barras.",
        evidence: "fact",
        studies: [],
        refs: [
          { source: 0, locator: "ch. 4" },
          { source: 1, locator: "ch. 15" },
        ],
      },
      {
        title: "13 Vendémiaire",
        text: "Thiébault, a staff officer on the Convention’s side, gives the sections 30,000 National Guards against 8,000 defenders: 5,000 troops of the line, 1,500 patriots and 1,500 gendarmes, police and pensioners. The defenders held a compact position around the Tuileries; the sections were split by the Seine. Bonaparte sent Murat with 300 horsemen to bring the guns from the camp at Les Sablons, and they arrived just ahead of a battalion the sections had sent for them. The sections occupied the Rue Saint-Honoré and the steps of Saint-Roch and then waited while Danican parleyed. Firing began in the late afternoon of 5 October. Grapeshot swept the steps of Saint-Roch and the streets north of the Tuileries, and a column coming from the left bank along the Quai Voltaire was caught by batteries on both quays. Thiébault says an hour and a half sufficed; the next morning the last posts of the sections were taken.",
        evidence: "fact",
        studies: ["vendemiaire"],
        refs: [
          { source: 1, locator: "ch. 15" },
          { source: 0, locator: "ch. 4" },
        ],
      },
      {
        title: "From Vendémiaire to Italy",
        text: "Rose notes that the Convention was lenient in victory: only two rebel leaders were executed, and Bonaparte helped to free Menou when he was charged with treachery. Bonaparte became second in command of the Army of the Interior and then its commander when Barras resigned. He married Josephine, and a fortnight before the wedding he was appointed to command the Army of Italy. The 1911 Britannica, writing of that army’s campaign, lists the “whiff of grapeshot”, the marriage and the appointment in one breath; Rose rejects the story that the command was Barras’s wedding gift, since the five Directors, Carnot among them, decided it together.",
        evidence: "fact",
        studies: [],
        refs: [
          { source: 0, locator: "ch. 4" },
          { source: 2, locator: "The War in Italy" },
        ],
      },
      {
        title: "Where the accounts differ",
        text: "Rose cites the Convention’s decree naming Barras commander with Bonaparte as one of seven officers under him, against Napoleon’s later claim to have commanded and his admirers’ claim that he was second in command. Thiébault heard on the morning of the 13th that Barras commanded with Bonaparte second, and says the Convention confirmed that arrangement the next day. Thiébault says the firing began when Adjutant-General Solignac’s patriots quarrelled with sectionaries at Venua’s restaurant; Rose has the first shots fired from houses near Saint-Roch. Thiébault writes that the fighting at Saint-Roch, in which he took part, was directed by Bonaparte in person, while Rose says Bonaparte was engaged in streets further east and that the church was never stormed but surrendered the next morning. Rose doubts the usual figure of about two hundred dead on each side.",
        evidence: "uncertainty",
        studies: ["vendemiaire"],
        refs: [
          { source: 0, locator: "ch. 4" },
          { source: 1, locator: "ch. 15" },
        ],
      },
      {
        title: "Two verdicts from the winning side",
        text: "Both accounts used here condemn the sections. Thiébault calls the rising a conspiracy encouraged by the enemy, in which men who hated the Terror drew up new lists of suspects. Rose holds that the grapeshot crushed a movement that could only have led to anarchy or a vengeful royalism. Neither speaks for the sections; the study of the day adds the royalist journalist Mallet du Pan.",
        evidence: "interpretation",
        studies: [],
        refs: [
          { source: 1, locator: "ch. 15" },
          { source: 0, locator: "ch. 4" },
        ],
      },
    ],
    sources: [
      rose,
      {
        title:
          "The Memoirs of Baron Thiébault, trans. A. J. Butler, vol. 1 (London: Smith, Elder, 1896)",
        url: "https://archive.org/details/memoirsofbaronth01thiuoft",
        publisher: "Internet Archive",
      },
      ebRevolutionary,
    ],
  },
  "italian-campaign-of-1796-1797": {
    summary:
      "Bonaparte’s first campaign in command, April 1796 to April 1797: Piedmont forced out of the war, Lombardy occupied, four Austrian attempts to relieve Mantua defeated and the march on Vienna that ended at Leoben.",
    narrative: [
      {
        title: "The Army of Italy on the Riviera",
        text: "Since 1794 the Army of Italy had been strung along the Genoese Riviera, fed from Genoa by sea under the guns of British frigates. The 1911 Britannica traces Bonaparte’s ideas through these years: as a staff officer in 1794 he urged a concentrated blow through the Apennines instead of the Alps, and in a series of memoranda written in Paris in 1795 he set out the plan he would follow: separate the Austrians from the Piedmontese, force Sardinia into peace, then drive the Austrians from Lombardy. Schérer and Masséna won at Loano in November 1795 but went no further. When Bonaparte took command in March 1796 the army was ragged and hungry; he raised about 40,000 men for the field against some 25,000 Sardinians and auxiliaries under Colli and 27,000 Austrians under Beaulieu.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 0, locator: "The War in Italy" }],
      },
      {
        title: "Piedmont knocked out",
        text: "Beaulieu moved first, against the French detachment at Voltri, to cut the army off from Genoa. On 12 April Bonaparte concentrated against the Austrian column at Montenotte, then stormed Dego, lost it to a surprise counter-attack while his troops plundered the town, and took it again. He turned on Colli, who fell back from one position to the next. At San Michele the attack stalled when Sérurier reported that without bread the soldiers would not march; once supplies were brought up, Colli was overtaken and beaten near Mondovì. Turin asked for terms, and the armistice of Cherasco at the end of April was followed by preliminaries of peace in which Sardinia gave up Savoy and Nice and left the Austrian alliance.",
        evidence: "fact",
        studies: ["montenotte"],
        refs: [
          { source: 0, locator: "The War in Italy" },
          { source: 1, locator: "ch. 5" },
        ],
      },
      {
        title: "Lodi and the price of Lombardy",
        text: "To cross the Po without a bridge train, Bonaparte drew Beaulieu toward Valenza and crossed at Piacenza on 7 May. On 10 May he forced the bridge at Lodi against what proved to be the Austrian rearguard, and the army entered Milan. When the Directory ordered him to hand northern Italy to Kellermann, he offered his resignation and prevailed. Rose details the cost to the Lombards: a contribution of twenty million francs, of which Bonaparte told the Directors several millions were surplus to the army’s needs, the removal of works of art, and heavy payments from Parma and Modena. Pavia and the villages around Milan rose; Binasco was burned and Pavia given over to pillage. After the action at Borghetto on 30 May Beaulieu left a strong garrison in Mantua and retired into the Tyrol.",
        evidence: "fact",
        studies: ["lodi"],
        refs: [
          { source: 0, locator: "The War in Italy" },
          { source: 1, locator: "ch. 5" },
        ],
      },
      {
        title: "The first relief of Mantua",
        text: "The siege trenches before Mantua were opened in mid-July, just as Wurmser came down from Trent with about 55,000 men in three columns, one of them west of Lake Garda against the French line of supply. On 30 July Bonaparte wrote that the enemy had broken his line in three places. He gave up the siege, spiked some 140 siege guns, and used his divisions between the separated Austrian columns: Quasdanovich was driven back around Lonato and Salò, and on 5 August Wurmser was beaten at Castiglione and withdrew into the Tyrol, having relieved the fortress. The Britannica stresses the marching that made this possible; Augereau’s division covered nearly fifty miles in about thirty-six hours.",
        evidence: "fact",
        studies: ["castiglione"],
        refs: [{ source: 0, locator: "The War in Italy" }],
      },
      {
        title: "Bassano and Arcole",
        text: "In September the French advanced up the Adige to Trent, but Wurmser had already turned down the Val Sugana toward Mantua. Bonaparte followed, beat him at Bassano on 8 September, and failed to cut him off: Wurmser reached Mantua on 12 September, raising the garrison to about 28,000. In November Alvinczi advanced from Friuli while Davidovich came down from the Tyrol. Bonaparte was beaten at Caldiero on 12 November and wrote on the 15th that he was perhaps on the eve of losing Italy. He crossed the Adige behind the Austrians and fought for three days along the dikes at Arcole until Alvinczi withdrew; Vaubois had meanwhile been driven from Rivoli, and Davidovich was pushed back to Trent only afterwards.",
        evidence: "fact",
        studies: ["arcole"],
        refs: [
          { source: 0, locator: "The War in Italy" },
          { source: 1, locator: "ch. 6" },
        ],
      },
      {
        title: "Rivoli and the fall of Mantua",
        text: "In January 1797 Alvinczi made his main effort from the Tyrol against Joubert’s position at Rivoli, with secondary columns from Padua and Bassano. Bonaparte rode to Rivoli on the night of the 13th; on 14 January, with about 10,000 men against 26,000 attacking in several separated columns, he held the plateau until Masséna and then Rey arrived, and the Austrians broke. Provera’s column reached Mantua and was forced to lay down its arms. Mantua surrendered on 2 February 1797. Bonaparte then turned on the Papal States; by the Treaty of Tolentino on 19 February, Rose notes, Pius VI paid thirty million francs and gave up a hundred works of art.",
        evidence: "fact",
        studies: ["rivoli"],
        refs: [
          { source: 0, locator: "The War in Italy" },
          { source: 1, locator: "ch. 6" },
        ],
      },
      {
        title: "To Leoben and Campo Formio",
        text: "In the spring of 1797 the army marched through Carinthia and Carniola toward the Semmering. The Archduke Charles, brought from the Rhine, could fight only rearguard actions; his NDB biographer notes that he led the army back into Styria and opened the contacts that led to Leoben. On 18 April Bonaparte signed preliminaries of peace on his own authority, although, Rose points out, he was empowered only to conclude an armistice. Secret articles gave Austria the Venetian mainland east of the Oglio in exchange for Belgium and Lombardy. The Treaty of Campo Formio on 17 October gave Austria Venice, Istria and Dalmatia, and France Belgium and the Ionian Islands, and Austria recognized the Cisalpine Republic.",
        evidence: "fact",
        studies: [],
        refs: [
          { source: 0, locator: "The War in Italy" },
          { source: 1, locator: "ch. 7" },
          { source: 2 },
        ],
      },
      {
        title: "Why Austria kept coming",
        text: "The Britannica defends the Austrian strategy against the usual condemnation. Vienna’s object was to save Mantua, which barred the road to Austria, and in that limited aim Wurmser’s first advance succeeded; the fault was to spend four armies on it. It also qualifies the later theory of “interior lines”: Bonaparte’s position between his enemies was dangerous, and it was the speed of his marches and his judgement of what each enemy could do that won. Rose stresses another side: the plunder that sometimes reduced regiments to companies, and Bonaparte’s growing habit of acting as a diplomat without the Directory’s leave.",
        evidence: "interpretation",
        studies: [],
        refs: [
          { source: 0, locator: "The War in Italy" },
          { source: 1, locator: "ch. 5, ch. 7" },
        ],
      },
    ],
    sources: [
      ebRevolutionary,
      rose,
      ndb(
        "57317",
        "Karl, Erzherzog von Österreich — Johann Christoph Allmayer-Beck (Neue Deutsche Biographie 11, 1977)",
      ),
    ],
  },
  "egyptian-and-syrian-campaign": {
    summary:
      "The French expedition to Egypt and Syria, 1798–1799: the conquest of Lower Egypt, the loss of the fleet, the failed siege of Acre and Bonaparte’s return to France.",
    narrative: [
      {
        title: "The expedition",
        text: "In February 1798 Bonaparte judged an invasion of England too hazardous without command of the sea. A secret decree of 12 April charged him with taking Egypt, excluding the British from the East, cutting through the isthmus of Suez, improving the condition of the Egyptians and keeping good relations with the Ottoman sultan; another authorized him to seize Malta. The fleet left Toulon on 19 May, evaded Nelson, took Malta on the way and reached Egypt on 1 July. Alexandria was stormed the next day. Rose notes that Bonaparte justified the invasion of an Ottoman province by the Mamluk beys’ favour to English trade, and told the Porte it was a friendly act against rulers who had reduced its authority to a shadow.",
        evidence: "fact",
        studies: [],
        refs: [
          { source: 0, locator: "ch. 8" },
          { source: 1, locator: "Napoleon in Egypt" },
        ],
      },
      {
        title: "The road to Cairo",
        text: "The army marched across the desert to Damanhur, where thirst and Bedouin raiders tried it hard, and up the Nile to Embabeh opposite Cairo. On 21 July it beat the Mamluks there in squares. Al-Jabarti, a Cairo scholar who stayed in the city, writes that the beys had sent out neither spies nor scouts, that Murad Bey waited on the west bank and Ibrahim Bey on the east, and that the entrenchments fell in about three quarters of an hour while the wind blew sand into the defenders’ eyes. That night much of Cairo fled, and the fugitives were robbed by Bedouin. The sheikhs of al-Azhar sent to ask the French general’s intentions; he called for a council of notables, and the French entered the city. Desaix pursued Murad into Upper Egypt and Ibrahim withdrew to Syria.",
        evidence: "fact",
        studies: ["pyramids"],
        refs: [
          { source: 2 },
          { source: 0, locator: "ch. 8" },
          { source: 1, locator: "Napoleon in Egypt" },
        ],
      },
      {
        title: "A prisoner in his conquest",
        text: "On 1–2 August Nelson found the French fleet in Aboukir Bay and destroyed it; Rose writes that only two ships of the line and two frigates escaped. The army was cut off. Bonaparte governed through a divan of sheikhs in Cairo and councils in the provinces, reorganized taxes and set his scholars to work. On 21 October Cairo rose. Al-Jabarti, hostile to the occupiers, describes French troops tethering their horses in al-Azhar, the houses around it plundered, sheikhs arrested and many prisoners beheaded and thrown into the Nile; Rose records the rising and its repression, and the forts the French then built in Cairo and along the Nile.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 0, locator: "ch. 8" }, { source: 2 }],
      },
      {
        title: "Syria and Acre",
        text: "The Ottoman Empire declared war and prepared two armies, one through Syria and one by sea from Rhodes. Bonaparte struck first, in February 1799, with about 12,000 men. He took El Arish and stormed Jaffa on 7 March; there two to three thousand prisoners who had surrendered on a promise of quarter were shot, after three days’ delay, because the army could neither feed, guard nor release them. Plague broke out. Before Acre, held by Jezzar Pasha, Sir Sidney Smith captured the French siege train at sea off Mount Carmel, and the émigré engineer Phélippeaux strengthened the walls. A relieving Ottoman army was routed near Mount Tabor in April, but repeated assaults on Acre failed, and on 20 May Bonaparte raised the siege. Rose puts his losses at Acre near 5,000 killed, wounded and sick; he told the Directory the whole expedition had cost 1,500.",
        evidence: "fact",
        studies: ["acre"],
        refs: [
          { source: 0, locator: "ch. 9" },
          { source: 1, locator: "Napoleon in Egypt" },
        ],
      },
      {
        title: "Aboukir and departure",
        text: "In July an Ottoman army landed at Aboukir. Al-Jabarti records the letters from Alexandria announcing the fleet, the news that Mustafa Pasha had taken the fort, the joy it caused in Cairo and the French arrests of the sheikhs of the city’s quarters. On 25 July Bonaparte, with Murat and Lannes leading, drove the landing force into the sea; the Britannica gives him 6,000 men against 18,000. Newspapers sent across by Sidney Smith told him of the new coalition and French defeats in Italy and Germany. On the night of 22–23 August he sailed for France, leaving Kléber in command; Kléber later agreed at El Arish, in January 1800, to evacuate the army.",
        evidence: "fact",
        studies: ["aboukir-1799"],
        refs: [
          { source: 2 },
          { source: 0, locator: "ch. 9" },
          { source: 1, locator: "Napoleon in Egypt" },
        ],
      },
      {
        title: "A political rather than a military success",
        text: "The Britannica judges the expedition more important for its political and personal consequences than for the history of war. Rose sees in Acre the loss of Bonaparte’s reputation for invincibility and in the Syrian march a dangerous dispersal of his small army, and he notes that the rank and file regarded the departure of August 1799 as something close to desertion. Bonaparte himself later said that he had missed his destiny at Acre.",
        evidence: "interpretation",
        studies: [],
        refs: [
          { source: 1, locator: "Napoleon in Egypt" },
          { source: 0, locator: "ch. 9" },
        ],
      },
      {
        title: "Where the sources disagree",
        text: "Rose gives the expedition 35,000 troops and nearly 300 transports; the Britannica 40,000 in 400 transports. Rose dates the battle near Mount Tabor to 15 April, the Britannica to 16 April. The Britannica’s 60,000 Mamluks at Embabeh is not credible and is not used here. Rose defends the shooting of the Jaffa prisoners on military grounds, citing a letter in the British Admiralty records that the same troops had broken their parole from El Arish. Al-Jabarti is quoted from Cardin’s French translation of 1838, whose preface identifies the work as “The deliverance of Egypt by the departure of the French nation”, rendered into Turkish for Sultan Selim III; Cardin himself warns that it often distorts the facts, and its harsher passages are attributed to him here.",
        evidence: "uncertainty",
        studies: [],
        refs: [
          { source: 0, locator: "ch. 8, ch. 9" },
          { source: 1, locator: "Napoleon in Egypt" },
          { source: 2 },
        ],
      },
    ],
    sources: [
      rose,
      ebRevolutionary,
      {
        title:
          "Journal d’Abdurrahman Gabarti pendant l’occupation française en Égypte, trans. Alexandre Cardin (Paris, 1838)",
        url: "https://archive.org/details/journaldabdurra00cardgoog",
        publisher: "Internet Archive",
      },
    ],
  },
  "swiss-campaign-of-1799": {
    summary:
      "Masséna’s defence of Switzerland against the Second Coalition in 1799: driven back from Zurich in June, he struck Korsakov and Hotze in September before Suvorov could join them, and Suvorov had to retreat over the Alps.",
    sources: [
      {
        title:
          "Mémoires de Masséna, by General J.-B. Koch, tome III (Paris, 1848), in French",
        url: "https://archive.org/details/mmoiresdemassen04massgoog",
        publisher: "Internet Archive",
      },
      {
        title:
          "Die Feldzüge von 1799 in Italien und der Schweiz, zweiter Theil (Carl von Clausewitz, 1834), in German",
        url: "https://archive.org/details/11282084bsb",
        publisher: "Internet Archive (Bayerische Staatsbibliothek copy)",
      },
      {
        title:
          "French Revolutionary Wars (Encyclopædia Britannica, 11th edition, 1911)",
        url: "https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/French_Revolutionary_Wars",
        publisher: "Wikisource",
      },
      {
        title: "Napoleon’s Marshals (R. P. Dunn-Pattison, 1909)",
        url: "https://archive.org/details/napoleonsmarshal34400gut",
        publisher: "Internet Archive (Project Gutenberg text)",
      },
    ],
    narrative: [
      {
        title: "Switzerland in the Second Coalition",
        text: "In 1799 the Second Coalition attacked France on every front. Masséna commanded the Army of Helvetia in occupied Switzerland, and after Jourdan’s defeat at Stockach the Army of the Danube as well. As the Archduke Charles advanced and the Swiss peasants rose, he drew his scattered columns in on Zurich, and after the archduke’s attack in early June he gave up the city for the ridge of the Albis.",
        evidence: "fact",
        studies: [],
        refs: [
          { source: 0, locator: "ch. II–V" },
          { source: 3, locator: "ch. III" },
        ],
      },
      {
        title: "A new allied plan",
        text: "In late summer the allies changed their plan: the archduke went to the Rhine, leaving Korsakov’s Russians at Zurich and Hotze’s Austrians on the Linth, while Suvorov brought the Russian army from Italy over the St Gotthard. The 1911 Britannica calls the plan destitute of every merit but simplicity; Koch stresses the bad blood between Russian and Austrian officers.",
        evidence: "fact",
        studies: [],
        refs: [
          { source: 2, locator: "1799" },
          { source: 0, locator: "ch. VII" },
        ],
      },
      {
        title: "Zurich and the Linth",
        text: "Masséna struck while the gap lasted. At dawn on 25 September his troops crossed the Limmat at Dietikon behind a feint downstream; Korsakov mistook the crossing for a demonstration and by evening was shut in Zurich. The same morning Soult crossed the Linth and Hotze was killed. On the 26th Korsakov broke out toward Eglisau with heavy losses.",
        evidence: "fact",
        studies: ["zurich-1799"],
        refs: [
          { source: 0, locator: "ch. VII" },
          { source: 1, locator: "§§ 72–73" },
          { source: 2, locator: "1799" },
        ],
      },
      {
        title: "Suvorov in the Alps",
        text: "Suvorov took the St Gotthard and the Devil’s Bridge only to find Korsakov gone, and retreated over the high passes to the Vorderrhein by 8 October. Clausewitz faults Masséna for letting him escape, finding no clear plan in the pursuit; Dunn-Pattison calls the campaign a masterpiece of defensive war. The archduke and Suvorov could not agree on another plan, and the campaign in Switzerland ended.",
        evidence: "interpretation",
        studies: [],
        refs: [
          { source: 2, locator: "1799" },
          { source: 1, locator: "§ 84" },
          { source: 3, locator: "ch. III" },
        ],
      },
    ],
  },
  "marengo-campaign": {
    summary:
      "The First Consul’s campaign of 1800: the Army of Reserve crossed the Great St Bernard into the Austrian rear in Italy, and Marengo, with Moreau’s victory at Hohenlinden, ended the War of the Second Coalition.",
    narrative: [
      {
        title: "The Austrian offensive",
        text: "In the spring of 1800 the Austrians were winning in Italy. Melas, in his NDB biographer’s account, planned to take Genoa and push on to the Var; Rose adds the hope of a British landing and a royalist rising in Provence. In April the Austrians split the small French Army of Italy, shutting Masséna in Genoa and driving Suchet back toward Nice. Meanwhile, from 25 January, Bonaparte had been assembling an Army of Reserve around Dijon from veterans of the Vendée, young conscripts and new units, many of them armed only on the march. His first plan was to cross into Lombardy by the Splügen while Moreau’s Army of the Rhine pushed the Austrians back in Germany; Moreau insisted on crossing the Rhine further west, and the news from Genoa turned the Army of Reserve toward the western passes.",
        evidence: "fact",
        studies: [],
        refs: [
          { source: 2 },
          { source: 1, locator: "ch. 11" },
          { source: 0, locator: "Marengo and Hohenlinden" },
        ],
      },
      {
        title: "Over the Great St Bernard",
        text: "From 15 May the army crossed the Great St Bernard, dragging its guns on sledges, and entered Aosta on the 16th. The small fort of Bard then blocked the valley: the infantry found a mountain track round it after three days, but the artillery was held up for a fortnight, and Bard surrendered only on 2 June. Ivrea was taken on 22 May. Rose says Melas learned of the crossing on 21 May, left 18,000 men facing Suchet and hurried back to Turin.",
        evidence: "fact",
        studies: [],
        refs: [
          { source: 0, locator: "Marengo and Hohenlinden" },
          { source: 1, locator: "ch. 11" },
        ],
      },
      {
        title: "Milan, not Genoa",
        text: "Instead of marching to relieve Genoa, Bonaparte turned east to Milan, which Murat entered on 2 June, gaining the Austrian depots and a junction with Moncey’s corps from the Rhine by the St Gotthard. In Genoa the garrison was starving, and on 4 June Masséna capitulated. The French then crossed the Po to bar the Austrians’ line of retreat: Murat took Piacenza, and Lannes beat an Austrian column at San Cipriano on 6 June and then fought at Montebello. Melas gave up his western enterprises and concentrated at Alessandria.",
        evidence: "fact",
        studies: [],
        refs: [
          { source: 0, locator: "Marengo and Hohenlinden" },
          { source: 2 },
          { source: 1, locator: "ch. 11" },
        ],
      },
      {
        title: "Marengo",
        text: "Bonaparte did not know whether Melas would break out east, cross the Po to the north or retire on Genoa. On 13 June he sent Desaix, newly arrived from Egypt, south toward Rivalta and Novi, and on the morning of the 14th another division back across the Po. That morning Melas came out of Alessandria across the Bormida into the plain of Marengo. By early afternoon the French were in retreat, and Melas, his biographer says, left the field confident of victory. Desaix’s division returned and counter-attacked, Kellermann’s cavalry charged, and the Austrians broke. Desaix was killed. The next day Melas agreed to withdraw behind the Mincio and give up the fortresses of Piedmont and Lombardy, Genoa among them.",
        evidence: "fact",
        studies: ["marengo"],
        refs: [
          { source: 0, locator: "Marengo and Hohenlinden" },
          { source: 2 },
          { source: 1, locator: "ch. 11" },
        ],
      },
      {
        title: "Hohenlinden and Lunéville",
        text: "Marengo did not end the war on its own. Moreau had beaten Kray at Stockach and pushed him back past Ulm to the Inn, where an armistice halted operations. When the talks failed, the Archduke John took the offensive, and on 3 December 1800 Moreau destroyed his army in the forests at Hohenlinden. The armistice of Steyr followed on 25 December and the Treaty of Lunéville on 9 February 1801, which, Rose notes, made the Adige Austria’s boundary in Italy and otherwise largely repeated Campo Formio.",
        evidence: "fact",
        studies: [],
        refs: [
          { source: 0, locator: "Marengo and Hohenlinden" },
          { source: 1, locator: "ch. 11" },
        ],
      },
      {
        title: "Judging the campaign",
        text: "The 1911 Britannica calls the march on Milan one of the most criticized decisions of Napoleon’s career and finds his own later defence of it unconvincing; it judges his dispositions before the battle, with only 20,000 of 50,000 men at the decisive point, inferior to his method in 1806. Rose defends the decision not to march on Genoa, which Masséna and Thiébault called desertion: such a march would have exposed the army’s flank to Melas and could at most have rescued a starving garrison. Rose also finds Bonaparte’s conduct in the first part of the battle below his reputation and credits the victory to Desaix and to Kellermann’s charge, made on his own initiative.",
        evidence: "interpretation",
        studies: [],
        refs: [
          { source: 0, locator: "Marengo and Hohenlinden" },
          { source: 1, locator: "ch. 11" },
        ],
      },
      {
        title: "Where the sources disagree",
        text: "The numbers at Marengo differ widely. The Britannica has Melas attack with more than 40,000 men against 21,000 that Bonaparte had in hand; the NDB gives the Austrians 35,000 and the French about 30,000, counting the divisions that came back. Rose puts the losses at about a third of those engaged on each side, and says Melas had fewer than 20,000 effectives at Alessandria after the battle. On 7 June, the Britannica notes, Bonaparte still did not know whether Genoa had fallen.",
        evidence: "uncertainty",
        studies: ["marengo"],
        refs: [
          { source: 0, locator: "Marengo and Hohenlinden" },
          { source: 2 },
          { source: 1, locator: "ch. 11" },
        ],
      },
    ],
    sources: [
      ebRevolutionary,
      rose,
      ndb(
        "61357",
        "Melas, Michael Freiherr von — Peter Broucek (Neue Deutsche Biographie 17, 1994)",
      ),
    ],
  },
  "war-of-the-third-coalition": {
    summary:
      "The war of 1805 between Napoleon and Austria and Russia: the Grande Armée marched from the Channel to the Danube, encircled Mack at Ulm, took Vienna and won at Austerlitz.",
    narrative: [
      {
        title: "The coalition",
        text: "Rose traces the Third Coalition to Russia and Britain, with Sweden, rather than to British subsidies, and to Napoleon’s provocations in 1805: the Italian crown and the annexation of Genoa. Austria joined secretly on 9 August, though it had told the allies in July that its army would not be ready for four months. Its NDB biographer shows how Karl Mack, whose memorandum on a war beside Russia had pleased the Emperor Francis, became the instrument of the war party: the vice-chancellor Cobenzl had promised Russia military commitments that the Archduke Charles, then reforming the army, called impossible. The plan sent the main army, about 92,000 men under Charles, into Italy, and a smaller one into Bavaria to await the Russians.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 1, locator: "ch. 22" }, { source: 2 }],
      },
      {
        title: "From the Channel to the Danube",
        text: "On 25 August Napoleon learned that Villeneuve had failed to win command of the Channel and turned the army assembled for the invasion of England toward the Rhine. The Austrians entered Bavaria on 8 September, without waiting for the Russians, to take its resources and, they hoped, its army; the Elector slipped away with his troops. Mack took up a position at Ulm and on the Iller, facing the Black Forest. The French crossed the Rhine on 25–27 September and wheeled north of him, reaching the Danube between Donauwörth and Ingolstadt by 7 October. Bernadotte’s corps marched through Prussia’s territory of Ansbach, which nearly brought Prussia into the war.",
        evidence: "fact",
        studies: [],
        refs: [
          { source: 0, locator: "§§ 2–5" },
          { source: 2 },
          { source: 1, locator: "ch. 22" },
        ],
      },
      {
        title: "Ulm",
        text: "Behind the Austrians, the French found the country stripped and went hungry; Berthier answered the marshals’ appeals for supplies by reminding them that they had been told to carry four days’ provisions. On 8 October an Austrian division was routed at Wertingen. On the 11th Mack fell on Dupont’s isolated division at Albeck but could not follow up on the flooded roads, and on the 14th Ney forced the bridge at Elchingen. Werneck’s column broke out to the north and surrendered near Heidenheim; the Archduke Ferdinand escaped with some cavalry. Mack, surrounded and still expecting the Russians, agreed to lay down his arms if not relieved, then capitulated with about 23,000 men.",
        evidence: "fact",
        studies: ["ulm"],
        refs: [
          { source: 0, locator: "§§ 6–9" },
          { source: 1, locator: "ch. 22" },
          { source: 2 },
        ],
      },
      {
        title: "Vienna and Moravia",
        text: "Kutuzov’s Russians, too few to stand alone, retreated down the Danube, crossed at Krems and fought rearguard actions at Dürrenstein on 11 November and Hollabrunn on the 16th. On 14 November Murat and Lannes seized the great Danube bridge at Vienna by persuading its defenders that an armistice was about to be signed. The Archduke Charles, held in Italy by Masséna, was recalled. On 3 November, by the Treaty of Potsdam, Prussia had promised armed mediation and war if Napoleon refused it. Rose describes Napoleon’s position in Moravia as critical: a stronger allied army in front, the archdukes on his flanks and Prussia possibly in his rear. The Britannica says he brought only 55,000 men to Brünn.",
        evidence: "fact",
        studies: [],
        refs: [
          { source: 0, locator: "§§ 10–11" },
          { source: 1, locator: "ch. 23" },
        ],
      },
      {
        title: "Austerlitz",
        text: "The Tsar, impatient with Kutuzov’s advice to retreat, accepted the Austrian Weyrother’s plan to turn the French right and cut Napoleon off from Vienna. Napoleon drew his lines back from Austerlitz to the Goldbach, encouraging the attack, and on 2 December, as the allied left marched against his right, struck the allied centre on the Pratzen heights. The allies were routed. Francis asked for an armistice, signed on 6 December on condition that the Russians left Austrian territory, and Alexander withdrew his army.",
        evidence: "fact",
        studies: ["austerlitz"],
        refs: [
          { source: 1, locator: "ch. 23" },
          { source: 0, locator: "§ 11" },
        ],
      },
      {
        title: "Pressburg and Schönbrunn",
        text: "Prussia’s envoy Haugwitz, sent to deliver its mediation, was instead made to sign the Treaty of Schönbrunn on 15 December, taking Hanover in exchange for Ansbach, Cleves and Neuchâtel. By the Treaty of Pressburg on 26 December Austria ceded its Venetian lands, Istria and Dalmatia, recognized the new kings of Bavaria and Württemberg, and gave Tyrol and Vorarlberg to Bavaria and its Swabian lands to the south German states, receiving Salzburg. Mack was court-martialled in 1806 and sentenced to eight years’ imprisonment, reduced by the Emperor to two; in 1819 a new inquiry restored his rank.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 1, locator: "ch. 23" }, { source: 2 }],
      },
      {
        title: "Judging Mack and the peace",
        text: "Rose sees the root of the disaster in Mack’s habit of reading his own notions into the news. The 1911 Britannica is more sympathetic: Mack was made the scapegoat, held limited powers, faced an army more than twice as strong, and meant to hold Ulm as an anvil for the Russians to strike on. His NDB biographer places the fault earlier, in Mack’s preference for holding strategic points over destroying the enemy army, and in the court politics that let him overrule the more able Archduke Charles. Rose judges that Pressburg, by humiliating Austria instead of winning it as an ally, made it an irreconcilable enemy.",
        evidence: "interpretation",
        studies: ["ulm"],
        refs: [
          { source: 1, locator: "ch. 22, ch. 23" },
          { source: 0, locator: "§§ 3–4" },
          { source: 2 },
        ],
      },
      {
        title: "Where the sources disagree",
        text: "Rose and the NDB date Mack’s capitulation to 20 October; the Britannica has the remnant of his army lay down its arms on the 22nd, the day after Trafalgar. All give about 23,000 men, and the Britannica notes some 30,000 more unaccounted for, most probably escaped with help from the inhabitants. Rose gives Mack 59,000 men in Bavaria, the Britannica 80,000. Rose says the Elector of Bavaria escaped to Würzburg, the Britannica that the Bavarian army went to Bamberg. The Britannica gives the allies over 86,000 men before Austerlitz, Rose about 80,000.",
        evidence: "uncertainty",
        studies: [],
        refs: [
          { source: 0, locator: "§§ 3–11" },
          { source: 1, locator: "ch. 22, ch. 23" },
          { source: 2 },
        ],
      },
    ],
    sources: [
      ebNapoleonic,
      rose,
      ndb(
        "55447",
        "Mack Freiherr von Leiberich, Karl — Peter Broucek (Neue Deutsche Biographie 15, 1987)",
      ),
    ],
  },
  "war-of-the-fourth-coalition": {
    summary:
      "Napoleon’s war against Prussia and Russia, 1806–1807: the destruction of the Prussian army at Jena and Auerstedt, the winter campaign in Poland, Eylau, Friedland and the Treaties of Tilsit.",
    narrative: [
      {
        title: "Prussia goes to war",
        text: "Prussia had taken Hanover from Napoleon’s hand after Austerlitz; in the summer of 1806 it learned that he had offered Hanover back to Britain in peace talks. The execution of the Nuremberg bookseller Palm in August for selling a patriotic pamphlet roused German feeling. Prussia demanded that the French evacuate Germany; Napoleon would not do so until Prussia demobilized. The 1911 Britannica says he had meant since Austerlitz to force a quarrel on Prussia and had left his army cantoned in southern Germany within a few marches of the Thuringian Forest. It describes a Prussian army of about 110,000 Prussians and Saxons still living on Frederick the Great’s reputation, with most of its men on long furlough, old muskets, and laws that forbade requisitions even in war.",
        evidence: "fact",
        studies: [],
        refs: [
          { source: 1, locator: "ch. 25" },
          { source: 0, locator: "§§ 12–13" },
        ],
      },
      {
        title: "The battalion square",
        text: "In early October some 200,000 French crossed the Thuringian Forest in three columns close enough to support one another, which Napoleon called a battalion square, aiming to threaten Berlin and force the Prussians to fight. The Prussian command was divided. Prince Hohenlohe, commanding the right wing of the army in Saxony, proposed an advance to the Main while the Duke of Brunswick counselled defence; his NDB biographer blames Hohenlohe’s adviser Massenbach for operations that contradicted Brunswick’s strategy. On 10 October Prince Louis Ferdinand, covering Hohenlohe’s flank, was beaten and killed at Saalfeld.",
        evidence: "fact",
        studies: [],
        refs: [
          { source: 0, locator: "§ 14" },
          { source: 1, locator: "ch. 25" },
          { source: 2 },
        ],
      },
      {
        title: "Jena and Auerstedt",
        text: "On 13 October the Prussian main army began to withdraw north toward the Unstrut, leaving Hohenlohe and Rüchel as a rearguard. Napoleon, seeing Hohenlohe’s camps from the Landgrafenberg above Jena, believed the whole army was in front of him and concentrated there; on the 14th he defeated Hohenlohe, who had abandoned the height, in the fog. The same day Davout’s single corps, ordered round by Kösen, met the Prussian main army at Auerstedt and held it until it retreated: Brunswick was mortally wounded and the reserve under Kalckreuth was not committed. Bernadotte, between the two fields at Dornburg, joined neither battle.",
        evidence: "fact",
        studies: ["jena-auerstedt"],
        refs: [
          { source: 0, locator: "§§ 16–18" },
          { source: 2 },
          { source: 1, locator: "ch. 25" },
        ],
      },
      {
        title: "The collapse of Prussia",
        text: "Pursuit turned defeat into collapse. Erfurt surrendered with 16,000 men on 16 October, and Davout entered Berlin. On 28 October Murat caught Hohenlohe at Prenzlau and persuaded him that he was surrounded; on Massenbach’s advice Hohenlohe surrendered with about 12,000 men, and his NDB biographer notes that this set off further capitulations. Spandau, Stettin, Küstrin, Magdeburg and Hameln opened their gates, and Blücher surrendered at Lübeck on 7 November. On 21 November Napoleon issued the Berlin Decree declaring the British Isles blockaded, the foundation of the Continental System.",
        evidence: "fact",
        studies: [],
        refs: [
          { source: 1, locator: "ch. 25, ch. 26" },
          { source: 2 },
          { source: 0, locator: "§ 19" },
        ],
      },
      {
        title: "Poland and Eylau",
        text: "Frederick William refused Napoleon’s terms and fought on with Russia. Davout entered Warsaw on 30 November, and the Russians came west. The Britannica stresses that Polish roads, really tracks, and the shortage of transport defeated French methods: the December operations around Pultusk let the Russians escape, and the army went into winter quarters. In January Bennigsen moved west toward Danzig; Napoleon moved to cut him off from Russia, but Cossacks captured his orders. Bennigsen stood at Eylau, and on 7–8 February 1807 fought what Rose calls the bloodiest battle in Europe since Malplaquet. Augereau’s corps, attacking in a snowstorm, was wrecked. Bennigsen withdrew when Ney arrived, and the French were too exhausted to pursue.",
        evidence: "fact",
        studies: ["eylau"],
        refs: [
          { source: 1, locator: "ch. 26" },
          { source: 0, locator: "§§ 20–24" },
        ],
      },
      {
        title: "Friedland and Tilsit",
        text: "In the spring Napoleon rebuilt his army while Danzig was besieged and surrendered. In June Bennigsen attacked Ney, then fell back to an entrenched camp at Heilsberg, where he beat off the French with heavy loss before retreating again. Trying to get between Napoleon and Königsberg, he crossed the Alle at Friedland, and on 14 June, the anniversary of Marengo, his army was trapped against the river and destroyed. Königsberg fell the next day. At Tilsit on 7 July Russia made peace and a secret alliance with France. Prussia’s Polish lands became the Duchy of Warsaw under the King of Saxony, Danzig became a free city with a French garrison, and Prussia kept only Silesia and its old lands between the Elbe and the Niemen.",
        evidence: "fact",
        studies: ["friedland"],
        refs: [
          { source: 1, locator: "ch. 26, ch. 27" },
          { source: 0, locator: "§§ 24–25" },
        ],
      },
      {
        title: "Why Prussia fell",
        text: "The Britannica blames the Prussian generals for letting their army be beaten piecemeal, though its men fought well, and finds a deeper cause in the divorce of the army from the nation: Prussian troops starved among civilians the law protected, and townspeople welcomed the French pursuers. Rose writes that Prussia was overthrown before the first shot was fired. Hohenlohe’s NDB biographer credits his personal courage but finds no clear strategic idea. In Poland the same Britannica article shows the limits of the French system, when Napoleon found for the first time that he had asked more than his men could give.",
        evidence: "interpretation",
        studies: [],
        refs: [
          { source: 0, locator: "§§ 12, 17, 19, 23" },
          { source: 1, locator: "ch. 25" },
          { source: 2 },
        ],
      },
      {
        title: "Where the sources disagree",
        text: "Rose dates Davout’s entry into Berlin to 25 October, the Britannica to the 26th. The Britannica dates the fall of Danzig to 5 May and the attack at Heilsberg to 11 June; Rose gives 24 May and 10 June. Pultusk was claimed by the Russians as a drawn fight in their favour while Napoleon’s bulletin announced a brilliant victory. At Eylau each side minimized its own losses and magnified the enemy’s; Rose estimates about 25,000 out of action on each side from some 75,000 each.",
        evidence: "uncertainty",
        studies: ["eylau"],
        refs: [
          { source: 1, locator: "ch. 25, ch. 26" },
          { source: 0, locator: "§§ 19, 23–25" },
        ],
      },
    ],
    sources: [
      ebNapoleonic,
      rose,
      ndb(
        "33338",
        "Hohenlohe-Ingelfingen, Friedrich Ludwig Fürst zu — Günter Richter (Neue Deutsche Biographie 9, 1972)",
      ),
    ],
  },
  "war-of-the-fifth-coalition": {
    summary:
      "Austria’s war of 1809: an offensive into Bavaria turned back around Eckmühl, Vienna taken, Napoleon’s first defeat at Aspern-Essling and the Austrian defeat at Wagram, ending in the Treaty of Schönbrunn.",
    narrative: [
      {
        title: "Austria rearms",
        text: "After Austerlitz, Rose writes, Napoleon had neither won Austria nor crushed it. Under the minister Stadion and with the Archduke Charles’s army reforms, Austria prepared to strike while Napoleon’s best troops were in Spain. Its NDB biographer says Charles, who had favoured a long peace and even an alliance with France, yielded unwillingly to the war party. The 1911 Britannica notes that the Austrians had adopted French skirmishers and columns but that their corps commanders still lacked independence and their orders moved slowly. Napoleon called up the conscripts of 1810 early and ordered his army to concentrate between Regensburg, Landshut, Augsburg and Donauwörth by 15 April, sending Berthier ahead to command until he arrived.",
        evidence: "fact",
        studies: [],
        refs: [
          { source: 1, locator: "ch. 30" },
          { source: 2 },
          { source: 0, locator: "§§ 26–27" },
        ],
      },
      {
        title: "Berthier’s gap",
        text: "On 9 April the Austrian main army crossed the Inn, and two more corps advanced from Bohemia on Regensburg; on 6 April Charles had proclaimed that the freedom of Europe had taken refuge under Austria’s banners. Berthier misread his instructions and held Davout at Regensburg while sending Lefebvre back toward Landshut, opening a gap of seventy-six miles between the French wings. Napoleon reached Donauwörth early on 17 April, reprimanded Berthier and began drawing the army together on Ingolstadt. The Austrians, slow and uncertain where the French were, moved toward Regensburg to unite with their Bohemian corps instead of striking either wing.",
        evidence: "fact",
        studies: [],
        refs: [
          { source: 0, locator: "§§ 28–29" },
          { source: 1, locator: "ch. 30" },
        ],
      },
      {
        title: "Eckmühl and the road to Vienna",
        text: "In five days of fighting the French drove the Austrian left wing south toward Landshut and then, on 22 April, turned north and beat Charles at Eckmühl; the Britannica notes that the French marched seventeen to nineteen miles that day against the Austrians’ ten. Napoleon halted the pursuit when his corps commanders protested their men’s fatigue, and Charles crossed to the north bank of the Danube. Regensburg was stormed on the 23rd, Napoleon being slightly wounded. Charles retreated through Bohemia while Hiller, on the south bank, checked the French at Ebelsberg at a cost to them of 4,000 men. Vienna fell in mid-May.",
        evidence: "fact",
        studies: ["eckmuhl"],
        refs: [
          { source: 0, locator: "§§ 29–31" },
          { source: 1, locator: "ch. 30" },
        ],
      },
      {
        title: "Aspern-Essling",
        text: "Charles gathered his army on the far bank opposite Vienna and let the French cross by the island of Lobau. On 21–22 May he defeated them at Aspern and Essling, a defeat the Britannica calls the first ever inflicted on Napoleon; the bridges behind the French were broken by the flooded river, and Lannes was mortally wounded. More than 100,000 men and at least 20,000 wounded crowded onto Lobau. Napoleon’s generals advised retreat; he decided to stay and renew the attack. Rose thinks a more ruthless Austrian commander might have driven the French into the river.",
        evidence: "fact",
        studies: ["aspern-essling"],
        refs: [
          { source: 0, locator: "§ 32" },
          { source: 1, locator: "ch. 30" },
          { source: 2 },
        ],
      },
      {
        title: "Wagram",
        text: "For six weeks Napoleon turned Lobau into a fortress and brought up every available corps, among them Eugène’s army from Italy, which had beaten the Archduke John at Raab. On the stormy night of 4 July his bridges were thrown across on the east side of the island while a cannonade held attention on the north, outflanking the Austrian earthworks. At Wagram on 5–6 July Charles’s right drove back Masséna, but Macdonald broke into his centre and Davout took Neusiedel on the left. The Archduke John, ordered up from Pressburg, arrived too late. The Austrians retreated, leaving few unwounded prisoners and only nine guns. An armistice was agreed at Znaim, after a last action there on 11 July.",
        evidence: "fact",
        studies: ["wagram"],
        refs: [
          { source: 1, locator: "ch. 30" },
          { source: 0, locator: "§ 32" },
          { source: 2 },
        ],
      },
      {
        title: "The Peace of Schönbrunn",
        text: "Charles gave up his command on 23 July. Britain’s expedition to Walcheren failed, and the risings in Germany led by Schill and the Duke of Brunswick were crushed. By the Treaty of Schönbrunn on 14 October Austria recognized Joseph Bonaparte as King of Spain, gave Salzburg and the Innviertel for Bavaria and ceded lands in Friuli, Carinthia and Carniola to France. The Tyrolese, who had risen for the Emperor Francis, were abandoned; Hofer was taken and shot at Mantua on Napoleon’s order. Metternich replaced Stadion and, Rose writes, chose a policy of tacking and flattering; the marriage of Napoleon to the Archduchess Marie Louise followed in 1810.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 2 }, { source: 1, locator: "ch. 30" }],
      },
      {
        title: "A costlier kind of victory",
        text: "Rose judges that Austria was both too late and too soon: too late to catch the French leaderless, too soon to profit from its reforms. He calls Wagram one of the greatest battles in the number of men engaged and one of the least decisive, and sees in the panic of French conscripts at its close a decline in the Grande Armée. The Britannica says the campaign shook the marshals’ faith in Napoleon’s judgement and deepened French opposition to conscription. Charles’s NDB biographer portrays a commander who met Napoleon mainly on the defensive and lived under the overwhelming impression of his opponent.",
        evidence: "interpretation",
        studies: [],
        refs: [
          { source: 1, locator: "ch. 30" },
          { source: 0, locator: "§ 33" },
          { source: 2 },
        ],
      },
      {
        title: "Where the sources disagree",
        text: "The Britannica has Murat enter Vienna on 12 May; Rose dates its surrender to the 13th. The Britannica puts 200,000 French within call by the end of June, Rose 180,000 at Wagram. The older ADB article on the same page as the NDB entry dates the armistice of Znaim to 12 July, after the action of the 11th. Rose says Charles sent Napoleon a request for peace after his defeats in Bavaria; neither German biography mentions it.",
        evidence: "uncertainty",
        studies: [],
        refs: [
          { source: 0, locator: "§§ 31–32" },
          { source: 1, locator: "ch. 30" },
          { source: 2 },
        ],
      },
    ],
    sources: [
      ebNapoleonic,
      rose,
      ndb(
        "57317",
        "Karl, Erzherzog von Österreich — Johann Christoph Allmayer-Beck (Neue Deutsche Biographie 11, 1977), with Adam Wolf’s ADB article (1882)",
      ),
    ],
  },
  "russian-campaign-of-1812": {
    summary:
      "Napoleon’s invasion of Russia in 1812: the long Russian retreat, Smolensk and Borodino, the occupation and burning of Moscow, and the retreat that destroyed the Grande Armée.",
    narrative: [
      {
        title: "The road to war",
        text: "Rose traces the break between Napoleon and Alexander through the years after Tilsit: Russia’s imperfect observance of the Continental System, the enlargement of the Duchy of Warsaw in 1809 and Napoleon’s ambiguity about Poland, and the Tsar’s refusal of his sister’s hand. In 1812 Napoleon gathered an enormous army drawn from France, the Confederation of the Rhine, Italy, Poland and smaller states, with Austrian and Prussian contingents on its flanks. The Russians planned to give ground. Barclay de Tolly, the war minister commanding the First Army, argued for avoiding a decisive battle and drawing the enemy into the country, a policy that, his NDB biographer notes, exposed him as a foreigner to court intrigue; Rose adds that Scharnhorst had advised the Tsar on the same lines.",
        evidence: "fact",
        studies: [],
        refs: [
          { source: 1, locator: "ch. 32" },
          { source: 3 },
          { source: 0, locator: "§ 34" },
        ],
      },
      {
        title: "Into Lithuania",
        text: "The Grande Armée crossed the Niemen near Kovno at the end of June and took Vilna. The 1911 Britannica describes the damage done in the first days: green fodder gave the horses colic and cost the mounted arms a third of their strength in ten days, men died of sunstroke and straggling began. Supplies from Danzig were lost to British cruisers or used up by the transport horses, and the troops lived by marauding. Jérôme, slow at Grodno, let Bagration’s Second Army escape and gave up his command. Barclay fell back to the camp at Drissa and then to Vitebsk, refusing battle each time the French closed. The Britannica reckons that in five weeks the army had lost at least a third of its strength.",
        evidence: "fact",
        studies: [],
        refs: [
          { source: 0, locator: "§ 35" },
          { source: 1, locator: "ch. 32" },
        ],
      },
      {
        title: "Smolensk and Borodino",
        text: "The two Russian armies united near Smolensk. The French attacked the city on 16 August; the Russians held its old walls and withdrew on the night of the 17th, having cost the French, by Rose’s count, 12,000 killed or wounded. Napoleon had told Metternich he would not go beyond Smolensk that year, but the hope of a decisive battle drew him on. Wilson, the British commissioner with the Russian army, describes the discontent at the abandonment of city after city, until on 29 August Kutuzov superseded Barclay. Kutuzov stood at Borodino, and on 7 September Napoleon attacked the Russian centre and left head-on. The Russians were driven back but not broken, and Napoleon did not commit his Guard. Bagration was mortally wounded.",
        evidence: "fact",
        studies: ["smolensk-1812", "borodino"],
        refs: [
          { source: 0, locator: "§§ 36–37" },
          { source: 1, locator: "ch. 32" },
          { source: 2 },
        ],
      },
      {
        title: "Moscow",
        text: "Kutuzov reported to the Tsar that the enemy had not gained an inch of ground and was made a field marshal; Wilson calls the despatch uncandid, since the army was already retreating. At a council at Fili on 13 September, Wilson writes, Barclay spoke for retreat and Bennigsen for a battle, and Kutuzov decided to give up Moscow without fighting. Napoleon entered on 14 September. Rose notes that the people and stores were gone and that the governor, Rostopchin, had released the prisoners and removed the fire engines; fires broke out and burned for days. Napoleon sent overtures to the Tsar, and General Lauriston to Kutuzov’s camp on 4 October, but Alexander kept his vow not to treat while a French soldier stood on Russian soil.",
        evidence: "fact",
        studies: [],
        refs: [
          { source: 2 },
          { source: 1, locator: "ch. 32" },
          { source: 0, locator: "§ 38" },
        ],
      },
      {
        title: "Maloyaroslavets",
        text: "On 18 October the Russians surprised Murat’s advanced guard at Tarutino. Napoleon had already decided to leave; he marched out on the 19th, south-west toward Kaluga and the unravaged country. At Maloyaroslavets on 24 October Eugène’s corps fought its way into the town against Dokhturov. Wilson says Kutuzov, with over 80,000 men in position, announced that he would finish the war there, but in the night ordered a withdrawal and on the 26th fell back fifteen miles toward Kaluga, leaving the way open. Napoleon, for his part, turned north to the Smolensk road, through the country the armies had already stripped on the way to Moscow.",
        evidence: "fact",
        studies: ["maloyaroslavets"],
        refs: [
          { source: 2 },
          { source: 0, locator: "§ 38" },
          { source: 1, locator: "ch. 32" },
        ],
      },
      {
        title: "Retreat to the Berezina",
        text: "Kutuzov followed on a parallel road, leaving the Cossacks and his advanced guards to harass the columns, and winter weather set in during the first week of November. The army reached Smolensk with, the Britannica says, not more than 50,000 men, rested from 9 to 14 November, and fought its way past the Russians at Krasnoi, where Ney’s rearguard was cut off and rejoined with 800 of its 6,000 men. Chichagov’s army from the south then seized the bridge at Borisov on the Berezina and burned it. A ford was found upstream at Studianka; Eblé’s pontonniers built bridges, finished on the afternoon of 26 November, and Oudinot, Victor and Ney held off attacks on both banks until the last organized troops crossed on the 28th. Thousands of stragglers were left behind.",
        evidence: "fact",
        studies: ["berezina"],
        refs: [
          { source: 0, locator: "§§ 39–40" },
          { source: 1, locator: "ch. 32" },
        ],
      },
      {
        title: "The end of the Grande Armée",
        text: "On 5 December, at Smorgoni, Napoleon handed the command to Murat and left for Paris to raise a new army. The cold now set in hard; Vilna was abandoned in panic. Rose says that of the army that had crossed the Niemen only some 20,000 men recrossed it in the middle of December, while the Austrian and Prussian contingents fell back almost intact. On 30 December the Prussian corps under Yorck signed the Convention of Tauroggen with the Russians. Wilson records that Kutuzov’s main army followed at an average of about ten miles a day and reached the Berezina only on 1 December.",
        evidence: "fact",
        studies: [],
        refs: [
          { source: 1, locator: "ch. 32" },
          { source: 0, locator: "§ 41" },
          { source: 2 },
        ],
      },
      {
        title: "Weather, discipline and Kutuzov",
        text: "The 1911 Britannica argues that the disaster came from the army’s lack of march discipline more than from the weather: the frost came late, and the Berezina was not frozen when the army crossed it. Rose sees the root in Napoleon’s belief that Moscow was the heart of Russia, and in his refusal to halt at Smolensk. Wilson blames Kutuzov for letting the French escape after Maloyaroslavets and on the Dnieper, and Rose agrees that at Vyazma and Krasnoi a more pugnacious pursuit might have destroyed the army. The Britannica credits the Russian retreats of the summer, so unpopular at the time, with wearing the invaders down.",
        evidence: "interpretation",
        studies: [],
        refs: [
          { source: 0, locator: "§ 39" },
          { source: 1, locator: "ch. 32" },
          { source: 2 },
          { source: 3 },
        ],
      },
      {
        title: "Where the sources disagree",
        text: "Rose counts some 600,000 men in the invading host, including reserves and flank contingents; the Britannica gives 450,000 along the Niemen in June. The crossing is dated to 23 June by Rose and 24 June by the Britannica. At Borodino the Britannica has 128,000 French against 110,000 Russians, and losses of 25,000 French and 38,000 Russians; Rose has about 125,000 French and puts the Russian loss near 40,000, with the French nearly as heavy. Rose dates the first winter storm to 6 November, the Britannica the first frost to 27 October and sharp cold to 8 November. Wilson, a British officer who pressed for a more aggressive war, is openly hostile to Kutuzov, and his judgements are given as his.",
        evidence: "uncertainty",
        studies: ["borodino"],
        refs: [
          { source: 1, locator: "ch. 32" },
          { source: 0, locator: "§§ 34–39" },
          { source: 2 },
        ],
      },
    ],
    sources: [
      ebNapoleonic,
      rose,
      wilson,
      ndb(
        "7305",
        "Barclay de Tolly, Michael Andreas Fürst von — Georg von Rauch (Neue Deutsche Biographie 1, 1953)",
      ),
    ],
  },
  "german-campaign-of-1813": {
    summary:
      "The War of Liberation in Germany, 1813: Napoleon’s new army won at Lützen, Bautzen and Dresden, but Austria joined the coalition and the allies closed on him at Leipzig.",
    narrative: [
      {
        title: "Prussia changes sides",
        text: "The Convention of Tauroggen became, in the 1911 Britannica’s words, the starting point of Prussia’s regeneration. Rose describes the chancellor Hardenberg deceiving the French and taking the king to Breslau, where Frederick William found himself carried along by national feeling; Prussia allied with Russia and declared war. On 28 February Blücher was given command of the field troops in Silesia, with Scharnhorst as chief of staff and Gneisenau as quartermaster-general, and the Landwehr was raised. Austria, Napoleon’s ally by marriage, declared itself neutral and offered to mediate.",
        evidence: "fact",
        studies: [],
        refs: [
          { source: 0, locator: "§ 42" },
          { source: 1, locator: "ch. 33" },
          { source: 2 },
          { source: 3 },
        ],
      },
      {
        title: "A new army",
        text: "In less than half a year, Rose writes, Napoleon raised an army nearly as large as the one lost in Russia, though most of it was young and untrained and its cavalry was weak. The Britannica notes that he had so far drawn relatively lightly on France, used the National Guard cohorts as a reservoir, and levied heavily in the Rhine Confederation and Italy; by the end of March more than 200,000 men were moving toward the Elbe. Eugène, with the remnant of the Grande Armée, had fallen back from Posen to the Elbe, leaving French garrisons isolated in Danzig and the fortresses of the Oder.",
        evidence: "fact",
        studies: [],
        refs: [
          { source: 1, locator: "ch. 33" },
          { source: 0, locator: "§§ 42–43" },
        ],
      },
      {
        title: "Lützen and Bautzen",
        text: "On 2 May the Russian and Prussian armies under Wittgenstein attacked what they took to be Napoleon’s advanced guard near Lützen and found his main army. He let his leading troops absorb the attack while he formed a reserve, then broke the allied line with massed artillery; for lack of cavalry there was no pursuit. Scharnhorst was mortally wounded. The allies gave up Dresden and took a fortified position at Bautzen, where on 20–21 May they were driven out but retreated in good order, leaving no trophies. On 26 May Blücher’s cavalry ambushed a French division at Haynau.",
        evidence: "fact",
        studies: ["lutzen-1813", "bautzen"],
        refs: [
          { source: 0, locator: "§§ 44–46" },
          { source: 1, locator: "ch. 33" },
          { source: 3 },
        ],
      },
      {
        title: "The armistice and Austria",
        text: "Napoleon then agreed to a suspension of arms, which the Britannica calls perhaps the gravest military error of his career and Rose his own death warrant. The allies used the summer well. News of Wellington’s victory at Vitoria arrived; at Dresden on 26 June Napoleon lost his temper with Metternich; and at Trachenberg on 12 July the allies agreed a common plan with an army of 200,000 in Bohemia. Gneisenau, governor-general of Silesia during the truce, organized the Landwehr and Landsturm. When the peace congress at Prague expired without agreement on 10 August, Austria joined the coalition. Rose gives the allies close to half a million men.",
        evidence: "fact",
        studies: [],
        refs: [
          { source: 0, locator: "§ 46" },
          { source: 1, locator: "ch. 33, ch. 34" },
          { source: 3 },
        ],
      },
      {
        title: "Dresden and the defeats around it",
        text: "Napoleon held the line of the Elbe and sent Oudinot against Berlin. He advanced on Blücher, who drew back, then hurried back when Schwarzenberg’s army came down on Dresden; the Britannica says his main body marched ninety miles in seventy-two hours. On 26–27 August he won his last great victory there, crushing the Austrian left in pouring rain. His lieutenants were beaten everywhere else. Bülow defeated Oudinot’s army at Grossbeeren on 23 August, Blücher routed Macdonald on the Katzbach on the 26th, Vandamme’s corps was destroyed at Kulm at the end of the month, and Ney was beaten at Dennewitz on 6 September. Rose counts five battles lost by the marshals in a fortnight.",
        evidence: "fact",
        studies: ["gross-beeren", "katzbach", "dresden", "dennewitz"],
        refs: [
          { source: 0, locator: "§§ 47–49" },
          { source: 1, locator: "ch. 35" },
          { source: 2 },
        ],
      },
      {
        title: "Closing on Leipzig",
        text: "Napoleon spent September moving between Dresden and the passes without bringing on a battle. Early in October Blücher marched north and crossed the Elbe at Wartenburg on the 3rd, joining Bernadotte’s Army of the North, while Schwarzenberg came round from Bohemia. Bavaria made terms with Austria; Rose notes that Napoleon had already decided on his move to Leipzig before he heard of it. After days of irresolution at Düben, the Britannica says, he concentrated around Leipzig.",
        evidence: "fact",
        studies: [],
        refs: [
          { source: 2 },
          { source: 1, locator: "ch. 35" },
          { source: 0, locator: "§§ 50–51" },
        ],
      },
      {
        title: "Leipzig and Hanau",
        text: "On 16 October Napoleon attacked Schwarzenberg south of Leipzig but could not break through, while Blücher took Möckern to the north. On the 18th the allies, now around 300,000 strong by Rose’s count, attacked from all sides; Bernadotte closed the gap to the north-east, and in the afternoon Saxon troops went over to the allies. The French retreated through the city on the 19th, and the bridge over the Elster was blown too early, trapping the rearguard: Rose counts thirty generals, 33,000 men and 260 guns taken. On the road to the Rhine, the Bavarian general Wrede tried to bar the way at Hanau on 30–31 October and was swept aside. The army crossed the Rhine at Mainz early in November, leaving some 190,000 men in German fortresses.",
        evidence: "fact",
        studies: ["leipzig", "hanau"],
        refs: [
          { source: 0, locator: "§§ 52–53" },
          { source: 1, locator: "ch. 35" },
        ],
      },
      {
        title: "Out-generalled",
        text: "Rose writes that Napoleon was out-generalled: he staked everything on the Elbe, a river line that could be turned as Mack’s Iller had been in 1805, while the allies aimed from the start at his communications through Leipzig. He gives the credit for the execution to Blücher and Gneisenau. Gneisenau’s NDB biographer describes Blücher’s headquarters as a political force in its own right, pressing against diplomatic caution for the complete defeat of Napoleon. The Britannica stresses Napoleon’s lack of cavalry and his strange irresolution after Dresden.",
        evidence: "interpretation",
        studies: [],
        refs: [
          { source: 1, locator: "ch. 35" },
          { source: 3 },
          { source: 0, locator: "§§ 46–51" },
        ],
      },
      {
        title: "Where the sources disagree",
        text: "The Britannica says the French, still more than 100,000 strong, soon outdistanced the pursuit after Leipzig; Rose says 40,000 armed men, with a larger crowd of unarmed stragglers, crossed at Mainz. The Britannica gives Wrede 50,000 men at Hanau and calls the French artillery’s work there practically the destruction of his force. Rose rejects the claim by some admirers that only Bavaria’s defection stopped Napoleon marching north. Blücher’s NDB biographer counts Lützen and Bautzen as honourable defeats for the Prussians.",
        evidence: "uncertainty",
        studies: ["hanau"],
        refs: [
          { source: 0, locator: "§ 53" },
          { source: 1, locator: "ch. 35" },
          { source: 2 },
        ],
      },
    ],
    sources: [ebNapoleonic, rose, blucher, gneisenau],
  },
  "campaign-in-france-1814": {
    summary:
      "The defence of France in early 1814: Napoleon’s victories over divided allied armies between the Marne and the Seine, the defeats at Laon and Arcis-sur-Aube, the fall of Paris and the first abdication.",
    narrative: [
      {
        title: "Across the Rhine",
        text: "On 1 December 1813 the allies declared that they made war on Napoleon’s domination, not on France; at Frankfurt they had suggested peace on the Rhine and the Alps. After a long halt, the party of Blücher and the fighting generals prevailed, and in the night of 1 January the Army of Silesia crossed the Rhine at Kaub, while Schwarzenberg’s much larger army came through Switzerland and Bernadotte’s army followed through the Netherlands. The Britannica says Napoleon could collect fewer than 80,000 men for the eastern frontier, with over 100,000 held by Wellington in the south. Rose describes him raising National Guards and conscripts and spending 55 million francs from his private treasure; Murat joined Austria on 11 January.",
        evidence: "fact",
        studies: [],
        refs: [
          { source: 1, locator: "ch. 36" },
          { source: 0, locator: "§ 54" },
          { source: 2 },
        ],
      },
      {
        title: "Brienne and La Rothière",
        text: "Napoleon attacked Blücher at Brienne on 29 January to keep him from joining Schwarzenberg, and drove him from the town. Blücher fell back toward Bar-sur-Aube, was joined by the Austrian advanced guard and turned on Napoleon at La Rothière. In snow and mud the French artillery was of little use, and at nightfall Napoleon withdrew to Troyes. Rose describes him entering Troyes to almost no cheers, with his army cast down by defeat and hunger.",
        evidence: "fact",
        studies: ["la-rothiere"],
        refs: [
          { source: 1, locator: "ch. 36" },
          { source: 0, locator: "§ 54" },
          { source: 2 },
        ],
      },
      {
        title: "The Six Days",
        text: "Blücher then moved down the Marne toward Paris with his corps widely separated for food and shelter, while Schwarzenberg advanced slowly along the Seine. From behind the Seine Napoleon struck north with fewer than 30,000 men into the gaps between Blücher’s corps and beat them in turn between 10 and 14 February, at Champaubert, Montmirail, Château-Thierry and Vauchamps. Rose says the Army of Silesia lost some 15,000 men in four days, and compares the strokes with Lonato and Castiglione. Blücher’s NDB biographer notes that he and Gneisenau then prevented the general retreat already being considered at allied headquarters.",
        evidence: "fact",
        studies: ["six-days-campaign"],
        refs: [
          { source: 0, locator: "§ 55" },
          { source: 1, locator: "ch. 36" },
          { source: 2 },
        ],
      },
      {
        title: "Montereau and Châtillon",
        text: "Schwarzenberg’s columns had meanwhile crossed the Seine at Bray and pushed toward Fontainebleau. Napoleon turned south, beat them at Mormant on 17 February and at Montereau on the 18th, where Pajol’s cavalry took the bridge, and the allied main army fell back to Bar-sur-Aube. At the Congress of Châtillon, opened on 5 February, the allies demanded the frontiers of 1791; Napoleon, encouraged by his victories, would not give up Belgium and the Rhine. By the Treaty of Chaumont, dated 1 March, Britain, Russia, Austria and Prussia bound themselves not to make a separate peace, to keep 150,000 men each in the field and, in Britain’s case, to pay £5 million in subsidies. The congress ended on 19 March.",
        evidence: "fact",
        studies: [],
        refs: [
          { source: 1, locator: "ch. 36, ch. 37" },
          { source: 0, locator: "§ 55" },
        ],
      },
      {
        title: "Laon",
        text: "Blücher took the offensive again toward Paris and, when Napoleon came after him, withdrew north across the Marne. Soissons surrendered to the allies on 3 March, letting him cross the Aisne and join the northern army. On 7 March Napoleon drove back the Russians on the plateau of Craonne at a cost of about 7,000 men to each side, and on 9–10 March he attacked the united army, now over 100,000 strong, at Laon and was defeated. Blücher fell ill with an eye infection and depression, and there was no pursuit; Napoleon retired to Reims.",
        evidence: "fact",
        studies: ["laon"],
        refs: [
          { source: 0, locator: "§ 56" },
          { source: 1, locator: "ch. 37" },
          { source: 2 },
        ],
      },
      {
        title: "Arcis-sur-Aube",
        text: "Schwarzenberg had begun to advance again, and fell back when Napoleon moved against his flank. Learning that Napoleon had crossed the Aube at Plancy with fewer than 20,000 men, Rose writes, he turned on him with about 100,000. On 20–21 March Napoleon fought at Arcis-sur-Aube, exposing himself freely, and on the 21st drew off.",
        evidence: "fact",
        studies: ["arcis-sur-aube"],
        refs: [
          { source: 1, locator: "ch. 37" },
          { source: 0, locator: "§ 56" },
        ],
      },
      {
        title: "Paris and the abdication",
        text: "Napoleon now marched east toward St Dizier to rally the garrisons of Lorraine, raise the country and fall on the allied communications. His plans fell into allied hands, together with letters describing the discontent in Paris, and the allies decided to ignore him and march on the capital. Marmont and Mortier were beaten at La Fère-Champenoise on the 25th, and after a day’s fighting on the heights north-east of Paris on 30 March, Marmont asked for terms and the city surrendered. Blücher, ill, gave up his command on 2 April. The Senate set up a provisional government under Talleyrand; on the night of 4–5 April Marmont’s corps was led into the allied lines, and Napoleon abdicated and accepted Elba.",
        evidence: "fact",
        studies: [],
        refs: [
          { source: 0, locator: "§ 57" },
          { source: 1, locator: "ch. 37" },
          { source: 2 },
        ],
      },
      {
        title: "A brilliant defence",
        text: "Rose calls the 1814 campaign the most glorious of Napoleon’s career, an example of a small undivided force striking at the separated parts of a larger one. The Britannica, writing of his generalship as a whole, says that in 1814 and 1815 he rose to each occasion in the presence of the enemy and lapsed between them. On the allied side, Blücher’s and Gneisenau’s biographers credit their headquarters with holding the coalition to the march on Paris against Austrian caution, and Rose gives Castlereagh the credit for the Treaty of Chaumont that kept the alliance together.",
        evidence: "interpretation",
        studies: [],
        refs: [
          { source: 1, locator: "ch. 36, ch. 37" },
          { source: 0, locator: "Military Character of Napoleon" },
          { source: 3 },
          { source: 2 },
        ],
      },
      {
        title: "Where the sources disagree",
        text: "The Britannica dates the battle of La Rothière to 2 February; Rose places it three days after Brienne and Blücher’s NDB biographer on 1 February, calling it a brilliant victory, while the Britannica describes fighting that simply ceased at nightfall. The Britannica attributes the Six Days’ victories to Montmirail against Sacken, Champaubert against Yorck and Étoges against Blücher; Rose describes Montmirail, Château-Thierry and Vauchamps. The Britannica has Paris give way on 31 March, Rose on the evening of the 30th.",
        evidence: "uncertainty",
        studies: ["la-rothiere"],
        refs: [
          { source: 0, locator: "§§ 54–57" },
          { source: 1, locator: "ch. 36, ch. 37" },
          { source: 2 },
        ],
      },
    ],
    sources: [ebNapoleonic, rose, blucher, gneisenau],
  },
  "waterloo-campaign": {
    summary:
      "The campaign of the Hundred Days in Belgium, June 1815: Napoleon struck between Wellington and Blücher, beat the Prussians at Ligny and was defeated at Waterloo by the two allied armies together.",
    narrative: [
      {
        title: "The Hundred Days",
        text: "Napoleon sailed from Elba with about a thousand men and landed near Cannes on 1 March 1815. At Laffrey, Rose writes, the first royal battalion sent against him refused to fire, and the army went over; Ney, who had promised to bring him back in an iron cage, declared for him on 14 March, and the Bourbons fled Paris. The allies resolved on 13 March to destroy him and bound themselves to put 150,000 men each in the field. The 1911 Britannica says he had by June raised 360,000 men for the defence of France, half of them fit for field service, but faced Austrian and Russian armies gathering on the Rhine and a revolt in the Vendée.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 0 }, { source: 1, locator: "ch. 38" }],
      },
      {
        title: "A blow at the hinge",
        text: "The allies meant Wellington’s and Blücher’s armies to wait in Belgium until the Austrians and Russians reached the Rhine about 1 July. Wellington’s army of about 93,000, of many nationalities, was spread west of the Brussels–Charleroi road with its base at Ostend; Blücher’s Prussians, about 90,000 by Rose’s figure, lay east of it around Namur. Napoleon decided to strike at Charleroi, the hinge between them, before the other armies came up, and by 14 June he had concentrated 124,000 men close to the frontier without the allies noticing. The Britannica faults him for leaving 56,500 men in secondary theatres, and for choosing Soult as chief of staff and Ney and Grouchy as wing commanders.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 0 }, { source: 1, locator: "ch. 39" }],
      },
      {
        title: "Across the Sambre",
        text: "On 15 June the French crossed the Sambre at Charleroi and Marchienne. Zieten’s Prussian corps fell back fighting toward Fleurus, buying a day for Blücher to concentrate; Bülow’s corps did not arrive in time because Gneisenau’s orders to it were too vague to convey the urgency. Wellington learned of the French advance only in the afternoon and, fearing a move round his right, concentrated slowly. At Quatre Bras a Dutch-Belgian brigade under Prince Bernhard stayed at the crossroads on its own initiative and held off Ney’s advance guard. The Britannica also tells how a report from Wellington’s intelligence officer in France was held back at the outposts and reached him only on the 18th.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 0 }, { source: 1, locator: "ch. 39" }],
      },
      {
        title: "Ligny and Quatre Bras",
        text: "On 16 June Blücher stood at Ligny with about 83,000 men against Napoleon’s 71,000, counting on Wellington’s conditional promise of help. Napoleon meant Ney to hold Wellington at Quatre Bras and send part of his wing against the Prussian flank. D’Erlon’s corps, called away by an aide, marched toward Ligny, was recalled by Ney and fought in neither battle. After hours of fighting for the villages Napoleon broke the Prussian centre in the evening; Blücher was pinned under his fallen horse. The Britannica gives the Prussian loss as about 12,000 men and 21 guns and the French as 8,500. At Quatre Bras Wellington, reinforced through the afternoon, held the crossroads and by nightfall had pushed Ney back to his start line.",
        evidence: "fact",
        studies: ["ligny"],
        refs: [{ source: 0 }, { source: 1, locator: "ch. 39" }, { source: 3 }],
      },
      {
        title: "To Wavre and Mont-Saint-Jean",
        text: "That night Gneisenau, standing in for Blücher, ordered the Prussian retreat north toward Tilly and Wavre instead of east toward their base, keeping the two allied armies within reach of each other. On the 17th Napoleon, believing the Prussians beaten and retreating toward Namur, sent Grouchy with 33,000 men and 110 guns to follow them, and Grouchy marched slowly to Gembloux. Ney did nothing to hold Wellington, who withdrew in a thunderstorm to a ridge at Mont-Saint-Jean, south of Waterloo, and in the early hours of the 18th received Blücher’s promise to march to his aid.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 0 }, { source: 2 }, { source: 1, locator: "ch. 39" }],
      },
      {
        title: "Waterloo",
        text: "On 18 June Wellington held the ridge with about 67,600 men and 156 guns, with garrisons in Hougoumont and La Haye Sainte, having left 17,000 more at Hal and Tubize to guard his right. Napoleon, with 74,000 men and 246 guns, waited until late morning for the ground to dry. The attack on Hougoumont, D’Erlon’s assault on the centre broken by the British heavy cavalry, and the massed cavalry charges against the squares all failed. Bülow’s Prussian corps, sighted early in the afternoon, attacked the French right at Plancenoit from about half past four, drawing in Lobau and the Young Guard. La Haye Sainte fell after six, but Zieten’s corps arrived on Wellington’s left, and about eight the Guard’s attack was repulsed. The French army broke, and Gneisenau led the Prussian pursuit through the night.",
        evidence: "fact",
        studies: ["waterloo"],
        refs: [
          { source: 0 },
          { source: 1, locator: "ch. 40" },
          { source: 2 },
          { source: 3 },
        ],
      },
      {
        title: "Wavre and the end",
        text: "Grouchy, urged by Gérard to march to the sound of the guns, kept on to Wavre, where Thielmann’s corps held him all day; Napoleon’s order to come west arrived too late. Hearing of Waterloo, Grouchy retreated skilfully to Namur and Paris. The Britannica puts the French loss on the 18th at over 40,000 men and almost all their artillery, Wellington’s at over 15,000 and the Prussians’ at 7,000. Napoleon abdicated again and in July surrendered to the British, who sent him to St Helena. The Prussians entered Paris in early July.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 0 }, { source: 2 }, { source: 3 }],
      },
      {
        title: "Why Napoleon lost",
        text: "The Britannica lists the causes: an army too small for its task, a Napoleon physically less than he had been, Ney’s failure to hold Wellington on the 17th, Grouchy’s failure to keep the Prussians away, Blücher’s loyalty to his ally and Wellington’s firmness. Rose stresses the lack of pursuit on the 17th, Napoleon’s contempt for Wellington, his underestimate of the Prussians and his vague orders to Grouchy. Gneisenau’s NDB biographer calls him the real conqueror of Napoleon for his insistence on destroying the enemy army.",
        evidence: "interpretation",
        studies: [],
        refs: [{ source: 0 }, { source: 1, locator: "ch. 40" }, { source: 2 }],
      },
      {
        title: "Where the sources disagree",
        text: "The retreat to Wavre is the chief dispute. The Britannica thinks Gneisenau chose Wavre to restore his communications rather than to help Wellington, and credits Blücher and Grolmann with bringing the army to Waterloo. Rose thinks Gneisenau first aimed to reunite the Prussian wings but soon saw the chance of joining Wellington. Gneisenau’s NDB biographer says recent research shows he acted entirely in Blücher’s sense. The Britannica says Napoleon’s physical strength was impaired; Rose finds no trustworthy evidence of decline during the campaign. Rose, citing Houssaye, calls Napoleon’s claim that his cavalry drew Wellington’s 17,000 men to Hal a fabrication. Blücher’s biographer has him occupy Paris on 3 July, Gneisenau’s the Prussians enter it on 7 July.",
        evidence: "uncertainty",
        studies: ["waterloo"],
        refs: [
          { source: 0 },
          { source: 1, locator: "ch. 39, ch. 40" },
          { source: 2 },
          { source: 3 },
        ],
      },
    ],
    sources: [ebWaterloo, rose, gneisenau, blucher],
  },
  "serbian-campaign-of-1914": {
    summary:
      "Austria-Hungary’s three invasions of Serbia in 1914, beaten back on Cer, the Drina and the Kolubara, with the Serbian and Montenegrin advances into Syrmia and Bosnia between them.",
    narrative: [
      {
        title: "War on an exhausted Serbia",
        text: "Austria-Hungary declared war on Serbia on 28 July 1914, a month after the assassination in Sarajevo, and Montenegro joined the Serbs. Bjelajac describes a Serbian army caught unprepared after the two Balkan Wars, short of rifles, artillery, ammunition, uniforms and horses, which Prime Minister Pašić reckoned needed three years to rearm. Mobilization was declared on the evening of 25 July and completed in three days; Tasić puts the force raised at about 400,000 men, with some 40,000 in Montenegro’s militia-like army. The Habsburg command expected a quick punitive campaign that would free its troops for Russia, but one of its three armies had to be sent north against the Russians. The Serbian plan was to stay on the defensive and hold down as many Austro-Hungarian troops as possible.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 1 }, { source: 0 }, { source: 2 }],
      },
      {
        title: "Cer",
        text: "Field Marshal Putnik expected the attack from the north, across the Sava and Danube, but General Potiorek’s armies came from Bosnia, as Conrad von Hötzendorf had long wanted, forcing the Serbs to shift west. Bjelajac dates the invasion toward Loznica and Šabac to 12 August. On the slopes of Cer Mountain the Serbian Second Army threw the invaders back across the border, with heavy losses among the Austro-Hungarian officers and NCOs; Tasić calls it the first Allied victory of the war. During the advance Austro-Hungarian troops killed civilians in Šabac and the Mačva region, against a background of anti-Serbian propaganda and fear of irregulars who looked like civilians.",
        evidence: "fact",
        studies: ["cer"],
        refs: [{ source: 0 }, { source: 1 }, { source: 3 }],
      },
      {
        title: "Into Syrmia and Bosnia",
        text: "The Allies, Bjelajac writes, overestimated the Serbian army and insisted on an offensive across the border, and the Serbs reluctantly sent their First Army and part of the Second over the Sava into Syrmia. Further south the Užice Army, with the Montenegrins, crossed the upper Drina toward Sarajevo. Tasić records the capture of Pljevlja and Višegrad and then of Pale near Sarajevo, until a Habsburg counter-offensive in mid-October, after the battle of Glasinac, forced the Serbs and Montenegrins back over the Drina.",
        evidence: "fact",
        studies: ["syrmia-1914", "romanija-1914"],
        refs: [{ source: 1 }, { source: 0 }],
      },
      {
        title: "The Drina",
        text: "Potiorek’s second offensive came across the Drina in September. Tasić describes a series of clashes with heavy losses on both sides that ended in stalemate and a short period of trench warfare in October; Bjelajac speaks of fifty-five days of entrenched fighting during which the Serbian artillery ran out of ammunition.",
        evidence: "fact",
        studies: ["drina-1914"],
        refs: [{ source: 0 }, { source: 1 }],
      },
      {
        title: "The Kolubara",
        text: "The third offensive began on 6 November. Outnumbered and short of shells, the Serbs fell back fifty to sixty kilometres and gave up Belgrade, which the Austro-Hungarians entered on 2 December; Ristović notes that General Sarkotić had already been named governor-general for the coming occupation. The retreat let the Serbian army regroup and receive ammunition, and on 3 December it struck the overstretched invaders, General Mišić’s First Army breaking through first. Within about two weeks the Austro-Hungarians had been driven from Serbia, leaving many prisoners, and Belgrade was retaken in mid-December.",
        evidence: "fact",
        studies: ["kolubara"],
        refs: [{ source: 0 }, { source: 2 }, { source: 3 }, { source: 1 }],
      },
      {
        title: "The price of victory",
        text: "Tasić cites the Austro-Hungarian General Staff’s figures: of 450,000 men and 12,000 officers engaged against Serbia in 1914, some 275,000 were lost, killed, wounded, missing, captured or sick, among them 7,600 officers. Serbian losses were about 163,000 officers and men. Neither side could attack again, and from January to October 1915 the front was quiet while typhus and cholera ravaged soldiers, civilians and prisoners alike. Hall notes that the victories raised Serbian hopes of gaining Bosnia, Dalmatia and Vojvodina after the war.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 0 }, { source: 2 }],
      },
      {
        title: "Why the invasions failed",
        text: "Tasić blames Austro-Hungarian planning that underestimated the Serbs and chose the Bosnian approach for political reasons, and he notes that Habsburg reports credited Serbian irregulars with disrupting supply lines, a fear that fed reprisals against civilians. Bjelajac stresses Serbian endurance in spite of material shortages, and the pressure from allies who expected more than the army could give. Ristović treats the atrocities in Mačva as the first stage of the occupation policy that followed in 1915.",
        evidence: "interpretation",
        studies: [],
        refs: [{ source: 0 }, { source: 1 }, { source: 3 }],
      },
      {
        title: "Where the sources disagree",
        text: "Tasić dates the battle of Cer to 17–19 August, Bjelajac to 16–20 August and Hall to 16–25 August. Hall has the Austro-Hungarians expelled by 15 December; Ristović has Belgrade liberated on the 16th. Bjelajac counts the Habsburg losses of 1914 at 273,813 against Tasić’s 275,000, and distinguishes the 400,000 men mobilized from the roughly 250,000 combatants of the operational army.",
        evidence: "uncertainty",
        studies: ["cer"],
        refs: [{ source: 0 }, { source: 1 }, { source: 2 }, { source: 3 }],
      },
    ],
    sources: [tasic, bjelajac, hallBalkans, ristovic],
  },
  "east-prussian-campaign": {
    summary:
      "The Russian invasion of East Prussia in August–September 1914, destroyed at Tannenberg and driven out after the Masurian Lakes.",
    narrative: [
      {
        title: "Russia keeps its promise",
        text: "Bound by treaty to help France, Russia attacked Germany long before the six weeks German planners had allowed for its mobilization; Steinberg notes that it invaded East Prussia fifteen days after mobilizing. Dowling describes the plan: two armies, twenty-nine infantry divisions, against East Prussia, and four armies against Austria-Hungary, while Germany left a single army, the Eighth, to defend the province.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 1 }, { source: 0 }],
      },
      {
        title: "Gumbinnen",
        text: "General Zhilinsky sent Rennenkampf’s First Army toward Königsberg and Samsonov’s Second Army around the Masurian Lakes to the south, to trap the Germans between them. The two armies marched some ninety kilometres apart and communicated by courier. Rennenkampf beat the Germans at Stallupönen on 17 August and Gumbinnen on 20 August, and the German commander Prittwitz ordered a retreat behind the Vistula; Moltke replaced him with Hindenburg, with Ludendorff as chief of staff. Ludendorff writes that when they reached Marienburg on 23 August the staff, led by Grünert and Lieutenant-Colonel Hoffmann, had already given up the retreat.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 0 }, { source: 1 }, { source: 2 }],
      },
      {
        title: "Tannenberg",
        text: "Rennenkampf halted after Gumbinnen, while Zhilinsky urged Samsonov forward. The Germans moved almost their whole army south against the Second Army, leaving a cavalry screen facing Rennenkampf. Ludendorff writes that the plan took shape between 24 and 26 August and depended entirely on Rennenkampf’s slowness. From 26 August German corps turned both of Samsonov’s flanks; the centre was destroyed and Samsonov killed himself on 30 August. Dowling puts the Russian loss at nearly 125,000 men and over 500 guns against German casualties of 10,000 to 15,000. Ludendorff counts over 90,000 prisoners, calls the story of Russians drowned in the marshes a myth, and says the battle was named Tannenberg at his suggestion.",
        evidence: "fact",
        studies: ["tannenberg"],
        refs: [{ source: 0 }, { source: 2 }],
      },
      {
        title: "The Masurian Lakes",
        text: "Reinforced by two corps from the west, the Eighth Army turned on Rennenkampf, pinning his front on 7 September and striking his flanks on the 9th. Rennenkampf saw the danger, counter-attacked on 11 September and escaped; his army was back on Russian soil by the 13th. Dowling estimates that it inflicted nearly 70,000 casualties and lost about 100,000; Ludendorff, who took 45,000 prisoners this time, thought Rennenkampf had never meant to make a serious stand.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 0 }, { source: 2 }],
      },
      {
        title: "Victory in the north, defeat in the south",
        text: "In Galicia the Russians did far better against Austria-Hungary, taking Lemberg on 3 September and inflicting losses of over 300,000 men on the Habsburg army. Dowling concludes that the German successes in East Prussia offset the Habsburg collapse and stabilized the Eastern Front for the Central Powers; Steinberg adds that they bought Germany time in France and made Hindenburg and Ludendorff national heroes.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 0 }, { source: 1 }],
      },
      {
        title: "Command failures",
        text: "Steinberg rejects the old charge that Rennenkampf left Samsonov to his fate out of personal animosity: he had outrun his supplies, and it was Zhilinsky who lost control and failed to tell Samsonov where the First Army was. He sees in this failure of commanders to support one another a pattern that marked the Russian army for the rest of the war. Dowling adds the Germans’ aerial reconnaissance and the Russians’ unencrypted radio messages. Ludendorff insists that the battle was not fought to a prepared plan but decided as the situation unfolded.",
        evidence: "interpretation",
        studies: [],
        refs: [{ source: 1 }, { source: 0 }, { source: 2 }],
      },
      {
        title: "Where the sources disagree",
        text: "Dowling credits the plan of concentrating against Samsonov to Hoffmann, drafted before Hindenburg and Ludendorff arrived; Ludendorff describes it taking shape under his direction from 24 to 26 August. Dowling’s Russian loss of nearly 125,000 at Tannenberg includes killed and wounded as well as the 90,000-odd prisoners Ludendorff counts.",
        evidence: "uncertainty",
        studies: ["tannenberg"],
        refs: [{ source: 0 }, { source: 2 }],
      },
    ],
    sources: [dowling, steinberg, ludendorff1],
  },
  "western-front-in-1914": {
    summary:
      "The war of movement in France and Belgium in 1914: the German sweep through Belgium, the Allied counter-stroke on the Marne, the race to the sea and the first battle of Ypres.",
    narrative: [
      {
        title: "Through Belgium",
        text: "Krause explains Germany’s plan as the answer to a two-front war: overwhelm France quickly through Belgium, then turn on slower-mobilizing Russia. On 3 August 1914 German armies entered Belgium and Luxembourg, and Britain declared war the next day. The forts of Liège and Namur fell within days to heavy German and Austrian howitzers.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 0 }],
      },
      {
        title: "The frontiers and the retreat",
        text: "France attacked into Alsace and Lorraine and met disaster: Krause describes poorly led formations advancing without reconnaissance, and France lost over 300,000 dead in 1914. The French armies and the British Expeditionary Force then retreated for weeks before the German right wing. Le Gall notes that the French infantry learned fast, digging and using trenches by September.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 0 }, { source: 1 }],
      },
      {
        title: "The Marne",
        text: "Covering so wide an arc, the German First and Second Armies drifted apart, and British aircraft spotted the gap. On 5 September Joffre persuaded Sir John French to join a counter-attack, and French and British troops drove into the gap along a front of some 300 kilometres; some French reinforcements were carried in Paris taxis. With the French government moved to Bordeaux and German troops some seventy kilometres from Paris, the Germans, exhausted and short of supplies, fell back to a line behind Soissons and Reims.",
        evidence: "fact",
        studies: ["marne-1914"],
        refs: [{ source: 0 }, { source: 1 }],
      },
      {
        title: "Race to the sea and Ypres",
        text: "Each side then tried to turn the other’s northern flank until the front reached the North Sea. At Ypres in October and November the Germans made the last attempts to break through before winter; Krause calls them costly failures against even the fragmentary trenches of that autumn, and a French attack in Artois in December fared no better. Falkenhayn, who had replaced Moltke as chief of the General Staff, writes that the Allied offensive in Flanders was broken and a continuous German front established from the Swiss frontier to the sea, but that Belgian inundations stopped his right wing and his hastily trained young reserve corps, led largely by older officers, could not force a decision.",
        evidence: "fact",
        studies: ["first-ypres"],
        refs: [{ source: 0 }, { source: 2 }],
      },
      {
        title: "How the stalemate came",
        text: "Krause argues that the deadlock was the product of rapid innovation rather than stodgy conservatism: trench systems could not be broken by hasty attacks but had to be methodically destroyed by heavy artillery, and the armies spent four years devising ever more complex attacks against ever deeper defences. Falkenhayn believed that perseverance at Ypres might have brought complete success; Le Gall stresses the logistical exhaustion of armies advancing far from their railheads.",
        evidence: "interpretation",
        studies: [],
        refs: [{ source: 0 }, { source: 2 }, { source: 1 }],
      },
      {
        title: "Where the sources disagree",
        text: "Krause dates the Allied attack into the German gap from 5 September; Le Gall gives the battle of the Marne as 6 to 11 September. Falkenhayn’s view that a breakthrough at Ypres was within reach is not shared by Krause, who writes that the attacking infantry had no chance of success with the artillery support available.",
        evidence: "uncertainty",
        studies: ["marne-1914"],
        refs: [{ source: 0 }, { source: 1 }, { source: 2 }],
      },
    ],
    sources: [krause, leGall, falkenhayn],
  },
  "dardanelles-campaign": {
    summary:
      "The Allied attempt of 1915 to force the Dardanelles and take Constantinople, first by sea and then by landings on the Gallipoli peninsula, ending in evacuation in January 1916.",
    narrative: [
      {
        title: "The straits",
        text: "The Ottoman Empire, its army being rebuilt by a German mission under General Liman von Sanders, entered the war after its fleet raided Russian Black Sea ports on 29 October 1914. Skinner writes that a British bombardment of the Dardanelles forts on 3 November only spurred the defenders, and that Churchill then won Kitchener’s support for a combined operation to force the straits and seize Constantinople. Baş adds that the Ottoman mobilization had been badly planned and that the high command relied almost entirely on German planners.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 0 }, { source: 1 }],
      },
      {
        title: "The naval attack",
        text: "By March 1915 the Ottoman fortified area had some 230 mobile guns and howitzers alongside 82 fixed guns, with dense minefields in the straits. An Allied squadron began shelling the forts on 19 February, and on 18 March Admiral de Robeck tried to force the narrows. Mines and gunfire sank three Allied warships, and the attempt was given up; Baş puts the Turkish casualties of the day at 79 dead and wounded. Hamilton, who watched the repulse, then prepared an amphibious assault.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 0 }, { source: 1 }],
      },
      {
        title: "The landings",
        text: "On 25 April 1915 the British 29th Division landed at Cape Helles and the Australian and New Zealand Army Corps north of Gaba Tepe, at what became Anzac Cove, with French and naval feints elsewhere. At Helles the defenders held the attackers to shallow beachheads. Above Anzac, Lieutenant-Colonel Mustafa Kemal led his 19th Division into a counter-attack on his own initiative, as Liman confirms, and held the ridges. That night Birdwood reported his troops demoralized and raised re-embarkation; Hamilton’s diary records his reply that they must dig themselves in and stick it out.",
        evidence: "fact",
        studies: ["gallipoli"],
        refs: [{ source: 0 }, { source: 1 }, { source: 2 }, { source: 3 }],
      },
      {
        title: "Stalemate",
        text: "Attacks on Krithia on 28 April, 6–8 May and 4 June failed to expand the Helles beachhead, and Ottoman night attacks failed to destroy it. An Ottoman assault on Anzac on 19–20 May cost about 10,000 casualties among 50,000 men and led to a truce on 24 May to bury the dead. Ottoman mines and torpedoes sank more Allied battleships, and the surviving capital ships withdrew to safer waters.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 0 }],
      },
      {
        title: "Suvla",
        text: "On 6–7 August Hamilton tried to break out at Helles and Anzac while a fresh corps landed at Suvla Bay. Skinner credits the German Major Willmer’s small force with delaying the inexperienced British until reinforcements arrived, and faults Hamilton for leaving the slow corps commander, Stopford, unsupervised. Liman writes that he gave Kemal command of all the troops in the Anafarta sector and that Kemal attacked on 9 August; Baş dates his main counter-attack to dawn on the 10th. Liman calls the landing the political-military summit of the campaign: success would have opened the straits, linked the Allies with Russia and probably kept Bulgaria neutral.",
        evidence: "fact",
        studies: ["gallipoli"],
        refs: [{ source: 0 }, { source: 2 }, { source: 1 }],
      },
      {
        title: "Evacuation",
        text: "Bulgaria’s mobilization in September drew Allied troops from Gallipoli to Salonika. Hamilton was relieved in October after rejecting proposals to withdraw, and his successor Monro urged evacuation; Serbia’s collapse and the arrival of German heavy guns decided the British government. The withdrawals of December 1915 and January 1916, carried out under Birdwood, were well planned and successfully carried out, and the last troops left by 9 January.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 0 }, { source: 1 }],
      },
      {
        title: "A divided verdict",
        text: "Skinner writes that historians still disagree about the strategic merits of the campaign, but that the Allied conduct of it suffered from poor leadership and cooperation while German and Ottoman commanders were generally quicker to seize their chances. The straits stayed closed, which he counts as a key factor in the breakdown of the Russian war effort. Baş calls it the only one of the Ottoman army’s four major campaigns that it won.",
        evidence: "interpretation",
        studies: [],
        refs: [{ source: 0 }, { source: 1 }],
      },
      {
        title: "Where the sources disagree",
        text: "Skinner estimates the casualties at 205,000 British and Commonwealth, 47,000 French and between 251,000 and 289,000 Ottoman, with 56,643 Ottoman dead and 11,176 missing; Baş gives up to 250,000 Ottoman casualties, at least 55,000 of them killed. Hamilton’s diary and Liman’s memoir were written by the opposing commanders after the event and defend their decisions.",
        evidence: "uncertainty",
        studies: ["gallipoli"],
        refs: [{ source: 0 }, { source: 1 }, { source: 2 }, { source: 3 }],
      },
    ],
    sources: [skinner, bas, liman, hamilton],
  },
  "western-front-in-1915": {
    summary:
      "The first year of trench warfare in France and Flanders: costly Allied offensives in Champagne, Artois and at Loos, and the German gas attack at Ypres.",
    narrative: [
      {
        title: "The Allied offensives",
        text: "Krause describes 1915 as a year of many battles. The French opened the first battle of Champagne on 16 February and spent a month hammering at the German line: some 200,000 French soldiers were killed or wounded for an advance of no more than three kilometres, against 80,000 German casualties. France lost 349,000 dead in 1915, its deadliest year of the war. The British, still few, made their one independent attack at Neuve Chapelle on 10–13 March, which broke in but could not exploit its first success.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 0 }],
      },
      {
        title: "Germany looks east",
        text: "The German army’s main effort in 1915 was in the east, where it broke through at Gorlice–Tarnów and drove the Russians far back. In the west it stood on the defensive. Falkenhayn wrote at the end of the year that he had been forced to give up hope of an offensive in the west and to be satisfied with holding the line, a defence he called brilliantly successful.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 0 }, { source: 1 }],
      },
      {
        title: "Gas at Ypres",
        text: "The one German offensive in the west was the second battle of Ypres, 22 April to 25 May, largely a test of chlorine gas released from cylinders in the front line. The Canadian War Museum describes a limited attack meant to probe the Allied defences, cover the movement of troops to the east and test the new weapon. On 22 April the cloud fell on the French 45th (Algerian) Division, whose men suffocated or fled, tearing a gap several kilometres wide; the Canadians on its flank, gassed directly on the 24th, gave ground slowly until British troops came up, at a cost of some 6,000 casualties in four days. The Germans, unconvinced the gas would work, had no plan to exploit the breach, and the battle ended in a small gain for tens of thousands of casualties.",
        evidence: "fact",
        studies: ["second-ypres"],
        refs: [{ source: 0 }, { source: 2 }],
      },
      {
        title: "Artois, Champagne and Loos",
        text: "In the second battle of Artois, from 9 May to 18 June, French divisions advanced several kilometres on the first day and took Notre-Dame-de-Lorette, but Vimy Ridge stayed in German hands until April 1917. On 25 September the French attacked in Champagne and Artois together while the British attacked at Loos, using chlorine gas themselves. There were initial gains, especially by Pétain’s Second Army in Champagne, but the offensives fell far short of their aims.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 0 }],
      },
      {
        title: "Breaking in, not through",
        text: "Krause sees 1915 as the year that showed the central problem of trench warfare: a well-supplied attacker could break into the enemy line, but exploiting the break was another matter. The repeated failures and the scale of French losses, he argues, shaped German strategy for 1916; Falkenhayn’s own account of the year ends with his decision to attack France. In the Christmas memorandum he printed in 1920, he judged France weakened almost to the limit of what it could endure and proposed attacking a place, Verdun rather than Belfort, for which the French would throw in their last man and bleed to death whether or not Germany took it.",
        evidence: "interpretation",
        studies: [],
        refs: [{ source: 0 }, { source: 1 }, { source: 3 }],
      },
    ],
    sources: [krause, falkenhayn, secondYpresCwm, falkenhaynChristmas],
  },
  "serbian-campaign-of-1915": {
    summary:
      "The Central Powers’ conquest of Serbia in October–November 1915, the Serbian army’s retreat through Montenegro and Albania to the Adriatic, and the fall of Montenegro.",
    narrative: [
      {
        title: "Bulgaria chooses a side",
        text: "Both coalitions courted Bulgaria in 1915, and Hall explains why the Central Powers won: the Entente could not promise Macedonia, Serbia’s prize from the Balkan Wars, while Germany and Austria-Hungary could offer it at once. With the Allies failing at Gallipoli and the Russians retreating after Gorlice–Tarnów, Bulgaria signed with the Central Powers on 6 September 1915, gaining the lower Maritsa valley from the Ottomans as well, and mobilized on the 15th. Tasić writes that Serbia proposed to strike before Bulgarian mobilization was complete, but the western Allies refused.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 2 }, { source: 3 }, { source: 0 }],
      },
      {
        title: "Mackensen’s offensive",
        text: "Under Field Marshal von Mackensen, an Austro-Hungarian and a German army crossed the Danube and Sava on 6 October and took Belgrade; two Bulgarian armies attacked from the east about a week later. Tasić notes that the Germans avoided the mistakes of 1914, attacking along the Morava valley with heavy artillery the Serbs could not answer. Bjelajac writes that stubborn Serbian resistance held the advance to thirty kilometres in two weeks, forcing the Germans to bring in their Alpine Corps from France. Falkenhayn records that the Austro-Hungarian army made slower progress than the German one and that Vienna refused to reinforce it from the Isonzo. The Bulgarian First Army took Niš on 5 November.",
        evidence: "fact",
        studies: ["belgrade-1915", "invasion-of-serbia-1915"],
        refs: [{ source: 1 }, { source: 0 }, { source: 5 }, { source: 3 }],
      },
      {
        title: "The Salonika expedition",
        text: "Greek Prime Minister Venizelos invited Allied troops to Salonika and resigned on 5 October, and British and French forces landed in a neutral Greece. They advanced up the Vardar, but the Bulgarian Second Army had already taken Skopje on 22 October, cutting the Serbs off from the south, and in December the Bulgarians drove the Allied columns back across the Greek frontier. Falkenhayn writes that at German request the Bulgarians did not pursue into Greece, for fear of turning Greek opinion against the Central Powers and of the demands his allies would make; Hall describes the Bulgarian commander Zhekov pleading in vain for an all-out attack on Salonika.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 2 }, { source: 1 }, { source: 5 }, { source: 3 }],
      },
      {
        title: "The retreat",
        text: "The Serbian army fell back into Kosovo with a mass of refugees, escaping several attempts to encircle it, and a last stand on the old Kosovo battlefield failed. On 25 November the high command, judging capitulation worse than any alternative, ordered a retreat through Montenegro and Albania to reach the Allies on the coast. In winter, across snowbound mountains, without food or medical supplies and sometimes through hostile Albanian villages, thousands of soldiers, civilians and the Austro-Hungarian prisoners who marched with them died. Allied ships, led by a French mission, took the survivors to Corfu and Bizerte.",
        evidence: "fact",
        studies: ["serbian-retreat-1915"],
        refs: [{ source: 1 }, { source: 2 }, { source: 0 }],
      },
      {
        title: "Mojkovac and the fall of Montenegro",
        text: "The Montenegrin army under General Vukotić covered the retreat, beating off the Austro-Hungarians at Mojkovac on 6–7 January 1916. Austro-Hungarian forces from the Bay of Kotor, supported by naval gunfire, then broke through on Mount Lovćen; Cetinje fell, King Nikola went into exile and the army surrendered. Raspopović describes how the question of whether Montenegro should retreat with the Serbs or negotiate with Austria-Hungary divided the two allies, with a Serbian delegate’s report urging peace talks and Montenegrin contacts with Vienna already under way.",
        evidence: "fact",
        studies: ["mojkovac"],
        refs: [{ source: 0 }, { source: 2 }, { source: 4 }],
      },
      {
        title: "A secondary theatre",
        text: "Bjelajac names the offensive’s aims as a direct link with Bulgaria and the Ottoman Empire and the closing of the Allied supply route through Salonika. Falkenhayn refused to let it draw his allies on toward Salonika, which in his view could serve only Austro-Hungarian or Bulgarian aims, not the general aims of the war. Hall sees that refusal as the decisive moment of Bulgaria’s war, since it left an Allied army on its southern frontier for three years. Tasić credits the Serbian army with an orderly retreat that preserved it to fight again.",
        evidence: "interpretation",
        studies: [],
        refs: [{ source: 1 }, { source: 5 }, { source: 3 }, { source: 0 }],
      },
      {
        title: "Where the sources disagree",
        text: "Tasić dates the Bulgarian offensive to 14 October, Hall to about a week after 6 October, and Bjelajac has Bulgaria join the fighting on the 12th. Hall’s two articles date the first Allied landing at Salonika to 5 and to 7 October. Tasić has Montenegro’s army surrender on 16 January 1916 and Hall on the 17th, after Cetinje fell on the 11th. Whether Montenegro’s surrender was a betrayal of Serbia remains disputed, and Raspopović leaves the motives of its leaders open.",
        evidence: "uncertainty",
        studies: ["mojkovac"],
        refs: [
          { source: 0 },
          { source: 2 },
          { source: 3 },
          { source: 1 },
          { source: 4 },
        ],
      },
    ],
    sources: [
      tasic,
      bjelajac,
      hallBalkans,
      hallBulgaria,
      raspopovic,
      falkenhayn,
    ],
  },
  "western-front-in-1916": {
    summary:
      "The year of attrition on the Western Front: the German offensive at Verdun and the Anglo-French offensive on the Somme.",
    narrative: [
      {
        title: "Falkenhayn’s choice",
        text: "Falkenhayn, Krause writes, believed Germany could not win a long war on two fronts and had to force one enemy to make peace. Having ruled out Russia, he chose France. In the memorandum reproduced in his memoirs he argued that France was near breaking point, and that an attack on objectives the French would defend with every man they had would make the forces of France bleed to death whether or not the Germans reached their goal. Between Belfort and Verdun he preferred Verdun, whose lines lay barely twelve miles from the German railways.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 0 }, { source: 2 }],
      },
      {
        title: "Verdun",
        text: "The attack began on 21 February 1916, and the battle lasted ten months, the longest of the war. Pétain took charge on 26 February and rotated French divisions quickly through the salient, while German units were often left in the line for weeks, which Krause says sapped their morale. Some 300,000 men of each army were killed or wounded. Falkenhayn writes that the Verdun operations had to be scaled down from July as his reserves shrank; in October the French under Nivelle retook Fort Douaumont.",
        evidence: "fact",
        studies: ["verdun"],
        refs: [{ source: 0 }, { source: 2 }],
      },
      {
        title: "Planning the Somme",
        text: "The Somme offensive had been agreed at Chantilly in December 1915, before Verdun, as a French-led attack with British support; by the time it began, the French share had shrunk from forty divisions to twelve and the British, under Haig, had become the senior partner. Haig gives its objects as threefold: to relieve the pressure on Verdun, to stop the transfer of German troops to other fronts, and to wear down the forces opposed. Krause describes the tension between Haig, who wanted distant objectives, and Rawlinson, commanding the Fourth Army, who wanted to limit each attack.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 0 }, { source: 3 }, { source: 1 }],
      },
      {
        title: "The Somme",
        text: "After a week-long bombardment by 1,537 guns, spread too thinly and firing many defective shells, the infantry attacked on 1 July. South of the river, and on the southern British sector, the attackers took their objectives; to the north British units were cut down by machine guns and pre-registered artillery. The British lost about 57,000 men that day, the French around 1,600. Philpott traces four phases after it: a July advance and a night attack on 14 July, a grinding summer struggle for the woods and villages of the ridge, a renewed offensive under Foch’s coordination in September in which tanks were first used at Flers–Courcelette and Thiepval fell, and a final phase of mud-bound attacks that ended with the capture of Beaumont-Hamel in November.",
        evidence: "fact",
        studies: ["somme"],
        refs: [{ source: 1 }, { source: 0 }],
      },
      {
        title: "Who was worn down?",
        text: "Falkenhayn claimed that some ninety French divisions, two-thirds of the French army, had passed through Verdun at the cost of German losses only about a third of the French, and that the aim of bleeding France white had been sound. Krause finds the losses roughly equal and French morale unbroken, the French going on to send more men to the Somme than Britain over the course of that battle. Haig judged that the Somme relieved Verdun, held German forces that would have gone east and cost the enemy more than the Allies; Krause counts some 600,000 casualties on each side there. Both Falkenhayn and Joffre lost their posts by the end of the year.",
        evidence: "interpretation",
        studies: [],
        refs: [{ source: 2 }, { source: 0 }, { source: 3 }],
      },
      {
        title: "Where the sources disagree",
        text: "The ratio of losses at Verdun is the main dispute: Falkenhayn’s claim that German losses were about a third of the French is not borne out by the roughly equal figures Krause gives. Krause gives the British loss on 1 July 1916 as 56,882, including 19,240 dead, and the French as 1,590; Philpott rounds these to some 57,000 and 1,600. Krause notes that the idea of Verdun as a national symbol the French had to defend at any price has become contentious among historians.",
        evidence: "uncertainty",
        studies: ["verdun"],
        refs: [{ source: 2 }, { source: 0 }, { source: 1 }],
      },
    ],
    sources: [krause, philpott, falkenhayn, haigDespatches],
  },
  "war-in-the-north-sea": {
    summary:
      "The naval war between the British Grand Fleet and the German High Seas Fleet, 1914–1918: blockade, raids and the one clash of the battle fleets at Jutland.",
    narrative: [
      {
        title: "Blockade and waiting",
        text: "Both navies expected a decisive battle. Osborne explains why it did not come: Britain chose a distant blockade, closing the exits from the North Sea between Scotland and Norway, while German strategy rested on wearing down a British fleet that was expected to come close to the German coast. With the Grand Fleet at Scapa Flow and the High Seas Fleet in its bases, the war in the North Sea became one of light forces, mines and submarines.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 0 }, { source: 1 }],
      },
      {
        title: "Heligoland, the raids and Dogger Bank",
        text: "A British raid into the Heligoland Bight on 28 August 1914 sank three German light cruisers and a destroyer, and the Kaiser then required his consent before the fleet risked battle. By the end of 1914 German ships were raiding the English coast at Scarborough, Hartlepool and Whitby. The British, reading captured German codes, intercepted Hipper’s battlecruisers at the Dogger Bank in January 1915 and sank the armoured cruiser Blücher; the German commander, Ingenohl, was replaced by the more cautious Pohl.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 0 }],
      },
      {
        title: "Scheer’s plan",
        text: "Vice-Admiral Scheer, who took command in January 1916, wanted to lure out and destroy part of the Grand Fleet and so even the odds. After raids on Lowestoft and Yarmouth in April, the High Seas Fleet sailed on 31 May with Hipper’s battlecruisers ahead as bait. The British, reading the German signals, were already at sea with 151 ships, including twenty-eight battleships and nine battlecruisers, against Scheer’s 101, including sixteen battleships and six pre-dreadnoughts.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 1 }, { source: 0 }],
      },
      {
        title: "Jutland",
        text: "In the opening battlecruiser action Indefatigable and Queen Mary blew up, and Beatty turned north, drawing the Germans toward Jellicoe’s battleships; Invincible was lost in the second clash. Jellicoe deployed across the head of the German line, and Scheer escaped by turning his whole fleet about, ran into the British again, and turned away a second time behind a torpedo-boat attack. Jellicoe avoided a night action, and in confused fighting during the night Scheer slipped away and reached Wilhelmshaven.",
        evidence: "fact",
        studies: ["jutland"],
        refs: [{ source: 1 }, { source: 0 }],
      },
      {
        title: "After Jutland",
        text: "The High Seas Fleet put to sea again in August and October 1916 but never again sought battle. Scheer writes that the British clearly meant to rely on economic pressure and keep their fleet in the north, that only U-boats could get past it to strike at British trade, and that Germany had to resort to submarine war. The surface fleet stayed largely in harbour; its morale decayed, and when it was ordered out for a last battle at the end of October 1918 the crews mutinied. It surrendered in November and was interned at Scapa Flow, where its crews scuttled it in June 1919.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 0 }, { source: 2 }],
      },
      {
        title: "Who won?",
        text: "The Germans claimed Jutland as a victory, and in ships and men lost they had the better of it; Epkenhans allows that it may be called a German tactical victory but finds that it did not change the strategic situation, while Osborne calls it a strategic defeat for Germany, since the British kept command of the sea and the blockade. In Germany the battle became a national myth, in Britain a missed opportunity, and Jellicoe was replaced by Beatty in December 1916.",
        evidence: "interpretation",
        studies: [],
        refs: [{ source: 1 }, { source: 0 }],
      },
      {
        title: "Where the sources disagree",
        text: "Both encyclopedia articles give the British loss at Jutland as 6,094 men, three battlecruisers, three armoured cruisers and eight destroyers. For the Germans Epkenhans gives 2,551 men lost and Osborne 3,058 casualties, for one battlecruiser, one pre-dreadnought, four light cruisers and five torpedo boats. Scheer’s account is the German commander’s own.",
        evidence: "uncertainty",
        studies: ["jutland"],
        refs: [{ source: 1 }, { source: 0 }, { source: 2 }],
      },
    ],
    sources: [osborne, epkenhans, scheer],
  },
  "eastern-front-in-1916": {
    summary:
      "The Russian army’s recovery and its offensive of 1916 in Galicia under Brusilov, which shattered the Austro-Hungarian army but exhausted Russia.",
    narrative: [
      {
        title: "Russia rebuilt",
        text: "After the defeats of 1915 the Eastern Front was quiet through the winter. Conrad moved his best divisions to the Italian front and left raw recruits in hardened positions in Galicia, believing Russia incapable of attack. Dowling describes the work of the new war minister, Polivanov, who brought industrialists into supply, improved communications and training, and opened officer and NCO ranks to merit. Steinberg notes that the Germans and Austrians underestimated the revived army.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 0 }, { source: 1 }],
      },
      {
        title: "Lake Naroch",
        text: "Responding to French appeals for help at Verdun, the Russians attacked at Lake Naroch in March 1916 with some 350,000 men against 75,000 Germans. Dowling describes an unregistered bombardment that did little harm, a thaw that turned the ground to mud, and German artillery that silenced the Russian guns; about 70,000 Russian casualties were suffered against 30,000 German.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 0 }],
      },
      {
        title: "Brusilov’s method",
        text: "When Italy asked for relief from the Austro-Hungarian offensive in the Trentino, only General Brusilov, newly in command of the Southwestern Front, offered to attack. Steinberg writes that Alekseev, the chief of staff, opposed offensives without heavy artillery, and that Brusilov chose surprise. Dowling describes the preparation along his whole front from Kovel to the Romanian border: assault trenches sapped to within sixty metres of the enemy, troops rehearsing on replicas of the Austrian positions built from aerial photographs, dummy trenches and batteries to mislead observers, and several attack sectors instead of one.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 1 }, { source: 0 }],
      },
      {
        title: "The breakthrough",
        text: "On 4 June short bombardments were followed by infantry attacks on four army fronts. Falkenhayn writes that the Russians simply rose from their trenches after a short preparation in what he took for a large-scale reconnaissance, and that east of Lutsk a gap thirty miles wide opened in less than two days as the Austro-Hungarian Fourth Army melted away. Dowling describes Austrian commanders feeding their reserves in piecemeal, and by 10 June Kaledin’s Eighth Army had taken Lutsk, an advance of some seventy-five kilometres, while Lechitski’s Ninth Army overran Czernowitz.",
        evidence: "fact",
        studies: ["brusilov-offensive"],
        refs: [{ source: 2 }, { source: 0 }],
      },
      {
        title: "Kovel and the end",
        text: "The fronts to the north did not attack in support, and German divisions arrived from mid-June to stiffen the line. When Brusilov tried to renew the offensive in July, his commanders fell back on older tactics; the Guards Army lost more than 30,000 men trying to reach the rail junction of Kovel between 27 July and 4 August, and the offensive petered out in mid-August.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 0 }],
      },
      {
        title: "Consequences",
        text: "Dowling counts Austro-Hungarian losses of more than 700,000 men and 9,000 officers. Conrad had to call divisions back from Italy, and Hindenburg and Ludendorff took command of the whole Eastern Front, with German officers controlling Habsburg units. Romania entered the war on 27 August and was quickly defeated, stretching the Russian front further south. Russia itself lost nearly two million men that summer, and by December 1916 regiments were mutinying. Falkenhayn, writing afterwards, held that Russia was no longer dangerous once he saw it shifting troops south.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 0 }, { source: 2 }],
      },
      {
        title: "Russia’s best offensive",
        text: "Dowling treats the offensive as the high point of the Russian army’s war, which regained nearly all the ground lost in Galicia in 1915 and virtually ended the Habsburg army as an independent force, but at a cost that broke the army that won it. Steinberg emphasises Brusilov’s willingness to attack without the munitions his superiors thought necessary. Falkenhayn’s description of a reconnaissance that succeeded only because of Austro-Hungarian weakness reflects the German view of the time.",
        evidence: "interpretation",
        studies: [],
        refs: [{ source: 0 }, { source: 1 }, { source: 2 }],
      },
      {
        title: "Where the sources disagree",
        text: "Steinberg and Falkenhayn date the start of the offensive to 4 June; Dowling’s article gives 4 May for the opening bombardment and May 1915 for the Trentino offensive, apparent misprints for 4 June and May 1916. Losses on both sides are estimates; Dowling’s figure of nearly two million Russian casualties for the summer includes the later fighting at Kovel and in Romania.",
        evidence: "uncertainty",
        studies: ["brusilov-offensive"],
        refs: [{ source: 1 }, { source: 2 }, { source: 0 }],
      },
    ],
    sources: [dowling, steinberg, falkenhayn],
  },
  "macedonian-front": {
    summary:
      "The front in northern Greece and Macedonia, 1915–1918, where the reconstituted Serbian army fought with the Allied Army of the Orient until the breakthrough at Dobro Pole forced Bulgaria out of the war.",
    narrative: [
      {
        title: "A front in neutral Greece",
        text: "After the Bulgarians stopped at the Greek frontier in December 1915, the Allies fortified a camp around Salonika and built up an army there: British, French and French colonial troops, Italians, Russians and, from the summer of 1916, the Serbian army reconstituted on Corfu. Against them stood Bulgarian, German and Austro-Hungarian troops and for a time an Ottoman corps; Tasić calls it perhaps the most diverse front of the war. Greece was divided between King Constantine and the followers of Venizelos, who set up a rival government in Salonika in August 1916; the king abdicated in June 1917 and Greece entered the war on the Allied side.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 2 }, { source: 0 }, { source: 1 }],
      },
      {
        title: "Florina, Kajmakčalan and Monastir",
        text: "In August 1916, with Romania about to enter the war, the Germans let the Bulgarians attack into Greece. They occupied Drama, Serres and Kavala in the east and Florina in the west, catching the Serbian army on the march. Bjelajac writes that the Serbs halted the offensive and took the dominant peaks; Tasić describes the fighting at Gorničevo, Kajmakčalan and in the Crna valley from 17 August to 20 November, which pushed the Central Powers some forty kilometres north. Monastir (Bitola) was taken that autumn, the first Serbian town to be freed.",
        evidence: "fact",
        studies: ["kajmakcalan", "monastir-1916"],
        refs: [{ source: 1 }, { source: 3 }, { source: 0 }],
      },
      {
        title: "Stalemate",
        text: "For nearly two years the front stood still in trench warfare. Tasić describes discontent and mutinies on both sides, the withdrawal of the Russian contingent after the revolution and fraternization between Bulgarian and Serbian soldiers. Greek divisions arrived after June 1917. On Corfu in July 1917 the Serbian government and the Yugoslav Committee agreed to found a common South Slav state, while Colonel Dimitrijević was tried and executed.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 0 }, { source: 3 }, { source: 1 }],
      },
      {
        title: "Bulgaria’s exhaustion",
        text: "Hall describes Bulgaria’s strength draining away. The Germans withdrew most of their troops for the 1918 offensives in France, supplies stopped, the soldiers went hungry and ragged, and quarrels with Austria-Hungary and the Ottoman Empire over the spoils embittered them. In late spring 1918 Greek and French troops took the fortified ridge of Skra di Legen, and Bulgarian commanders reported desertion and men who would not attack. In June General Franchet d’Espèrey took command of the Allied armies.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 1 }, { source: 0 }],
      },
      {
        title: "Dobro Pole",
        text: "The idea of attacking the mountain ridge of Dobro Pole came, Hall writes, from a Serbian staff officer in 1916. On 14 September 1918 French and Serbian troops attacked; Bjelajac describes the Serbian Second Army, with two French divisions in its first line, breaking through. After the second day the Bulgarians fell back in disorder, though at Lake Doiran they beat off a British and Greek attack. Mutinous soldiers marched on Sofia and proclaimed a republic at Radomir, and Bulgaria signed an armistice at Salonika at the end of September. Ludendorff wrote that the events on the Bulgarian front from 15 September sealed the fate of the Central Powers’ alliance.",
        evidence: "fact",
        studies: ["dobro-pole"],
        refs: [{ source: 1 }, { source: 3 }, { source: 0 }, { source: 4 }],
      },
      {
        title: "The road home",
        text: "Serbian troops entered Veles and Štip on 26 September and French cavalry took Skopje on the 29th. With the fall of Niš in October the Central Powers’ land link to the Ottoman Empire was cut, and the Germans and Austro-Hungarians could not find enough troops to rebuild a front. Belgrade was freed at the end of October, and by 1 November the whole of pre-war Serbia had been liberated. Tsar Ferdinand of Bulgaria abdicated on 3 October, and on 1 December the Kingdom of Serbs, Croats and Slovenes was proclaimed in Belgrade.",
        evidence: "fact",
        studies: ["liberation-of-serbia-1918"],
        refs: [{ source: 0 }, { source: 3 }, { source: 1 }],
      },
      {
        title: "A forgotten front vindicated",
        text: "Bjelajac writes that the breakthrough proved the advocates of a Balkan front right, recalling that the Serbs had urged the same idea in vain in 1915. Tasić sees the offensive as carefully prepared and decisive, contributing to the dissolution of Austria-Hungary. Hall concludes that years of bad food, shoddy materiel and strained relations with its allies defeated the Bulgarian army as surely as Serbian infantry and French artillery.",
        evidence: "interpretation",
        studies: [],
        refs: [{ source: 3 }, { source: 0 }, { source: 1 }],
      },
      {
        title: "Where the sources disagree",
        text: "Hall dates the Bulgarian armistice to 29 September and Tasić to 30 September; Hall has Niš taken on 10 October and Tasić on 12 October. Tasić puts the forces on the eve of the breakthrough at 600,000 on the Central Powers’ side against 619,000 Allied troops. His article dates the capture of Skopje to 29 September 1916, an evident slip for 1918.",
        evidence: "uncertainty",
        studies: ["dobro-pole"],
        refs: [{ source: 1 }, { source: 0 }],
      },
    ],
    sources: [tasic, hallBalkans, hallBulgaria, bjelajac, ludendorff2],
  },
  "occupation-of-serbia": {
    summary:
      "The Austro-Hungarian and Bulgarian occupation of Serbia, 1915–1918, and the Toplica uprising of 1917 against it.",
    narrative: [
      {
        title: "Partition",
        text: "Ristović describes the occupiers’ plans: Conrad wanted Serbia annexed as punishment for causing the war, the Hungarian premier Tisza a reduced dependent rump, and Bulgaria had been promised 59 percent of Serbia’s territory. Austria-Hungary set up a Military General Government in Belgrade over less than half the country, divided into twelve districts and held by some 70,000 troops; the first governor, Salis-Seewis, was replaced in July 1916 after Hungarian complaints. Bulgaria took the east and south, Germany controlled the railways and mines in its zone, and Bulgarian advances into Kosovo and Albania led to a German-brokered compromise in April 1916.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 0 }, { source: 1 }],
      },
      {
        title: "Austro-Hungarian rule",
        text: "In the Austro-Hungarian zone courts, police, schools and taxes passed to the occupiers. Ristović describes hangings, collective punishments, forced labour, requisitions of food, livestock, metals and forests, and a population brought to the edge of starvation. Serbian institutions were abolished, Belgrade University was closed, the Cyrillic script was banned and school curricula purged. Between 150,000 and 200,000 Serbian civilians were deported to internment camps in Austria-Hungary and Bulgaria. Bjelajac adds that teachers and clergy were sent to camps or shot.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 0 }, { source: 1 }],
      },
      {
        title: "Bulgarian rule",
        text: "Bulgaria declared its zone Bulgarian national territory and set out to make it so. Ristović quotes an Austro-Hungarian report of 1916 describing the destruction of the educated classes and the forcible introduction of the Bulgarian language; Serbian laws were suspended without Bulgarian law replacing them, priests and notables were deported or killed, and men were sent to labour companies or the Bulgarian army. Tasić lists the bans on Serbian names, costume and script and the internment of teachers and priests.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 0 }, { source: 2 }],
      },
      {
        title: "The Toplica uprising",
        text: "Soldiers who had stayed at home and men hiding from the occupiers formed armed bands in both zones. In September 1916 the Serbian high command flew in Kosta Pećanac to prepare a rising for the expected Allied offensive. Bjelajac writes that the guerrilla leader Kosta Vojinović called for a rising in October 1916; Tasić that Bulgarian attempts to conscript Serbian youths sparked open revolt at the end of February 1917 in the Toplica region and the south of the Austro-Hungarian zone. The insurgents freed several towns before Bulgarian troops under Colonel Protogerov, with IMRO bands, and Austro-Hungarian battalions crushed the rising by the end of March with great brutality against civilians.",
        evidence: "fact",
        studies: ["toplica-uprising"],
        refs: [{ source: 2 }, { source: 1 }, { source: 0 }],
      },
      {
        title: "Resistance until liberation",
        text: "Many insurgents kept up a guerrilla war, which Tasić judges of real value when the Allied offensive broke through in September 1918. Deportations, which had grown when Romania entered the war, increased again after the rising, and disease, hunger and deportation left the occupied territories severely depopulated.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 2 }, { source: 0 }],
      },
      {
        title: "A civilizing mission?",
        text: "Ristović notes that Austro-Hungarian officials described their rule as a civilizing mission, while the army was obsessed with the danger of guerrillas, which it attributed to a Balkan mentality to be suppressed by force. Tasić traces both the resistance and the reprisals to the harshness of the two occupation regimes and to a tradition of irregular warfare going back to Ottoman rule.",
        evidence: "interpretation",
        studies: [],
        refs: [{ source: 0 }, { source: 2 }],
      },
      {
        title: "Where the sources disagree",
        text: "Tasić puts the number of civilians killed in suppressing the Toplica uprising at some 20,000; Ristović cites an international commission’s figure of around 25,000. Bjelajac counts some 13,000 insurgents and 26,000 troops used against them. The sources also differ on when the rising began, from Vojinović’s call in October 1916 to the open revolt of late February 1917.",
        evidence: "uncertainty",
        studies: ["toplica-uprising"],
        refs: [{ source: 2 }, { source: 0 }, { source: 1 }],
      },
    ],
    sources: [ristovic, bjelajac, tasic],
  },
  "western-front-in-1917": {
    summary:
      "The Western Front in 1917: the German retreat to the Hindenburg Line, the failed Nivelle offensive and the French mutinies, and the British offensives at Messines, Ypres and Cambrai.",
    narrative: [
      {
        title: "The Hindenburg Line",
        text: "Hindenburg and Ludendorff, who had replaced Falkenhayn, needed men for the war in the east. In early 1917 they withdrew to a new, shorter line of concrete defences behind the Somme battlefield, the Siegfriedstellung, which the British called the Hindenburg Line and which Krause describes as economical of manpower and hard to break.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 0 }],
      },
      {
        title: "Nivelle and the mutinies",
        text: "General Nivelle, Joffre’s successor, promised a breakthrough within forty-eight hours on the Chemin des Dames and spoke openly of his plans. When the attack came on 16 April, a week after the British opened their spring offensive on 9 April, the Germans had pulled back to stronger positions and reinforced the sector. The offensive lasted nine days and cost 134,000 French casualties. Within days soldiers began refusing orders; the unrest touched 121 infantry regiments. Krause compares it to a strike: the men would defend their lines but not attack in badly planned offensives. Pétain replaced Nivelle by mid-May and restored order with better food and leave and the punishment of ringleaders.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 0 }, { source: 1 }],
      },
      {
        title: "Messines",
        text: "With the French army recovering, the British took the lead. At Messines on 7 June they fired nineteen mines dug under the German positions and took the ridge quickly with moderate losses, a tactical success without strategic result.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 0 }],
      },
      {
        title: "Third Ypres",
        text: "Haig had long wanted an offensive in Flanders to clear the Channel coast. The third battle of Ypres, better known as Passchendaele, ran from 31 July to 10 November. Krause criticizes the plan of Haig and Gough for distant objectives, which thinned the artillery support, where Plumer had advised a shorter advance; the battle bogged down in rain and mud. Haig’s despatch explains his decision to go on into October by the weather and the need to support a French attack, and a note in the published despatches adds the reasons later given in Parliament: Russia’s collapse, the French army’s troubles, the Italian defeat, the absence of American troops and the danger of giving the Germans the initiative.",
        evidence: "fact",
        studies: ["passchendaele"],
        refs: [{ source: 0 }, { source: 1 }],
      },
      {
        title: "Cambrai",
        text: "Haig describes the Cambrai attack as a search for local success by surprise against a sector weakened by the fighting elsewhere, on ground suited to tanks; the capture of Cambrai itself was secondary to taking Bourlon and a flank position. On 20 November 437 tanks broke through the German line and advanced up to eight kilometres, but 180 were lost on the first day, Bourlon Ridge was not taken, and German counter-attacks from 30 November regained much of the ground.",
        evidence: "fact",
        studies: ["cambrai-1917"],
        refs: [{ source: 1 }, { source: 0 }],
      },
      {
        title: "A better army without a victory",
        text: "Krause sees in 1917 a much more effective British army, with better casualty ratios than on the Somme, but no strategic victory, in contrast to German successes at Riga, Caporetto and in Russia; Third Ypres at least kept the Germans from attacking the French while they recovered. Ludendorff wrote that after Flanders the Allied strategy for 1917 had failed and that a quiet period, which German exhaustion made imperative, at last came in the west.",
        evidence: "interpretation",
        studies: [],
        refs: [{ source: 0 }, { source: 2 }],
      },
      {
        title: "Where the sources disagree",
        text: "Haig claims that 131 German divisions were engaged and defeated by fewer than half as many British, and counts 57,696 prisoners taken between April and the end of the Flanders offensive; Krause finds British and German losses at Third Ypres more or less even. The fullest statement of why Haig persisted at Ypres comes not from his despatch but from a staff officer’s speech of 1919 quoted in its notes.",
        evidence: "uncertainty",
        studies: ["passchendaele"],
        refs: [{ source: 1 }, { source: 0 }],
      },
    ],
    sources: [krause, haigDespatches, ludendorff2],
  },
  "italian-front": {
    summary:
      "Italy’s war against Austria-Hungary, 1915–1918: eleven battles on the Isonzo, the disaster of Caporetto, the defence of the Piave and the final offensive at Vittorio Veneto.",
    narrative: [
      {
        title: "Italy goes to war",
        text: "Italy entered the war in May 1915 to win Trento, the South Tyrol, Trieste and parts of Dalmatia. Wilcox explains that geography left one promising line of attack, along the Isonzo toward Gorizia and the Carso plateau, while the Alpine frontier favoured the defender. Cadorna, the chief of staff, planned an offensive toward Ljubljana and Trieste and believed the deadlock of the Western Front would not apply to his. Conrad expected the attack on the lower Isonzo and dug in.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 0 }],
      },
      {
        title: "The Isonzo, 1915",
        text: "The first battle of the Isonzo began on 23 June, a month after the declaration of war, giving the Austrians time to dig in; the second followed on 18 July, the third and fourth in the autumn. Salvador describes an Italian artillery of about 2,200 mostly light guns, short of ammunition, and deserters who gave away Italian plans. In the autumn battles the Italians lost 116,000 men against 67,000 Austrians, and by the end of the year their army on the Isonzo was near collapse. In the high Alps the “White War” settled into a stalemate of its own.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 0 }, { source: 1 }],
      },
      {
        title: "1916: the Strafexpedition and Gorizia",
        text: "On 15 May 1916 Conrad launched his “punishment expedition” from the Trentino onto the Asiago plateau, advancing some twelve miles before it stalled and was called off when the Brusilov offensive drew troops east. Italian casualties, 76,000, were more than double the Austrian, and the government of Salandra fell. In August the sixth battle of the Isonzo took Gorizia, the first real Italian success, followed by costly attritional battles through the autumn. Italy declared war on Germany on 27 August 1916.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 0 }, { source: 1 }],
      },
      {
        title: "1917: the Bainsizza",
        text: "The tenth battle of the Isonzo in May 1917 failed with Italian losses Wilcox puts at over 128,000. In August the eleventh battle, led by Capello’s Second Army, took the Bainsizza plateau but cost 160,000 Italian casualties against 85,000 Austrian. Salvador writes that the Austrian lines were then near breaking, forcing Vienna to ask Germany for help. At home food riots broke out in Turin, and Wilcox finds both army and country close to breaking point.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 0 }, { source: 1 }],
      },
      {
        title: "Caporetto",
        text: "Ludendorff writes that Austria-Hungary was exhausted and that Germany could spare only six to eight divisions, so the attack had to fall where the Italians were weak and not expecting it, between Flitsch and Canale. The Austro-German Fourteenth Army under Otto von Below attacked on 24 October after a short bombardment with high explosive and gas; German infiltration tactics carried the mountains, and the 12th Division drove through Caporetto. Wilcox writes that the Italian command had warning of the attack but that Capello thought defensive preparations unnecessary. The Second Army disintegrated; the army fell back to the Tagliamento and then the Piave, where it held from early November with British and French reinforcements. Diaz replaced Cadorna.",
        evidence: "fact",
        studies: ["caporetto"],
        refs: [{ source: 2 }, { source: 0 }],
      },
      {
        title: "The Piave and Vittorio Veneto",
        text: "In June 1918 Austria-Hungary attacked once more, splitting its forces between the Piave and the Asiago plateau; forewarned by deserters and intelligence, the Italians with their British and French allies defeated the offensive. Diaz attacked only on 24 October, at Vittorio Veneto, when the Habsburg army was already falling apart: after a few days of hard fighting the Austrians were in full retreat by the 29th. An armistice was signed on 3 November and came into force the next day.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 0 }],
      },
      {
        title: "Cadorna’s war",
        text: "Salvador judges that Cadorna’s mass frontal assaults gained five to twenty-five kilometres in eleven battles, with Gorizia a political rather than strategic prize, but that his command was no worse than that of Joffre or Haig. Wilcox rejects Cadorna’s bulletin blaming Caporetto on cowardly units of the Second Army: the defeat came chiefly from the attackers’ planning and tactics and from poor Italian leadership and staff work. She also calls Vittorio Veneto in part a fiction, a few days of real combat followed by an advance against an army that had collapsed.",
        evidence: "interpretation",
        studies: [],
        refs: [{ source: 1 }, { source: 0 }],
      },
      {
        title: "Where the sources disagree",
        text: "Wilcox dates the tenth battle of the Isonzo to 12 May 1917 with over 128,000 Italian losses; Salvador dates the attack to 19 May and gives 164,000. For Caporetto Wilcox counts over 280,000 Italian prisoners, 350,000 men who absconded and some 3,000 guns lost; Ludendorff adds 60,000 prisoners taken east of the Tagliamento alone. Diaz’s victory bulletin claimed 300,000 prisoners at Vittorio Veneto.",
        evidence: "uncertainty",
        studies: ["caporetto"],
        refs: [{ source: 0 }, { source: 1 }, { source: 2 }],
      },
    ],
    sources: [wilcox, salvador, ludendorff2],
  },
  "western-front-in-1918": {
    summary:
      "The last year on the Western Front: the German spring offensives, the Allied counter-stroke on the Marne, and the Hundred Days that ended in the Armistice.",
    narrative: [
      {
        title: "Ludendorff’s gamble",
        text: "With Russia out of the war, Watson writes, Germany could move forty-eight divisions west and briefly outnumber the Allies, 191 divisions to 178, before the Americans arrived in strength. Ludendorff chose to attack the British between Arras and La Fère. He explains that he weighed Flanders, the Somme front and Verdun and chose the centre because the enemy was weakest there and the ground passable in any season, adding that tactics had to come before purely strategic objects; Watson counts his refusal to set firm objectives, such as the rail hubs of Amiens and Hazebrouck, a gross error.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 1 }, { source: 3 }],
      },
      {
        title: "Operation Michael",
        text: "On 21 March 1918, after a five-hour bombardment by 6,473 guns and 3,532 mortars, German assault divisions trained in infiltration tactics broke into the British line. Haig counts at least sixty-four German divisions in the first day’s attack, more than the whole British army in France. By 5 April the Germans had taken 3,100 square kilometres and 90,000 prisoners, but Ludendorff had dispersed his effort in several directions and taken nothing of strategic value. Krause describes Pétain’s pessimism; at Doullens on 26 March the Allies gave Foch the task of coordinating their armies.",
        evidence: "fact",
        studies: ["operation-michael"],
        refs: [{ source: 1 }, { source: 4 }, { source: 0 }, { source: 5 }],
      },
      {
        title: "Georgette, Blücher and the Marne",
        text: "Further German offensives repeated the pattern: in Flanders from 9 April toward Hazebrouck, on the Chemin des Dames from 27 May, where the Germans came within ninety kilometres of Paris, and on the Matz in June. Each created a salient without a decisive result. Foch foresaw the next attack near Reims, and when it came on 15 July the Allies met it with Mangin’s Tenth Army ready to strike its flank; Krause writes that Foch countermanded Pétain’s attempt to cancel the counter-attack, which on 18 July took the initiative from the Germans for good.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 1 }, { source: 0 }],
      },
      {
        title: "Amiens",
        text: "On 8 August British, Australian, Canadian and French troops attacked east of Amiens in fog with large numbers of tanks and drove up to eight miles into the German lines. Ludendorff called it the black day of the German army: divisions allowed themselves to be overwhelmed, staffs were surprised by tanks, and he concluded that the war must be ended. Lloyd describes Foch’s plans growing more ambitious after the success.",
        evidence: "fact",
        studies: ["amiens-1918"],
        refs: [{ source: 3 }, { source: 2 }, { source: 0 }],
      },
      {
        title: "The Hundred Days",
        text: "The Allies now attacked in quick succession along the front, so that German reserves could not arrive before each battle was over. The Americans pinched out the St-Mihiel salient on 12 September, and Foch launched a series of offensives from 26 September: the Americans in the Meuse-Argonne, the British toward Cambrai, an attack in Flanders, and the assault on the Hindenburg Line at the St-Quentin canal. On 28 September Ludendorff told Hindenburg that Germany must seek peace; a note to President Wilson followed on 3 October, and the Armistice was signed on 11 November. Krause writes that German fresh reserves fell from nearly thirty divisions in August to fewer than four in October.",
        evidence: "fact",
        studies: ["meuse-argonne"],
        refs: [{ source: 2 }, { source: 0 }, { source: 3 }],
      },
      {
        title: "The cost",
        text: "Lloyd estimates Allied casualties in the Hundred Days at around 700,000, nearly 300,000 British, 279,000 French and approaching 130,000 American, and German casualties at about 760,000, with desertion and mutiny eroding the army further; the Kaiser abdicated on 9 November. Watson counts nearly a million German casualties in the spring offensives, losses that fell hardest on the best-trained troops.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 2 }, { source: 1 }],
      },
      {
        title: "Why Germany lost",
        text: "Watson blames Ludendorff’s command errors and the German army’s limits in men, materiel and mobility. Krause credits Foch’s series of short, sharp attacks along the whole front and insists that the war was won militarily in the field, against the later Nazi claim of a stab in the back. Ludendorff himself pointed to a spirit of insubordination brought back from home, though he admitted that the fighting power of the army had declined beyond doubt.",
        evidence: "interpretation",
        studies: [],
        refs: [{ source: 1 }, { source: 0 }, { source: 3 }],
      },
      {
        title: "Where the sources disagree",
        text: "Krause dates the second battle of the Marne from the German attack of 15 July to 6 August; Le Gall dates it from the Allied counter-attack of 18 July to the middle of August. Krause notes that Ludendorff used the phrase “black day” for several different days, and indeed his memoirs call 20 August another. Lloyd warns that German casualties in the Hundred Days may have been higher than the records show.",
        evidence: "uncertainty",
        studies: ["amiens-1918"],
        refs: [{ source: 0 }, { source: 5 }, { source: 3 }, { source: 2 }],
      },
    ],
    sources: [krause, watson, lloyd, ludendorff2, haigDespatches, leGall],
  },
  "sinai-and-palestine-campaign": {
    summary:
      "The war between the British Empire and the Ottoman Empire from the Suez Canal to Syria, 1915–1918, ending with the destruction of the Ottoman armies at Megiddo.",
    narrative: [
      {
        title: "The canal",
        text: "In February 1915 an Ottoman expeditionary force crossed Sinai and tried to cross the Suez Canal on pontoons on 3 February; it failed and withdrew, with casualties Baş puts at 52 officers and 1,358 men. He argues that it nonetheless achieved its aim of tying British troops to Egypt. In March 1916 the Egyptian Expeditionary Force was formed under General Murray from the troops evacuated from Gallipoli and the garrison of Egypt; Kitchen describes a multinational imperial force that sent ten of its fourteen divisions to other fronts.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 1 }, { source: 0 }],
      },
      {
        title: "Across Sinai",
        text: "Murray pushed his defence out across northern Sinai, building a railway, a wire-netting road and a water pipeline behind the advance. The EEF beat off an Ottoman attack at Romani on 4 August 1916, destroyed the garrison of El Arish at Magdhaba on 23 December and took Rafah on the Palestine border on 9 January 1917.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 0 }],
      },
      {
        title: "Gaza",
        text: "Murray’s attempt to take Gaza on 26 March 1917 failed in fog and confusion, costing 3,967 casualties against 1,372 Ottoman, though his report claimed over 8,000 Ottoman losses and led London to order an advance on Jerusalem. The second battle of Gaza on 19 April, with tanks and gas, failed outright at a cost of 6,444. Allenby replaced Murray in June. On the Ottoman side, Baş writes, the armies in Palestine were placed under a new army group, Yildirim, staffed almost entirely by German officers under Falkenhayn, which caused a crisis with the Ottoman commanders.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 0 }, { source: 1 }],
      },
      {
        title: "Beersheba to Jerusalem",
        text: "Allenby reorganized the EEF into two infantry corps and the Desert Mounted Corps and, with more troops and guns, broke the Gaza–Beersheba line in the third battle of Gaza from 31 October to 7 November 1917. The EEF pursued north beyond Jaffa and then turned east into the Judean hills; Jerusalem fell in December, at a cost of 21,559 casualties by the end of the year. Falkenhayn was dismissed and Liman von Sanders took command of the Ottoman army group.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 0 }, { source: 1 }],
      },
      {
        title: "Megiddo",
        text: "In 1918 the EEF raided across the Jordan toward Amman in support of the Arab Revolt and was transformed as Indian troops replaced most of its British infantry. On 19 September Allenby’s infantry broke the Ottoman line on the coastal plain north of Jaffa and his cavalry rode through the gap. Liman describes the drumfire that began at 3.30 a.m., British aircraft bombing his headquarters and the telephone exchange at Afula, Arab irregulars cutting the wires, and a rear two hundred kilometres deep with no fighting troops in it; at dawn on 20 September British troops burst into Nazareth and attacked his headquarters. Within days the cavalry had encircled the bulk of the Ottoman army and taken over 75,000 prisoners; Damascus fell on 1 October, and by the armistice the EEF was beyond Aleppo.",
        evidence: "fact",
        studies: ["megiddo-1918"],
        refs: [{ source: 0 }, { source: 2 }, { source: 1 }],
      },
      {
        title: "The retreat to Aleppo",
        text: "Baş writes that the Ottoman Eighth Army was annihilated within two days, while the Seventh Army under Mustafa Kemal, taking command of what remained of the Fourth, made a fighting retreat of over 400 kilometres to positions north of Aleppo, reached just before the armistice, and so kept the British out of Anatolia. Kitchen counts the EEF’s losses in Megiddo and the pursuit at only 5,666.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 1 }, { source: 0 }],
      },
      {
        title: "Cavalry’s last triumph",
        text: "Kitchen calls Megiddo the war’s most successful large-scale use of cavalry, though he notes that Bulgaria’s collapse, which cut the Ottomans off from Germany, did more than the campaign to end the Ottoman war. Baş counts Palestine among the campaigns that ended with the Ottoman army retreating all the way to Anatolia. Liman believed that with a fairly strong reserve his front could have been restored.",
        evidence: "interpretation",
        studies: [],
        refs: [{ source: 0 }, { source: 1 }, { source: 2 }],
      },
      {
        title: "Where the sources disagree",
        text: "Kitchen dates the occupation of Jerusalem to 9 December 1917 and Baş its capture to 8 December. Murray’s claim of over 8,000 Ottoman losses at First Gaza compares with the 1,372 Kitchen gives. Liman’s account of the collapse of September 1918 was written by the commander who lost the battle.",
        evidence: "uncertainty",
        studies: ["megiddo-1918"],
        refs: [{ source: 0 }, { source: 1 }, { source: 2 }],
      },
    ],
    sources: [kitchen, bas, liman],
  },
  "invasion-of-poland": {
    summary:
      "Germany’s attack on Poland in September 1939, joined by the Soviet Union from the east, which destroyed the Polish army in five weeks and began the Second World War in Europe.",
    narrative: [
      {
        title: "Plan Z",
        text: "The Polish army deployed under Plan “Z”, ordered on 23 March 1939. Kennedy calls it an obvious attempt to hold the entire country, faulty because troops in the Corridor, the Poznań salient and the Kraków area could all be encircled from German territory; but those regions held much of Poland’s farmland, mines and heavy industry, and giving them up without a fight was politically unthinkable. The West Point study, written when the Polish plans were still largely unknown, saw a cordon along a thousand-mile border, a general reserve that was to come from divisions not yet mobilized, and hopes of a French and British diversion in the west that never came beyond a half-hearted advance into the Saar.",
        evidence: "fact",
        studies: ["poland-1939"],
        refs: [{ source: 0, locator: "p. 56" }, { source: 1 }],
      },
      {
        title: "The invasion",
        text: "Germany attacked at dawn on 1 September with sixty divisions and nearly 1.5 million men, an advance force of more than 2,000 tanks, nearly 900 bombers and over 400 fighters, striking from East Prussia, Germany, Silesia and Slovakia. Poland had mobilized late, had few armoured or motorized units and little more than 300 aircraft, most destroyed in the first days. Britain and France declared war on 3 September. German troops reached the outskirts of Warsaw on 8–9 September; the West Point study judges that the Germans broke Polish resistance in the first four days and so prevented a stand behind the Vistula.",
        evidence: "fact",
        studies: ["poland-1939"],
        refs: [{ source: 2 }, { source: 1, locator: "pp. 26–27" }],
      },
      {
        title: "The Bzura",
        text: "As the German armies drove on toward Warsaw, Polish forces around Kutno remained on their flank. When the German Eighth Army attacked toward the Bzura River on 9 September its advance was stopped, and the Poles counterattacked along its whole front. The Germans turned against them; the concentric attack on the Kutno pocket began on 15 September, and by the 17th the Poles had been pressed into a narrow strip between the Vistula and the Bzura, where the Luftwaffe’s bombing completed their collapse.",
        evidence: "fact",
        studies: ["poland-1939"],
        refs: [{ source: 1 }],
      },
      {
        title: "Two invaders",
        text: "On 17 September the Soviet Union invaded eastern Poland under the secret protocol of the German-Soviet pact, and the Polish government fled the country the same day. Warsaw, heavily damaged by bombing and shelling, surrendered after a siege, and the last Polish units laid down their arms in early October. Germany and the Soviet Union partitioned the country along the Bug River on 29 September; Germany annexed its western provinces and ruled the rest as the Generalgouvernement under Hans Frank.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 2 }, { source: 1 }],
      },
      {
        title: "Why Poland fell",
        text: "The West Point study warned against reading the campaign as a mere manoeuvre: the officially published German losses were over 10,000 killed, 30,000 wounded and 3,000 missing, mostly in eight days, against stubborn Polish resistance. It credits a balanced German force, not air power and tanks alone, executing a plan under excellent leadership, and regrets that the Allies learned little from it. The Holocaust Encyclopedia notes that the world coined a new word, Blitzkrieg, for the method. Neitzel adds that Rundstedt, whose Army Group South overran the Polish defences within days, left the actual planning to his chief of staff, so his own share in the victory is hard to judge.",
        evidence: "interpretation",
        studies: ["poland-1939"],
        refs: [
          { source: 1, locator: "pp. 26–27" },
          { source: 2 },
          { source: 3 },
        ],
      },
      {
        title: "Where the sources disagree",
        text: "The Holocaust Encyclopedia dates Warsaw’s surrender to 28 September and the surrender of the last Polish unit to 6 October; the West Point study has the Warsaw garrison capitulating on 27 September and resistance east of Dęblin lasting until 5 October. Kennedy’s 1956 Army pamphlet could draw on Polish deployment orders that the 1945 West Point authors admitted they did not have.",
        evidence: "uncertainty",
        studies: [],
        refs: [{ source: 2 }, { source: 1 }, { source: 0 }],
      },
    ],
    sources: [pamPoland, westPoint, ushmmPoland, rundstedt],
  },
  "western-campaign-of-1940": {
    summary:
      "Germany’s conquest of the Netherlands, Belgium and France in May and June 1940, from the armoured breakthrough in the Ardennes to the evacuation at Dunkirk and the French armistice.",
    narrative: [
      {
        title: "The sickle cut",
        text: "As chief of staff of Army Group A from October 1939, Manstein opposed the General Staff’s plan, which in essence repeated the Schlieffen Plan’s sweep from the north. He wanted strong armoured forces to break through in the south and drive for the mouth of the Somme, splitting the Allied armies and defeating them in a “sickle cut”. Hitler took up the idea and ordered the plan recast on that basis; Manstein himself was given a corps that only fought in the pursuit. Neitzel writes that Rundstedt, his army group commander, was rather sceptical of the plan and carried it out hesitantly.",
        evidence: "fact",
        studies: ["france-1940"],
        refs: [{ source: 1 }, { source: 2 }],
      },
      {
        title: "The Allied plan",
        text: "Gamelin’s plan sent the French First and Seventh Armies and the British Expeditionary Force forward to the Dyle in Belgium. Ellis, the British official historian, finds nothing in German records to suggest a trap: without the advance, he argues, Bock’s armies would have reached the French frontier in days instead of taking eighteen to break Belgian resistance, so the move was probably wise, though spoiled by Gamelin’s use of the Seventh and Ninth Armies. Ellis also prints a report of October 1939 in which Ironside recorded Gamelin predicting almost exactly the German attack through the Ardennes that later came, a view Gamelin seems to have abandoned.",
        evidence: "interpretation",
        studies: [],
        refs: [{ source: 0 }],
      },
      {
        title: "Breakthrough to the Channel",
        text: "Having ordered the advance, Gamelin left the battle to Georges, who was in sole command of the northern armies during the first ten days. Weygand replaced Gamelin on 20 May just as the German breakthrough reached the Channel and cut the Allies in two: the French First Army, the BEF and the Belgian army to the north, and to the south a French Ninth Army virtually destroyed and no substantial reserve. Gort held Arras and then gave it up, improvised a defence of the canal line behind him and moved two divisions in time to stop a break on the Ypres front.",
        evidence: "fact",
        studies: ["france-1940"],
        refs: [{ source: 0 }],
      },
      {
        title: "Dunkirk",
        text: "Gort began organizing the Dunkirk bridgehead and planning a partial evacuation before his government or the French accepted it; London ordered the evacuation on 26 May, and it had been running for three days before Weygand decided to evacuate French troops. Ellis concedes that Rundstedt’s pause on the canal line probably helped save the BEF, and Neitzel attributes the halt of the panzer divisions before Dunkirk partly to Rundstedt’s hesitation. South of the Somme the 51st Division was lost with the French IX Corps at St Valery because the order to withdraw came too late. British Army casualties came to 68,111; the RAF had 1,526 casualties and lost 931 aircraft.",
        evidence: "fact",
        studies: ["france-1940"],
        refs: [{ source: 0 }, { source: 2 }],
      },
      {
        title: "Why France fell",
        text: "Ellis traces the British failure to the pre-war policy that prepared only a small army, and concludes that the Allies were neither well enough prepared, equipped nor commanded. The French high command, he writes, was beaten by the pace of German operations and its own inability to think ahead, and once Weygand believed no withdrawal was possible defeat was certain; the Luftwaffe played an important but secondary part. Klink sees the victory as the product of surprise, close cooperation between army and air force and the helplessness of the Allied command.",
        evidence: "interpretation",
        studies: [],
        refs: [{ source: 0 }, { source: 1 }],
      },
      {
        title: "Where the sources disagree",
        text: "Ellis’s judgement of the French commanders comes from a British official history that disclaims any intention of discussing the French army itself. His evidence for Gamelin’s forecast of the Ardennes attack is a single report by Ironside, of which no other record seems to exist. Ellis and Neitzel agree that the halt before Dunkirk helped the British, but Ellis presents it as one factor among Gort’s own decisions, while Neitzel uses it to judge Rundstedt’s command.",
        evidence: "uncertainty",
        studies: [],
        refs: [{ source: 0 }, { source: 2 }],
      },
    ],
    sources: [ellis, manstein, rundstedt],
  },
  "battle-of-britain": {
    summary:
      "The German air offensive against Britain in the summer and autumn of 1940, meant to win the air superiority needed for an invasion, and its defeat by RAF Fighter Command.",
    narrative: [
      {
        title: "Sealion",
        text: "Hitler ordered preparations for a landing in England, Operation Sealion, but the German Naval Staff, which would have to carry the army across, recommended at the end of July that it be put off until the spring of 1941, and all parties agreed that it needed local air superiority first. Collier concludes that a landing was held to be impossible unless the Luftwaffe won a major victory in the air, and that nothing in the evidence suggests Hitler would not have gone ahead had it done so.",
        evidence: "fact",
        studies: ["battle-of-britain"],
        refs: [{ source: 1 }, { source: 3 }],
      },
      {
        title: "The fighters as target",
        text: "Göring told his commanders on 19 August that their first aim was the destruction of the British fighters. After attacks on coastal targets and a raid on the north-east on 15 August, which met a strong reception from the squadrons Dowding had kept in the north, the Luftwaffe concentrated by day on No. 11 Group in the south-east and on the sector stations from which its squadrons were controlled. Richards notes that the RAF claimed 182 aircraft destroyed on 15 August, when German records later showed seventy-six.",
        evidence: "fact",
        studies: ["battle-of-britain"],
        refs: [{ source: 0 }],
      },
      {
        title: "The critical fortnight",
        text: "Richards places the crisis between 24 August and 6 September, when the sector stations were damaged and fighter losses outran production; three more weeks on that scale would have exhausted the reserves. The real shortage was pilots: by early September squadrons averaged sixteen operational pilots out of twenty-six, and on 8 September Dowding had to divide his squadrons into classes, keeping only those in the south-east at full strength. Yet 125 Spitfires and Hurricanes were still in reserve on 7 September, and the Luftwaffe was in a crisis of its own.",
        evidence: "fact",
        studies: ["battle-of-britain"],
        refs: [{ source: 0 }],
      },
      {
        title: "London",
        text: "On 7 September the Luftwaffe turned against London and, because of its own losses, began to drop most of its bombs by night. In the fortnight before that date Fighter Command lost 277 aircraft against 378 German; in the fortnight after, 144 against 262. Bomber Command attacked the invasion barges gathering in the Channel ports, and on 12 October Hitler postponed Sealion until the spring. In October Fighter Command lost a hundred pilots killed, and by the end of the battle nearly 450 of its men had died since July.",
        evidence: "fact",
        studies: ["battle-of-britain"],
        refs: [{ source: 0 }, { source: 2 }],
      },
      {
        title: "Radar and a narrow margin",
        text: "Collier locates the strength of the defences in commanders and controllers able to act on an early warning system built on radar, which he calls possibly the best investment ever made by a British government. Richards calls Fighter Command’s triumph complete but narrow, and records the controversy over Dowding’s refusal to strip the rest of the country for the south-east and over Park’s tactics, criticized by Leigh-Mallory, who favoured massed wings.",
        evidence: "interpretation",
        studies: [],
        refs: [{ source: 3 }, { source: 0 }],
      },
      {
        title: "Where the sources disagree",
        text: "Richards explains how wartime claims went wrong, with several pilots or gunners claiming the same aircraft in the confusion of the big days, and faults the Air Ministry for presenting estimates as facts; German claims of British losses were wilder still. He also rejects the later story that Fighter Command was ever down to a handful of aircraft. Collier dates the end of the invasion threat to October 1940, when the Germans concluded that a landing that year was impossible.",
        evidence: "uncertainty",
        studies: [],
        refs: [{ source: 0 }, { source: 3 }],
      },
    ],
    sources: [
      richardsBritain,
      collierSealion,
      collierLastPhase,
      collierSumming,
    ],
  },
  "battle-of-the-atlantic": {
    summary:
      "The struggle for the Atlantic sea lanes from 1939 to 1945, above all between the German U-boats and the Allied convoys, escorts and aircraft that protected Britain’s supply lines.",
    narrative: [
      {
        title: "Raeder’s navy",
        text: "Salewski writes that Raeder built toward a large, balanced battle fleet and supported U-boat construction only hesitantly, which set him against the U-boat commander, Dönitz. The outbreak of war in 1939, years earlier than he expected, came to him as a shock. His surface raiders won notable successes until the loss of the Bismarck on 27 May 1941, while the increasingly important U-boat war suffered from shortages of materiel and men. After a quarrel with Hitler over the big ships Raeder resigned on 30 January 1943, and Dönitz, who had directed the U-boats since the start of the war, took command of the navy.",
        evidence: "fact",
        studies: ["battle-of-the-atlantic"],
        refs: [{ source: 3 }, { source: 1 }],
      },
      {
        title: "The American coast",
        text: "After Germany declared war on the United States, the U-boats struck the American seaboard from mid-January 1942. Roskill counts never more than about twelve working there at once, yet they sank thirteen ships of nearly 100,000 tons in the first two weeks, and in March forty-three ships of over 250,000 tons in American coastal, Gulf and Caribbean waters, most of the tonnage tankers. There was no blackout ashore, lights and radio were used freely, and a partial convoy system began only on 1 April. The Army history notes that at the end of 1941 the Navy had about twenty surface vessels and a hundred aircraft to guard the whole Atlantic coast, and that Allied losses in the first half of 1942 nearly equalled those of all 1941.",
        evidence: "fact",
        studies: ["battle-of-the-atlantic"],
        refs: [{ source: 0 }, { source: 2 }],
      },
      {
        title: "Packs on the convoy routes",
        text: "As American convoys and patrols took effect, the U-boats moved to the Caribbean in the summer of 1942 and then back to the North Atlantic, hunting in packs and refuelled at sea by supply submarines, the “milch cows”. Allied shipping losses from all causes peaked in November 1942 at over 1.1 million deadweight tons, while the convoys to northern Russia suffered especially heavily.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 0 }, { source: 2 }],
      },
      {
        title: "The crisis of March 1943",
        text: "In the first twenty days of March 1943 the Allies lost ninety-seven ships of more than half a million tons, and nearly two-thirds of that month’s sinkings were ships in convoy; some forty U-boats gathered against convoys HX 229 and SC 122 alone. The Admiralty later wrote that the Germans never came so near to cutting the link between the New World and the Old, and the Naval Staff feared that convoy might no longer be an effective defence.",
        evidence: "fact",
        studies: ["battle-of-the-atlantic"],
        refs: [{ source: 1 }],
      },
      {
        title: "The turn of May 1943",
        text: "Support groups, escort carriers and very long range aircraft reached the convoy routes together that spring. In a series of battles, beginning with the defence of ONS 5, the escorts beat the packs; by 22 May the Germans had lost thirty-three U-boats that month and forty-one by its end. Dönitz withdrew from the North Atlantic, calling the move temporary, and SC 130, which arrived on 25 May, was the last convoy seriously menaced. Throughout the period only two ships were sunk in Atlantic convoys while an air escort was present.",
        evidence: "fact",
        studies: ["battle-of-the-atlantic"],
        refs: [{ source: 1 }],
      },
      {
        title: "How the convoys won",
        text: "Roskill credits the convoy system, and the sea and air escorts of the convoys, with both reducing losses and defeating the U-boats; he judges that Britain had a narrow escape in the spring of 1943, and that history would have blamed a defeat on the lack of two more squadrons of very long range aircraft. He also gives Admiral Horton of Western Approaches a large share of the credit. Salewski faults Raeder for clinging to strategic and technical ideas that the war quickly made obsolete, above all in U-boat construction.",
        evidence: "interpretation",
        studies: [],
        refs: [{ source: 1 }, { source: 3 }],
      },
      {
        title: "Where the sources disagree",
        text: "Roskill, the British naval historian, is openly critical of American slowness to start coastal convoys and to learn from British experience; the American Army history stresses instead the lack of ships and aircraft and the disputes between the Navy and the Army Air Forces over antisubmarine work. Roskill counts losses in ships and tons, the Army history in deadweight tons, so their figures cannot simply be compared. Both concentrate on 1942–1943; Roskill notes that Dönitz returned to the convoy routes six months after May 1943 but that the battle never again hung so delicately in the balance.",
        evidence: "uncertainty",
        studies: [],
        refs: [{ source: 0 }, { source: 2 }, { source: 1 }],
      },
    ],
    sources: [roskillAmerica, roskillEscorts, amhDefensive, raeder],
  },
  "german-invasion-of-the-soviet-union": {
    summary:
      "Operation Barbarossa, Germany’s invasion of the Soviet Union in June 1941, and the drive on Moscow that ended in the Soviet counteroffensive of December 1941.",
    narrative: [
      {
        title: "Won in fourteen days",
        text: "On 3 July 1941, twelve days into the invasion, Halder wrote that the campaign had very likely been won in less than fourteen days; beyond the Dvina and the Dnepr the task would be to seize the Soviet means of production. Stalin, who had said nothing in public until then, spoke to the nation by radio the same day, after setting up the State Defense Committee on 30 June; on 10 July he became supreme commander.",
        evidence: "fact",
        studies: ["barbarossa"],
        refs: [{ source: 0 }],
      },
      {
        title: "Kiev before Moscow",
        text: "In Directives 33 and 34 of July Hitler gave Leningrad and the Ukraine priority over Moscow and ordered Army Group Center to send armour north and south, to the dismay of his generals, who believed the Soviet command would stand before Moscow. On 21 August he sent Guderian’s panzer group south, and Guderian failed to change his mind in a last interview. Guderian’s and Kleist’s armour met behind Kiev on 16 September, and the Germans counted 665,000 prisoners; a Soviet history gives the strength of Southwest Front as 677,085 at the start of the battle and 150,541 at its end.",
        evidence: "fact",
        studies: ["barbarossa"],
        refs: [{ source: 0 }],
      },
      {
        title: "Typhoon",
        text: "Directive 35 of 6 September returned the main effort to Army Group Center. Within a week of the attack in early October Bock’s three panzer groups had encircled six Soviet armies at Vyazma and most of Bryansk Front, and the Germans counted 663,000 prisoners from the Vyazma pocket and about 100,000 near Bryansk. Halder called it “downright classical”; the loss of Kalinin on 14 October set off panic in Moscow. Then the autumn mud set in: the first snow fell on 6 October, the roads became quagmires, and the Blau study names the rasputitsa as one of the main reasons the Germans failed to take Moscow.",
        evidence: "fact",
        studies: ["moscow-1941"],
        refs: [{ source: 0 }, { source: 3 }],
      },
      {
        title: "The last push",
        text: "When Halder met the army group chiefs of staff at Orsha in mid-November, German casualties already stood at 686,000, a fifth of the 3.4 million men committed; panzer divisions were down to 35 percent of their tanks, the 136 divisions in the East were rated as worth 83, and winter clothing lay in depots because the railways could not carry it. The offensive was resumed anyway. Bradley writes that Model, commanding a panzer corps, would not admit that his troops were too weak to storm Moscow; on 4 December they reached a point a few kilometres north of the city before the Soviet blow forced them back.",
        evidence: "fact",
        studies: ["moscow-1941"],
        refs: [{ source: 0 }, { source: 5 }],
      },
      {
        title: "The counteroffensive",
        text: "At the end of November the Germans abandoned Rostov, news of a German retreat that Ziemke and Bauer call the rarest kind thus far in the war, and Hitler dismissed Rundstedt over it. The Stavka struck at Moscow on 5 and 6 December. Hitler forbade any withdrawal beyond local straightening of the line, Brauchitsch resigned, and Guderian, who would not shrink from quarrelling with Hitler, was relieved of command at Christmas. The Blau study describes heavy frostbite casualties, a critical supply situation and the public discouragement caused by the appeal for furs and winter clothing for the troops.",
        evidence: "fact",
        studies: ["moscow-1941"],
        refs: [{ source: 1 }, { source: 2 }, { source: 4 }, { source: 3 }],
      },
      {
        title: "Why Barbarossa failed",
        text: "Ziemke and Bauer argue that at Moscow the Soviet reserves and the weather turned what would in any case have been an unsatisfactory end to the German campaign into a disaster, and that once the United States entered the war Germany could not win unless it defeated the Soviet Union first, which after 5 December 1941 it could not do. German strategy aimed at destroying Soviet manpower, yet Soviet strength at the front rose from 2.9 million men in June 1941 to 4.2 million in December.",
        evidence: "interpretation",
        studies: [],
        refs: [{ source: 6 }],
      },
      {
        title: "Where the sources disagree",
        text: "The Soviet accounts used by Ziemke and Bauer differ over when the counteroffensive was decided: Sokolovskiy says on 4 December, Vasilevskiy that the Stavka set 5 and 6 December, while the Germans later believed that the drop in temperature on the night of the 4th governed Zhukov’s timing. The prisoner totals for Kiev and Vyazma are German counts. The Blau study rests largely on German records and the postwar writings of German generals.",
        evidence: "uncertainty",
        studies: [],
        refs: [{ source: 1 }, { source: 0 }, { source: 3 }],
      },
    ],
    sources: [
      zbBarbarossa,
      zbMoscow,
      zbCounter,
      pamRussia,
      guderian,
      model,
      zbConclusion,
    ],
  },
  "japanese-offensive-of-1941-1942": {
    summary:
      "Japan’s opening offensive of December 1941 to the spring of 1942: the attack on Pearl Harbor and the conquest of Malaya, Singapore, the Philippines, the Netherlands Indies and Burma.",
    narrative: [
      {
        title: "The plan",
        text: "Japan’s first phase was to seize the resource-rich southern areas, attack the United States fleet in Hawaii and take positions for a defensive perimeter around the southern resources and the home islands. The Pearl Harbor attack, conceived by Admiral Yamamoto, was meant to put the Pacific Fleet out of action and so gain time and freedom of action in the south. Admiral Nagano decided on it on 3 November 1941, and the carrier force sailed from Hitokappu Bay on 26 November.",
        evidence: "fact",
        studies: ["pearl-harbor"],
        refs: [{ source: 0 }, { source: 1 }],
      },
      {
        title: "Pearl Harbor",
        text: "On 7 December some 350 aircraft from six carriers that had approached undetected to 200 miles north of Oahu achieved complete surprise. About 170 aircraft were destroyed, all eight battleships sunk or badly damaged and about 3,400 Americans became casualties, 2,402 of them killed; the Japanese lost about 49 aircraft and five midget submarines. The fleet’s three carriers were away, and the oil tanks and repair shops were not hit. The Japanese did not repeat the attack, because the capital ships had been struck, the American carriers could not be found and some fifty land-based aircraft were thought to remain. The same day, Formosa-based bombers destroyed most of the Far East Air Force on its airfields near Manila.",
        evidence: "fact",
        studies: ["pearl-harbor"],
        refs: [{ source: 3 }, { source: 1 }],
      },
      {
        title: "Malaya and Singapore",
        text: "Japanese landings in Malaya went ahead on schedule, and on 10 December naval aircraft sank the Prince of Wales and the Repulse for the loss of four planes, removing the only threat to the invasion convoys. Jungle-trained troops drove down the peninsula, infiltrating and outflanking each British position. Richards and Saunders describe the RAF fighting on from airfields under shellfire while its units were evacuated to Sumatra in chaos; the Japanese landed on Singapore island on 8 February, and on 15 February the garrison of over 80,000 surrendered.",
        evidence: "fact",
        studies: ["singapore-1942"],
        refs: [{ source: 2 }, { source: 3 }, { source: 4 }],
      },
      {
        title: "Burma",
        text: "Rangoon fell on 8 March 1942. Kirby writes that the defence of Burma then depended on holding the road to China, the base at Mandalay and the oilfields at Yenangyaung. Chinese armies held the Sittang valley and Slim's new Burma Corps the Irrawaddy; outflanked and without air cover, the corps destroyed the oilfields in April, and after Alexander made the defence of India his main object it withdrew across the Chindwin, reaching India as the monsoon broke in May. Kirby calls it the longest retreat ever carried out by a British army, made without the army once losing its cohesion.",
        evidence: "fact",
        studies: ["burma-1942"],
        refs: [{ source: 5 }],
      },
      {
        title: "The southern area",
        text: "Wake, Guam and Hong Kong fell in December. In the Philippines MacArthur withdrew into Bataan on 23 December, leaving supplies behind that doomed the siege. In the Battle of the Java Sea on 27–28 February the Japanese sank two Allied cruisers and three destroyers without loss, and on 9 March the last Allied forces in the Netherlands Indies, almost 100,000 men, surrendered. The Survey writes that never before had so much been gained for so little: apart from three destroyers sunk by submarines, no major Japanese warship was lost.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 3 }, { source: 2 }],
      },
      {
        title: "A brilliant blow and its cost",
        text: "The Army history calls Pearl Harbor one of the most brilliant tactical feats of the war, but it brought the United States fully into a two-front war, since Germany and Italy declared war at once. The Survey’s Japanese informants saw the trap on their own side: the ease of the first phase led Japan to underestimate American strength and expand beyond the original perimeter, which some senior officers thought already too extended, and the losses suffered there became its greatest handicap.",
        evidence: "interpretation",
        studies: [],
        refs: [{ source: 3 }, { source: 0 }],
      },
      {
        title: "Where the sources disagree",
        text: "The Survey’s Pearl Harbor chapter was supplied from memory by Japanese officers and warns that details may need correcting. It presents the decision not to strike again as following from an aim already achieved, while the Army history counts the untouched oil tanks, repair shops and absent carriers among the attack’s failures. Richards and Saunders tell the fall of Singapore from the air force’s side and give the RAF’s own estimate of 183 Japanese aircraft destroyed.",
        evidence: "uncertainty",
        studies: ["pearl-harbor"],
        refs: [{ source: 1 }, { source: 3 }, { source: 4 }],
      },
    ],
    sources: [
      ussbsPlanning,
      ussbsPearl,
      ussbsSouth,
      amhDefensive,
      richardsSingapore,
      kirbyDangerous,
    ],
  },
  "south-pacific-operations-of-1942": {
    summary:
      "The Japanese attempts of 1942 to take Port Moresby in New Guinea, first by sea, turned back in the Battle of the Coral Sea, then overland across the Owen Stanley Range.",
    narrative: [
      {
        title: "Port Moresby",
        text: "After occupying Rabaul at the end of January 1942, the Japanese set out to push their outer perimeter further. Port Moresby, on the south-east coast of Papua, would be its southern outpost, deny the Allies a base within air range of Rabaul and dominate northern Australia. For MacArthur, the best way to defend Australia was to meet the Japanese in New Guinea, and the way into New Guinea lay through Port Moresby. On 30 April an invasion force sailed from Truk, and Tulagi in the Solomons was occupied on 3 May.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 0 }, { source: 1 }, { source: 2 }],
      },
      {
        title: "The Coral Sea",
        text: "A United States force built around the carriers Lexington and Yorktown entered the Coral Sea to meet it. On 7 May American aircraft sank the light carrier Shōhō within fifteen minutes; on 8 May the two carrier forces found each other and struck simultaneously, badly damaging the Shōkaku and damaging the Yorktown, while the Lexington, wrecked by fires and explosions, had to be abandoned. Short of air cover and pilots, the invasion force turned back, and the losses at Midway in June made the Japanese give up a seaborne landing at Port Moresby.",
        evidence: "fact",
        studies: ["coral-sea"],
        refs: [{ source: 0 }],
      },
      {
        title: "The Kokoda Trail",
        text: "Short of carriers after Midway, the Japanese tried overland from Buna on the north coast, over the Owen Stanley Range through Kokoda. General Horii’s troops defeated the Australian and Papuan units in their way and by mid-September were only twenty miles from Port Moresby; the Allies counterattacked along the trail and at Milne Bay and pushed them back to entrenched positions around Buna and Gona.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 1 }, { source: 3 }],
      },
      {
        title: "Buna",
        text: "The fighting at Buna and Gona lasted into the new year. Allied losses in the Papua campaign came to 8,546 killed and wounded; the American 32nd Division lost 687 killed in action and 2,161 wounded or lost to other causes. The Army’s campaign history attributes much of this to inexperience: the troops were insufficiently hardened, poorly schooled in night patrolling and attacking fortifications, and short of artillery and tanks under a theatre doctrine summed up by General Kenney’s remark that “the artillery in this theater flies”.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 1 }, { source: 3 }],
      },
      {
        title: "A base saved",
        text: "The Survey argues that by turning back the Port Moresby force the Coral Sea stopped Japan’s southward expansion by sea and saved the base that became the main stepping stone of the Allied advance through New Guinea. The Army’s campaign history adds that intelligence twice underestimated the Japanese, first their determination to take Port Moresby and then their numbers at Buna, and that MacArthur believed too long that better leadership could overcome any obstacle.",
        evidence: "interpretation",
        studies: ["coral-sea"],
        refs: [{ source: 0 }, { source: 1 }],
      },
      {
        title: "Where the sources disagree",
        text: "The Survey treats the Coral Sea as the end of the threat to Port Moresby, but the overland advance that followed brought the Japanese closer to it than the invasion fleet ever came. The Army brochure is a history of American operations, although its own account shows Australian and Papuan units doing the early fighting on the Kokoda Trail.",
        evidence: "uncertainty",
        studies: [],
        refs: [{ source: 0 }, { source: 1 }],
      },
    ],
    sources: [ussbsCoral, cmhPapua, amhDefensive, amhJapan],
  },
  "japanese-midway-operation": {
    summary:
      "Japan’s attempt in June 1942 to seize Midway and destroy the remaining American carriers, which ended in the loss of four Japanese fleet carriers.",
    narrative: [
      {
        title: "The second phase",
        text: "Encouraged by the unexpected ease of their first conquests, the Japanese delayed consolidating and planned further expansion. Midway, to be occupied on 6 June 1942, was the next step east; the Japanese knew that all the American carriers available had been in the distant Coral Sea only three weeks before.",
        evidence: "fact",
        studies: ["midway"],
        refs: [{ source: 0 }, { source: 1 }],
      },
      {
        title: "The American plan",
        text: "The American command suspected Japanese intentions. Having lost ships at Pearl Harbor and the Coral Sea, it decided not to commit its surface forces but to wear the Japanese fleet down by air attack from three carriers rushed north from the Coral Sea; Midway’s defences were strengthened, a submarine cordon was set and Marine squadrons and long-range search planes were concentrated on the island.",
        evidence: "fact",
        studies: ["midway"],
        refs: [{ source: 0 }],
      },
      {
        title: "4 June",
        text: "On the morning of 4 June Marine dive bombers from Midway and the Hornet’s torpedo squadron attacked the Japanese carriers without success. At about 10.20 the dive bombers of the Enterprise and Yorktown hit the Sōryū three times, the Akagi twice and the Kaga four times, while the Akagi and Kaga had forty and thirty aircraft aboard. Aircraft from the undamaged Hiryū then struck the Yorktown, and that afternoon American aircraft found and sank the Hiryū. With all four carriers of his striking force lost, Yamamoto abandoned the operation; on 6 June dive bombers sank the cruiser Mikuma.",
        evidence: "fact",
        studies: ["midway"],
        refs: [{ source: 0 }],
      },
      {
        title: "The dive bombers",
        text: "The Survey credits the carrier dive bombers with the victory: in 191 sorties they scored 32 hits, fifteen of which destroyed the Japanese carrier force. Japanese survivors testified that the B-17s’ horizontal bombing from Midway scored no hits at all.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 0 }],
      },
      {
        title: "The turning point",
        text: "The Survey judges that the loss of four of Japan’s finest carriers, 250 aircraft and some hundred first-line pilots stripped Japan of the striking force behind its conquests, shifted the balance of power steadily to the United States and made Midway perhaps the decisive battle of the war. The Army history agrees that Midway was the turning point, redressing the naval balance and giving the Allies the initiative, and that Japan lost the bulk of its best naval pilots at the Coral Sea and Midway together.",
        evidence: "interpretation",
        studies: [],
        refs: [{ source: 0 }, { source: 2 }, { source: 3 }],
      },
      {
        title: "Where the sources disagree",
        text: "The Survey says only that Japanese intentions were “suspected”. The editors of its online edition point out that it was written long before the American decryption of Japanese naval codes, which decided the battle, was declassified. The Survey counts some hundred pilots lost at Midway; the Army history speaks of the losses of the Coral Sea and Midway together.",
        evidence: "uncertainty",
        studies: [],
        refs: [{ source: 0 }, { source: 3 }],
      },
    ],
    sources: [ussbsMidway, ussbsPlanning, amhDefensive, amhJapan],
  },
  "german-summer-offensive-of-1942": {
    summary:
      "Germany’s 1942 offensive toward the Caucasus oil fields and the Volga, which ended with the encirclement and destruction of the Sixth Army at Stalingrad in the winter of 1942–1943.",
    narrative: [
      {
        title: "Blau",
        text: "The Blau study, drawing on Halder and other German generals after the war, writes that Hitler himself conceived the 1942 offensive, chose its objectives and dictated its text. Halder wanted to stabilize the front and refit; Hitler insisted that time was working against Germany and that the Caucasus oil mattered more than anything Moscow could offer. Kehrig describes the plan that opened on 28 June: the main thrust for the oil fields, covered by the Sixth Army and parts of the Fourth Panzer Army, which were to take Stalingrad and block the Volga.",
        evidence: "fact",
        studies: ["stalingrad"],
        refs: [{ source: 0 }, { source: 1 }],
      },
      {
        title: "Directive 45",
        text: "By 23 July the Germans had failed to trap the Soviet forces in the Don bend, yet Hitler’s Directive 45 of that day sent his tired armies toward the Caucasus and the Volga at the same time. Most of the forces and transport went to Army Group A in the Caucasus, so that the weakened Sixth Army could only attack across the Don toward Stalingrad on 21 August. Paulus warned Hitler on 12 September, and the army high command until November, about the weakness of the Romanian, Italian and Hungarian armies guarding his flanks.",
        evidence: "fact",
        studies: ["stalingrad"],
        refs: [{ source: 0 }, { source: 1 }],
      },
      {
        title: "Encirclement",
        text: "The Soviet offensive of 19–20 November broke through the Romanian armies, and by 22 November the Sixth Army, with parts of the Fourth Panzer Army and both Romanian armies, was surrounded. Hitler ordered it to hold between the Don and the Volga until relieved, supplied from the air; Paulus accepted the plan, unlike his corps commander Seydlitz. In December the airlift averaged 90 tons a day and reached the army’s minimum of 300 tons only once, on 7 December.",
        evidence: "fact",
        studies: ["stalingrad"],
        refs: [{ source: 1 }, { source: 2 }],
      },
      {
        title: "Winter Storm",
        text: "Manstein’s relief attack, Operation Wintergewitter, stalled on 19 December at the Myshkova River, thirty-five kilometres from the pocket. Kehrig writes that a breakout at that last moment was ruled out by the army’s lack of fuel and the hunger of its men. Klink credits Manstein with what followed: an orderly retreat of his army group and the withdrawal of the First Panzer Army from the Caucasus across the Don.",
        evidence: "fact",
        studies: ["stalingrad"],
        refs: [{ source: 1 }, { source: 4 }, { source: 2 }],
      },
      {
        title: "The end at Stalingrad",
        text: "The final Soviet assault began on 10 January 1943. On the morning of 31 January Sixth Army headquarters in a department store basement signalled that the Russians were at the door; Paulus, promoted field marshal the night before, went into captivity, and the northern pocket held out until 2 February. Ziemke and Bauer put German losses in the pocket at somewhat over 200,000, an exact total never established, with 30,000 wounded flown out; Soviet accounts give 147,000 German dead counted and 91,000 prisoners, among them 24 generals. The Soviet Union never released its own losses.",
        evidence: "fact",
        studies: ["stalingrad"],
        refs: [{ source: 2 }, { source: 1 }],
      },
      {
        title: "The decision in the East",
        text: "Ziemke and Bauer argue that Germany failed on 19 November 1942 at the one thing it could still do, keeping the strategic initiative from the Soviet Union, and that Stalingrad put the Soviet Union on the road to a full share in victory. They reject the Soviet claim that the decision there was won single-handed: the United States was carrying a two-front war, and the roads from Stalingrad and from North Africa converged in Germany. The generals behind the Blau study conclude that the offensive should never have been launched, and blame faulty intelligence coloured by Hitler’s wishful thinking and an advance the supply services could never sustain.",
        evidence: "interpretation",
        studies: [],
        refs: [{ source: 3 }, { source: 0 }],
      },
      {
        title: "Where the sources disagree",
        text: "Kehrig writes of the 500 tons a day of air supply that Hitler announced; Ziemke and Bauer give 300 tons as the army’s daily minimum, which the airlift almost never met. The German loss figures cannot be checked against Soviet ones. The Blau study rests on the postwar writings of Halder and his associates, who had reason to lay the blame on Hitler.",
        evidence: "uncertainty",
        studies: [],
        refs: [{ source: 1 }, { source: 2 }, { source: 0 }],
      },
    ],
    sources: [pamRussia, paulus, zbFinale, zbConclusion, manstein],
  },
  "solomon-islands-campaign": {
    summary:
      "The Allied counteroffensive in the Solomon Islands from August 1942, opened by the six-month struggle for Guadalcanal and its airfield.",
    narrative: [
      {
        title: "Rabaul’s outposts",
        text: "Japan drew its south-eastern defence line through the Solomons, with Rabaul on New Britain as its citadel, and in 1942 chose Guadalcanal among the positions that would dominate the line of communications between the United States, Australia and New Zealand. After the Coral Sea and Midway ended the plans to advance on New Caledonia and Fiji, the Japanese went on building outposts for Rabaul in the Solomons, among them an airfield on Guadalcanal.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 0 }],
      },
      {
        title: "The landing",
        text: "On 7 August 1942 the 1st Marine Division landed on Guadalcanal and nearby islands and took the airfield at Lunga Point, which the marines named Henderson Field. Air battles were fought almost daily for a month and more, and the Japanese sent in strong ground reinforcements, gambling, and finally losing, substantial air and naval forces in the effort to hold the island.",
        evidence: "fact",
        studies: ["guadalcanal"],
        refs: [{ source: 1 }, { source: 2 }],
      },
      {
        title: "Night battles at sea",
        text: "The Survey follows the naval battles that decided the island’s supply: the Eastern Solomons in August, where American carrier aircraft sank the light carrier Ryūjō; Cape Esperance on the night of 11–12 October, where an American cruiser force surprised a Japanese squadron; the Santa Cruz Islands on 26 October, where the Hornet was lost and the Shōkaku was hit; and the naval battle of Guadalcanal of 12–15 November, after which the Japanese gave up all plans to retake the island. Lacking landing craft, they had to send reinforcements in small groups that were destroyed piecemeal.",
        evidence: "fact",
        studies: ["guadalcanal"],
        refs: [{ source: 0 }],
      },
      {
        title: "The airfield and the Tokyo Express",
        text: "The major Japanese assault on the Henderson Field perimeter in late October, delayed until the 23rd, broke down in repeated attacks. Thereafter the almost nightly “Tokyo Express” of destroyers could not keep the garrison supplied, and with malaria spreading General Hyakutake had to scale down his aims. In January 1943 the Army’s XIV Corps went over to the offensive, but a strongpoint at the Gifu held off five American battalions for a month, long enough for the Japanese to evacuate some 13,000 men by way of Cape Esperance.",
        evidence: "fact",
        studies: ["guadalcanal"],
        refs: [{ source: 0 }, { source: 1 }],
      },
      {
        title: "The cost",
        text: "The Army’s campaign history counts 1,592 Americans killed in action and 4,183 wounded, besides thousands disabled by disease; the two Army divisions lost 550 killed and 1,289 wounded. The Japanese lost about 14,800 killed in battle, another 9,000 dead of disease and about 1,000 taken prisoner. Each navy lost twenty-four ships, and Japan over six hundred aircraft and their pilots.",
        evidence: "fact",
        studies: ["guadalcanal"],
        refs: [{ source: 1 }],
      },
      {
        title: "Taking the initiative",
        text: "With the victory at Buna, the Army history argues, Guadalcanal turned back the Japanese drive toward Australia, and above all the Americans had stopped reacting to Japanese thrusts and taken the initiative themselves. It is frank about the friction: ground commanders saw an amphibious campaign in which the navy would hold the seas until the island was cleared, while senior naval commanders treated it more as a raid and twice left Guadalcanal waters, in August and October; intelligence about the island stayed poor throughout.",
        evidence: "interpretation",
        studies: [],
        refs: [{ source: 1 }, { source: 2 }],
      },
      {
        title: "Where the sources disagree",
        text: "The Army brochure dates the campaign from 7 August 1942 to 21 February 1943, past the end of fighting on Guadalcanal, to include the occupation of the Russell Islands, which the Army’s general history calls the last act. The figure of 13,000 Japanese evacuated comes from prisoners of war. The brochure adds that although both navies lost twenty-four ships, Japan’s smaller industrial base made its losses the more serious.",
        evidence: "uncertainty",
        studies: [],
        refs: [{ source: 1 }, { source: 2 }],
      },
    ],
    sources: [ussbsSolomons, cmhGuadalcanal, amhJapan],
  },
  "north-african-campaign": {
    summary:
      "The war in North Africa from Rommel’s arrival in 1941 to the Axis surrender in Tunisia in May 1943, turning on the British victory at El Alamein and the Anglo-American landings in French North Africa.",
    narrative: [
      {
        title: "Rommel in the desert",
        text: "Sent to Libya in 1941 to help the defeated Italians, Rommel ignored his orders to stay on the defensive, attacked and within weeks reached the Egyptian border. The British drove him back in December 1941, relieving Tobruk after an offensive that began on 18 November, but he retook Cyrenaica and on 21 June 1942 seized Tobruk itself, for which Hitler made him a field marshal. Neitzel writes that Rommel, against Kesselring and Mussolini, who wanted Malta taken first, persuaded Hitler to let him pursue the apparently beaten British army.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 3 }, { source: 0 }],
      },
      {
        title: "The Alamein line",
        text: "In July and September 1942 the British stopped the badly supplied Afrika Korps at El Alamein, 120 kilometres west of Cairo. Richards and Saunders quote Ciano on 2 September that Rommel was halted for lack of fuel, and Rommel that the petrol on which his plans depended did not arrive. The United States sent its first bombers to Egypt in the summer, and 300 new Sherman tanks, which gave the Eighth Army a tank roughly equal to the German panzers.",
        evidence: "fact",
        studies: ["el-alamein"],
        refs: [{ source: 1 }, { source: 3 }, { source: 0 }],
      },
      {
        title: "Lightfoot and Supercharge",
        text: "Montgomery’s Eighth Army opened its offensive at El Alamein on 23 October. Richards and Saunders stress that air superiority let it make all its preparations unobserved: the assaulting infantry of XXX Corps spent the whole day of the 23rd in forward fox-holes without being spotted. After a regrouping Montgomery launched Operation Supercharge on the night of 1–2 November, and on 4 November two infantry divisions cleared the anti-tank screen for the armour to go through. In October British aircraft and submarines sank some 50,000 tons of Axis shipping on the North African routes, and of the German cargo lost, sixty-five per cent was fuel. Rommel withdrew against Hitler’s orders to hold, to save his troops from destruction.",
        evidence: "fact",
        studies: ["el-alamein"],
        refs: [{ source: 1 }, { source: 2 }, { source: 3 }],
      },
      {
        title: "Torch and Tunisia",
        text: "On 8 November Allied troops landed near Casablanca, Oran and Algiers, some 107,000 men carried by over 400 warships. Rommel fell back to the Mareth Line in southern Tunisia, while Arnim faced west against Eisenhower; on 14 February 1943 Rommel broke through at the Kasserine Pass, but without a unified Axis command his thrust was turned north and halted on 22 February. Patton’s II Corps and Montgomery’s Eighth Army attacked the Mareth Line in March, and within a month of joining hands the Allies took Bizerte and Tunis. Rommel had been recalled in March.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 2 }, { source: 3 }],
      },
      {
        title: "Turning points",
        text: "The Army history calls El Alamein a turning point in British fortunes. Neitzel sees the Alamein line as the end of Hitler’s and Rommel’s dream of a drive to the Nile and beyond, owed not least to Rommel’s own serious operational error, and notes how Goebbels’s propaganda built up the “Desert Fox”. Newell argues that the small American part in the campaign laid the foundation of the Anglo-American cooperation later used in Europe, and that American tanks, guns and trucks in British hands contributed to the breakthrough and pursuit at El Alamein.",
        evidence: "interpretation",
        studies: ["el-alamein"],
        refs: [{ source: 2 }, { source: 3 }, { source: 0 }],
      },
      {
        title: "Where the sources disagree",
        text: "The Army history says the last of some 275,000 Germans and Italians in Tunisia surrendered on 10 May 1943; Ziemke dates the surrender of the last German and Italian units to 13 May. Richards and Saunders, quoting Rommel, place the blame for the halt at Alamein on fuel that never arrived, while Neitzel puts much of it on Rommel’s own decision to pursue.",
        evidence: "uncertainty",
        studies: [],
        refs: [{ source: 2 }, { source: 4 }, { source: 1 }, { source: 3 }],
      },
    ],
    sources: [cmhEgypt, richardsAlamein, amhGermany, rommel, zZitadelle],
  },
  "kursk-and-soviet-counteroffensives": {
    summary:
      "Germany’s last great offensive in the East, Operation Zitadelle against the Kursk salient in July 1943, and the Soviet offensives that followed it to the Dnepr.",
    narrative: [
      {
        title: "Postponements",
        text: "Hitler announced his “definitive decision” for Zitadelle on 15 April 1943, then postponed it again and again. At a conference in early May, Model reported the strength of the Soviet defences facing his Ninth Army; Manstein thought the attack could succeed if it came in May; Guderian and Speer opposed it altogether because it would cost tanks. Hitler admitted that the thought of the offensive gave him “butterflies in his stomach”. Klink writes that the exhaustion of the Fourth Panzer Army after Manstein’s spring counterstroke forced a pause, so that the attack began only on 5 July.",
        evidence: "fact",
        studies: ["kursk"],
        refs: [{ source: 0 }, { source: 2 }],
      },
      {
        title: "The salient",
        text: "Inside the bulge, Rokossovsky’s Central Front alone had dug over 3,000 miles of trenches, and the engineers had laid 400,000 mines; Konev’s Steppe Front stood behind, with further reserves near Orel and Kharkov. Ziemke judges that Zitadelle was not doomed from the start: the assault divisions were in excellent shape with many new tanks, and the Luftwaffe committed about half of its 2,500 first-line aircraft in the East.",
        evidence: "fact",
        studies: ["kursk"],
        refs: [{ source: 0 }],
      },
      {
        title: "Zitadelle",
        text: "On 5 July the Ninth Army attacked from the north and the Fourth Panzer Army from the south. The Ninth Army broke Rokossovsky’s first line on the first day but was stalled within a week; in the south the SS panzer corps reached the Psel. On 12 July Soviet fronts attacked the Orel salient behind the Ninth Army, and on 13 July Hitler called off the offensive, alarmed above all by the Allied landing in Sicily three days earlier. Manstein protested that the battle was just reaching its turning point, but Kluge declared that the Ninth Army could not advance again.",
        evidence: "fact",
        studies: ["kursk"],
        refs: [{ source: 0 }],
      },
      {
        title: "To the Dnepr",
        text: "Model, placed in command of the Orel salient as well as his own army, had to give up Orel on 4 August and fell back to the Hagen line. In the south the Eighth Army asked on 20 August to evacuate Kharkov, and in September Army Group South was allowed to go behind the Dnepr; the Soviet armies reached the river with their offensive power largely intact and were across it near the Pripyat before the end of September.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 3 }, { source: 1 }],
      },
      {
        title: "The initiative lost",
        text: "Ziemke concludes that Hitler meant Zitadelle to make the world sit up, and instead set off a convulsion of the whole Eastern Front that weakened his armies and left the Soviet Union in full possession of the initiative. For Klink, its failure was the signal for the German army in the East to go over finally to the defensive.",
        evidence: "interpretation",
        studies: [],
        refs: [{ source: 0 }, { source: 2 }],
      },
      {
        title: "Where the sources disagree",
        text: "Manstein’s claim on 13 July that the Russians in the south could be considered beaten was disputed at once by Kluge and cannot be tested, since the offensive was stopped. Ziemke’s account rests largely on German records, and the sources read here say little about the Soviet side of the tank battles in the south.",
        evidence: "uncertainty",
        studies: [],
        refs: [{ source: 0 }],
      },
    ],
    sources: [zZitadelle, zSummer, manstein, model],
  },
  "burma-campaign": {
    summary:
      "The war in Burma and on the Indian frontier from the first Arakan offensive of 1942–1943 to the fall of Rangoon in 1945, above all the defeat of the Japanese offensive against Imphal and Kohima in 1944 and the Allied reconquest of Burma that followed.",
    narrative: [
      {
        title: "The first Arakan offensive",
        text: "In the dry season of 1942–1943 a British advance down the Arakan coast towards Akyab stalled before fortified Japanese positions at Donbaik and Rathedaung. Japanese outflanking attacks then drove it back, and by May 1943, with Slim's XV Corps given command only at the end, it was back where it had started. Kirby concludes that frontal attacks on well-sited Japanese positions never succeeded in Burma without overwhelming artillery or close support by tanks and aircraft.",
        evidence: "fact",
        studies: ["first-arakan"],
        refs: [{ source: 3 }],
      },
      {
        title: "Operation C",
        text: "In early 1944 the Japanese launched an offensive whose object, Saunders writes, seemed to be nothing less than the invasion of India. In a first phase they would take Chittagong on the Arakan front and draw Slim’s reserves into battle; a month later they would seize the bases at Imphal and Dimapur, cut the lines of communication through Assam and install Subhas Chandra Bose at the head of a government on Indian soil.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 0 }],
      },
      {
        title: "The Admin Box",
        text: "The Arakan attack opened on 4 February. By the 10th the Japanese had cut the Nyakyedauk Pass and surrounded the British “Admin Box”, expecting the encircled troops to retreat as before. Instead they stood and were supplied by air under Spitfire cover, and by mid-March the besiegers had become the besieged.",
        evidence: "fact",
        studies: ["admin-box"],
        refs: [{ source: 0 }, { source: 4 }],
      },
      {
        title: "The Chindits",
        text: "From 5 March 1944 Wingate's Special Force was flown into northern Burma to cut the communications of the Japanese facing Stilwell's advance. Kirby judges that it did little to help Fourteenth Army defeat the Imphal offensive and that supplying it by air aggravated the shortage of aircraft; its achievements, he writes, must be gauged by the help it gave on the northern front.",
        evidence: "interpretation",
        studies: ["operation-thursday"],
        refs: [{ source: 4 }],
      },
      {
        title: "Imphal",
        text: "On 8 March the Japanese 15th and 33rd Divisions struck toward Imphal. The 17th Indian Division, ordered to leave Tiddim, began its withdrawal only on 13 March, when the enemy was already across its road. Mountbatten diverted transport aircraft from the “Hump” route to China, and the 5th Indian Division was flown into Imphal in 758 sorties; the garrison, cut off by road, lived on air supply while fighter-bombers struck at the besiegers.",
        evidence: "fact",
        studies: ["imphal-kohima"],
        refs: [{ source: 0 }],
      },
      {
        title: "Kohima",
        text: "The Japanese 31st Division attacked Kohima on 4 April, and the fighting there was among the fiercest of the war; at one point the two sides held opposite edges of a tennis court. Hurricane fighter-bombers flew over 2,200 sorties in sixteen days in support. The capture of the Aradura Spur on 5–6 June ended the battle, and IV and XXXIII Corps began to fight their way toward each other along the Kohima–Imphal road.",
        evidence: "fact",
        studies: ["imphal-kohima"],
        refs: [{ source: 0 }],
      },
      {
        title: "The rout of the Fifteenth Army",
        text: "Saunders estimates conservatively that the Japanese lost 30,000 men and nearly a hundred guns in northern Burma between mid-March and mid-June 1944. The Fifteenth Army retreated through the monsoon, harried from the air. Hogan writes that the British decisively defeated it at Imphal in June and July, removing the threat to India, while Stilwell’s Chinese-American force took Myitkyina in August; MacGarrigle describes Slim’s pursuit through the rainy season that ended in the destruction of the Fifteenth Army and the reconquest of central Burma.",
        evidence: "fact",
        studies: ["imphal-kohima"],
        refs: [{ source: 0 }, { source: 1 }, { source: 2 }],
      },
      {
        title: "Meiktila and Mandalay",
        text: "When the Japanese withdrew behind the Irrawaddy in December 1944, Slim replaced his plan to fight on the Shwebo plain: XXXIII Corps crossed near Mandalay to hold the Japanese attention while IV Corps, moved in secret through the Gangaw valley, crossed at Nyaungu and took Meiktila on 3 March 1945. Saunders writes that fighters kept Japanese reconnaissance aircraft away from the valley. The Japanese failed to retake Meiktila, Mandalay was occupied on 20 March, and Kirby writes that the Burma Area Army had virtually ceased to exist as a fighting force.",
        evidence: "fact",
        studies: ["meiktila-mandalay"],
        refs: [{ source: 5 }, { source: 6 }],
      },
      {
        title: "Rangoon",
        text: "The Fourteenth Army then raced south against the monsoon and took the Toungoo airfields on 22 April. Rain stopped it at Pegu on 2 May, but a seaborne landing it had asked for as insurance, Operation DRACULA, found Rangoon abandoned, and the 26th Indian Division entered the city on 3 May. MacGarrigle writes that the Japanese forces left in Burma were split into three groups.",
        evidence: "fact",
        studies: ["rangoon-1945"],
        refs: [{ source: 5 }, { source: 6 }, { source: 2 }],
      },
      {
        title: "War on air supply",
        text: "Saunders argues that air supply was the decisive factor in the defeat of the Japanese, first in the Arakan and then at Kohima and Imphal, because it let encircled troops stand instead of retreating. Hogan’s brochure shows the American effort in the theatre aimed at the route to China, with Stilwell, pressed by the Joint Chiefs, driving for Myitkyina even while the British were holding off the Japanese offensive into India.",
        evidence: "interpretation",
        studies: [],
        refs: [{ source: 0 }, { source: 1 }],
      },
      {
        title: "Where the sources disagree",
        text: "The account of the Japanese plan comes from the RAF’s official history, which names the Japanese commander as “General Hanayoa”, and its loss figure for the Japanese is an estimate. The American brochures treat Imphal only in passing, as the background to their own operations in northern Burma.",
        evidence: "uncertainty",
        studies: [],
        refs: [{ source: 0 }, { source: 1 }, { source: 2 }],
      },
    ],
    sources: [
      saundersImphal,
      cmhIndiaBurma,
      cmhCentralBurma,
      kirbyDangerous,
      kirbyDecisive,
      kirbyReconquest,
      saundersRisingSun,
    ],
  },
  "north-west-europe-campaign": {
    summary:
      "The Allied campaign in north-west Europe from the Normandy landings of June 1944 through the liberation of France and Belgium, Arnhem and the Battle of the Bulge.",
    narrative: [
      {
        title: "The German defenders",
        text: "Rundstedt, commander in the West from March 1942, failed in Neitzel’s judgement to develop an effective strategy against an Allied landing. Rommel took over Army Group B in December 1943 and had the coastal defences built up, but the two disagreed over how to fight the invasion. After the landing Rommel soon recognized the hopelessness of the situation but could not convince Hitler, and on 17 July he was badly wounded in an air attack.",
        evidence: "fact",
        studies: ["normandy"],
        refs: [{ source: 5 }, { source: 4 }],
      },
      {
        title: "Normandy",
        text: "Hammond’s account of the landing is one of things going wrong: the airborne drops on the night before scattered the men too widely to do more than confuse the enemy, Montgomery’s forces failed to take Caen on D-Day, and Omaha Beach was a near-disaster averted by the courage of individual sailors and soldiers. The Germans, instead of withdrawing behind the Seine as Allied planners had expected, held on at brutal cost; Rommel told his son he had never fought with such losses. Montgomery’s repeated attacks around Caen, Hammond argues, held the best German forces away from the Americans in the bocage.",
        evidence: "fact",
        studies: ["normandy"],
        refs: [{ source: 0 }, { source: 4 }],
      },
      {
        title: "Breakout",
        text: "By late July, Hogan writes, the Germans were losing the battle of the build-up: fourteen German divisions faced fourteen British near Caen, but only nine faced seventeen American divisions in the hedgerows. Once the Americans broke through near St Lô they proved superior in mobile warfare to a largely horse-drawn Wehrmacht, and Hitler’s refusal to retreat across open country north of the Loire led to disaster in the Falaise pocket. Model replaced Kluge as commander in the West on 16 August but could not turn the tide.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 1 }, { source: 6 }],
      },
      {
        title: "Market Garden",
        text: "Antwerp was taken almost intact on 4 September but remained useless while the Germans held the Scheldt estuary. Operation Market Garden, planned by Montgomery’s 21 Army Group and launched on 17 September with 1,545 transport aircraft and 478 gliders, sent airborne divisions to seize the bridges between Eindhoven and Arnhem and open a corridor for the British 30 Corps to cross the Rhine. It rested, Ballard writes, on three assumptions: weak German defences, a single road able to carry 20,000 vehicles quickly, and good flying weather in autumn. On 25 September some 2,000 men of the British 1st Airborne Division crossed back over the Lower Rhine; the other 7,000 who had fought at Arnhem were dead or missing.",
        evidence: "fact",
        studies: ["market-garden"],
        refs: [{ source: 2 }],
      },
      {
        title: "The Ardennes",
        text: "Model rebuilt a continuous German front from the Scheldt to Belfort and helped plan the Ardennes offensive, agreeing in the end to Hitler’s “big solution”. Hitler had named Antwerp as the objective in September. The attack opened at 5.30 a.m. on 16 December against an Allied command that believed up to the last moment the Germans would not attack, and the few roads through the Ardennes ran through road centres such as Bastogne and St Vith. Model ended the war by dissolving his army group in the Ruhr pocket on 17 April 1945 and taking his own life.",
        evidence: "fact",
        studies: ["battle-of-the-bulge"],
        refs: [{ source: 6 }, { source: 3 }],
      },
      {
        title: "What decided the campaign",
        text: "Hogan grants that the German generals’ postwar blame on Allied material superiority and on Hitler contains a grain of truth, but credits American mobility, close air-ground cooperation and an aptitude for improvisation. Cirillo concludes that Hitler’s last offensives in the Ardennes and Alsace failed in both their aims, destroying a large Allied force and breaking up the coalition, and that their cost in men, equipment and morale hastened the end of the war, while the Allies’ cautious broad front left weak points that a desperate enemy could exploit.",
        evidence: "interpretation",
        studies: ["battle-of-the-bulge"],
        refs: [{ source: 1 }, { source: 3 }],
      },
      {
        title: "Where the sources disagree",
        text: "Hogan calls the failure to close the Falaise gap a lasting controversy, with Bradley taking responsibility for halting his corps while blaming Montgomery, and the relative quality of German and American troops a debate that remains heated. Bradley writes that the Allies stopped the Ardennes offensive only after a week, while Cirillo shows the Germans holding off Allied counterattacks for a month and withdrawing part of their force. These are American Army brochures; the British and Canadian armies appear mainly where they bear on American operations.",
        evidence: "uncertainty",
        studies: ["market-garden"],
        refs: [{ source: 1 }, { source: 6 }, { source: 3 }, { source: 0 }],
      },
    ],
    sources: [
      cmhNormandy,
      cmhNorthernFrance,
      cmhRhineland,
      cmhArdennes,
      rommel,
      rundstedt,
      model,
    ],
  },
  "soviet-summer-offensive-of-1944": {
    summary:
      "The Soviet summer offensive of 1944, Operation Bagration, which destroyed the German Army Group Center in Belorussia and carried the Red Army to the Vistula and East Prussia.",
    narrative: [
      {
        title: "Deception and delusion",
        text: "From the third week of April 1944 the Stavka built up its forces opposite Army Group Center under an elaborate deception meant to persuade the Germans that the summer offensive would again come in the south. Ziemke describes the German commands adding a self-induced delusion: they expected the blow against Army Group North Ukraine because that was where they were ready to meet it, and Busch let Model take Army Group Center’s strongest reserve, the LVI Panzer Corps, for his own front without protest.",
        evidence: "fact",
        studies: ["bagration"],
        refs: [{ source: 0 }],
      },
      {
        title: "The odds",
        text: "When the build-up was complete, 1.2 million Soviet combat troops stood in the offensive zone from Vitebsk to Bobruysk against an Army Group Center of slightly over 700,000; with the reserves the Stavka held back, 2.5 million men took part. Four thousand tanks, 24,400 guns and mortars and 5,300 aircraft gave superiorities of ten to one and more at the points of assault.",
        evidence: "fact",
        studies: ["bagration"],
        refs: [{ source: 0 }],
      },
      {
        title: "Collapse of the center",
        text: "Five divisions were encircled and as good as lost at Vitebsk, and Hitler ordered Orsha and Mogilev held as “fortified places”. In twelve days Army Group Center lost twenty-five divisions; the Fourth Army lost 130,000 of its 165,000 men. Model took over the army group while keeping his own, and on 17 July the Russians marched 57,000 German prisoners through the streets of Moscow.",
        evidence: "fact",
        studies: ["bagration"],
        refs: [{ source: 0 }, { source: 1 }],
      },
      {
        title: "To the Vistula",
        text: "In mid-July the offensive spread south, where Konev’s armies met behind Lvov on 18 July, and north toward the Baltic. Soviet columns crossed the San and headed for the Vistula, and by the end of the month they were twenty miles from the East Prussian border. In the middle of the crisis, on 20 July, a bomb exploded at Hitler’s headquarters; Guderian, appointed acting chief of the General Staff, believed he could influence the conduct of the war in the East, but constant friction with Hitler ended with his being sent on leave at the end of March 1945.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 0 }, { source: 2 }],
      },
      {
        title: "Who saved the front",
        text: "Ziemke calls Army Group Center under Busch a mindless instrument of Hitler’s will to hold every line, and points to the irony that Model, called in to rescue it, had helped bring on the disaster by drawing off its reserve. Bradley credits Model’s skill with forming a continuous front again and bringing the Soviet offensive to a halt.",
        evidence: "interpretation",
        studies: [],
        refs: [{ source: 0 }, { source: 1 }],
      },
      {
        title: "Where the sources disagree",
        text: "Ziemke reports only that the build-up began “allegedly” on a decision of the State Defense Committee. Bradley’s praise of Model sits uneasily with Ziemke’s account of his part in weakening Army Group Center, and Ziemke notes that by the third week of July the Russians, after advancing more than 200 miles without a pause, had for the time being outrun their supplies, so the halt was not Model’s work alone.",
        evidence: "uncertainty",
        studies: [],
        refs: [{ source: 0 }, { source: 1 }],
      },
    ],
    sources: [zCenter, model, guderian],
  },
  "philippines-campaign-of-1944-1945": {
    summary:
      "The American return to the Philippines from October 1944: the landing on Leyte, the naval Battle of Leyte Gulf and the campaign for Luzon.",
    narrative: [
      {
        title: "Luzon or Formosa",
        text: "Through 1944 MacArthur argued for advancing through the Philippines to Luzon, while others preferred Formosa. Once the landing on Leyte had been brought forward by two months, MacArthur could promise Luzon in December, long before a Formosa operation could be ready, and on 3 October Admiral King accepted the new plans. The Japanese, for their part, had drawn up the “Sho” plan for a decisive battle on their inner line, and when the Americans landed in the central Philippines in October they activated it, committing the fleet and sending reinforcements to Leyte.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 1 }, { source: 2 }],
      },
      {
        title: "Leyte Gulf",
        text: "Four Army divisions landed abreast on Leyte on 20 October. The Japanese fleet came in three groups; one, with four carriers but no aircraft, was a decoy to lure Halsey’s Third Fleet north, and Halsey followed it without consulting MacArthur or Kinkaid. The southern force was destroyed in Surigao Strait, but the main force, with the giant battleships Yamato and Musashi, came through San Bernardino Strait and down the coast of Samar; on the morning of 25 October, after two and a half hours against light escorts, it broke off and withdrew. The Japanese lost three battleships, ten cruisers, nine destroyers and all four carriers; the Americans one light and two escort carriers and three destroyers.",
        evidence: "fact",
        studies: ["leyte-gulf"],
        refs: [{ source: 0 }, { source: 1 }],
      },
      {
        title: "The battle for Leyte",
        text: "Believing they had crippled the American carriers, the Japanese decided to fight the decisive battle on Leyte and ran nine convoys of reinforcements to the island; MacArthur’s staff at first read the intercepted signals as an evacuation. The fighting lasted far longer than planned. Kamikaze aircraft, first used against the shipping in Leyte Gulf, became the Japanese answer to the loss of their air strength.",
        evidence: "fact",
        studies: ["leyte-gulf"],
        refs: [{ source: 0 }],
      },
      {
        title: "Luzon",
        text: "On 9 January 1945 four divisions landed at Lingayen Gulf. Yamashita did not mean to defend Manila, only to hold down MacArthur’s forces in the mountains, but the naval forces in the city ignored him, and after the Americans reached Manila on 3 February it took a month of building-to-building fighting to clear it. Luzon became the largest land campaign of the Pacific war; organized resistance ended in late June except in the mountains of the north, where Yamashita held out until the end of the war.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 1 }],
      },
      {
        title: "A decisive battle",
        text: "The Army history counts Leyte Gulf among the most decisive actions of the Pacific war. Anderson calls Leyte the first and most decisive operation of the reconquest: the Japanese lost four divisions, twenty-six major warships and forty-six large transports and merchantmen, and more than half their land-based air power in the Philippines. He also lists the American intelligence failures, above all the failure to see that the Japanese meant to fight the decisive battle on Leyte.",
        evidence: "interpretation",
        studies: ["leyte-gulf"],
        refs: [{ source: 1 }, { source: 0 }],
      },
      {
        title: "Where the sources disagree",
        text: "Anderson writes that the Japanese battle fleet off Samar “mysteriously” broke off the action, leaving its chance unexploited, and that the two sides came away with sharply different ideas of who had won. The Army history stresses Halsey’s decision to go north without consulting MacArthur or Kinkaid, which the brochure records more neutrally.",
        evidence: "uncertainty",
        studies: [],
        refs: [{ source: 0 }, { source: 1 }],
      },
    ],
    sources: [cmhLeyte, amhJapan, ussbsPlanning],
  },
  "central-pacific-drive": {
    summary:
      "The American advance across the Central Pacific from the Marianas in 1944 to Iwo Jima and Okinawa in 1945, which brought Japan within reach of land-based bombers and invasion.",
    narrative: [
      {
        title: "The Marianas",
        text: "The Central Pacific route promised to force a naval showdown, and the seizure of the Marianas brought the Japanese home islands within reach of the B-29 bombers, which began to raid Japan in late November 1944. Army and Marine divisions landed on Saipan on 15 June 1944 and on Guam on 21 July, and marines went ashore on Tinian three days later. After the Battle of the Philippine Sea, Anderson writes, the Japanese no longer had the naval air strength to face the American carrier forces; the Marianas and Palaus cost the Army 7,791 dead and wounded and the Marines and Navy over 26,000, while more than 72,000 Japanese became casualties, nearly all of them killed.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 3 }, { source: 0 }],
      },
      {
        title: "Iwo Jima",
        text: "Iwo Jima was taken for its airfields, within escort fighter range of Honshu and a refuge for crippled B-29s. Japanese plans made no provision for a large-scale defence beyond the local garrison. The 4th and 5th Marine Divisions landed on 19 February 1945 against what the Army history calls probably the strongest defensive system Americans met in the Pacific; the defenders had to be dug out of their underground positions one by one. The Survey dates the end of organized resistance to 16 March and counts about 21,000 American casualties; before the war ended some 2,400 B-29s made emergency landings on the island.",
        evidence: "fact",
        studies: ["iwo-jima"],
        refs: [{ source: 1 }, { source: 3 }],
      },
      {
        title: "Okinawa",
        text: "General Ushijima’s 32nd Army, over 77,000 troops reinforced by about 20,000 Okinawan home guards and conscripted students, left the beaches undefended and dug into the hills around Shuri. The Americans landed unopposed on 1 April. From 6 April kamikaze attacks struck the fleet, sinking some twenty-five ships, and on 6–7 April carrier aircraft sank the battleship Yamato on her way to the island. General Buckner, commanding the Tenth Army, was killed on 18 June.",
        evidence: "fact",
        studies: ["okinawa"],
        refs: [{ source: 2 }, { source: 3 }],
      },
      {
        title: "The last stand",
        text: "As the Shuri line fell, the Japanese withdrew to the south of the island; suicides soared, and Ushijima’s chief of staff, General Cho, killed himself on 22 June. The campaign formally ended on 2 July, America’s bloodiest against Japan. Engineers were building airfields long before the fighting ended, and by the end of June five air bases were ready for the bombers that would prepare the invasion of Kyushu and Honshu.",
        evidence: "fact",
        studies: ["okinawa"],
        refs: [{ source: 2 }],
      },
      {
        title: "Firepower against fortification",
        text: "Fisch sees no tactical breakthrough on Okinawa: it was American firepower against Japanese fortifications, won by foot soldiers and small unit leaders, and it erased any hope among Japanese leaders that an invasion of the home islands could be avoided. The Survey judges that Iwo Jima brought airfields 600 miles closer to Japan, and Anderson questions whether the Palaus were worth their cost.",
        evidence: "interpretation",
        studies: ["iwo-jima"],
        refs: [{ source: 2 }, { source: 1 }, { source: 0 }],
      },
      {
        title: "Where the sources disagree",
        text: "The Survey dates the end of organized resistance on Iwo Jima to 16 March, while the Army history speaks only of a month of fighting. For Okinawa the Army history has organized resistance lasting until late June, while Fisch dates the formal end of the campaign to 2 July.",
        evidence: "uncertainty",
        studies: [],
        refs: [{ source: 1 }, { source: 3 }, { source: 2 }],
      },
    ],
    sources: [cmhWesternPacific, ussbsIwo, cmhRyukyus, amhJapan],
  },
  "final-soviet-offensives-of-1945": {
    summary:
      "The Soviet offensives of 1945 from the Vistula to the Oder and the Battle of Berlin, which ended the war in Europe.",
    narrative: [
      {
        title: "On the Oder",
        text: "In January 1945 the Red Army drove from the Vistula to the Oder, forty miles from Berlin. Heinrici, commanding the army group defending the Oder front, was promised 100,000 men by Hitler to replace his transferred panzer divisions and received about 35,000 untrained air force and navy men; he made clear that his army group did not propose to fight in the city, and that the Ninth Army would retreat past it on both sides.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 2 }, { source: 0 }],
      },
      {
        title: "The Seelow Heights",
        text: "The First Belorussian and First Ukrainian Fronts attacked before dawn on 16 April. The main force of the First Belorussian Front had to cross the marshy bottomland of the Oder and take the Seelow Heights, and when the assault stalled again on the second day a reserve army and both tank armies were thrown in. Hitler ordered Heinrici to hold everywhere while also sending troops to the threatened flanks; Heinrici asked to be relieved rather than carry out orders he could not reconcile with his conscience.",
        evidence: "fact",
        studies: ["berlin-1945"],
        refs: [{ source: 0 }],
      },
      {
        title: "Encirclement",
        text: "The two Soviet fronts met south-east of Berlin and isolated the Ninth Army, while Hitler pinned his hopes on Wenck’s Twelfth Army, turned around from the Elbe to attack east. Hitler ordered Weidling’s panzer corps into the eastern and south-eastern defences of the city. On 25 April American and Soviet troops met at Torgau on the Elbe; Eisenhower had put his main weight elsewhere because the Russians were clearly going to reach Berlin first.",
        evidence: "fact",
        studies: ["berlin-1945"],
        refs: [{ source: 0 }, { source: 2 }],
      },
      {
        title: "The bunker",
        text: "In his last testament Hitler named Dönitz as his successor. Between 3 and 3.30 in the afternoon of 30 April Hitler and his wife killed themselves in the bunker, while a quarter of a mile away the Russians were storming the Reichstag. On 7 May German emissaries surrendered at Eisenhower’s headquarters in Reims.",
        evidence: "fact",
        studies: ["berlin-1945"],
        refs: [{ source: 0 }, { source: 2 }],
      },
      {
        title: "The war in the East",
        text: "Ziemke closes with the scale of the German-Soviet war: almost four years of fighting on a front never shorter than 2,400 miles from autumn 1941 to autumn 1943, German military dead of 3 to 3.5 million and Soviet military deaths of more than 12 million, about 47 percent of all soldiers killed in the war. He calls the Soviet victory one of manpower and industrial production exploited with complete ruthlessness, helped by $10.2 billion of lend-lease, and lays the chief responsibility for the German defeat on Hitler.",
        evidence: "interpretation",
        studies: [],
        refs: [{ source: 1 }],
      },
      {
        title: "Where the sources disagree",
        text: "Ziemke qualifies the German death toll as “apparently” between 3 and 3.5 million, and the Soviet figures come from Soviet sources. He also questions the Soviet claim to the preponderant contribution to Germany’s defeat, which rests on statistics of troops and distances that, he notes, ignore how much less space meant in the Soviet Union than in the rest of Europe.",
        evidence: "uncertainty",
        studies: [],
        refs: [{ source: 1 }],
      },
    ],
    sources: [zBerlin, zConclusion, amhGermany],
  },
  "hannibal-s-italian-campaign": {
    summary:
      "Hannibal’s invasion of Italy in the Second Punic War, from the march over the Alps in 218 BCE through the Ticinus, the Trebia, Trasimene and Cannae to the Metaurus and his recall to Africa.",
    narrative: [
      {
        title: "Over the Alps",
        text: "Hannibal judged that Rome could only be beaten if its Italian confederacy broke apart, so he carried the war into Italy by land while the Roman fleets held the sea. Polybius records a march of five months from New Carthage, fifteen days of it in the Alps, and takes the strength of the army that reached the plain of the Po in 218 BCE from Hannibal’s own inscription at the Lacinian promontory; the crossing had cost it many men and most of its horses and pack animals.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 2 }, { source: 0, locator: "3.56" }],
      },
      {
        title: "Ticinus, Trebia and Trasimene",
        text: "On the plain by the Ticinus Hannibal’s cavalry routed the consul Scipio’s reconnaissance and wounded the consul, and the Gauls of the region came over to him. Superior Carthaginian cavalry and a rising among the Gauls drove the Romans back toward the Apennines, and at the end of 218 Hannibal drew their combined army across the Trebia and broke it with an ambush. In 217 he crossed into Etruria by an unguarded pass and trapped a pursuing consular army on the shore of Lake Trasimene, where it was destroyed. He did not march on Rome but turned south to raise Rome’s old enemies, while the dictator Fabius shadowed him without ever accepting battle.",
        evidence: "fact",
        studies: ["ticinus", "trebia", "lake-trasimene"],
        refs: [
          { source: 2 },
          { source: 0, locator: "3.65–66, 3.71–74, 3.82–85" },
        ],
      },
      {
        title: "Cannae",
        text: "In 216 Rome sent out an exceptionally strong field army to end the war in open battle. Near Cannae in Apulia Hannibal let his centre be driven in by the legions while his cavalry wheeled against their flanks and rear, and the army was all but annihilated. Polybius gives the losses on both sides; like every ancient figure for this war, they cannot be checked and are not repeated here.",
        evidence: "fact",
        studies: ["cannae"],
        refs: [{ source: 2 }, { source: 0, locator: "3.117" }],
      },
      {
        title: "The war of attrition",
        text: "Capua and much of the south then went over to Hannibal, but central and northern Italy, the Greek cities of the coast and the Latin colonies held firm. Rome avoided battle with him and kept raising new armies, while he had to guard his new allies and never secured a good port until most of Tarentum came into his hands in 212. Capua was blockaded and starved into surrender in 211, despite Hannibal’s feint at Rome, and Tarentum was recovered in 209.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 2 }],
      },
      {
        title: "The Metaurus and the recall",
        text: "In 207 Hasdrubal brought a second army over the Alps, but the consul Nero slipped north from Hannibal’s front with part of his troops, joined his colleague Livius and destroyed Hasdrubal on the Metaurus. Hannibal held on in the far south until Carthage called him home. Livy describes him groaning as he heard the order, and says Rome scarcely knew whether to rejoice that he had left Italy in the sixteenth year of the war.",
        evidence: "fact",
        studies: ["metaurus"],
        refs: [{ source: 2 }, { source: 3, locator: "30.20, 30.28" }],
      },
      {
        title: "Genius and confederacy",
        text: "Polybius drew the military lesson of Cannae: better half as many infantry and overwhelming cavalry than equality in every arm. Livy gives the Roman tradition that Maharbal told Hannibal he knew how to conquer but not how to use a victory, and that the delay after Cannae saved the city. The Britannica account rejects any strategic fault in Hannibal, explaining his failure by Roman tenacity and the compactness of the Italian confederacy, a case of individual genius overborne by corporate effort.",
        evidence: "interpretation",
        studies: ["cannae"],
        refs: [
          { source: 0, locator: "3.117" },
          { source: 1, locator: "22.51" },
          { source: 2 },
        ],
      },
      {
        title: "Where the sources disagree",
        text: "Livy’s count of the Roman dead at Cannae, in the translation used here, is far below Polybius’s, and Livy cites an account that gave Hannibal a much larger army on entering Italy than the figures Polybius took from Hannibal’s inscription; neither set is repeated here. The Britannica article, which warns that Livy drew partly on untrustworthy Roman annalists, has Italy cleared of Carthaginian troops in 205, yet places the Carthaginian peace talks that preceded Hannibal’s recall after Scipio’s victories of 203.",
        evidence: "uncertainty",
        studies: ["cannae"],
        refs: [{ source: 1 }, { source: 0 }, { source: 2 }],
      },
    ],
    sources: [polybius3, livy926, ebPunic, livy2736],
  },
  "scipio-s-spanish-campaign": {
    summary:
      "Scipio’s war in Spain from 210 or 209 BCE, from the capture of New Carthage through Baecula to Ilipa, which drove Carthage out of the peninsula by the end of 206.",
    narrative: [
      {
        title: "The young Scipio",
        text: "In 212 or 211 BCE the elder Scipios were killed in Spain after their Celtiberian allies deserted them. Publius Cornelius Scipio, the son of one of them and still a young man, was then chosen for the Spanish command; the 1911 Britannica says he was elected unanimously, and that on his arrival, in 210 or 209, Carthage held all Spain south of the Ebro. Its three commanders, however, were divided and distracted by revolts in Africa.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 5 }, { source: 6 }],
      },
      {
        title: "New Carthage",
        text: "Rather than attack any of the three Carthaginian armies, Scipio struck at their base, New Carthage, which held their money, war material and hostages from all Spain and had only a small garrison. He told no one but Laelius, arrived with army and fleet together, and while the walls were assaulted sent men through the lagoon as the water fell, as fishermen had told him it would. The city was taken in a day.",
        evidence: "fact",
        studies: ["new-carthage"],
        refs: [
          { source: 0, locator: "10.7–15" },
          { source: 2, locator: "26.42–46" },
        ],
      },
      {
        title: "Winning the Spanish peoples",
        text: "Scipio returned the Spanish hostages to their peoples. The prince Edeco came to him first, and Andobales and Mandonius left Hasdrubal Barca, who had demanded their wives and daughters as hostages. Polybius makes the Carthaginian collapse a lesson: after beating the elder Scipios they ruled their subjects harshly, and the subjects became their enemies.",
        evidence: "fact",
        studies: [],
        refs: [
          { source: 0, locator: "10.18, 10.34–36" },
          { source: 3, locator: "27.17" },
        ],
      },
      {
        title: "Baecula",
        text: "In the next campaigning season Scipio drove Hasdrubal Barca from a strong position near Baecula by sending the two halves of his army round its flanks. Fearing the other two Carthaginian armies, he did not pursue, and Hasdrubal escaped with his treasury and elephants, crossed the western Pyrenees and marched for Italy, where he died at the Metaurus.",
        evidence: "fact",
        studies: ["baecula"],
        refs: [
          { source: 0, locator: "10.38–40" },
          { source: 3, locator: "27.19–20" },
          { source: 5 },
        ],
      },
      {
        title: "Ilipa",
        text: "In 206 Hasdrubal the son of Gisco and Mago brought the last Carthaginian army in Spain to battle near Ilipa. Scipio, who could not trust his Spanish allies in a decisive fight, used them to hold the enemy centre, reversed the order and the hour he had shown for days, and broke the Carthaginian wings with his legions. The army deserted and dispersed, and by the end of the year Carthage had been driven out of Spain.",
        evidence: "fact",
        studies: ["ilipa"],
        refs: [
          { source: 1, locator: "11.20–24" },
          { source: 4, locator: "28.13–16" },
          { source: 6 },
        ],
      },
      {
        title: "Calculation and its price",
        text: "Polybius, who drew on Scipio’s friend Laelius and on a letter of Scipio’s own, insists that his successes came from calculation, not fortune, and that his talk of divine help was a way of giving his men confidence. The same account records the cost: at New Carthage, by Roman custom, the inhabitants were killed until the signal to plunder was given, and after Baecula the African prisoners were sold. After Ilipa Polybius has Scipio say that Rome could now make war on Carthage.",
        evidence: "interpretation",
        studies: ["new-carthage", "ilipa"],
        refs: [
          { source: 0, locator: "10.2, 10.9, 10.15" },
          { source: 3, locator: "27.19" },
          { source: 1, locator: "11.24a" },
        ],
      },
      {
        title: "Where the sources disagree",
        text: "The dates are uncertain by a year: the 1911 Britannica puts New Carthage in 210 or 209 in one article and 209 in another. Livy found his authorities at odds over almost every number at New Carthage and even over who commanded, naming Hannibal’s historian Silenus and the annalist Valerius Antias. The last battle is Ilipa in Polybius and Silpia in Livy, and the Britannica places it near Corduba.",
        evidence: "uncertainty",
        studies: ["new-carthage", "ilipa"],
        refs: [
          { source: 5 },
          { source: 6 },
          { source: 2, locator: "26.49" },
          { source: 4, locator: "28.12" },
        ],
      },
    ],
    sources: [
      polybius10,
      polybius11,
      livyWikisource(26),
      livyWikisource(27),
      livyWikisource(28),
      ebScipio,
      ebPunic,
    ],
  },
  "scipio-s-african-campaign": {
    summary:
      "Scipio’s invasion of Africa from 204 BCE, which destroyed the armies of Carthage and Syphax, forced Hannibal home and ended the Second Punic War at Zama.",
    narrative: [
      {
        title: "The invasion",
        text: "In 205 BCE Scipio, back from his victories in Spain and consul at Rome, proposed to attack Carthage at home. The presence of Hannibal in Italy made the senate hesitate; Livy shows Quintus Fulvius demanding to know whether Scipio would accept its decision or go to the people. Popular support carried the plan. Scipio organized his force in Sicily, crossed in 204 and was penned to the shore near Utica by Carthage and King Syphax of Numidia.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 2 }, { source: 3, locator: "28.45" }],
      },
      {
        title: "The burning of the camps",
        text: "Through the winter Scipio kept up negotiations with Syphax while his agents studied the enemy camps, the Numidian huts built only of reeds and matting. In the spring he made as if to besiege Utica, then marched at night; Laelius and Masinissa fired the camp of Syphax, and when the Carthaginians ran out unarmed, thinking the blaze an accident, Scipio fell on them and fired theirs. Polybius describes thousands of men, horses and mules dying in the flames.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 0 }],
      },
      {
        title: "Recall and truce",
        text: "In 203 a new Carthaginian force was destroyed on the Great Plains near Utica, Syphax was captured and Masinissa restored to his kingdom. Carthage sued for peace on moderate terms, then changed its mind and summoned Hannibal’s army home for a last trial of arms. A conference between the two commanders came to nothing.",
        evidence: "fact",
        studies: ["zama"],
        refs: [{ source: 2 }],
      },
      {
        title: "Zama",
        text: "Hannibal placed over eighty elephants in front, then some twelve thousand mercenaries, then the Libyans and Carthaginians, and held his veterans from Italy back as a third line. Scipio’s formation left lanes through which the frightened elephants passed harmlessly, and Laelius drove off the Carthaginian cavalry. The mercenaries, abandoned by the line behind them, turned on it. The decision came against Hannibal’s reserve, when the cavalry of Laelius and Masinissa returned and struck it in the rear.",
        evidence: "fact",
        studies: ["zama"],
        refs: [{ source: 1 }, { source: 2 }],
      },
      {
        title: "The peace",
        text: "Carthage kept its African territory and its own laws but gave up its warships except ten triremes and all its elephants, undertook to make no war outside Africa, nor any within it without Rome’s consent, restored Masinissa’s possessions and paid an indemnity of 10,000 talents over fifty years.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 1, locator: "15.18" }, { source: 2 }],
      },
      {
        title: "Two generals",
        text: "Polybius insists that Hannibal did everything at Zama that a good general of long experience could do, and that he first tried to settle the dispute by conference. The Britannica account sees in the final cavalry attack a manoeuvre recalling the tactics of Cannae, and concludes from the Roman successes outside Italy that Carthage could only have won by turning Italy’s own resources against Rome.",
        evidence: "interpretation",
        studies: ["zama"],
        refs: [{ source: 1 }, { source: 2 }],
      },
      {
        title: "Where the sources disagree",
        text: "Livy counts over twenty thousand Carthaginians and allies killed at Zama, about as many captured and up to two thousand of the victors dead, and notes that Valerius Antias told a different story of the run-up, with a battle of twelve thousand slain before Hannibal came to Scipio as an envoy. The name of Zama is itself a problem: the Britannica article notes that the site had not been identified with certainty. The Britannica article describes Polybius’s books for these years as fragmentary, their most continuous passages being those on Scipio’s campaigns.",
        evidence: "uncertainty",
        studies: ["zama"],
        refs: [{ source: 3, locator: "30.35" }, { source: 2 }, { source: 1 }],
      },
    ],
    sources: [polybius14, polybius15, ebPunic, livy2736],
  },
  "second-macedonian-war": {
    summary:
      "Rome’s war against Philip V of Macedon from 200 to 196 BCE, decided at Cynoscephalae and ended by the proclamation of Greek freedom at the Isthmian Games.",
    narrative: [
      {
        title: "After Hannibal",
        text: "Philip V had made a treaty with Hannibal in 215 BCE, and the First Macedonian War ended at the Peace of Phoenice in 205. Once Hannibal was beaten, in the words of the Livius survey, Rome wanted revenge. War came again in 200.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 3 }],
      },
      {
        title: "Flamininus",
        text: "Titus Quinctius Flamininus was elected consul when not yet thirty and found his predecessor facing Philip across the narrow passes of the river Apsus. Forcing the Macedonians from those positions, he carried the war into Thessaly and sought the support of the Greek states.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 2 }],
      },
      {
        title: "Cynoscephalae",
        text: "In June 197 the armies met among the hills of Cynoscephalae. Polybius describes Philip’s own wing driving the Romans before it while his other wing was routed and pursued over the summits; an unnamed tribune then took no more than twenty maniples from the victorious Roman side and struck the advancing Macedonians from behind. Eight thousand Macedonians fell and five thousand were captured; Philip escaped because the Aetolians stopped to plunder his camp.",
        evidence: "fact",
        studies: ["cynoscephalae"],
        refs: [{ source: 0 }],
      },
      {
        title: "Freedom proclaimed",
        text: "The peace required Philip to withdraw from the Greek cities in Europe and Asia. At the Isthmian Games of 196, a herald announced that the Greeks previously subject to him were free, ungarrisoned and tax-free under their own laws; Polybius says the crowd demanded that the announcement be repeated, and Plutarch describes the confusion in the stadium as people asked one another what had been said.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 0 }, { source: 2 }],
      },
      {
        title: "Legion and phalanx",
        text: "Polybius used the battle to explain why the legion beat the phalanx: the phalanx was irresistible on level, open ground and while it stayed intact, but it needed exactly those conditions, while Roman soldiers could fight anywhere and exploit any gap. The Livius survey adds that the Roman withdrawal left a vacuum that drew in Antiochus III and brought the legions back.",
        evidence: "interpretation",
        studies: ["cynoscephalae"],
        refs: [{ source: 0 }, { source: 3 }],
      },
      {
        title: "Where the sources disagree",
        text: "Livy states openly that Valerius Antias, who “on every occasion exaggerates numbers enormously”, gave forty thousand enemy dead and 5,700 prisoners at Cynoscephalae, and Claudius 32,000 dead and 4,300 prisoners, while he himself reports about seven hundred Roman dead and leans on Polybius. It is a rare view of how Roman historians inflated their victories, and a warning for battle figures that survive only from them.",
        evidence: "uncertainty",
        studies: ["cynoscephalae"],
        refs: [{ source: 1 }],
      },
    ],
    sources: [polybius18, livy2736, plutarchFlamininus, liviusMacedonia],
  },
  "third-macedonian-war": {
    summary:
      "Rome’s war against Perseus of Macedon from 171 to 168 BCE, ended at Pydna by Aemilius Paullus and followed by the abolition of the Macedonian monarchy.",
    narrative: [
      {
        title: "Perseus",
        text: "Philip’s son Perseus inherited strained relations with Rome but won support in Greece. In the Livius survey’s judgement the Romans had decided to isolate and destroy him; war broke out in 171 BCE.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 2 }],
      },
      {
        title: "Early failures",
        text: "Perseus opened well. Near Callinicus hill in 171 he brought his cavalry and light troops up to the Roman camp and won the action, Livy counting two hundred Roman horse and not less than two thousand foot killed for a few dozen of his own, then offered peace on the terms his father had accepted; the war went on. In 169 the consul Marcius Philippus forced a way through the mountains into Macedonia by a rugged pass, at great risk, but the war still dragged on.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 0 }],
      },
      {
        title: "The turning of Olympus",
        text: "In 168 Aemilius Paullus took command and found Perseus in a strong position. He sent Scipio Nasica with a detachment around by the mountains, as if to go by sea, and Nasica surprised the Macedonian guard on the heights, forcing Perseus to withdraw toward Pydna. Plutarch quotes Nasica’s own letter to one of the kings for the details of the march.",
        evidence: "fact",
        studies: ["pydna"],
        refs: [{ source: 1 }],
      },
      {
        title: "Pydna",
        text: "An eclipse of the moon before the battle alarmed the Macedonians, among whom it was rumoured to portend the eclipse of a king. At Pydna on 22 June 168 the phalanx was broken. Plutarch reports over twenty-five thousand enemy dead, against a Roman loss of a hundred according to Poseidonius or eighty according to Nasica.",
        evidence: "fact",
        studies: ["pydna"],
        refs: [{ source: 1 }],
      },
      {
        title: "The settlement",
        text: "The senate ended the monarchy, dividing Macedonia into four districts, each with its own council, which were to pay Rome half the tribute they had paid their kings. Perseus was led in Paullus’s triumph, having begged to be spared it. In Epirus Paullus carried out the senate’s order to plunder: Plutarch says seventy cities were sacked and 150,000 people enslaved in a single hour. Macedonia became a province in 148.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 0 }, { source: 1 }, { source: 2 }],
      },
      {
        title: "What the victory meant",
        text: "Plutarch frames the war as a meditation on fortune, with Paullus treating himself in his triumph as no less clear an example of human weakness than his captive. He also judges the sack of Epirus by its result: each soldier received no more than eleven drachmas, and all men shuddered at the outcome.",
        evidence: "interpretation",
        studies: [],
        refs: [{ source: 1 }],
      },
      {
        title: "Where the sources disagree",
        text: "Plutarch sets two witnesses against each other on the mountain march: Polybius says the Macedonian guards were still asleep when the Romans fell on them, while Nasica claims a sharp fight in which he killed a Thracian with his own hand. The astonishingly small Roman losses at Pydna come from Poseidonius and from Nasica, a participant.",
        evidence: "uncertainty",
        studies: ["pydna"],
        refs: [{ source: 1 }],
      },
    ],
    sources: [livy3745, plutarchAemilius, liviusMacedonia],
  },
  "crassus-s-parthian-expedition": {
    summary:
      "Marcus Licinius Crassus’s invasion of the Parthian Empire in 54–53 BCE, which ended in the destruction of his army at Carrhae and his own death.",
    narrative: [
      {
        title: "The expedition",
        text: "Crassus, assigned Syria for five years as consul in 55 BCE, crossed the Euphrates and at first took many cities in Mesopotamia that came over to him, then marched along the river with seven legions, nearly four thousand horsemen and about as many light troops. King Artavasdes of Armenia offered help and urged an advance through his country; instead, Plutarch writes, Hyrodes divided his forces, invading Armenia himself and sending Surena against the Romans.",
        evidence: "fact",
        studies: ["carrhae"],
        refs: [{ source: 0 }],
      },
      {
        title: "The advice refused",
        text: "Cassius urged Crassus to rest in a garrisoned city until he had sure information, or at least to keep to the river and advance on Seleucia. Plutarch and Dio both show him instead led away from the Euphrates by a treacherous local ally, whom Plutarch calls the Arab chieftain Ariamnes and Dio Abgarus of Osroëne, Dio adding the promise that Surena was close with few men. When word came from Armenia that Artavasdes could not send help, Crassus answered that he would punish him later.",
        evidence: "fact",
        studies: ["carrhae"],
        refs: [{ source: 0 }, { source: 1 }],
      },
      {
        title: "Carrhae",
        text: "Near Carrhae in May 53 the Parthians enveloped the Roman square. The Romans hoped the archers would run out of arrows, and lost heart on seeing camels bringing up fresh supplies. Crassus’s son Publius fell in a sortie. The survivors retreated by night; when Crassus went to a parley with Surena he was killed.",
        evidence: "fact",
        studies: ["carrhae"],
        refs: [{ source: 0 }, { source: 2 }],
      },
      {
        title: "The aftermath",
        text: "Plutarch reports twenty thousand killed and ten thousand captured in the whole campaign. Cassius rode away to Syria with five hundred horsemen, and when the Parthians raided as far as Antioch he repulsed them. Plutarch describes a parody of a Roman triumph staged at Seleucia.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 0 }, { source: 1 }],
      },
      {
        title: "Why Crassus lost",
        text: "The ancient accounts dwell on Crassus’s greed, his omens and the treachery of his guides. The Livius article rejects this: treachery and a desert unfit for Roman deployment were invented, it argues, to cover the fact that the Parthians were superior in numbers and quality and had better supply lines, their camels bringing hundreds of thousands of arrows. It notes too that an army of seven legions could feed itself in the valley of the Balikh.",
        evidence: "interpretation",
        studies: ["carrhae"],
        refs: [{ source: 2 }, { source: 0 }],
      },
      {
        title: "Where the sources disagree",
        text: "Plutarch and Dio both blame a treacherous ally but name different men, and the Livius article treats the theme of treachery as a Roman excuse. Plutarch alone preserves the detailed story of the campaign, and his casualty figures are introduced only as what “are said” to be the losses.",
        evidence: "uncertainty",
        studies: [],
        refs: [{ source: 0 }, { source: 1 }, { source: 2 }],
      },
    ],
    sources: [plutarchCrassus, dio40, liviusCarrhae],
  },
  "caesar-s-conquest-of-gaul-58-53-bce": {
    summary:
      "Caesar’s campaigns in Gaul from the Helvetian migration of 58 BCE to the destruction of the Eburones in 53, before the great revolt of 52.",
    narrative: [
      {
        title: "The Helvetii",
        text: "In 58 BCE the Helvetii burned their towns and set out to find new land in western Gaul. Caesar broke the bridge at Geneva and closed the Rhône, then followed them through the lands of the Aedui, destroyed the canton still on the near bank of the Saône and, when they attacked him on his way to Bibracte for corn, beat them in a battle that lasted into the night. He sent the survivors home so that Germans would not settle their empty land.",
        evidence: "fact",
        studies: ["bibracte"],
        refs: [{ source: 0, locator: "1.7–28" }, { source: 2 }],
      },
      {
        title: "Ariovistus",
        text: "The Gallic chiefs then appealed to Caesar against the German king Ariovistus, whom the Romans had inscribed as a friend of the Roman people only the year before. Caesar marched by Vesontio into the plain of Alsace and defeated him; only a few of the Germans, Ariovistus among them, got back across the Rhine.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 2 }],
      },
      {
        title: "The Belgae and the Nervii",
        text: "In 57 the Belgae of the north-west, alarmed by these successes, formed a league, and only the Remi took Rome’s side. Caesar checked the Belgic army at the Aisne and it dispersed, but the Nervii and their neighbours surprised his army as it made camp beside the Sabis and were destroyed only after Caesar had fought in the front line. The Atuatuci submitted and were later sold into slavery, and by the end of the year, in the Britannica’s account, almost all Gaul except Aquitania acknowledged Roman supremacy.",
        evidence: "fact",
        studies: ["sabis"],
        refs: [{ source: 1, locator: "2.16–28" }, { source: 2 }],
      },
      {
        title: "Brittany, the Rhine and Britain",
        text: "In 56 the Veneti of Brittany rose and held Roman officers as hostages; a fleet built on the Loire under Decimus Brutus defeated their ships, and Caesar had their senate put to death and the people sold. In 55 he destroyed the Usipetes and Tencteri after seizing their leaders at a parley, which his enemies in Rome called treachery. He bridged the Rhine, and crossed to Britain that year and again in 54, when he crossed the Thames but came back with a tribute that was never paid.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 2 }],
      },
      {
        title: "Revolt in the north",
        text: "In the winter of 54 the Eburones under Ambiorix destroyed a newly raised legion at Aduatuca, and Quintus Cicero’s besieged camp was relieved only just in time. In 53 Caesar crossed the Rhine again and destroyed the Eburones, though Ambiorix escaped, and at Durocortorum the Senonian chief Acco was condemned for treason and flogged to death. The great revolt broke out early the next year.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 2 }],
      },
      {
        title: "Where the sources disagree",
        text: "Caesar’s Commentaries are the only full narrative of these years, written by the conqueror year by year for readers in Rome. Plutarch gives the defeat of the Tigurini at the Saône to Labienus, where Caesar claims it for himself. The Livius article argues that the battle with the Nervii was fought on the Selle, not the Sambre, and judges that Caesar exaggerated their losses. The figures Caesar gives for the peoples he fought are not repeated here.",
        evidence: "uncertainty",
        studies: ["bibracte", "sabis"],
        refs: [
          { source: 0, locator: "1.12" },
          { source: 3, locator: "18" },
          { source: 4 },
          { source: 1, locator: "2.28" },
        ],
      },
    ],
    sources: [
      caesarGallic1,
      caesarGallic2,
      ebJulius,
      plutarchCaesar,
      liviusSabis,
    ],
  },
  "gallic-revolt-of-52-bce": {
    summary:
      "The great Gallic rising of 52 BCE under Vercingetorix, from the massacre at Cenabum through Avaricum and Gergovia to the siege and surrender of Alesia.",
    narrative: [
      {
        title: "The rising",
        text: "Early in 52 BCE Roman traders were massacred at Cenabum and the Arverni rose under Vercingetorix, soon joined by other tribes. Caesar hurried back from Italy, slipped past him and reached his legions at Agedincum. Vercingetorix, seeing that Caesar could not be met in open battle, resolved to concentrate in a few strong positions and deny the Romans food.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 1 }, { source: 0 }],
      },
      {
        title: "Avaricum and Gergovia",
        text: "Caesar took Avaricum, and by his own account scarcely eight hundred of about forty thousand people there got away to Vercingetorix. He then besieged Gergovia, the Arvernian capital, but an assault failed with the loss of little less than seven hundred men, and he had to raise the siege. Even the Aedui then went over to the revolt.",
        evidence: "fact",
        studies: ["gergovia"],
        refs: [{ source: 0 }, { source: 1 }],
      },
      {
        title: "Alesia",
        text: "After a cavalry defeat near Dijon, Vercingetorix shut himself in Alesia, which Caesar surrounded with lines facing both inward and outward. Vercingetorix sent his cavalry away to summon all Gaul, warning that eighty thousand chosen men were doomed with him. A relief army, by Caesar’s count eight thousand horsemen and about 250,000 foot, attacked the outer lines while the garrison attacked the inner, until a last assault was defeated.",
        evidence: "fact",
        studies: ["alesia"],
        refs: [{ source: 0 }, { source: 1 }],
      },
      {
        title: "Surrender",
        text: "Caesar says only that he ordered the arms given up and the chiefs brought out. Dio adds that Vercingetorix might have escaped but hoped for pardon from a man who had once been his friend, and came in person to surrender. There were isolated operations in 51, ending with the capture of Uxellodunum, whose defenders had their hands cut off, and Caesar then fixed the tribute of Gaul.",
        evidence: "fact",
        studies: ["alesia"],
        refs: [{ source: 0 }, { source: 2 }, { source: 1 }],
      },
      {
        title: "The revolt’s strategy",
        text: "The Britannica account credits Vercingetorix with seeing that Caesar could not be fought in open battle and with basing the war on strong points; Caesar’s narrative shows the strength of that strategy at Gergovia and its danger at Alesia, where eighty thousand men shut inside had to wait on a relief army.",
        evidence: "interpretation",
        studies: [],
        refs: [{ source: 1 }, { source: 0 }],
      },
      {
        title: "Where the sources disagree",
        text: "Caesar’s is the only contemporary narrative, written by the victor. His figures for Alesia, eighty thousand inside and about 258,000 in the relief army, differ from Plutarch’s, which give not fewer than 170,000 fighting men in the city and 300,000 outside. Caesar’s spare account of the surrender and Dio’s more personal one cannot both be checked.",
        evidence: "uncertainty",
        studies: ["alesia"],
        refs: [{ source: 0 }, { source: 3 }, { source: 2 }],
      },
    ],
    sources: [caesarGallic7, ebJulius, dio40, plutarchCaesar],
  },
  "caesar-s-civil-war": {
    summary:
      "The civil war between Caesar and Pompey and the Senate from 49 to 45 BCE, from the crossing of the Rubicon through Pharsalus to Thapsus and Munda.",
    narrative: [
      {
        title: "The Rubicon",
        text: "A law of Pompey in 52 BCE made it possible to replace Caesar in Gaul before the end of 49, which would have left him a private citizen open to prosecution. When Antony and Curio were driven from the senate, Caesar had his pretext. Plutarch shows him pausing at the Rubicon, the river between Cisalpine Gaul and Italy, and talking through the consequences with Asinius Pollio and others before he crossed.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 2 }, { source: 3 }],
      },
      {
        title: "Italy and Spain",
        text: "Pompey had only two legions in Italy and eight in Spain. Caesar went down the Adriatic coast by forced marches, through Corfinium, and caught Pompey at Brundisium but could not stop him embarking for the East. He then turned on Pompey’s lieutenants in Spain, reaching Ilerda on 23 June 49 and, after a dangerous start, outmanoeuvring them into surrender on 2 August.",
        evidence: "fact",
        studies: ["ilerda"],
        refs: [{ source: 2 }, { source: 1 }],
      },
      {
        title: "Dyrrhachium and Pharsalus",
        text: "Caesar crossed to Epirus and tried to blockade Pompey’s larger army at Dyrrhachium, but lost 960 men in one day’s fighting and marched off into Thessaly. At Pharsalus Pompey’s 110 cohorts faced Caesar’s eighty, 22,000 men. Fearing for his right wing against Pompey’s horse, Caesar drew individual cohorts from his third line into a fourth, which met and routed the cavalry and then turned the Pompeian flank.",
        evidence: "fact",
        studies: ["dyrrhachium", "pharsalus"],
        refs: [{ source: 0, locator: "3.71, 3.88–99" }, { source: 2 }],
      },
      {
        title: "From Egypt to Munda",
        text: "Pompey fled to Egypt and was murdered. Caesar stayed nine months at Alexandria, beat Pharnaces at Zela, and in Africa cut to pieces a republican army of fourteen legions at Thapsus on 6 April 46; Cato killed himself. At Munda on 17 March 45 he crushed the sons of Pompey in a battle so close that Plutarch has him running through the ranks to shame his men.",
        evidence: "fact",
        studies: ["munda"],
        refs: [{ source: 2 }, { source: 3 }],
      },
      {
        title: "Speed and clemency",
        text: "The Britannica article stresses Caesar’s marvellous rapidity and his judgement, in the saying attributed to him, that he went to Spain to fight an army without a general and then east to fight a general without an army. It concludes that the powers he then gathered differed little from those of the later Principate, though his apparent reaching for kingship and divinity in his last months helps explain his murder.",
        evidence: "interpretation",
        studies: [],
        refs: [{ source: 2 }],
      },
      {
        title: "Where the sources disagree",
        text: "Caesar says some 15,000 Pompeians fell at Pharsalus and over 24,000 surrendered, for a loss of not more than two hundred of his own men and about thirty centurions. Appian writes that exaggerators put Pompey’s other losses at 25,000 but that Asinius Pollio, an officer in the battle, counted 6,000 dead; Plutarch reports Pollio adding that most of the dead were servants killed at the camp. Caesar’s own account is the narrative of the victor.",
        evidence: "uncertainty",
        studies: ["pharsalus"],
        refs: [{ source: 0, locator: "3.99" }, { source: 4 }, { source: 3 }],
      },
    ],
    sources: [
      caesarCivil3,
      caesarCivil1,
      ebJulius,
      plutarchCaesar,
      appianCivil2,
    ],
  },
  "war-of-actium": {
    summary:
      "The last war of the Roman Republic, between Octavian and Antony and Cleopatra, decided by the blockade and naval battle at Actium in 31 BCE and ended at Alexandria in 30.",
    narrative: [
      {
        title: "The break",
        text: "After Philippi Antony took the eastern half of the empire and Octavian the west. Antony returned to Cleopatra, and a document, probably forged in the Livius article’s judgement, showed him promising her Roman land; it gave Octavian his excuse for war. Octavian had already annexed Dalmatia, which offered him a land road to the Balkans.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 2 }],
      },
      {
        title: "Agrippa’s blockade",
        text: "Antony and Cleopatra moved to Greece with a very large force. Octavian crossed the Ionian Sea and landed in Epirus, while Agrippa took Methone by storm, then Leucas and Patrae, and later Corinth, cutting Antony’s communications. Antony’s camps on the Gulf of Ambracia, at Actium, began to run short of food, and Canidius advised him to send Cleopatra away and fight on land in Thrace or Macedonia.",
        evidence: "fact",
        studies: ["actium"],
        refs: [{ source: 1 }, { source: 0 }, { source: 2 }],
      },
      {
        title: "The battle",
        text: "On 2 September 31 BCE the fleets met outside the gulf. While the fighting was still even, the sixty ships of Cleopatra were seen hoisting their sails and running through the centre, and Antony followed. Agrippa and Octavian defeated the rest; Plutarch says the fleet held out until the tenth hour, and that it took a high sea to finish it, while Dio describes fire and catapults burning the great galleys.",
        evidence: "fact",
        studies: ["actium"],
        refs: [{ source: 0 }, { source: 1 }, { source: 2 }],
      },
      {
        title: "Alexandria",
        text: "Antony’s legionaries surrendered to Octavian. Allies changed sides during the winter; Herod of Judaea was among them. In 30 Octavian pursued the pair to Egypt, and at Alexandria both killed themselves. The day Alexandria fell was declared lucky, and the city was to count its years from it.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 2 }, { source: 0 }, { source: 3 }],
      },
      {
        title: "Tactical victory, strategic defeat",
        text: "The Livius article argues that Antony had meant to break out of the gulf, and did: a tactical victory that cost him his army, his reputation as a commander who would not abandon his men and any chance of winning the war. Octavian had refused the land battle Antony wanted, because Antony was the better general, and let Agrippa’s operations do the work.",
        evidence: "interpretation",
        studies: ["actium"],
        refs: [{ source: 2 }],
      },
      {
        title: "Where the sources disagree",
        text: "Dio has Antony mistaking Cleopatra’s escape for flight from fear and following her; the Livius article reads the same movement as a planned break-out, which would make the story of her desertion part of the victor’s propaganda. Plutarch credits Antony with five hundred warships, the Livius article with 230 vessels. Plutarch cites Octavian himself for five thousand dead and three hundred ships captured, and the battle became a prominent part of imperial propaganda.",
        evidence: "uncertainty",
        studies: ["actium"],
        refs: [{ source: 1 }, { source: 2 }, { source: 0 }],
      },
    ],
    sources: [plutarchAntony, dio50, liviusActium, dio51],
  },
  "varus-s-campaign-in-germania": {
    summary:
      "The Germanic rising under Arminius in 9 CE that destroyed three Roman legions under Varus in the Teutoburg narrows.",
    narrative: [
      {
        title: "A province in the making",
        text: "Florus, Dio and Velleius agree that Germania had been conquered by Drusus and that the Romans were later trying to turn it into a real province; they also agree that Varus imposed regular taxes and that these provoked resistance. Velleius sketches Varus as mild, slow and better used to the leisure of camp than to war.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 1 }, { source: 2 }],
      },
      {
        title: "The conspiracy",
        text: "Arminius, a young noble of the Cherusci, led the plot. Segestes warned Varus, who would not listen. A rising in a distant tribe, by Dio’s account arranged on purpose, drew Varus through what he took to be friendly country. Arminius and his fellow conspirators left the column on the pretext of gathering their allied forces, and the detachments of Roman soldiers in the Germanic communities were killed.",
        evidence: "fact",
        studies: ["teutoburg"],
        refs: [{ source: 0 }, { source: 2 }, { source: 1 }],
      },
      {
        title: "The destruction of the legions",
        text: "Dio is the only writer to give an overview of the fighting, over several days. The Seventeenth, Eighteenth and Nineteenth legions were destroyed. Varus and the senior officers, already wounded, killed themselves; of the two camp prefects Eggius set a noble example and Ceionius proposed surrender, and Vala Numonius rode off toward the Rhine with the cavalry. Varus’s head was sent to Maroboduus.",
        evidence: "fact",
        studies: ["teutoburg"],
        refs: [{ source: 0 }, { source: 2 }, { source: 1 }],
      },
      {
        title: "Germanicus at the site",
        text: "Germanicus later marched to the field. Tacitus describes Varus’s first camp, whose size showed the work of three legions, and the bones, splintered spears and skulls nailed to tree trunks that his men found there. He gives no account of the battle itself.",
        evidence: "fact",
        studies: ["teutoburg"],
        refs: [{ source: 3 }, { source: 1 }],
      },
      {
        title: "Kalkriese",
        text: "One of the fights has been located at Kalkriese, north of Osnabrück, on a strip of farmed land about 220 metres wide between a hill and a bog, with a palisade on the slope. The Livius article proposes translating the name Saltus Teutoburgiensis as “Teutoburg Narrows”, and so few open battlefields of antiquity have been excavated that the finds change how the written accounts are read.",
        evidence: "interpretation",
        studies: ["teutoburg"],
        refs: [{ source: 4 }, { source: 1 }],
      },
      {
        title: "Where the sources disagree",
        text: "Dio says Varus had scattered his soldiers among the communities, while Velleius has three legions destroyed together; the Livius article suggests that Varus regrouped on hearing of the rising. It dismisses Dio’s mountains and ravines as a literary commonplace about the edges of the world. Velleius blames the negligence of the general, the perfidy of the enemy and the unkindness of fortune, while the Livius article suggests Varus was a more capable commander than is sometimes assumed.",
        evidence: "uncertainty",
        studies: [],
        refs: [{ source: 0 }, { source: 2 }, { source: 1 }],
      },
    ],
    sources: [
      dio56,
      liviusTeutoburg,
      velleius,
      tacitusAnnals1,
      liviusKalkriese,
    ],
  },
  "boudican-revolt": {
    summary:
      "The rising of the Iceni and Trinovantes under Boudica in Britain in 60 or 61 CE, which destroyed three Roman towns before it was crushed by Suetonius Paulinus.",
    narrative: [
      {
        title: "Causes",
        text: "While the governor Suetonius Paulinus was attacking the island of Mona, the Icenian king Prasutagus died, having named the emperor as co-heir with his two daughters in the hope of protecting his house. Tacitus describes the kingdom pillaged by centurions, Boudica flogged and her daughters violated, and the Trinobantes joining the Iceni in revolt. Dio adds a financial cause: Seneca, he says, had lent the Britons 40,000,000 sesterces they did not want, and suddenly called it in.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 0 }, { source: 1 }],
      },
      {
        title: "Three towns",
        text: "The rebels took the colony at Camulodunum and then, then Londinium and Verulamium; Tacitus says the natives passed by forts and garrison posts for the places richest in plunder. He records that close to seventy thousand Roman citizens and allies fell there.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 0 }],
      },
      {
        title: "The last battle",
        text: "Suetonius, with the Fourteenth Legion and part of the Twentieth, chose his ground and accepted battle against a far larger host. Tacitus says by some accounts little less than eighty thousand Britons fell, against about four hundred Romans killed. The camp-prefect of the Second Legion, Poenius Postumus, who had ignored his orders and so cheated his men of a share in the victory, took his own life.",
        evidence: "fact",
        studies: ["watling-street"],
        refs: [{ source: 0 }],
      },
      {
        title: "Punishment and inquiry",
        text: "A conflict between Suetonius and the procurator led Nero to send his freedman Polyclitus to inspect Britain and, as Nero hoped, reconcile them and calm the natives. Tacitus remarks that his huge train had been a burden to Italy and Gaul and a terror even to Roman soldiers once it crossed the sea.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 0 }],
      },
      {
        title: "Two explanations",
        text: "Tacitus lays the rising on Roman abuse of the Icenian royal house and of the Trinovantes, Dio on money and the charisma of a woman who, he says, was chosen to direct the whole war. Both writers give Boudica a speech before the fighting, and Haverfield’s Britannica article, combining them, adds Roman taxation and conscription to the list of grievances.",
        evidence: "interpretation",
        studies: [],
        refs: [{ source: 0 }, { source: 1 }, { source: 2 }],
      },
      {
        title: "Where the sources disagree",
        text: "Tacitus has Boudica end her days by poison; Dio says she fell sick and died. Tacitus reports seventy thousand dead in the towns and Dio eighty thousand. Neither writer names the site of the final battle: the Loeb editor presumes that Suetonius fell back along Watling Street and fought “somewhere in the Midlands”, which is where the catalog’s name comes from. Haverfield dates the death of Prasutagus to 61, and the catalog keeps 60 or 61.",
        evidence: "uncertainty",
        studies: ["watling-street"],
        refs: [{ source: 0 }, { source: 1 }, { source: 2 }],
      },
    ],
    sources: [tacitusAnnals14, dio62, ebBoadicea],
  },
  "judaean-campaign-of-vespasian-and-titus": {
    summary:
      "The Roman reconquest of Judaea in the Jewish War of 66–70 CE under Vespasian and Titus, ending in the siege of Jerusalem and the destruction of the Temple.",
    narrative: [
      {
        title: "The outbreak",
        text: "In 66 CE Gessius Florus took money from the Temple treasure, and his reprisals against those who mocked him set off the revolt. The Livius article finds deeper causes in the impoverishment of the Jewish peasantry under Roman taxation, the unemployment that followed the end of work on the Temple and religious tension, and calls the war also a class struggle. In November the Syrian governor Cestius Gallus was defeated on his way back from Jerusalem, and the Twelfth Legion lost its standard.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 0 }],
      },
      {
        title: "Vespasian in Galilee",
        text: "Nero gave Vespasian the command. In 67 he reinforced Sepphoris and gathered three legions at Ptolemais, with his son Titus bringing the Fifteenth, then took Jotapata, whose commander Joseph son of Matthias was captured, predicted that Vespasian would be emperor and became the historian Josephus. Galilee was pacified by January 68, while John of Gischala went to Jerusalem.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 0 }],
      },
      {
        title: "Jerusalem divided",
        text: "Vespasian, proclaimed emperor, left the war to Titus, assisted by the experienced Tiberius Julius Alexander. Inside Jerusalem the Zealots of Eleazar, the men of John and those of Simon bar Giora were fighting each other. Titus laid siege on 14 April 70, during Passover, when the city was full of pilgrims; Tacitus gives him the Fifth, Tenth and Fifteenth legions already in Judaea.",
        evidence: "fact",
        studies: ["jerusalem-70"],
        refs: [{ source: 1 }, { source: 2 }],
      },
      {
        title: "The siege",
        text: "Siege towers and rams brought down the outer wall after fifteen days. Titus staged a four-day parade of the army and sent Josephus to urge surrender, without result, and siege dams were built against the Antonia fortress. Early in July Roman soldiers climbed its walls at night and drove out the defenders. On the tenth of August the Temple was burning, and the legionaries sacrificed to their standards there; the Old Town and the palace fell soon after.",
        evidence: "fact",
        studies: ["jerusalem-70"],
        refs: [{ source: 1 }],
      },
      {
        title: "Aftermath",
        text: "Josephus says 97,000 were taken prisoner in the war. Many were forced to fight in the arena, and most, according to the Livius article, were brought to Rome to build the Forum of Peace and the Colosseum. Simon was executed in the triumph and John imprisoned for life; the Temple’s treasures were carried through the streets, coins proclaimed Judaea Capta, and Jews had to pay a special tax.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 3 }, { source: 1 }],
      },
      {
        title: "Roman strategy",
        text: "The Livius article describes Vespasian’s strategy as letting the Jews in Jerusalem destroy themselves while he secured the countryside, and judges that Titus’s chief qualification was that his father could trust him. Josephus, who changed sides, wrote his history in part to show that the tyrants in the city, not the Romans, brought on its ruin.",
        evidence: "interpretation",
        studies: [],
        refs: [{ source: 1 }, { source: 3 }],
      },
      {
        title: "Where the sources disagree",
        text: "Josephus repeatedly shows Titus wishing to preserve the city and Temple; a fragment attributed to Tacitus has Titus among those who held that it must be destroyed to root out Judaism and Christianity. Josephus gives 1,100,000 dead in the siege, a total that even he explains by the crowds of pilgrims, while Tacitus heard of 600,000 besieged. The chronology is also uncertain: Josephus mixes calendars, and the year of the fall of Masada is not stated.",
        evidence: "uncertainty",
        studies: ["jerusalem-70"],
        refs: [{ source: 3 }, { source: 4 }, { source: 2 }, { source: 5 }],
      },
    ],
    sources: [
      liviusJewishWar,
      liviusJerusalem,
      tacitusHistories5,
      josephus,
      tacitusFragments,
      liviusJewishChronology,
    ],
  },
  "constantine-s-italian-campaign": {
    summary:
      "Constantine’s invasion of Italy in 312 against Maxentius, ending at the Milvian Bridge and traditionally associated with his turn to Christianity.",
    narrative: [
      {
        title: "Allies and rivals",
        text: "When Galerius died in 311, Maximinus Daia entered into negotiations with Maxentius, which drove Licinius into alliance with Constantine. Maxentius had been occupied suppressing the revolt of Domitius Alexander in Africa, and in the spring of 312 Constantine crossed the Alps before his rival had completed his preparations.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 3 }],
      },
      {
        title: "Northern Italy",
        text: "Constantine stormed Susa, defeated Maxentius’s generals at Turin and Verona and marched straight on Rome. Zosimus describes Maxentius relying on an army much larger than Constantine’s and on a bridge over the Tiber built in two sections, which could be detached to drop the enemy in the river.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 3 }, { source: 2 }],
      },
      {
        title: "The sign",
        text: "According to Lactantius, a well-informed contemporary, Constantine was told in a dream to mark the heavenly sign on his soldiers’ shields. Eusebius, writing after the emperor’s death, tells of a cross of light seen in the sky at noon, which he says Constantine swore to him was true, followed by Christ appearing to him in his sleep and commanding him to make a standard in that form.",
        evidence: "fact",
        studies: ["milvian-bridge"],
        refs: [{ source: 0 }, { source: 1 }, { source: 3 }],
      },
      {
        title: "The Milvian Bridge",
        text: "On the anniversary of his accession, 28 October, Maxentius stayed in Rome at first; Lactantius says the Sibylline books were consulted and promised that on that day the enemy of the Romans would perish, and he went out to the field. His forces were routed. He fled to the broken bridge and was driven into the Tiber. Constantine disbanded the praetorian guard.",
        evidence: "fact",
        studies: ["milvian-bridge"],
        refs: [{ source: 0 }, { source: 3 }],
      },
      {
        title: "Boldness and belief",
        text: "The Britannica article finds the march on Rome a bold, almost desperate move that contrasts with Constantine’s usual caution, and explains it by the event told as a miracle: Constantine, perhaps impressed by the misfortunes of the persecutors, adopted the monogram of Christ and staked all on the issue. Eusebius compares Maxentius’s drowning with Pharaoh’s army in the Red Sea, which shows how quickly the battle became sacred history.",
        evidence: "interpretation",
        studies: ["milvian-bridge"],
        refs: [{ source: 3 }, { source: 1 }],
      },
      {
        title: "Where the sources disagree",
        text: "Lactantius has a dream; Eusebius has a vision by day and a dream by night, and the Britannica article observes that the story in that form was evidently unknown to him when he wrote his Ecclesiastical History. Constantine’s strength is put at about 25,000 by a panegyrist, near 100,000 by Zonaras, and at 90,000 foot and 8,000 horse by Zosimus, who gives Maxentius 170,000 foot and 18,000 horse. Zosimus also has the trap bridge collapse under Maxentius, and Lactantius simply speaks of a broken bridge.",
        evidence: "uncertainty",
        studies: ["milvian-bridge"],
        refs: [{ source: 0 }, { source: 1 }, { source: 3 }, { source: 2 }],
      },
    ],
    sources: [lactantius, eusebiusLife, zosimus2, ebConstantine],
  },
  "gothic-war-of-376-382": {
    summary:
      "The war that followed the Gothic crossing of the Danube in 376, in which the Goths destroyed the army of Valens at Adrianople in 378 and were settled inside the empire under Theodosius.",
    narrative: [
      {
        title: "The crossing",
        text: "Driven by the Huns, the Tervingi begged to be received across the Danube, and the news at court caused more joy than fear. The Greuthungi under Alatheus and Saphrax asked in their turn. Ammianus describes famine among the settlers and two rapacious commanders, Lupicinus, commanding in Thrace, and Maximus. Jordanes tells the same story: the Goths asked for a market to be opened and were cheated.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 0 }, { source: 2 }],
      },
      {
        title: "Marcianopolis",
        text: "Lupicinus invited Alavivus and Fritigern to dinner at Marcianopolis and held their followers outside the walls; fighting broke out, and when he led out his soldiers in haste nine miles from the city, most of his army and its tribunes were destroyed. Ammianus has him escaping while the others fought. The Goths spread through Thrace.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 0 }, { source: 2 }],
      },
      {
        title: "Valens marches",
        text: "Sebastianus, sent from Italy and given the infantry command, surprised bands of Goths laden with booty near the Hebrus. Gratian, the western emperor, sent Richomeres ahead to ask Valens to wait for him. Valens’s courtiers urged him to make haste so that Gratian might have no share in the victory. Zosimus reports that Sebastianus too advised against bringing so great a multitude to a regular battle.",
        evidence: "fact",
        studies: ["adrianople"],
        refs: [{ source: 0 }, { source: 3 }],
      },
      {
        title: "Adrianople",
        text: "On 9 August 378 the army marched over rough ground through the heat and at the eighth hour saw the Gothic wagons drawn up in a perfect circle, about thirteen kilometres north of the city. When talks failed the Romans were defeated. Ammianus says that barely a third of the army escaped, and compares the disaster only to Cannae. Valens died, either at once or, as others said, burned in a peasant’s cottage.",
        evidence: "fact",
        studies: ["adrianople"],
        refs: [{ source: 0 }, { source: 4 }],
      },
      {
        title: "Settlement",
        text: "The Goths failed before the walls of Adrianople. Theodosius succeeded Valens, and the mass of the Gothic warriors entered Roman service as federates. Jordanes reports that Gratian had made a compact, that Theodosius confirmed it, and that the Gothic king Athanaric was received in Constantinople and died there.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 0 }, { source: 1 }, { source: 2 }, { source: 4 }],
      },
      {
        title: "Blame",
        text: "Ammianus lays the blame on the corruption of the officers in Thrace, on Valens’s jealousy of Gratian and on a long list of portents, while the Britannica article states that the peaceful designs of Fritigern were thwarted by the ill-treatment the Goths suffered from Roman officials. The Livius article stresses the outcome: Valens’s successor had to offer land to the victors.",
        evidence: "interpretation",
        studies: ["adrianople"],
        refs: [{ source: 0 }, { source: 1 }, { source: 4 }],
      },
      {
        title: "Where the sources disagree",
        text: "Ammianus records two versions of the emperor’s death. His history ends at this point, so the peace rests on later and thinner accounts: the Britannica article dates the terms to 381, Jordanes’s editor marks the peace and Athanaric’s death at 380–381, and the catalog’s title follows the common date of 382. Jordanes’s history of the Goths was written long afterward.",
        evidence: "uncertainty",
        studies: [],
        refs: [{ source: 0 }, { source: 1 }, { source: 2 }],
      },
    ],
    sources: [ammianus31, ebGoths, jordanes, zosimus4, liviusAdrianople],
  },
  "attila-s-invasion-of-gaul": {
    summary:
      "Attila’s invasion of Gaul in 451, turned back from Orléans by Aetius and the Visigoths and ended by the drawn battle of the Catalaunian Plains.",
    narrative: [
      {
        title: "Honoria’s ring",
        text: "Bury writes that the Augusta Honoria’s message reached Attila probably in the spring of 450. He chose to treat her ring as a proposal of marriage, claimed her as his bride and demanded half the territory of Valentinian III. Marcian, the new eastern emperor, took a firmer line, and Attila turned west.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 0 }, { source: 1 }],
      },
      {
        title: "Into Gaul",
        text: "Early in 451 Attila set out with his Huns and his German subjects, among them Gepids under Ardaric and Ostrogoths under three chieftains, joined at the Rhine by Burgundians and some Ripuarian Franks. His army took Metz on 7 April and wasted the Belgic provinces. Aetius’s own preparations were hurried, and his chance depended on the Visigoths, who had decided to stay neutral until Avitus persuaded Theoderic to join.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 0 }],
      },
      {
        title: "Orléans",
        text: "A settlement of Alans had secretly agreed to help Attila, and Bury takes his objective to have been Orléans. He holds that the allies’ first strategic aim was to prevent him reaching it and that they succeeded, so that the Huns fell back toward Troyes with the allies close behind.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 0 }],
      },
      {
        title: "The Mauriac place",
        text: "Attila halted not far from Troyes. The battle began in the afternoon and lasted into the night; it was drawn, with immense slaughter, and Theoderic was among the dead. The next day Attila stood behind his wagons, said to have a funeral pyre ready. Aetius persuaded Thorismud to hurry home to secure his succession and sent the Franks away, and Attila escaped.",
        evidence: "fact",
        studies: ["catalaunian-plains"],
        refs: [{ source: 0 }, { source: 2 }],
      },
      {
        title: "A battle overrated",
        text: "Bury argues that the battle has been enormously exaggerated: the campaign was decided by cutting Attila off from Orléans, and Hun rule in Gaul could not have outlived Attila himself. He explains Aetius’s letting Attila go as policy, since Aetius had long made use of Hun power and did not want to enlarge the prestige of the Visigoths. The Britannica article, by contrast, sees Europe saved by the Teutonic peoples rallying to the empire’s defence.",
        evidence: "interpretation",
        studies: ["catalaunian-plains"],
        refs: [{ source: 0 }, { source: 1 }],
      },
      {
        title: "Where the sources disagree",
        text: "The name is unsettled: Jordanes and Hydatius speak vaguely of the Catalaunian Plains, while chronicles place the battle at Maurica near Troyes, and Bury argues against the conventional name of Châlons. He also calls the accounts of the events at Orléans contradictory and treats the bishop’s role there as the beginning of a church legend. Jordanes, the fullest narrative, follows the earlier historian Priscus at a distance.",
        evidence: "uncertainty",
        studies: ["catalaunian-plains"],
        refs: [{ source: 0 }, { source: 2 }],
      },
    ],
    sources: [buryAttila, ebAttila, jordanes],
  },
  "persian-expedition-to-the-aegean": {
    summary:
      "The Persian seaborne expedition of 490 BCE under Datis and Artaphernes, sent to punish Eretria and Athens, which took Eretria and was defeated at Marathon.",
    narrative: [
      {
        title: "The king’s expedition",
        text: "Herodotus says Darius removed Mardonius from command after the failure of 492 and sent Datis, a Mede, and his own nephew Artaphernes to enslave Eretria and Athens. He wanted a pretext to subdue the Greek states that had refused him earth and water; a servant reminded him of the Athenians, and the sons of Peisistratos kept accusing them. Schmitt calls Datis a kind of specialist on Greek affairs and the real commander, since he alone is named in the narrative. A Persepolis tablet records a Datiya travelling from Sardis to the king early in 494, which D. M. Lewis read as experience gained in the Ionian revolt.",
        evidence: "fact",
        studies: ["marathon"],
        refs: [{ source: 0, locator: "6.94" }, { source: 3 }],
      },
      {
        title: "Across the islands",
        text: "The army embarked in Cilicia on 600 triremes and sailed by Samos and the Icarian Sea rather than round Athos, where the fleet of 492 had been wrecked. Naxos was burned; at Delos Datis spared the sacred island and burned frankincense on the altar; Carystos was ravaged until it joined. Eretria, divided between flight and surrender, defended its walls for six days until two citizens betrayed it. Its temples were burned in return for those of Sardis and its people deported; Darius later settled them at Ardericca near Susa.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 0, locator: "6.95–101, 119" }, { source: 3 }],
      },
      {
        title: "Marathon and Phaleron",
        text: "Hippias guided the Persians to Marathon, the ground in Attica best suited to cavalry and nearest Eretria. Athens sent to Sparta, which would not march before the full moon; the Plataeans came. The ten generals were divided until the polemarch Callimachus gave his vote for battle, and Miltiades waited for his own day of command. After the defeat the fleet rounded Sunium, but the Athenians reached the city first, and the Persians lay off Phaleron and then sailed for Asia. Two thousand Spartans arrived after the battle and viewed the dead. Schmitt sums up that Datis had taken the Cyclades and achieved nothing on the mainland.",
        evidence: "fact",
        studies: ["marathon"],
        refs: [{ source: 0, locator: "6.102–120" }, { source: 3 }],
      },
      {
        title: "Where the sources disagree",
        text: "Herodotus gives about 6,400 Persian dead and 192 Athenian, and the Britannica article shows that a burial mound excavated in 1891–1892 does hold the Athenian dead. It estimates the Persian force at perhaps 50,000, a modern guess, against 9,000 Athenian hoplites and 1,000 Plataeans, and admits that the ancient sources leave the battle and the Persian plan unclear; Schmitt likewise finds Herodotus vague. Pausanias, centuries later, saw the Athenian grave with its lists of the dead, a separate grave for the Plataeans and slaves, a trophy of white marble and the marsh where fleeing Persians were lost, but could find no Persian grave. Herodotus rejects the charge that the Alcmaeonids signalled the Persians, yet grants that a shield was shown; Ctesias’ claim that Datis fell at Marathon finds no support.",
        evidence: "uncertainty",
        studies: ["marathon"],
        refs: [
          { source: 0, locator: "6.115–124" },
          { source: 1 },
          { source: 2, locator: "1.32.3–7" },
          { source: 3 },
        ],
      },
    ],
    sources: [herodotus, ebMarathon, pausaniasMarathon, iranicaDatis],
  },
  "campaign-on-the-yangtze": {
    summary:
      "Cao Cao’s southern campaign of 208 CE, in which Jing province surrendered to him and the alliance of Sun Quan and Liu Bei stopped him at Red Cliffs.",
    narrative: [
      {
        title: "South to the river",
        text: "Having won the North China Plain, Cao Cao dug a pool at Ye early in 208 to train a fleet, and in the seventh month marched against Liu Biao. Liu Biao died, and when Cao Cao reached Xinye in the ninth month his son Liu Cong surrendered, while Liu Bei fled to Xiakou. Cao Cao advanced to Jiangling. Zhou Yu’s biography says he had gained Liu Biao’s navy, and that Sun Quan’s counsellors urged submission, since the Yangtze, their defence, was now shared with him.",
        evidence: "fact",
        studies: ["red-cliffs"],
        refs: [{ source: 0 }, { source: 1 }, { source: 2 }],
      },
      {
        title: "The decision to resist",
        text: "Zhou Yu argued the opposite: the north was not yet secure, Ma Chao and Han Sui threatened Cao Cao’s rear, northern soldiers were not at home on boats, it was deep winter without fodder, and men unused to the rivers would fall sick. He asked for 30,000 picked men. A later account in Pei Songzhi’s commentary has him reckon Cao Cao’s northerners at no more than 150,000–160,000, tired, and Liu Biao’s men at 70,000–80,000 of doubtful loyalty; Pei judges that the plan to resist began with Lu Su. Liu Bei sent Zhuge Liang, and Sun Quan sent Zhou Yu and Cheng Pu to join him.",
        evidence: "interpretation",
        studies: ["red-cliffs"],
        refs: [{ source: 2 }],
      },
      {
        title: "Fire, plague and retreat",
        text: "They met Cao Cao at Red Cliffs, where disease was already spreading in his army; after the first clash he drew back to the north bank. Huang Gai, seeing the ships stem to stern, sent a false offer of surrender and then fireships, and the wind carried the fire to the camps ashore. Cao Cao left Cao Ren to hold Jiangling and went north; Zhou Yu fought Cao Ren there, was wounded by an arrow, and Cao Ren withdrew. Liu Bei took the commanderies south of the river. The defeat stabilized the rivals’ regions and led toward the Three Kingdoms.",
        evidence: "fact",
        studies: ["red-cliffs"],
        refs: [{ source: 2 }, { source: 1 }, { source: 0 }],
      },
      {
        title: "Where the sources disagree",
        text: "Cao Cao claimed nearly 800,000 men; the World History Encyclopedia reports that contemporaries and modern scholars consider that a wild exaggeration and suggest about 250,000. Cao Cao’s own annals say only that he fought Liu Bei at Red Cliffs without advantage, that plague killed many, and that he withdrew; the biography of Zhou Yu credits fire and Huang Gai. A comment quoted by Pei Songzhi notes that the two records even disagree on whether Sun Quan attacked Hefei before or after the battle. The World History Encyclopedia follows the popular tradition of a fleet lashed together, where the biography says only that the ships lay stem to stern, and notes that the fourteenth-century Romance of the Three Kingdoms added a summoned wind. Su Shi’s essay shows how the place was remembered: the editors note that his Red Cliff was only traditionally thought to be the site, and he makes Cao Cao the hero of his age, now gone.",
        evidence: "uncertainty",
        studies: ["red-cliffs"],
        refs: [{ source: 0 }, { source: 1 }, { source: 2 }, { source: 3 }],
      },
    ],
    sources: [redCliffsWh, sanguozhi1, sanguozhi54, suShiRedCliff],
  },
  "mesopotamian-campaign-of-530": {
    summary:
      "The Roman–Persian campaign of 530 in northern Mesopotamia, in which Belisarius defeated a larger Persian army before Dara.",
    narrative: [
      {
        title: "The frontier fortress",
        text: "Dara had been built by the emperor Anastasius, about a hundred stades from Nisibis, after his treaty with Cabades, while Persia was busy with the Huns; Cabades later complained that it broke their agreement. War returned in the 520s over Iberia, and when Justinian ordered a fort at Mindouos the Persians forbade it and beat the relieving army. Zachariah’s Syriac chronicle tells the same defeat in the desert of Thannuris: the Roman generals rode into a Persian entrenchment hidden by pits and stakes, and the horsemen fled to Dara with Belisarius, whom the chronicle praises as no taker of bribes and kind to the peasants.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 0 }, { source: 1 }],
      },
      {
        title: "Dara, 530",
        text: "Justinian appointed Belisarius General of the East and sent the magister Hermogenes to help him order the army, with Rufinus as ambassador. Procopius sets 25,000 Romans behind a trench against 40,000 Persian horse and foot under the mirranes Perozes, later joined by 10,000 more. When the Persian right broke the Roman left, Heruli under Pharas fell on its rear, and about five thousand Persians were killed, after which they were no longer willing to fight a pitched battle with the Romans. Barker calls it a brilliant victory. Zachariah records the Persians beaten before Dara with two of their leaders killed, and names Sunicas and Bouzes among the Roman commanders.",
        evidence: "fact",
        studies: ["dara"],
        refs: [{ source: 0 }, { source: 2 }, { source: 1 }],
      },
      {
        title: "Callinicum and the endless peace",
        text: "The war went on. Cabades told Rufinus that the Romans had caused it with Dara and Mindouos. In 531 Azarethes and the Arab king Alamoundaras invaded by the Euphrates; Belisarius shadowed them and avoided battle until his mocking troops forced him to fight on Easter eve near Callinicum, where the Roman right gave way. Cabades died that autumn, and in 532 Chosroes agreed to an endless peace for 110 centenaria of gold. Shahbazi calls the war indecisive: Dara stayed Roman but ceased to be the military headquarters, and Byzantium agreed to finance the defence of the Caucasus. Barker writes that Belisarius still emerged as the hero of the war.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 0 }, { source: 3 }, { source: 2 }],
      },
      {
        title: "The limits of the evidence",
        text: "Procopius was chosen as Belisarius’s adviser in 527 and says he saw nearly everything he describes, which makes him both valuable and partial; his figures are the only ones. Zachariah’s chronicle, finished in 569, gives no army totals and does not name Belisarius at Dara. It says the Romans fled on the Euphrates and that Belisarius was dismissed, the king holding him to blame for Thannuris and the Euphrates; Procopius says he was recalled to lead the expedition against the Vandals.",
        evidence: "uncertainty",
        studies: ["dara"],
        refs: [{ source: 0 }, { source: 1 }],
      },
    ],
    sources: [procopius, zachariah, belisariusBr, iranicaByzantine],
  },
  "conquest-of-syria": {
    summary:
      "The Muslim conquest of Byzantine Syria in the 630s, decided at the Yarmouk River in 636.",
    narrative: [
      {
        title: "Into Syria",
        text: "After the Ridda wars Abu Bakr sent his armies into Iraq and Syria. Khalid ibn al-Walid crossed the desert from Iraq with his best men, using camels as water reservoirs, and defeated a Byzantine army at Ajnadayn in 634. Umar, who succeeded Abu Bakr, stripped Khalid of his command in favour of Abu Ubaidah. Damascus fell, the garrison of Palestine was beaten at Fahl (Pella) in 635, and Emesa (Hims) was taken. Heraclius gathered a great army at Antioch.",
        evidence: "fact",
        studies: ["yarmouk"],
        refs: [{ source: 1 }],
      },
      {
        title: "The withdrawal from Hims",
        text: "Al-Baladhuri says Heraclius assembled Greeks, Syrians, Mesopotamians and Armenians, with the Christian Arabs under Jabalah ibn al-Ayham as his vanguard. The Muslims gave back the tribute they had taken at Hims, saying they were too busy to protect the city; its people answered that they preferred Muslim rule and justice, and the Jews swore by the Torah that no governor of Heraclius would enter. Bunting has Khalid persuade a council of war to unite the scattered Arab forces, and the World History Encyclopedia has them fall back south to the Yarmouk plateau, reinforced from Medina.",
        evidence: "fact",
        studies: ["yarmouk"],
        refs: [{ source: 0 }, { source: 3 }, { source: 1 }],
      },
      {
        title: "The Yarmouk and after",
        text: "The battle lasted six days in August 636. Abu Ubaidah ceded the field command to Khalid, who seized the bridge over the Wadi Ruqqad by night and turned the Byzantine left with his massed cavalry. The Encyclopaedia Judaica describes the Byzantines outflanked from the northeast, blinded by a desert wind, perishing in the ravines of the gorge; the battle decided the fate of Syria. Heraclius left for Constantinople, bidding Syria farewell as an excellent country for the enemy. Jerusalem surrendered the next year, and Heraclius turned to the defence of Anatolia and Egypt.",
        evidence: "fact",
        studies: ["yarmouk"],
        refs: [{ source: 1 }, { source: 2 }, { source: 0 }, { source: 3 }],
      },
      {
        title: "Where the sources disagree",
        text: "Al-Baladhuri, writing over two centuries later, numbers Heraclius’s army at about 200,000, the Muslims at 24,000 and the Byzantine dead at 70,000. The World History Encyclopedia warns that Arab chroniclers inflated enemy numbers and shrank their own, and puts the imperial force at around 40,000 and Muslim losses at about 4,000, while agreeing that the Muslims were outnumbered; Bunting gives 40,000 Byzantine and 5,000 Arab losses. The Encyclopaedia Judaica and the World History Encyclopedia date the decisive day to 20 August, where Bunting makes it the first. Al-Baladhuri’s account names no Muslim commander for the battle; it is episodic and personal, more concerned with who lost an eye or fell a martyr than with the movement of armies.",
        evidence: "uncertainty",
        studies: ["yarmouk"],
        refs: [{ source: 0 }, { source: 1 }, { source: 3 }],
      },
    ],
    sources: [baladhuri, yarmoukWh, yarmukJudaica, yarmoukBr],
  },
  "invasion-of-england": {
    summary:
      "The succession crisis of 1066 and Duke William of Normandy’s invasion of England, decided at Hastings.",
    narrative: [
      {
        title: "Three claimants",
        text: "Edward the Confessor died on 5 January 1066 without a direct heir, and Harold was crowned at Westminster the next day. Two rivals threatened: Harald Hardrada of Norway and William of Normandy. The Bayeux Tapestry begins in 1064 with Edward sending Harold to Normandy to offer William the succession, and shows Harold crowning himself when the old king died; the museum calls it a story of how perjury is punished, which is the Norman case for the conquest.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 0 }, { source: 3 }, { source: 1 }],
      },
      {
        title: "A summer of waiting",
        text: "Harold gathered a fleet and kept a land force along the coast all summer, but by the Nativity of St Mary, 8 September, the provisions were gone and the men were sent home, the Anglo-Saxon Chronicle says. Hardrada then landed in the north and beat the earls Edwin and Morcar near York; Harold marched north and defeated Hardrada and Tostig at Stamford Bridge on 25 September. William crossed with several hundred ships, about 7,000 men and 2,000 horses, and landed at Pevensey on the 28th. Harold came south, gathering troops in London, and reached Battle on the evening of 13 October.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 3 }, { source: 0 }, { source: 1 }],
      },
      {
        title: "Hastings and the submission",
        text: "English Heritage suggests 5,000 to 7,000 men on each side and a battle that lasted all day; Malmesbury describes the English on foot behind their shields until a feigned flight drew them out. One version of the Chronicle says William came upon Harold before his army was in order, at the hoar apple-tree; Harold and his brothers Gyrth and Leofwine fell. The Londoners wanted Edgar the Ætheling as king, but William ravaged his way to Berkhamsted, where Archbishop Ealdred, Edgar and the earls submitted, and was crowned at Westminster at Christmas. William later founded Battle Abbey as atonement, its altar where Harold fell.",
        evidence: "fact",
        studies: ["hastings"],
        refs: [{ source: 0 }, { source: 2 }, { source: 3 }],
      },
      {
        title: "Whose story",
        text: "English Heritage names the Tapestry and William of Poitiers as the principal sources, which tell more than for any other medieval battle though many details remain unclear, and notes that the extent of the battlefield is not known. The Tapestry was probably made for Bishop Odo, William’s half-brother, and Malmesbury wrote after the Conquest. The English annals are brief and disagree with each other: one version lands William at Pevensey on Michaelmas eve, another at Hastings on Michaelmas day, and one explains the defeat by the people’s sins.",
        evidence: "uncertainty",
        studies: ["hastings"],
        refs: [{ source: 0 }, { source: 1 }, { source: 2 }, { source: 3 }],
      },
    ],
    sources: [englishHeritage, bayeuxMuseum, malmesbury, angloSaxonChronicle],
  },
  "saladin-s-campaign-of-1187": {
    summary:
      "Saladin’s invasion of the Kingdom of Jerusalem in 1187, which destroyed the Frankish army at Hattin and led to the loss of Jerusalem.",
    narrative: [
      {
        title: "The broken truce",
        text: "Ibn Shaddad, who entered Saladin’s service in 1188, traces the campaign to Reynald of Châtillon, lord of Kerak, who had attacked an Egyptian caravan during a truce; Saladin swore to kill him. Saladin called up the contingents of Egypt, Syria and Aleppo, camped at Ashtera at the end of May 1187, and then stormed the town of Tiberias, whose castle was held by the wife of Raymond of Tripoli. Oman puts his army at perhaps sixty or seventy thousand. The 1911 Britannica finds in it the spirit of the crusaders of 1099, which the kingdom’s own Franks had lost.",
        evidence: "fact",
        studies: ["hattin"],
        refs: [{ source: 3 }, { source: 5 }, { source: 2 }],
      },
      {
        title: "The march to Hattin",
        text: "King Guy gathered the kingdom’s army, 1,200 knights and 18,000 or more foot in the Latin account, at the springs of Saffuriya. Raymond advised waiting by the water although his own wife was besieged; the Old French continuation says the Master of the Temple and Reynald urged battle. On 3 July the army marched for Tiberias under attack, and halted at a waterless spot, where the Muslims fired the brush around it. Next day the infantry broke for a hill, Raymond’s division cut its way out, and the king, the True Cross and the barons were taken. Saladin killed Reynald with his own sword and had the Templars and Hospitallers executed.",
        evidence: "fact",
        studies: ["hattin"],
        refs: [{ source: 0 }, { source: 1 }, { source: 3 }],
      },
      {
        title: "The kingdom falls",
        text: "Acre surrendered within days, freeing more than four thousand captives, and Nazareth, Haifa, Caesarea, Sidon, Beirut, Jibeil, Ascalon and Gaza followed; Tyre held. Jerusalem surrendered on 2 October 1187, after Balian of Ibelin threatened to destroy the Dome of the Rock and kill the Muslim prisoners. Each man paid ten dinars and each woman five; Imad al-Din says the 15,000 left in the city were enslaved, while Saladin and his brother al-Adil freed many others. By the end of 1189 nothing was left to the Latins in the kingdom but Tyre.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 3 }, { source: 4 }, { source: 2 }],
      },
      {
        title: "Blame and memory",
        text: "The Christian narratives were written in the shadow of defeat. The Latin author blames sin and quotes the woe of a land whose king is a child; the two versions of the Old French continuation disagree on Raymond’s advice, one having him counsel camping and the other a turn toward the springs of Hattin; a letter written within two months says no more than 200 escaped. Oman judges the battle unnecessary, the great mistake being to fight at all. The ransom of a child is one dinar in Ibn Shaddad and two in the accounts gathered by Dajani-Shakeel, who contrasts Saladin’s mercy with the massacre of 1099.",
        evidence: "uncertainty",
        studies: ["hattin"],
        refs: [
          { source: 0 },
          { source: 1 },
          { source: 5 },
          { source: 3 },
          { source: 4 },
        ],
      },
    ],
    sources: [
      hattinFordham,
      hattinDeRe,
      ebCrusades,
      ibnShaddad,
      jerusalem1187,
      omanArtOfWar,
    ],
  },
  "third-crusade": {
    summary:
      "The crusade of 1189–1192 launched after the fall of Jerusalem, in which Richard I retook the coast and defeated Saladin at Arsuf but did not recover the city.",
    narrative: [
      {
        title: "Acre",
        text: "The siege of Acre, begun in 1189 by Guy de Lusignan, became the centre of the crusade because its capture would open the way to Jerusalem. Frederick Barbarossa drowned on the march and most of his army melted away; Philip II sailed straight to Acre, while Richard stopped to conquer Cyprus. Richard arrived on 8 June 1191 and the city fell on 12 July; Philip went home at the end of the month. The surrender terms promised money, prisoners and the True Cross, and when they were not met Richard had the captive garrison killed, an act Ibn Shaddad calls treachery.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 1 }, { source: 2 }, { source: 4 }],
      },
      {
        title: "The march to Arsuf",
        text: "Richard marched south from Acre in late August with the baggage and infantry by the sea, the fleet alongside, the Templars in the van and the Hospitallers in the rear: in Oman’s words, an order of march convertible at a moment’s notice into an order of battle, covering eighty miles in nineteen days. Turkish archers shot down horse after horse. At Arsuf on 7 September the Hospitallers begged to charge and Richard told them to hold; their marshal and Baldwin le Carron charged, and the general charge came, Oman says, a moment early. Ibn Shaddad, in the Muslim centre, saw the knights mass inside the infantry and charge all along the line, and fled with the rout.",
        evidence: "fact",
        studies: ["arsuf"],
        refs: [{ source: 3 }, { source: 4 }, { source: 2 }, { source: 0 }],
      },
      {
        title: "Jerusalem and the truce",
        text: "Saladin’s council, remembering Acre, judged that Ascalon could not be held and demolished it; Richard refortified Jaffa. The Templars, Hospitallers and Pisans first dissuaded him from marching on Jerusalem, fearing to be caught between Saladin’s army and the garrison, and in the summer of 1192 the army waited a month at Betenoble until a council advised Egypt instead, since the Turks had blocked the cisterns around the city. After fighting at Jaffa a peace was made on 2 September 1192 for three years: Ascalon was to be razed, Ramla and Lydda divided, and pilgrims admitted to Jerusalem. Richard sailed in October.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 2 }, { source: 3 }, { source: 1 }],
      },
      {
        title: "Where the sources disagree",
        text: "The EBSCO summary’s round figures of 25,000 crusaders against 35,000, with 7,000 Muslim dead and perhaps 700 crusaders, are stated without their basis. The Itinerary has 300,000 Turks against 100,000 Christians; Oman repeats crusader reports of thirty-two emirs and seven thousand men slain for under seven hundred, and Ibn Shaddad admits many killed and wounded on both sides without figures. The Itinerary says the early charge spoiled a complete victory; Oman still calls Arsuf the most complete of victories and praises Richard’s restraint. Ibn Shaddad counts more than 3,000 prisoners killed at Acre, Oman 2,600. The EBSCO summary sets the truce straight after Arsuf; it came a year later.",
        evidence: "uncertainty",
        studies: ["arsuf"],
        refs: [
          { source: 0 },
          { source: 3 },
          { source: 4 },
          { source: 2 },
          { source: 1 },
        ],
      },
    ],
    sources: [arsufEbsco, ebCrusades, ibnShaddad, itinerary, omanArtOfWar],
  },
  "campaign-of-1211-against-the-jin": {
    summary:
      "Genghis Khan’s invasion of the Jin Empire, in which the Jin field army was defeated at Yehuling in the mountains north-west of the capital.",
    narrative: [
      {
        title: "A just cause",
        text: "Bawden writes that Genghis first secured his western flank against the Tangut kingdom of Xixia and then fell upon the Jin in 1211. The Yuan Shi’s biography of Muqali has Jin defectors reporting the slaughter of relatives and debauchery at their court, and Genghis declaring that he now had just cause. The Jin Shi says that the ministers Dujie Sizhong and Wanyan Chengyu held the frontier that year, repairing the fort of Wushabao without preparing for attack; the Mongol vanguard took their camp, Sizhong was dismissed, and Chengyu was given the command.",
        evidence: "fact",
        studies: ["yehuling"],
        refs: [{ source: 3 }, { source: 0 }, { source: 1 }],
      },
      {
        title: "Yehuling and Huihe",
        text: "In the eighth month the Mongols reached Yehuling. The Jin Shi says Chengyu lost heart, fell back to Xuanping and refused the local militia’s offer to lead with men who knew the ravines; that night he marched south, was pursued, and next day at Huihe his army collapsed. Mongol raiders entered the Juyong pass and the capital was put on alert. Muqali’s biography has a Jin army said to number 400,000 drawn up north of Yehuling, broken by his charge of picked men and pursued with corpses strewn for a hundred li. The Secret History adds that Jebe, before the Juyong pass, feigned a retreat and turned on his pursuers.",
        evidence: "fact",
        studies: ["yehuling"],
        refs: [{ source: 1 }, { source: 0 }, { source: 2 }],
      },
      {
        title: "Bought off, then Beijing",
        text: "In the Secret History the Jin emperor’s minister advised submission, and a princess with gold, silver and satin was sent, after which Genghis withdrew. The Yuan Shi has the Mongols blocked at the Juyong pass in 1213 and besieging the capital in 1214, when the Jin ruler asked for peace. Bawden writes that in 1214 Genghis let himself be bought off with a huge amount of booty, resumed operations in 1215 and took Beijing, leaving the conquest of the north to Muqali. The Jin historians judged that the fall of their state was decided at Huihe; Chengyu was merely struck from the rolls.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 2 }, { source: 0 }, { source: 3 }, { source: 1 }],
      },
      {
        title: "Where the sources disagree",
        text: "The figure of 400,000 is introduced in the Yuan Shi with the word for “claimed”. The Yuan biography places the battle after its entry for the year renshen (1212), while the Jin Shi sets the arrival at Yehuling in an eighth month, which the catalog takes as 1211. The Secret History puts the battle, and the princess and tribute, in the Year of the Sheep (1211), where the other accounts set the peace in 1214; its image of the enemy dead piled like rotten logs recurs in its later campaigns. All three were written for the victors or about a lost state.",
        evidence: "uncertainty",
        studies: ["yehuling"],
        refs: [{ source: 0 }, { source: 1 }, { source: 2 }, { source: 3 }],
      },
    ],
    sources: [yuanshi119, jinshi93, secretHistory, genghisBr],
  },
  "mongol-invasion-of-hungary": {
    summary:
      "The Mongol invasion of Hungary in 1241–1242, which destroyed King Béla IV’s army at Mohi and then withdrew.",
    narrative: [
      {
        title: "A kingdom divided",
        text: "Béla IV received the Cuman chief Kuthen and his people, said to number about forty thousand with their families; Sinor dates the reception to Easter 1239, with Béla standing godfather at Kuthen’s baptism. Master Roger lists the grievances that followed: the Cumans’ herds trampled the fields and Hungarians could get no justice against them, while Béla took back royal grants, forbade the barons to sit in his presence and made them petition through his chancellors. Roger sets down the king’s defenders as well, and does not decide between them.",
        evidence: "fact",
        studies: ["mohi"],
        refs: [{ source: 2 }, { source: 0 }],
      },
      {
        title: "The Russian gate and the Sajó",
        text: "On 12 March 1241 the palatine guarding the Russian gate was routed. Subutai’s biography in the Yuan Shi has five princes, Batu among them, advance by five roads with Subutai in the vanguard. At Pest a crowd killed Kuthen, and the Cumans left, ravaging toward Bulgaria. The Mongols drew Béla’s army, some 65,000 by Sinor’s estimate, east to the Sajó. Roger says the Hungarians crossed by the bridge and camped; the Mongols found a ford far off, crossed by night and at dawn surrounded the camp. In the biography the princes attacked at the bridge before Subutai’s rafts were ready downstream, Batu lost thirty men and an officer, and Subutai refused to turn back until he reached the town of Macha on the Danube.",
        evidence: "fact",
        studies: ["mohi"],
        refs: [{ source: 2 }, { source: 3 }, { source: 0 }],
      },
      {
        title: "Winter and withdrawal",
        text: "Béla fled to Austria, where Duke Frederick took his treasure and three counties as pledges, and then to an island off Trogir; Frederick II blamed an “idle and careless” king. Roger, captured and kept as a servant, saw the Mongols leave the crops standing and guessed they meant to winter. When the Danube froze they crossed on the ice, Qadan chased the king to the coast, and Esztergom was stormed. In spring 1242 they withdrew. Britannica records that three-quarters of Hungary lay in ruins, and that Hungarians still use tatárjárás, the Tatar invasion, for total calamity.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 0 }, { source: 2 }, { source: 4 }],
      },
      {
        title: "Why they left, and where they fought",
        text: "John of Plano Carpini attributed the withdrawal to Ögödei’s death, and Britannica to dynastic troubles. Sinor disagrees: Batu showed no wish to travel to Mongolia, and the Hungarian pastures could feed the mounts of only about 83,000 warriors, so logistics compelled the retreat. He calls Roger’s half-million an exaggeration and puts the Mongols at 105,000 to 150,000. Pow and Laszlovszky note that Thomas of Split gives the fullest account of the battle and Subutai’s biography derives from a lost Mongolian original; no real hills lie near Muhi to match the sources’ story of Batu climbing one.",
        evidence: "uncertainty",
        studies: ["mohi"],
        refs: [{ source: 0 }, { source: 4 }, { source: 1 }, { source: 3 }],
      },
    ],
    sources: [sinor, powLaszlovszky, rogerius, yuanshi121, belaBr],
  },
  "campaign-in-syria-and-palestine": {
    summary:
      "The Mongol advance into Syria under Hulagu and its defeat by the Mamluks of Egypt at Ain Jalut in 1260.",
    narrative: [
      {
        title: "Quduz answers Hulagu",
        text: "Baghdad had fallen to Hulagu in 1258, and in 1259 his army under Kitbuqa took Damascus and Aleppo. When Hulagu left Syria he sent an envoy with forty men to Egypt demanding submission. Rashid al-Din describes Quduz debating with his commanders; Nasiruddin Qaymari warned that Hulagu’s promises could not be trusted, and Baybars advised killing the envoys and riding against Kitbuqa. Al-Maqrizi has the emirs agree to the killing but march only reluctantly, until Quduz shamed them for having long eaten from the treasury. Baybars had returned from exile in Syria that year, welcomed back by Quduz.",
        evidence: "fact",
        studies: ["ain-jalut"],
        refs: [{ source: 2 }, { source: 0 }, { source: 1 }, { source: 3 }],
      },
      {
        title: "Gaza and Ain Jalut",
        text: "Baybars, sent ahead, took Gaza when its Mongol garrison withdrew; Quduz followed by the coast road, declining the help of the Franks of Acre but securing their neutrality. Hulagu had taken most of his force home, and the two armies met at Ain Jalut about equal at some 20,000 each. The Mongols broke one wing of the Mamluk army; Quduz threw his helmet to the ground and called on Islam, and the Mamluks recovered. Kitbuqa was killed or taken, the Syrian auxiliaries went over, and the Mongols, turning to fight again at Baysan, were beaten a second time.",
        evidence: "fact",
        studies: ["ain-jalut"],
        refs: [{ source: 1 }, { source: 0 }, { source: 2 }],
      },
      {
        title: "Damascus, Aleppo and a murder",
        text: "When the news reached Damascus the Mongol governors fled, and a mob attacked the Christians, destroying churches, and plundered Jewish houses; Quduz fined the Christians and took up residence in the citadel. Baybars beat a Mongol force at Homs, Aleppo was given a governor, and Hulagu’s punitive expedition never came, leaving the Mongols contained in Iran and Mesopotamia. Baybars had expected Aleppo for himself. On the road home he asked Quduz for a captive woman and kissed his hand, the prearranged signal; the conspirators cut the sultan down, and Baybars took the throne.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 1 }, { source: 2 }, { source: 3 }],
      },
      {
        title: "Where the sources disagree",
        text: "Rashid al-Din was a historian of the Mongol court, writing long after the defeat. He has Kitbuqa captured and executed after a defiant speech, al-Maqrizi has him killed in the action, and Phillips gives both versions. Rashid describes a feigned retreat into an ambush, which Britannica credits to Baybars; al-Maqrizi has only a broken wing rallied by the sultan. Rashid’s envoys are crucified by night, al-Maqrizi’s executed at the gates of Cairo, and Rabie has Baybars strike the sultan himself where al-Maqrizi gives the blow to another emir. The battle is dated 3 September, though the page presenting Rashid’s account gives 8 September in its title, and al-Maqrizi gives only Friday, 25 Ramadan.",
        evidence: "uncertainty",
        studies: ["ain-jalut"],
        refs: [{ source: 0 }, { source: 1 }, { source: 2 }],
      },
    ],
    sources: [rashid, maqrizi, aynJalutBr, baybarsBr],
  },
  "henry-v-s-campaign-of-1415": {
    summary:
      "Henry V’s invasion of Normandy in 1415, from the siege of Harfleur to his interception and victory at Agincourt on the march to Calais.",
    narrative: [
      {
        title: "Southampton to Harfleur",
        text: "Henry dated his letter to Charles VI from Southampton castle on 5 August 1415, and before sailing had the earl of Cambridge, Lord Scrope and Sir Thomas Grey beheaded for a plot against him. Monstrelet has the army land unopposed on the eve of the Assumption, 14 August, from some 1,600 vessels; a Southampton historian puts the fleet at around 700 ships. Harfleur, defended by about 400 men-at-arms, surrendered on 22 September when no French army came to relieve it, but disease had killed upwards of two thousand in the English camp. Henry left a garrison of 500 men-at-arms and 1,000 archers.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 1 }, { source: 2 }],
      },
      {
        title: "The march to Calais",
        text: "After fifteen days Henry marched for Calais. Finding the ford of Blanchetaque guarded, he turned up the Somme and crossed between Béthencourt and Voyennes. The French had been summoned in the name of the dauphin, and at Rouen a council voted to fight; d’Albret, the constable, barred the English way in the defile between the woods of Agincourt and Tramecourt. Anne Curry stresses that the battle came at the end of a failed campaign: Henry was intercepted on the way home and rescued the situation by victory. The 1911 Britannica gives him about 1,000 men-at-arms, 6,000 archers and a few thousand other foot.",
        evidence: "fact",
        studies: ["agincourt"],
        refs: [{ source: 1 }, { source: 0 }, { source: 2 }],
      },
      {
        title: "Agincourt",
        text: "On 25 October the archers planted sharpened stakes before them. The French mounted men charged and were driven back, and the dismounted men-at-arms, sinking in mud on a front too narrow for their numbers, were cut down when the archers took to hatchets and swords. When an attack threatened his rear, Henry ordered the prisoners killed. The constable, three dukes, five counts and ninety barons fell, and the duke of Orléans was taken. Henry rested his army at Calais and sailed for Dover with his prisoners.",
        evidence: "fact",
        studies: ["agincourt"],
        refs: [{ source: 0 }, { source: 1 }],
      },
      {
        title: "Legend and evidence",
        text: "Monstrelet, writing in France, puts the French at 150,000, their dead at upward of ten thousand on the estimate of heralds, and the English dead at about 1,600; the 1911 Britannica has the French at least four times the English and gives English losses of thirteen men-at-arms and about a hundred foot. From the muster rolls and financial records Curry puts the English at 8,500 or 9,000 and the French at about 12,000. She argues that Shakespeare’s Henry V created the familiar image of little England and the common archer, and the University’s historians call the dominance of Welsh archers a myth.",
        evidence: "uncertainty",
        studies: [],
        refs: [{ source: 1 }, { source: 0 }, { source: 2 }, { source: 3 }],
      },
    ],
    sources: [ebAgincourt, monstrelet, southampton, southamptonSoldier],
  },
  "siege-of-constantinople": {
    summary:
      "Mehmed II’s siege of Constantinople in 1453, which ended the Byzantine Empire after fifty-five days.",
    narrative: [
      {
        title: "Preparation",
        text: "Byzantine territory had shrunk to the city and its immediate hinterland, and its population had fallen to perhaps 40,000–50,000. In 1452 Mehmed made peace with Hungary and Venice and built a fortress where the Bosporus is half a mile wide; Pears writes that the Turks then commanded the strait for the first time. Urban, a founder who had gone over for higher pay, cast the great gun. Constantine XI’s appeals brought little: church union was proclaimed in St Sophia in December 1452 and widely rejected. Giustiniani arrived in January with 700 Genoese and was given command of the land walls.",
        evidence: "fact",
        studies: ["constantinople"],
        refs: [{ source: 0 }, { source: 3 }],
      },
      {
        title: "Fifty-five days",
        text: "Barbaro has Mehmed before the walls on 5 April with a fleet of 145 vessels. Phrantzes’ census, which Pears trusts, counted 4,983 Greeks fit to fight and scarcely two thousand foreigners. On 20 April four Christian ships fought their way through the Turkish fleet into the harbour, and the admiral was disgraced. Two days later Mehmed had ships hauled over the hill behind Galata into the Golden Horn, a feat Kritovoulos ranks above Xerxes’ canal at Athos. The bombardment went on daily, and the defenders countermined the Turkish tunnels.",
        evidence: "fact",
        studies: ["constantinople"],
        refs: [{ source: 2 }, { source: 3 }, { source: 1 }, { source: 0 }],
      },
      {
        title: "29 May",
        text: "The general assault began before dawn; the first two waves were thrown back, and the Janissaries attacked at daybreak. Giustiniani was badly wounded and left the stockade, and his going shook the defenders. Ducas alone tells of Janissaries entering by the forgotten Kerkoporta postern. Constantine took Giustiniani’s post and disappeared in the final charge. After the first looting Mehmed rode to Hagia Sophia, made it a mosque, and ordered the plundering to stop.",
        evidence: "fact",
        studies: ["constantinople"],
        refs: [{ source: 3 }, { source: 0 }],
      },
      {
        title: "Witnesses",
        text: "Barbaro, a Venetian in the harbour, calls the attackers “dogs” throughout; Pears finds his diary revised after he left and prejudiced against Genoese, Greeks and Turks. Kritovoulos dedicated his history to Mehmed. Sphrantzes left a personal diary and a version expanded later from memory, and Pears thinks Ducas constantly inaccurate. The sources number the besiegers from 80,000 to 400,000. The Genoese podestà of Pera blamed Giustiniani for deserting his gate while Leonard and Isidore excused him, and no tomb of Constantine was ever known.",
        evidence: "uncertainty",
        studies: ["constantinople"],
        refs: [{ source: 2 }, { source: 3 }, { source: 4 }],
      },
    ],
    sources: [constantinopleBr, kritovoulos, barbaro, pears, fhwHistorians],
  },
  "babur-s-invasion-of-hindustan": {
    summary:
      "Babur’s invasion of northern India in 1525–1526, ending the Delhi sultanate at Panipat and founding Mughal rule.",
    narrative: [
      {
        title: "A prince without a throne",
        text: "Babur, descended from both Timur and Genghis Khan, lost Fergana, failed repeatedly to hold Samarkand and fell back on Kabul. With no prospect of recovering his old lands, he turned to India, where four raids had shown the cracks in the Lodi state. Ibrahim Lodi’s effort to build a centralized state had antagonized powerful Afghan chiefs; Rushbrook Williams writes that Daulat Khan Lodi, governor of the Punjab, sent his son to Kabul offering fealty, though what he really wanted was a free hand in the Punjab.",
        evidence: "fact",
        studies: ["panipat"],
        refs: [{ source: 0 }, { source: 2 }],
      },
      {
        title: "To Panipat",
        text: "Babur set out in November 1525 and crossed the Indus in December, when his officers counted 12,000 with the army, great and small, good and bad. Ibrahim’s army was reckoned at 100,000 with about a thousand elephants. At Panipat, reached on 12 April, he set the town on his right, about 700 carts lashed together with rawhide in Ottoman fashion across his front, with mantlets for the matchlockmen, and ditches and branches on his left, leaving gaps for sallies of a hundred or two hundred horse. A night attack on Ibrahim’s camp miscarried.",
        evidence: "fact",
        studies: ["panipat"],
        refs: [{ source: 1 }, { source: 2 }],
      },
      {
        title: "Battle and conquest",
        text: "On Friday 8 Rajab 932 Ibrahim advanced. Babur’s turning parties wheeled round to his rear, his gunners Ustad Ali-quli and Mustafa fired from the centre, and the Afghan wings, packed together, could neither attack nor flee; by noon they were broken, and Ibrahim’s head was brought in that afternoon. Humayun rode for Agra and others for Delhi. Babur gave away the treasure, and when his men pressed to return to Kabul before the heat, he persuaded them to stay. Lehmann counts Panipat the first of three victories over much larger forces that made him master of north India.",
        evidence: "fact",
        studies: ["panipat"],
        refs: [{ source: 1 }, { source: 2 }, { source: 3 }],
      },
      {
        title: "The evidence",
        text: "The detailed account comes from Babur’s own memoirs, so the campaign is known mainly through the victor. He counted 15,000–16,000 dead on the field and later heard in Agra that 40,000–50,000 may have died; Rushbrook Williams doubts Ibrahim had even 40,000 fighting men and gives Babur no more than 8,000 effectives. Williams calls Babur’s artillery the decisive material factor, while Lehmann notes that his Ottoman experts had only two cannon at Panipat. The date is usually given as 20 April 1526, though some scholars prefer 21 April, the date used in the catalog.",
        evidence: "uncertainty",
        studies: ["panipat"],
        refs: [{ source: 1 }, { source: 2 }, { source: 3 }, { source: 0 }],
      },
    ],
    sources: [panipatBr, baburnama, rushbrookWilliams, iranicaBabor],
  },
  "nagashino-campaign": {
    summary:
      "The Takeda siege of Nagashino castle in 1575 and its relief by the armies of Oda Nobunaga and Tokugawa Ieyasu.",
    narrative: [
      {
        title: "The siege",
        text: "A Takeda army of 15,000 under Takeda Katsuyori besieged Okudaira’s castle of Nagashino in Mikawa. The Kōyō gunkan says Tokugawa Ieyasu, pressed hard, sent to Oda Nobunaga three times before he came out. After a week the samurai Torii Suneemon slipped out to summon help and was killed on his return, shouting to the garrison that relief was on the way.",
        evidence: "fact",
        studies: ["nagashino"],
        refs: [{ source: 0 }, { source: 3 }],
      },
      {
        title: "The relief",
        text: "The Shinchō kōki has Nobunaga leave on the 13th day of the 5th month, reach Shitara on the 18th and post his army in a hollow out of the enemy’s sight, with a palisade before Ieyasu’s position. The Aichi survey places the restored palisade on a river terrace above the Rengo stream, where in the rainy season the Takeda had to descend the slope and cross muddy lowland under fire. In the Kōyō gunkan, Baba, Naitō and Yamagata advised withdrawal, but Katsuyori swore an oath on the banners that ended the debate. On the night of the 20th Sakai led about 4,000 men round the hills to storm the Takeda post at Tobigasu.",
        evidence: "fact",
        studies: ["nagashino"],
        refs: [{ source: 2 }, { source: 5 }, { source: 3 }],
      },
      {
        title: "The battle",
        text: "On the 21st the Takeda units attacked in turn from sunrise to early afternoon, and the chronicle has each wave driven back by the guns of Nobunaga’s battery before the army broke and fled. It names Yamagata, Baba and Sanada among the dead and counts about ten thousand lesser men killed, some starving in the hills and some drowned. Turnbull gives 10,000 Takeda dead, including 54 of their 97 leaders. Ieyasu was confirmed in Mikawa and Tōtōmi.",
        evidence: "fact",
        studies: ["nagashino"],
        refs: [{ source: 2 }, { source: 0 }],
      },
      {
        title: "The image of the battle",
        text: "Turnbull gives Nobunaga 3,000 matchlock men and calls Nagashino the first modern Japanese battle; the Shinchō kōki text read here has about a thousand guns in the main battery and 500 with the raid, and Kobayashi notes that the manuscripts differ and that the famous three-rank volley is now doubted. Obata’s memorandum has a proposal for 10,000 guns and a raid of 10,000 men. The Kōyō gunkan, written from the Takeda side, blames Katsuyori’s decision to fight. The Naruse screen, made for a head of the Naruse family who died in 1620, became the model for later versions showing Nobunaga, Hideyoshi and Ieyasu together.",
        evidence: "uncertainty",
        studies: ["nagashino"],
        refs: [
          { source: 0 },
          { source: 2 },
          { source: 1 },
          { source: 4 },
          { source: 3 },
        ],
      },
    ],
    sources: [
      nagashinoBr,
      nagashinoScreen,
      shinchoKoki,
      koyoGunkan52,
      nagashinoMonogatari,
      shitaraStockade,
    ],
  },
  "joseon-naval-operations-of-1592": {
    summary:
      "Admiral Yi Sun-sin’s naval campaign of 1592 against the Japanese invasion of Korea, from Okpo to the attack on Busan.",
    narrative: [
      {
        title: "Ready when the invasion came",
        text: "Appointed commander in Left Jeolla in 1591, Yi trained his men, stocked supplies and developed the turtle ship, so that his fleet, unlike most of the Korean forces, was ready when the Japanese invaded in 1592. Britannica judges that his victories off the south coast cut the Japanese armies off from supplies and reinforcements.",
        evidence: "interpretation",
        studies: [],
        refs: [{ source: 0 }],
      },
      {
        title: "Going to Gyeongsang’s aid",
        text: "Won Gyun, commander of the Right Gyeongsang fleet, wrote to Yi that the coastal forts had fallen and asked the Jeolla fleet to come. Yi reported the appeal and waited for the court’s order before leaving his province. The revised Annals say most of his commanders thought they could barely hold their own province, and that Jeong Un and Song Hui-rip urged him to go. He sailed early in the 5th lunar month and won the first Korean victory at sea at Okpo.",
        evidence: "fact",
        studies: ["okpo"],
        refs: [{ source: 2 }, { source: 3 }],
      },
      {
        title: "Four sorties",
        text: "Yi sailed four times that year. The first sortie destroyed raiders at Okpo, Happo and Jeokjinpo. The second, from the end of the 5th month, fought at Sacheon, where the turtle ship went into action, at Dangpo, at Danghangpo, after the Right Jeolla fleet joined, and off Yulpo. In the 7th month a herdsman told the admirals of the Japanese fleet at Gyeonnaeryang, and the third sortie destroyed it off Hansan Island and fought again at Angolpo. The fourth, in the 9th month, attacked the Japanese base at Busan.",
        evidence: "fact",
        studies: [
          "okpo",
          "sacheon-1592",
          "danghangpo",
          "hansan-island",
          "busanpo",
        ],
        refs: [{ source: 5 }, { source: 1 }, { source: 6 }],
      },
      {
        title: "Two admirals",
        text: "The revised Annals date the quarrel between Yi and Won Gyun to the second sortie: Won Gyun proposed a joint report of their victories, but Yi sent his own by night, describing Won Gyun as a commander who had lost his fleet and had no merit in the fighting. From then on each reported separately.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 4 }],
      },
      {
        title: "The limits at Busan",
        text: "At Busan the Japanese would not come out, and fired on the fleet from the hills. Yi burned many ships at their moorings but could not land without troops or horsemen, and withdrew, intending to return when the land forces could attack with him. He counted it his hardest fight of the year; the revised Annals say that he attacked but could not win.",
        evidence: "uncertainty",
        studies: ["busanpo"],
        refs: [{ source: 6 }, { source: 7 }],
      },
      {
        title: "The turtle ship",
        text: "Britannica says the turtle ship is thought to have been the first ironclad, a claim resting on descriptions of plates on its upper deck. Yi’s own report of 1592 describes a dragon’s head at the bow with a cannon in its mouth and iron spikes on a covered back, and does not mention armour plating.",
        evidence: "uncertainty",
        studies: ["sacheon-1592"],
        refs: [{ source: 0 }, { source: 5 }],
      },
    ],
    sources: [
      yiBr,
      hansanEk,
      yiReportAid,
      annals1592Okpo,
      annals1592JointReport,
      yiReportSecondSortie,
      yiReportBusan,
      annals1592Busan,
    ],
  },
  "joseon-naval-operations-of-1597-1598": {
    summary:
      "The war at sea in the second Japanese invasion: Yi Sun-sin’s removal, the fleet’s destruction at Chilcheollyang, his return at Myeongnyang and his death at Noryang.",
    narrative: [
      {
        title: "Removal",
        text: "In the 3rd lunar month of 1597 the king accused Yi of deceiving the court, letting the enemy go, taking others’ credit and acting without restraint, crimes he said deserved death. The Korean Encyclopedia’s entry on Yi ties his arrest to a Japanese double agent’s report of a crossing Yi would not intercept, to factional attacks on his patron Ryu Seong-ryong and to Won Gyun’s accusations. Yi was interrogated and sent to serve without rank, and Won Gyun was given the fleet.",
        evidence: "fact",
        studies: ["chilcheollyang"],
        refs: [{ source: 0 }, { source: 1 }],
      },
      {
        title: "The fleet lost",
        text: "Pressed by the commander-in-chief Gwon Yul to attack towards Busan, Won Gyun’s fleet was destroyed at its anchorage at Chilcheollyang in the 7th month. At court the king called it the will of heaven, then said the defeat came because the commander-in-chief pressed Won Gyun, who had not wanted to go.",
        evidence: "fact",
        studies: ["chilcheollyang"],
        refs: [{ source: 2 }],
      },
      {
        title: "Reinstatement",
        text: "Yi was reappointed in the 8th month and gathered the few ships left. On the 16th day of the 9th month he held the strait of Myeongnyang against the Japanese vanguard, then withdrew north. Writing to the Ming, the court called it a small victory that would keep the Japanese out of the western sea.",
        evidence: "fact",
        studies: ["myeongnyang"],
        refs: [{ source: 3 }, { source: 4 }],
      },
      {
        title: "With the Ming fleet",
        text: "In 1598 Yi fought beside the Ming admiral Chen Lin against Konishi Yukinaga’s fortress near Suncheon. His diary records Japanese envoys bringing Chen Lin gifts to discuss peace. When the Japanese summoned a relief fleet, Yi persuaded Chen Lin to meet it, and on the 19th day of the 11th month the allies defeated it in the Noryang strait; Yi was killed.",
        evidence: "fact",
        studies: ["noryang"],
        refs: [{ source: 5 }, { source: 6 }],
      },
      {
        title: "Credit and blame",
        text: "The Annals’ historians wrote that Won Gyun’s greed and cruelty had lost him his men and brought the defeat of 1597, and that the court’s misuse of Yi was to be regretted; the Ming shi gives first merit for Noryang to Chen Lin. Each was written from its own side, and the studies set them beside the others.",
        evidence: "uncertainty",
        studies: [],
        refs: [{ source: 6 }, { source: 7 }],
      },
    ],
    sources: [
      annals1597Charges,
      yiEk,
      annals1597Defeat,
      yiDiary1597Ninth,
      annals1597Dispatch,
      yiDiary1598Eleventh,
      annals1598Noryang,
      mingShiChenLin,
    ],
  },
  "sekigahara-campaign": {
    summary:
      "The struggle for power after Toyotomi Hideyoshi’s death, decided in 1600 at Sekigahara in favour of Tokugawa Ieyasu.",
    narrative: [
      {
        title: "After Hideyoshi",
        text: "Hideyoshi appointed five regents for his young son, and when Ieyasu began arranging political marriages and, after Maeda Toshiie’s death, moved into Osaka castle, Ishida Mitsunari formed a coalition against him. Uesugi Kagekatsu planned to draw Ieyasu east while the western army took Osaka and Fushimi. Ieyasu marched toward Uesugi’s lands in July 1600. At Fushimi, Murdoch writes, Torii Mototada refused to take his own life while an hour could still be gained for his lord, and fought on until ten men were left.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 0 }, { source: 2 }, { source: 3 }],
      },
      {
        title: "Converging armies",
        text: "Ieyasu turned back west, sending one army down the Tōkaidō, where it took Gifu, and his son Hidetada along the Nakasendō. Hidetada, disobeying orders, spent days trying to reduce the Sanada at Ueda castle, failed, and arrived after the battle; Murdoch says Ieyasu at first refused to see him. On the night of 20 October the western army left Ōgaki for Sekigahara, where Kobayakawa Hideaki had already secretly promised to change sides and Kikkawa Hiroie had promised that the Mōri would not move.",
        evidence: "fact",
        studies: ["sekigahara"],
        refs: [{ source: 0 }, { source: 3 }, { source: 2 }],
      },
      {
        title: "The battle",
        text: "On 21 October nearly 89,000 of Ieyasu’s men met just under 82,000, and the fighting began when the morning fog lifted. When Mitsunari gave the signal, Kobayakawa did not move; Murdoch has Ieyasu bite his finger in anger and order fire on Kobayakawa’s position, and shortly after noon Kobayakawa’s 15,000 came down on Ōtani’s flank, with four more divisions following. The Mōri stayed still, Ukita fled and Mitsunari escaped into the mountains. He, Konishi and Ankokuji were paraded through Osaka and executed, and Kobayakawa was rewarded with a larger domain.",
        evidence: "fact",
        studies: ["sekigahara"],
        refs: [{ source: 0 }, { source: 3 }],
      },
      {
        title: "Questioning the story",
        text: "The Osprey article reports the research of Shiramine Jun, who traces the familiar maps to the General Staff’s history of 1893, finds the terms Eastern and Western army first in 1698, and argues that Kobayakawa turned at the start of the battle, making the warning shots a myth. The National Park Service gives each army about 80,000 men. Murdoch judged the western dispositions excellent and thought that, had all the allies held firm, the Tokugawa would have been destroyed in the valley they had entered; neither the western Ise division of 30,000 nor Hidetada’s 38,000 came into action.",
        evidence: "uncertainty",
        studies: ["sekigahara"],
        refs: [{ source: 1 }, { source: 4 }, { source: 3 }],
      },
    ],
    sources: [
      sekigaharaBr,
      sekigaharaOsprey,
      sekigaharaNps,
      murdochJapan,
      sekigaharaBattleNps,
    ],
  },
  "swedish-intervention-in-germany": {
    summary:
      "Gustavus Adolphus’s intervention in the Thirty Years’ War from 1630, which broke imperial power in northern Germany at Breitenfeld.",
    narrative: [
      {
        title: "The King of Sweden lands",
        text: "The truce of Altmark in 1629 freed Gustavus Adolphus from his Polish war, and the Edict of Restitution had convinced the north Germans that one ruler would mean one religion, so they called him in. He landed at Peenemünde in June 1630, declaring that he came to save the liberties of the empire and the security of the Baltic, and spent the rest of the year in Mecklenburg and Pomerania. Just as he landed, the princes of the League forced the emperor to dismiss Wallenstein. Roberts notes that his motives, Protestant crusade, political calculation, economic empire or defence, have long been debated.",
        evidence: "fact",
        studies: ["breitenfeld"],
        refs: [{ source: 5 }, { source: 0 }, { source: 4 }],
      },
      {
        title: "Magdeburg and Saxony",
        text: "He allied with France at Bärwalde in January 1631, and when Tilly struck at a Swedish garrison Gustavus concentrated with a swiftness that surprised the old-fashioned soldiers of his day. He could not save Magdeburg: Tilly and Pappenheim stormed it on 20 May 1631, and Dodge writes that forty thousand perished as it burned. Roberts lays the failure to the refusal of George William of Brandenburg to cooperate; Dodge says Gustavus charged it to John George of Saxony. When Tilly invaded Saxony and took Leipzig, John George at last allied himself with Sweden.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 0 }, { source: 3 }, { source: 4 }],
      },
      {
        title: "Breitenfeld",
        text: "On 17 September 1631 the armies met north of Leipzig. Gustavus drew up his infantry in small handy brigades and set musketeers among his cavalry; Pappenheim’s horse were driven off the field, the Saxons on the left were broken and fled, and the Swedes turned on Tilly’s centre. Dodge counts 7,000 imperialists killed and 6,000 wounded or taken, with all their artillery, for a Swedish loss of about 2,100. The main Catholic field army was destroyed, and by Christmas Gustavus stood at Mainz.",
        evidence: "fact",
        studies: ["breitenfeld"],
        refs: [{ source: 1 }, { source: 3 }, { source: 5 }, { source: 4 }],
      },
      {
        title: "Numbers and judgements",
        text: "The 1911 Britannica estimates at least 32,000 imperialists against 22,000 Swedes and 15,000 Saxons; History of War gives 36,000 against 42,000. The landing is dated June 1630 by the 1911 article and by Roberts, but 6 July by Britannica’s history of Europe. Dodge calls Breitenfeld the first great battle of the modern era and dismisses the Saxons as only a source of weakness, and Roberts a landmark in the art of war; Dodge also warns that how Magdeburg came to burn will always remain doubtful.",
        evidence: "uncertainty",
        studies: ["breitenfeld"],
        refs: [
          { source: 1 },
          { source: 2 },
          { source: 5 },
          { source: 3 },
          { source: 4 },
        ],
      },
    ],
    sources: [
      ebThirtyYears,
      ebBreitenfeld,
      breitenfeldHw,
      dodgeGustavus,
      gustavusBr,
      crisis1629Br,
    ],
  },
  "afzal-khan-s-expedition": {
    summary:
      "The Bijapur expedition of 1659 against Shivaji, ended by the killing of Afzal Khan at Pratapgad and the rout of his army.",
    narrative: [
      {
        title: "A Bijapur army in the hills",
        text: "Shivaji had been seizing weaker Bijapur outposts from about 1655. Sabhasad says the nobles of the regency court shrank from the command until Afzal Khan offered to bring Shivaji back a prisoner without dismounting from his horse. Sarkar adds that the dowager queen told him to take or kill Shivaji by pretending friendship, and that he called on the Maval chiefs to join him. The army marched by Tuljapur, where Sabhasad has the image of the goddess Bhavani smashed, and by Pandharpur to Wai.",
        evidence: "fact",
        studies: ["pratapgad"],
        refs: [{ source: 0 }, { source: 1 }, { source: 2 }],
      },
      {
        title: "The meeting below Pratapgad",
        text: "Shivaji appeared intimidated, sent humble messages and drew the army deep into the mountains around Jawli, then agreed to meet Afzal in a tent below Pratapgad, the escorts halting at a distance. He came in mail under his clothes, with a dagger and steel claws. Sabhasad tells that in the embrace the Khan gripped his head and struck at his side, the blade sliding off the armour, and that Shivaji tore him open and his attendant cut off the Khan’s head. At a signal from the fort, troops placed in advance fell on the unsuspecting army. Sarkar dates the day to 10 November 1659.",
        evidence: "fact",
        studies: ["pratapgad"],
        refs: [{ source: 0 }, { source: 3 }, { source: 1 }, { source: 2 }],
      },
      {
        title: "The spoils",
        text: "Sabhasad lists 65 elephants, 4,000 horses, 1,200 camels and all the guns taken from the camp, and Britannica says Shivaji became a formidable warlord overnight. Sarkar follows the Marathas into south Konkan and the Kolhapur country, where they took Panhala and beat another Bijapur army that winter, and describes the ballads that greeted the victory as the dawn of Maratha independence.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 1 }, { source: 0 }, { source: 2 }],
      },
      {
        title: "Who struck first",
        text: "Britannica gives Afzal Khan 20,000 men, Sabhasad twelve thousand horse, Grant Duff 5,000 horse and 7,000 infantry, and Sarkar the 10,000 cavalry of contemporary reports. Grant Duff has Shivaji strike first in the embrace, preparing as if for a deed he thought meritorious. Sarkar answers that Sabhasad and the other old chroniclers, writing long before Grant Duff, all say Afzal struck first, and that an English factory letter of December 1659 confirms the Khan was told to take Shivaji by treachery. Sabhasad tells the story from the Maratha side, with the plan inspired by a dream of the goddess.",
        evidence: "uncertainty",
        studies: ["pratapgad"],
        refs: [{ source: 0 }, { source: 1 }, { source: 3 }, { source: 2 }],
      },
    ],
    sources: [shivajiBr, sabhasad, sarkarShivaji, grantDuff1],
  },
  "deccan-campaign-of-1803": {
    summary:
      "Arthur Wellesley's campaign of 1803 against Sindia and the Raja of Berar in the Deccan, from the restoration of the Peshwa to Assaye, Argaum and the treaties that ended Maratha independence in the south.",
    narrative: [
      {
        title: "From Poona to Ahmadnagar",
        text: "The Company restored the Peshwa at Poona in April 1803, after Wellesley’s march from Mysore ended in a dash of thirty-two hours to save the city. Wellesley was given control of military and political affairs in the Maratha states, and when Sindia would not withdraw north of the Narmada, war was declared on 6 August. Ahmadnagar fell within days; Sardesai writes that its European officer had been bribed.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 1 }, { source: 0 }],
      },
      {
        title: "Assaye",
        text: "On 23 September Wellesley found the combined armies of Sindia and the Raja of Berar closer than he expected. The 1911 Britannica gives him 4,500 men and 5,000 doubtful levies against 30,000 horse, 10,000 European-drilled infantry and 100 guns. His dispatch explains that he chose to attack their left, since beating their infantry would be most effectual, and crossed the Kaitna by a ford beyond their flank; he later told Stanhope he had judged a ford must exist where two villages faced each other across the river. The Maratha guns punished the 74th terribly; Grant Duff has Wellesley tell an officer whose guns were disabled to get on without them. The victory took ninety guns, but, he wrote, cost dear.",
        evidence: "fact",
        studies: ["assaye-1803"],
        refs: [{ source: 1 }, { source: 2 }, { source: 4 }, { source: 3 }],
      },
      {
        title: "Argaum, Gawilghur and the treaties",
        text: "When Sindia’s envoys urged Wellesley not to attack the Berar army at Argaum, he answered that there was no armistice; Stanhope recorded how he and Stevenson, apart for months, met on the field just before the battle on 29 November. Gawilghur was stormed in December, and treaties with the Raja of Berar and with Sindia followed. Sardesai calls the result the end of Maratha independence; the 1911 Britannica, the downfall of Maratha power.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 3 }, { source: 4 }, { source: 0 }, { source: 1 }],
      },
      {
        title: "Where the sources disagree",
        text: "Sardesai, writing the Maratha history, dates Assaye 24 September and Gawilghur 25 December; the 1911 Britannica gives 23 September and 15 December, and Wellesley’s letter to Lake, written from the camp at Assaye on the 24th, reports the battle as yesterday’s. The 1911 article puts his loss at 2,500 of perhaps 7,000. Sardesai holds that Lord Wellesley was determined to destroy the Maratha state and that the war was won as much by diplomacy and payments as by arms; the 1911 article praises Arthur Wellesley as a master of Indian statesmanship. Grant Duff heard that the Peshwa’s own troops meant to join Sindia but found no confirmation.",
        evidence: "uncertainty",
        studies: ["assaye-1803"],
        refs: [{ source: 0 }, { source: 1 }, { source: 2 }, { source: 3 }],
      },
    ],
    sources: [
      {
        title:
          "Govind Sakharam Sardesai, New History of the Marathas, vol. III: Sunset over Maharashtra, 1772–1848 (Bombay: Phoenix Publications, 1948)",
        url: "https://archive.org/details/dli.ernet.236034",
        publisher: "Internet Archive (Digital Library of India)",
      },
      {
        title:
          "“Wellington, Arthur Wellesley, 1st Duke of” — Encyclopædia Britannica, 11th ed., vol. 28 (1911)",
        url: "https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Wellington,_Arthur_Wellesley,_1st_Duke_of",
        publisher: "Wikisource",
      },
      gurwood2,
      grantDuff3,
      stanhopeConversations,
    ],
  },
  "danube-campaign": {
    summary:
      "Marlborough’s march from the Low Countries to the Danube in 1704 to save Vienna, which ended at Blenheim.",
    narrative: [
      {
        title: "Bavaria’s gamble",
        text: "The Neue Deutsche Biographie traces Elector Max Emanuel’s turn to France to his hope of a share in the Spanish inheritance, which had died with his son in 1699. He signed a pact with France in 1701, seized Ulm in 1702 and invaded Tyrol in 1703, where the Tyrolean militia drove him back, before taking Augsburg and Passau. The Bavarian history portal calls his ambitious foreign policy a great danger to his subjects. With French and Bavarian forces threatening Vienna, Marlborough marched 40,000 men from what is now Belgium to southern Germany, undetected by the French, and joined Prince Eugene.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 3 }, { source: 4 }, { source: 1 }],
      },
      {
        title: "Burning Bavaria",
        text: "Coxe writes that the elector, expecting Tallard to come to his aid with 35,000 men, refused to make peace, and the allies visited his conduct on his subjects: villages as far as the neighbourhood of Munich were burned. Marlborough wrote to his wife that it was so contrary to his nature that only absolute necessity could have made him consent, for the people suffered for their master’s ambition.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 2 }],
      },
      {
        title: "Blenheim and after",
        text: "On 13 August 1704 the allies broke camp at two in the morning and caught the Franco-Bavarian army by surprise. The 1911 Britannica records 4,500 allied killed and 7,500 wounded, and 11,000 French and Bavarian prisoners, 100 guns and 200 colours taken; Tallard’s army was almost annihilated, while Marsin’s drew off in good order. Max Emanuel fled to the Netherlands, was put under the imperial ban in 1706, and recovered Bavaria only in 1714, after ten years of imperial administration in which many Bavarians died in a failed rising. The National Army Museum writes that Blenheim destroyed the illusion of French invincibility.",
        evidence: "fact",
        studies: ["blenheim"],
        refs: [
          { source: 2 },
          { source: 0 },
          { source: 3 },
          { source: 4 },
          { source: 1 },
        ],
      },
      {
        title: "How much is known",
        text: "Coxe, writing from the family papers at Blenheim, finds the numbers hard to discover: he estimates 52,000 allies against 56,000 French and Bavarians, and dismisses Tallard’s reckoning of 64,560 allies as an exaggeration meant to excuse his defeat. The 1911 Britannica calls the French and Bavarian killed and wounded large but uncertain, many having drowned in the Danube. English accounts tell the campaign through Marlborough, although the allied army was a coalition; the Bavarian portal lists troops of Britain, Holland, Denmark, Prussia, Hanover and Hesse, and calls the battle Höchstädt.",
        evidence: "uncertainty",
        studies: ["blenheim"],
        refs: [{ source: 2 }, { source: 0 }, { source: 1 }, { source: 4 }],
      },
    ],
    sources: [
      ebBlenheim,
      blenheimNam,
      coxeMarlborough,
      maxEmanuelNdb,
      bavariaHdbg,
    ],
  },
  "indian-campaign-of-1738-1739": {
    summary:
      "Nader Shah’s invasion of Mughal India in 1738–1739, the victory at Karnal and the sack of Delhi.",
    narrative: [
      {
        title: "From Kandahar to the Punjab",
        text: "Nader Shah, king of Persia since 1736, took Kandahar in 1738, and Tucker writes that his pursuit of Afghans who had fled across the Mughal frontier grew into an invasion of India, driven by dreams of an empire like Timur’s. Sarkar describes a Mughal court that had snubbed his envoys and left the Kabul garrison unpaid for five years; Fraser reports that Nizam-ul-Mulk and Saadat Khan wrote inviting him. Kabul fell in June 1738, the Khyber was forced in November, and Lahore submitted in January 1739.",
        evidence: "fact",
        studies: ["karnal"],
        refs: [{ source: 0 }, { source: 3 }, { source: 1 }, { source: 2 }],
      },
      {
        title: "Karnal",
        text: "The Mughal army lay in a vast entrenched camp near Karnal, north of Delhi. When it came out, the Persians waited until it was within close range and then fired, the elephants making easy targets. Khan Dauran was mortally wounded and Saadat Khan captured when his elephant was driven into the Persian ranks, and in less than three hours, by Sarkar’s account, the Indian army fled with the Persian horsemen in pursuit. Sarkar blames an army that had lost its mobility in its own camp.",
        evidence: "fact",
        studies: ["karnal"],
        refs: [{ source: 0 }, { source: 1 }],
      },
      {
        title: "Delhi",
        text: "Muhammad Shah came to Nadir’s camp, and both armies moved to Delhi. In March a rumour that Nadir had been killed set the people on his soldiers, and on 11 March he let his troops plunder the city and massacre its inhabitants. He took the Peacock Throne and the Koh-i-Noor among his treasure, set the crown back on Muhammad Shah’s head as his vassal on 1 May and took the provinces west of the Indus. Britannica calls Karnal the effective end of the Mughal Empire; Sarkar sees the invasion as a symptom of a decline already under way.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 1 }, { source: 2 }, { source: 3 }, { source: 0 }],
      },
      {
        title: "Numbers and dates",
        text: "Fraser’s Delhi journal and Britannica put the Mughal army at 200,000; Sarkar thinks its fighting force could not have passed 75,000 in a camp of perhaps a million people. Fraser counts 120,000 or 150,000 killed in the massacre and 70 crores of plunder; Sarkar calls the large figures bazaar rumours, judges 20,000 the most probable toll and 70 crores clearly an exaggeration. Sarkar dates the battle 13 February, Britannica 24 February, and they differ on whether Muhammad Shah was taken in the pursuit or came in under negotiation.",
        evidence: "uncertainty",
        studies: ["karnal"],
        refs: [{ source: 2 }, { source: 0 }, { source: 1 }],
      },
    ],
    sources: [karnalBr, sarkarNadir, fraserNadir, iranicaNader],
  },
  "silesian-campaign-of-1757": {
    summary:
      "The campaign of late 1757 in which Frederick the Great recovered Silesia from the Austrians at Leuthen.",
    narrative: [
      {
        title: "From Rossbach to Silesia",
        text: "Frederick beat the French and the imperial army at Rossbach on 5 November 1757, but in Silesia the Austrians under Charles of Lorraine took Schweidnitz and, on 22 November, beat the Prussian army before Breslau and captured its commander Bevern; Frederick writes that Breslau then capitulated without waiting for a shot. He had left Leipzig on 12 November with nineteen battalions and twenty-eight squadrons, reached Parchwitz on the Oder in twelve days, and joined the remains of the Silesian army on 2 December.",
        evidence: "fact",
        studies: ["leuthen"],
        refs: [{ source: 0 }, { source: 3 }, { source: 1 }],
      },
      {
        title: "On the eve",
        text: "On 28 November Frederick wrote a military testament with instructions for his burial at Sanssouci if he fell. The address to his officers that tradition sets on 3 December describes an enemy nearly twice as strong and entrenched on high ground, and promises that they will defeat it by the same hour next day.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 2 }],
      },
      {
        title: "Leuthen and Breslau",
        text: "On 5 December Frederick feigned an attack on the Austrian right while his infantry marched, hidden, against the left, about four miles to the south. In his own account Wedel’s battalions carried the wood held by Nádasdy, batteries were set on the heights before Leuthen and Driesen’s cavalry routed the Austrian cuirassiers; that night Frederick seized the bridge at Lissa. Breslau was retaken with a garrison of some 17,000, and the army went into winter quarters in January. The empress relieved Charles of his command; the older Allgemeine Deutsche Biographie wrote that he had followed the enemy with intolerable slowness.",
        evidence: "fact",
        studies: ["leuthen"],
        refs: [{ source: 4 }, { source: 3 }, { source: 1 }],
      },
      {
        title: "Counting Leuthen",
        text: "Britannica gives Frederick 43,000 men against 72,000, and losses of 6,000 against 22,000, 12,000 of them prisoners. Frederick himself writes of 33,000 against a reported 60,000, puts his loss at 2,660 killed and wounded and the Austrian at 307 officers and 21,000 men; the EBSCO summary gives 33,000 against 65,000. The address to the officers was published only in 1802, and the German History in Documents editors present it as characteristic of his rhetoric rather than a transcript; their note also dates the battle 4 December.",
        evidence: "uncertainty",
        studies: ["leuthen"],
        refs: [{ source: 0 }, { source: 3 }, { source: 4 }, { source: 2 }],
      },
    ],
    sources: [
      sevenYearsBr,
      karlLothringen,
      frederickLeuthen,
      frederickSevenYears,
      leuthenEbsco,
    ],
  },
  "burgoyne-s-northern-campaign": {
    summary:
      "General Burgoyne’s invasion from Canada in 1777, which ended in his surrender at Saratoga and helped bring France into the war.",
    narrative: [
      {
        title: "A plan without coordination",
        text: "Burgoyne proposed a three-pronged attack on Albany to cut New England from the colonies to the south, with St. Leger coming down the Mohawk from Oswego. Germain approved it and also approved Howe’s plan to attack Philadelphia, so that the expected support up the Hudson never properly materialized. The National Park Service handbook has Burgoyne leave St. Johns on 17 June with about 9,400 men: 4,700 British regulars, 4,200 Germans and some 600 to 700 Canadians, Loyalists and Indians. He took Ticonderoga in early July, but Schuyler felled trees and broke bridges, and the march to the Hudson took nearly a month.",
        evidence: "fact",
        studies: ["saratoga"],
        refs: [{ source: 0 }, { source: 2 }],
      },
      {
        title: "Bennington and Freeman’s Farm",
        text: "Burgoyne sent Baum’s detachment for the corn and cattle at Bennington, which he believed guarded only by militia; Riedesel recorded his own objection. On 16 August Stark’s militia destroyed it and drove off Breymann’s relief. St. Leger abandoned his siege of Fort Stanwix, and Gates replaced Schuyler. Burgoyne wrote that he read his orders again, he believed for the hundredth time, and crossed the Hudson on 13 September. At Freeman’s Farm on the 19th three British regiments held for some four hours until Riedesel’s Germans came up on the flank.",
        evidence: "fact",
        studies: ["saratoga"],
        refs: [{ source: 3 }, { source: 4 }, { source: 2 }, { source: 0 }],
      },
      {
        title: "Bemis Heights and the convention",
        text: "On 7 October a reconnaissance of 1,500 picked men was broken; Fraser was mortally wounded, Breymann killed and Arnold wounded at the redoubt, and the army fell back to Saratoga. Riedesel urged a night retreat leaving the baggage, but it was postponed, and on 13 October a council agreed that its 3,500 fighting men could still make an honourable agreement. Burgoyne surrendered to Gates on 17 October; the convention promised the troops passage home if they did not serve again in America, terms the handbook says were never kept. Vergennes decided for an alliance when the news reached him in December, and the treaties were signed on 6 February 1778.",
        evidence: "fact",
        studies: ["saratoga"],
        refs: [{ source: 2 }, { source: 4 }, { source: 1 }],
      },
      {
        title: "Who was to blame",
        text: "Before the Commons in 1779 Burgoyne argued that his orders to force a junction were absolute, that nothing from Howe removed his expectation of support, and that Bennington failed through delay and surprise; he blamed the Indians, the Loyalists and Congress for breaking the convention, and put Gates’s army at 16,000. Riedesel’s journals, published with a biography written in his favour, show a general who would not be dissuaded and who let every chance of retreat pass. The Battlefield Trust points to the confusion over Howe’s role; the handbook notes that Germain’s order to Howe was apparently never sent. Even the surrender is counted at 5,000 by the Trust and about 5,800 by the handbook.",
        evidence: "uncertainty",
        studies: [],
        refs: [{ source: 3 }, { source: 4 }, { source: 0 }, { source: 2 }],
      },
    ],
    sources: [
      saratogaAbt,
      frenchAlliance,
      saratogaHandbook,
      burgoyneState,
      riedeselMemoirs,
    ],
  },
  "danubian-campaign-of-1789": {
    summary:
      "The Austro-Russian campaign of 1789 against the Ottomans on the Danube, marked by the victories of Focșani and the Rymnik.",
    narrative: [
      {
        title: "Coburg and Suvorov",
        text: "Friedrich Josias of Coburg took the fortress of Chotin in 1788 and in 1789 fought in close cooperation with the Russians under Suvorov. Petrushevsky describes Potemkin’s main army moving slowly while an Ottoman corps advanced on Focșani to crush the Austrians first. Coburg appealed to Suvorov, who marched some fifty versts in twenty-eight hours, avoided a conference he thought would waste the time in argument, and proposed an attack at dawn. The allies won at Focșani after ten hours’ fighting.",
        evidence: "fact",
        studies: ["rymnik"],
        refs: [{ source: 0 }, { source: 2 }],
      },
      {
        title: "The Rymnik",
        text: "In September the grand vizier crossed the Danube at Brăila and moved against Coburg, who appealed again. Suvorov marched through mud and rain, his bridge over the Seret rebuilt overnight. When the commanders met, Coburg objected that the Turks were nearly four times their number; Petrushevsky has Suvorov answer that they were not so many as to hide the sun, and threaten to attack alone. On 22 September the allies took the Turkish camp at Tyrgo-Kukuli, beat off the cavalry at Bokza and carried the unfinished entrenchment at Kryngu-Meilor, Suvorov’s horsemen leaping its ditches. The Ottoman army broke at the crossing of the Rymnik and on the Boza.",
        evidence: "fact",
        studies: ["rymnik"],
        refs: [{ source: 2 }, { source: 1 }],
      },
      {
        title: "After the victory",
        text: "Petrushevsky counts up to 15,000 Turkish dead, 80 guns and 100 banners taken, for an allied loss of about 600 that he himself doubts. Suvorov’s plan to carry the war across the Danube found no support from Potemkin. Coburg entered Bucharest in November and was made field marshal; Catherine made Suvorov Count Rymniksky and Joseph II a count of the Holy Roman Empire. The Ottoman encyclopedia records the surrender of Ismail on 11 October and Bender on 14 November, a crisis that brought a new grand vizier in December.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 2 }, { source: 0 }, { source: 1 }],
      },
      {
        title: "Whose victory",
        text: "The German biographies credit Coburg with beating a nearly fivefold superior force at Martinești, as they call the Rymnik, or a fourfold one in the older article, though Suvorov fought beside him. Petrushevsky gives the allies about 7,000 Russians and 18,000 Austrians against estimates of 90,000 to 145,000 Turks, calls Coburg slow and of small ability, and quotes Joseph II thanking Suvorov’s swift junction for the victory. The sources also differ by the calendar: Petrushevsky dates the battle 11 September in the Russian style, the others 22 September.",
        evidence: "uncertainty",
        studies: ["rymnik"],
        refs: [{ source: 0 }, { source: 2 }],
      },
    ],
    sources: [coburg, yusufPasa, petrushevsky],
  },
  "western-campaign-of-1862": {
    summary:
      "The Union advance up the Tennessee and Cumberland rivers in February 1862 and the battle of Shiloh in April, which broke the Confederate line in the West.",
    narrative: [
      {
        title: "The river forts",
        text: "The 1911 Britannica describes Forts Henry and Donelson as guarding the left of Albert Sidney Johnston’s line across Kentucky and Tennessee. Grant writes that Halleck at first cut his proposal short as if it were preposterous, and that only after he and Foote telegraphed again did the expedition start on 2 February. Fort Henry fell to Foote’s gunboats on the 6th, most of its garrison slipping away to Donelson. There the gunboats were driven off, and on the 15th the garrison tried to cut its way out; Floyd and Pillow escaped by night, and Buckner was told that no terms except an unconditional and immediate surrender could be accepted.",
        evidence: "fact",
        studies: ["fort-donelson"],
        refs: [{ source: 0 }, { source: 2 }, { source: 3 }],
      },
      {
        title: "Nashville to Pittsburg Landing",
        text: "Johnston’s whole line was thrust back to Corinth, and McDonough notes that Nashville became the first Confederate state capital to fall. Grant thought the way open for a single commander to march on Chattanooga, Corinth, Memphis and Vicksburg; instead Halleck, on reports sent to Washington, had him relieved of his command for some days in March, then sent him up the Tennessee towards Corinth, the junction of two railroads, with Buell’s army to join him.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 0 }, { source: 1 }, { source: 2 }],
      },
      {
        title: "Shiloh and Corinth",
        text: "Johnston attacked Grant’s camps at Pittsburg Landing on 6 April before Buell arrived. He was wounded in the afternoon and bled to death; the Hornets’ Nest held until Prentiss surrendered. On the 7th, with Buell and Lew Wallace up, the Union armies drove the Confederates back to Corinth, which Beauregard evacuated after a month’s siege. McDonough counts casualties approaching 24,000, the bloodiest battle of the war to that time. The naval victory at Memphis in June cleared the Mississippi as far as Vicksburg, and Grant wrote that after Shiloh he gave up all idea of saving the Union except by complete conquest.",
        evidence: "fact",
        studies: ["shiloh"],
        refs: [{ source: 1 }, { source: 0 }, { source: 2 }],
      },
      {
        title: "Counting and blaming",
        text: "McDonough judges that Shiloh turned back a major Southern counter-offensive and doomed the western Confederacy, and Cooling that the road to Appomattox began for Grant at Donelson. Their numbers differ: the 1911 article has 15,000 surrendering at Donelson, Grant estimates the garrison at 21,000 and cites 14,623 rations issued for prisoners, and Cooling gives Johnston about 15,000 there. The 1911 article says Johnston completely surprised Grant’s camps at Shiloh; Grant denies it, calls Johnston over-estimated and vacillating, and rejects Beauregard’s casualty return as incorrect. His memoirs were written two decades later.",
        evidence: "uncertainty",
        studies: [],
        refs: [{ source: 1 }, { source: 3 }, { source: 0 }, { source: 2 }],
      },
    ],
    sources: [
      civilWar1911,
      shilohTennessee,
      grantMemoirs("vol. 1, chapters XXI–XXV"),
      fortDonelsonTennessee,
    ],
  },
  "chancellorsville-campaign": {
    summary:
      "Hooker’s attempt in the spring of 1863 to turn Lee’s position on the Rappahannock, defeated at Chancellorsville in early May.",
    narrative: [
      {
        title: "Two armies on the Rappahannock",
        text: "Hooker reorganized the Army of the Potomac over the winter, abolishing the cumbrous grand divisions. The 1911 Britannica gives him 12,000 cavalry, 400 guns and 120,000 infantry and artillery; Henderson more than 130,000. Lee had sent Longstreet with two divisions south of the James, where Longstreet writes he was gathering supplies around Suffolk; Henderson calls the detachment an unpardonable blunder, and Longstreet thought Lee should have held his lines until the divisions returned.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 4 }, { source: 2 }, { source: 0 }, { source: 3 }],
      },
      {
        title: "Turning the Rappahannock line",
        text: "While Sedgwick’s corps demonstrated at Fredericksburg, Hooker led the rest of the army across the Rappahannock and the Rapidan and on 30 April reached Chancellorsville, in the Wilderness. On 1 May he advanced and then fell back; the 1911 Britannica says he checked his troops at the decisive moment, and Henderson that his resolution failed him. Lee left Early to watch Sedgwick and that night planned with Jackson to turn the Union right, which Fitzhugh Lee’s cavalry had found in the air. On 2 May Jackson marched round it and in the evening routed Howard’s XI Corps.",
        evidence: "fact",
        studies: ["chancellorsville"],
        refs: [{ source: 0 }, { source: 4 }, { source: 2 }],
      },
      {
        title: "The cost of the victory",
        text: "Jackson, riding forward in the dark, was wounded by his own men; Stuart took his corps and on 3 May seized Hazel Grove, and Hooker was disabled. Sedgwick carried Marye’s Heights but was stopped at Salem Church and driven back over the river, Hooker sending him no help, and on 6 May the whole army recrossed to Falmouth. Henderson counts 17,287 Federal and about 12,277 Confederate losses. Jackson died on 10 May; Piston writes that his death left a vacancy at corps level that was never filled, and that Chancellorsville was the last decisive victory of the Army of Northern Virginia.",
        evidence: "fact",
        studies: ["chancellorsville"],
        refs: [{ source: 2 }, { source: 4 }, { source: 1 }],
      },
      {
        title: "Whose plan, and what it gained",
        text: "Piston writes that the plan of the flank march was Lee’s and the execution Jackson’s. Henderson credits Fitzhugh Lee’s discovery and quotes Jackson saying most men would think he had planned it all from the first, but it was not so. Henderson calls the battle the tactical masterpiece of the century, yet one that bore no abiding fruits; Longstreet allows that it is usually accepted as Lee’s most brilliant achievement but judges it crippling to future progress. The strength of Lee’s army is given as 62,000 by Henderson and 45,000 effectives by the 1911 article.",
        evidence: "uncertainty",
        studies: ["chancellorsville"],
        refs: [{ source: 1 }, { source: 2 }, { source: 3 }, { source: 0 }],
      },
    ],
    sources: [
      wilderness1911,
      jacksonVirginia,
      hendersonJackson2,
      longstreetMemoirs,
      hooker1911,
    ],
  },
  "vicksburg-campaign": {
    summary:
      "Grant’s campaign of 1863 against Vicksburg, the Confederate stronghold on the Mississippi, which ended in surrender on 4 July.",
    narrative: [
      {
        title: "The river fortress",
        text: "Vicksburg first came under Union naval attack in early 1862. Ballard writes that Lincoln saw it as the key to the Mississippi and Davis as a symbol and the guard of the railroad to Jackson. Grant’s overland advance that December ended when Van Dorn destroyed his depot at Holly Springs and Sherman was beaten at Chickasaw Bayou. Through the winter Grant tried a canal, Lake Providence, the Yazoo Pass and Steele’s Bayou; he counted the last the fourth failure, and wrote that nothing was left but to go forward to a decisive victory.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 1 }, { source: 2 }],
      },
      {
        title: "Below the city",
        text: "Porter’s fleet ran the batteries on the night of 16 April, and on 30 April Grant crossed at Bruinsburg. Learning that Banks could not join him for ten days, he decided to cut loose from his base and moved northeast, winning at Port Gibson and Raymond and taking Jackson on 14 May. Wynne calls Champion Hill on 16 May the decisive battle of the campaign: 29,000 Federals against 23,000, the hill changing hands three times, 3,840 Confederate casualties against 2,441, and Loring’s division cut off. Davis judged Pemberton’s reversal of his column to meet Johnston a misfortune.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 2 }, { source: 4 }, { source: 3 }],
      },
      {
        title: "Siege and surrender",
        text: "Pemberton had over a year to prepare a ring of earthworks with more than 170 guns. Grant’s assaults of 19 and 22 May failed, and on the 23rd he turned to siege operations; Johnston’s army of relief did not move until too late. On 4 July Pemberton surrendered 31,600 men and 172 cannon. Grant paroled them rather than ship them north, hoping many would go home. Port Hudson then had no choice but to surrender, large operations in Mississippi ceased, and Ballard writes that after Vicksburg many Mississippians realized the war was lost.",
        evidence: "fact",
        studies: ["vicksburg"],
        refs: [{ source: 0 }, { source: 1 }, { source: 2 }],
      },
      {
        title: "Two presidents, two generals",
        text: "Ballard notes that historians have debated Vicksburg’s military significance, but that Davis and Lincoln both decided the town was important and the two sides fought furiously over it. Davis blames the confused correspondence between Johnston and Pemberton, and records Johnston’s advice to give the city up, which Pemberton’s council judged impossible. Grant writes that the assault of 19 May secured more advanced positions; the Park Service calls it a repulse costing 1,000 men. Grant also rejects Pemberton’s explanation of why he chose the Fourth of July, and credits the campaign’s course to circumstances, even to Providence.",
        evidence: "uncertainty",
        studies: ["vicksburg"],
        refs: [{ source: 1 }, { source: 3 }, { source: 2 }, { source: 0 }],
      },
    ],
    sources: [
      vicksburgNps,
      mississippiCivilWar,
      grantMemoirs("vol. 1, chapters XXX–XXXIX"),
      davisRiseFall,
      championHill,
    ],
  },
  "gettysburg-campaign": {
    summary:
      "Lee’s invasion of the North in June 1863 and his defeat at Gettysburg on 1–3 July.",
    narrative: [
      {
        title: "Into Pennsylvania",
        text: "After Chancellorsville Lee decided to invade the North, to revive Confederate morale and relieve pressure on Vicksburg; his own report speaks of drawing Hooker from Fredericksburg and carrying the war beyond the Potomac. Winchester yielded 4,000 prisoners, and Ewell advanced through Chambersburg toward Carlisle, and Early reached York. Stuart, riding round the Union army, was out of touch, and Lee wrote that his movements were much embarrassed by the absence of the cavalry. Hooker asked to be relieved, and on 28 June Meade received a command he called totally unexpected; that night Lee decided to concentrate.",
        evidence: "fact",
        studies: ["gettysburg"],
        refs: [{ source: 0 }, { source: 1 }, { source: 2 }, { source: 3 }],
      },
      {
        title: "Three days",
        text: "On 1 July Buford’s cavalry held McPherson Ridge until Reynolds came up and was killed; by evening some 6,000 of the 18,000 Union troops engaged had reached the hills south of the town. Lee reported that he had not meant to fight a general battle so far from his base, but having come unexpectedly on the whole Federal army could not easily withdraw through the mountains with his trains. On the 2nd he attacked despite Longstreet’s advice, and Little Round Top, left empty by Sickles’s advance, was held just in time. On the 3rd the charge of some 12,000 men cost Lee over 5,000 in an hour.",
        evidence: "fact",
        studies: ["gettysburg"],
        refs: [{ source: 2 }, { source: 1 }, { source: 0 }],
      },
      {
        title: "Retreat and pursuit",
        text: "On 4 July Lee began his retreat, his train of wounded seventeen miles long, leaving over 51,000 dead, wounded or missing on both sides. Storms had made the Potomac unfordable, and on 8 July he wrote to Davis that the army’s confidence was unimpaired. Meade found him entrenched at Williamsport, his corps commanders voted against an attack, and Lee crossed on the night of 13 July. Lincoln was deeply mortified by the escape; Meade asked to be relieved and was refused.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 2 }, { source: 0 }, { source: 4 }, { source: 3 }],
      },
      {
        title: "Two commanders’ accounts",
        text: "Lee’s report of January 1864 is the commander’s explanation of a defeat: it calls the battle in a measure unavoidable and attributes the failure of the last day to exhausted ammunition, though on the field he had told Wilcox that all this was his fault. Meade wrote to his wife of a decided victory, though he had not annihilated the Confederate army, and told Halleck he would not make a blind attack at Williamsport. The Park Service’s overview, by contrast, is built around the battlefield and the town left in shambles.",
        evidence: "uncertainty",
        studies: [],
        refs: [{ source: 1 }, { source: 2 }, { source: 3 }, { source: 0 }],
      },
    ],
    sources: [
      gettysburgNps,
      leeReport,
      gettysburgHandbook,
      meadeLetters,
      leeToDavis,
    ],
  },
  "overland-campaign": {
    summary:
      "Grant’s campaign of May and June 1864 against Lee, from the Rapidan to the James, fought through the Wilderness, Spotsylvania, the North Anna and Cold Harbor.",
    narrative: [
      {
        title: "Grant with the Army of the Potomac",
        text: "Meade offered to step aside when Grant came east; Rafuse writes that the offer was declined, and that Grant ended up making all the important decisions on the army’s movements, leaving their execution largely to Meade. Mertz gives the Union 118,000 men against Lee’s 65,000; the 1911 Britannica, 98,000 in the Army of the Potomac and 22,000 in the IX Corps against rather less than 70,000. The army crossed the Rapidan on the night of 3–4 May, which Grant thought undoubtedly a surprise to Lee.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 6 }, { source: 4 }, { source: 0 }, { source: 3 }],
      },
      {
        title: "The Wilderness and Spotsylvania",
        text: "In the Wilderness on 5 and 6 May Longstreet was wounded by his own men and brush fires burned wounded soldiers alive; Mertz counts 17,666 Union and 11,125 Confederate casualties, and argues that Grant’s refusal to turn back made a tactical defeat a strategic victory. Pryor writes that Lee had not expected the Union army to push on, and Grant that Lee beat him to Spotsylvania by accident. There Upton broke the Confederate line on 10 May but was not supported; on the 11th Grant wrote that he would fight it out on this line if it took all summer, and on the 12th Hancock’s corps stormed the salient, the fighting at the Bloody Angle lasting until three the next morning.",
        evidence: "fact",
        studies: ["wilderness", "spotsylvania"],
        refs: [{ source: 4 }, { source: 1 }, { source: 3 }, { source: 5 }],
      },
      {
        title: "Cold Harbor and the James",
        text: "Grant kept edging south. At the North Anna Lee’s position split the Union army, and Grant thought Lee never again had such a chance to deal a heavy blow; Grant turned him again by Hanover Town. On 3 June the Union army attacked Lee’s fortifications at Cold Harbor and failed, and Grant wrote that he always regretted that the last assault was ever made. Greene writes that Lee’s army still blocked the way to Richmond; Grant’s engineers then laid a 2,000-foot pontoon bridge, and the army crossed the James towards Petersburg, the logistical key to Richmond, leaving Lee uncertain where it had gone.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 3 }, { source: 2 }],
      },
      {
        title: "A campaign without pause",
        text: "Greene describes the Overland Campaign as unprecedented and continuous combat. Pryor’s view is that Lee, sometimes acting more like a brigade commander than the general in charge, frustrated Grant’s army for so long by that personal leadership, at a cost of some 35,000 casualties to his own; critics have questioned his waste of lives. The counts differ: the 1911 Britannica puts the losses to the end of Spotsylvania at 35,000 of 120,000 Federals and 26,000 of 70,000 Confederates, and the prisoners of 12 May are some 4,000 in Grant and nearly 3,000 in Mertz. Grant’s memoirs give no campaign totals.",
        evidence: "uncertainty",
        studies: [],
        refs: [
          { source: 2 },
          { source: 1 },
          { source: 0 },
          { source: 3 },
          { source: 5 },
        ],
      },
    ],
    sources: [
      wilderness1911,
      leeVirginia,
      petersburgVirginia,
      grantMemoirs("vol. 2, chapters L–LVI"),
      wildernessMertz,
      spotsylvaniaMertz,
      meadeRafuse,
    ],
  },
  "atlanta-campaign": {
    summary:
      "Sherman’s advance on Atlanta from May to September 1864, against Johnston and then Hood, which helped secure Lincoln’s re-election.",
    narrative: [
      {
        title: "Dalton",
        text: "Sherman gathered 110,000 men in three armies around Chattanooga. Johnston took strong positions around Dalton with 53,800 officers and men, soon reinforced by 15,000, and waited to be attacked. Before the campaign he had written that an army taking the offensive should be the stronger, while Hood, then one of his corps commanders, wrote to Davis that he was eager to take the initiative.",
        evidence: "fact",
        studies: ["atlanta-campaign"],
        refs: [{ source: 0 }, { source: 2 }, { source: 3 }],
      },
      {
        title: "Manoeuvre and assault",
        text: "Sherman sent McPherson’s army round Johnston’s left against the Western & Atlantic Railroad. On 9 May McPherson passed through Snake Creek Gap, undefended, but found Resaca too strong to surprise, and Johnston retreated from Rocky Face Ridge on 12 May. The same turning movement pushed him back again and again until, at Kennesaw, Sherman judged he could stretch his lines no further and attacked fortified works on 27 June. By half past eleven the assault had failed; Sherman counts about 2,500 killed and wounded against the 808 Johnston admitted, and turned again to the flank.",
        evidence: "fact",
        studies: ["atlanta-campaign"],
        refs: [{ source: 0 }, { source: 1 }],
      },
      {
        title: "Hood and the fall of Atlanta",
        text: "Johnston was relieved on 17 July. He writes that he had meant to strike the Federals as they crossed Peach Tree Creek, or else to hold Atlanta with state troops and march out with his three corps against one flank. Sherman learned that Hood was bold even to rashness and took the change to mean fight. Hood attacked at Peach Tree Creek on 20 July, hours later than he had ordered, and blamed Hardee. When Atlanta fell, Sherman writes, Lincoln told him the news came when Grant seemed checkmated before Richmond, and the Battlefield Trust that it all but assured Lincoln’s re-election.",
        evidence: "fact",
        studies: ["atlanta-campaign"],
        refs: [{ source: 2 }, { source: 1 }, { source: 3 }, { source: 0 }],
      },
      {
        title: "Johnston or Hood",
        text: "Battle casualties for the four months came to about 34,500 for the North and 35,000 for the South. Hood calls Johnston’s retreats a ruinous policy that left the army downcast and a third weaker, and says the gaps at Dalton should have been fortified. Johnston answers that Hood misstated the army’s strength and losses, and that his own plan could have held Atlanta. Sherman thought Johnston overstated the Union losses at Kennesaw. All three wrote after the war in their own defence, and the Battlefield Trust does not settle which approach served the South better.",
        evidence: "uncertainty",
        studies: [],
        refs: [{ source: 0 }, { source: 3 }, { source: 2 }, { source: 1 }],
      },
    ],
    sources: [atlantaAbt, shermanMemoirs, johnstonNarrative, hoodAdvance],
  },
  "petersburg-campaign": {
    summary:
      "The siege of Petersburg and Richmond from June 1864 to April 1865, which ended with Lee’s evacuation of both cities and his surrender at Appomattox.",
    narrative: [
      {
        title: "The missed chance",
        text: "The 1911 Britannica describes Richmond and Petersburg as the salients of a vast fortress fed by canal and railroads. On 15 June 1864 Smith’s corps took five redans east of Petersburg after a long delay, and Grant wrote that the city itself could then have been carried without much loss. Beauregard held on with few men and fell back to a new line; the 1911 article counts 10,000 Union casualties in the assaults of 15–18 June for half a mile of ground. Grant then gave the Army of the Potomac the investment of the city: thus began the siege.",
        evidence: "fact",
        studies: ["petersburg"],
        refs: [{ source: 0 }, { source: 2 }],
      },
      {
        title: "The siege",
        text: "Grant extended his lines west to cut the railroads one after another, while Lee answered each thrust with a counter-attack. Greene counts eight distinct offensives; the Weldon Railroad was taken in August and never lost, and the lines grew to thirty-seven miles, in places less than four hundred yards apart. Greene calls it the peak of field fortification in the war. The mine exploded under the Confederate works on 30 July ended in the Crater, which Grant called a stupendous failure costing some 4,000 men through the inefficiency of the corps and division commanders. Pryor writes that Lee’s army held on in miserable trenches for nearly nine months, unable to get the supplies it needed.",
        evidence: "fact",
        studies: ["petersburg"],
        refs: [{ source: 0 }, { source: 1 }, { source: 2 }, { source: 3 }],
      },
      {
        title: "The end of the siege",
        text: "Gordon’s attack on Fort Stedman on 25 March 1865 failed, and Pryor judges that Lee’s defeat was then only a matter of time. After Sheridan’s victory at Five Forks on 1 April, where Grant counts some 6,000 prisoners and Sheridan relieved Warren, the Union army broke Lee’s lines on the 2nd, and Lee told Davis that Petersburg and Richmond must be abandoned. Greene writes that the surrender at Appomattox on 9 April hastened the surrender of the other Confederate forces, making the Petersburg Campaign the proximate cause of the end of the war.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 3 }, { source: 2 }, { source: 1 }],
      },
      {
        title: "Counting the siege",
        text: "Greene estimates about 70,000 casualties for the 292 days, some 42,000 Union and 28,000 Confederate. The 1911 article measures the lines at forty miles, Greene at thirty-seven. Greene quotes Grant calling the Crater the saddest affair he witnessed in the war, while the memoirs’ own verdict is a stupendous failure; and Grant’s 6,000 prisoners at Five Forks compare with 100 taken in the position itself in the 1911 account. Grant wrote twenty years later, laying the missed chances of June on Smith and Hancock’s orders and the Crater on Burnside and Ledlie.",
        evidence: "uncertainty",
        studies: ["petersburg"],
        refs: [{ source: 1 }, { source: 0 }, { source: 2 }],
      },
    ],
    sources: [
      petersburg1911,
      petersburgVirginia,
      grantMemoirs("vol. 2, chapters LVI–LXIV"),
      leeVirginia,
    ],
  },
  "campaign-of-1870": {
    summary:
      "The German campaign against the French Army of Châlons in 1870, ending in the surrender of Napoleon III at Sedan.",
    narrative: [
      {
        title: "The march to relieve Metz",
        text: "After Mars-la-Tour and Gravelotte shut Bazaine in Metz, MacMahon’s was the only French army left in the field. Moltke writes that he first resolved to fall back on Paris, but the Paris press and the war minister warned that abandoning Bazaine would bring revolution, and the Council of Ministers ordered him to relieve Metz. With the ailing emperor beside him, he marched north toward the Belgian border. German cavalry found Châlons deserted, and the king approved the wheel to the right. After clashes at Nouart, Beaumont and Bazeilles he retired to Sedan, a small fortress that could not feed his army.",
        evidence: "fact",
        studies: ["sedan"],
        refs: [{ source: 0 }, { source: 2 }],
      },
      {
        title: "Three commanders in a day",
        text: "MacMahon was wounded early on 1 September. Ducrot, named over two senior corps commanders, ordered the army to gather on the plateau of Illy and retreat toward Mézières, where Vinoy’s corps and the road to Paris lay. Wimpffen then produced a letter from the war minister giving him the command, countermanded the retreat and tried to break out toward Carignan. Moltke writes that the Mézières road was already cut and the ring around Sedan nearly closed; by afternoon twenty-one German batteries lined the heights, and the French cavalry’s charges could not change the day.",
        evidence: "fact",
        studies: ["sedan"],
        refs: [{ source: 2 }, { source: 4 }, { source: 3 }, { source: 1 }],
      },
      {
        title: "Capitulation",
        text: "Napoleon III, declining Wimpffen’s last breakout, had a white flag raised and sent his sword to King William. After talks at Donchery through the night, the capitulation was signed on 2 September. Moltke counts 21,000 prisoners taken in the battle and 83,000 by the capitulation, with 419 field guns, for a German loss of 460 officers and 8,500 men, and writes that with the army fell the Empire. The Republic was proclaimed in Paris on 4 September.",
        evidence: "fact",
        studies: ["sedan"],
        refs: [{ source: 2 }, { source: 1 }],
      },
      {
        title: "Blame",
        text: "Wimpffen’s book of 1871 blames Ducrot for giving up the Givonne heights and the emperor for raising the white flag without his consent, conceding only that he should have claimed the command at once; Ducrot’s reply answers each charge and asks why Wimpffen did not produce his letter sooner. Moltke thinks Ducrot was perhaps relieved to hand over and that Wimpffen bore no responsibility for the straits he inherited. The accounts disagree even on the flag: Britannica has it raised the next morning, Moltke and the Fondation Napoléon that afternoon.",
        evidence: "uncertainty",
        studies: ["sedan"],
        refs: [
          { source: 3 },
          { source: 4 },
          { source: 2 },
          { source: 0 },
          { source: 1 },
        ],
      },
    ],
    sources: [sedanBr, sedanNapoleon, moltke1870, wimpffenSedan, ducrotSedan],
  },
  "adwa-campaign": {
    summary:
      "The Italian attempt to impose a protectorate on Ethiopia, ended by Menelik II’s victory at Adwa on 1 March 1896.",
    narrative: [
      {
        title: "From Wichale to Mekele",
        text: "Article XVII of the Treaty of Wichale of 1889 was read by Menelik as allowing Ethiopia to use the Italian government in foreign affairs and by Crispi as requiring it, which implied a protectorate. Menelik repudiated it in 1893. After victories at Coatit and Senafè in January 1895, Baratieri crossed the frontier and occupied Adigrat, Mekele, Adwa and Axum. The Dizionario Biografico records that in December Toselli’s 2,000 men were overwhelmed at Amba Alagi after seven hours, and the fort at Mekele was besieged until its garrison was allowed to leave in January.",
        evidence: "fact",
        studies: ["adwa"],
        refs: [{ source: 0 }, { source: 1 }, { source: 2 }],
      },
      {
        title: "The decision to attack",
        text: "Menelik’s army of more than 100,000, well armed, spread false reports of its size; both armies were short of food. Crispi’s telegram complaining of “military phthisis” pressed Baratieri to act, and at the commanders’ meeting, the Dizionario says, Arimondi’s reckless argument for attack prevailed over Baratieri’s judgement. The order issued on 29 February did not say what to do once the first objectives were reached or in a retreat. Wylde gives the Italian force from the official return as 14,519 rifles and 56 guns in four brigades.",
        evidence: "fact",
        studies: ["adwa"],
        refs: [{ source: 0 }, { source: 1 }, { source: 2 }],
      },
      {
        title: "1 March",
        text: "The columns fought almost in isolation. Wylde, who rode over the field eight times, has the attack on Albertone’s brigade begin at six in the morning and end with its surrender about eleven, its ammunition spent; Arimondi fell at the head of his troops and Dabormida was killed in the retreat, which became confused and tragic. About 4,000 prisoners were taken, and the askaris among them were sentenced to lose a hand and a foot. Hunger kept Menelik from following up. Italy was forced to recognize Ethiopia’s independence, Crispi fell, and Ethiopians still celebrate the victory every March.",
        evidence: "fact",
        studies: ["adwa"],
        refs: [{ source: 2 }, { source: 1 }, { source: 4 }, { source: 3 }],
      },
      {
        title: "The cost and the blame",
        text: "Britannica estimates more than 6,000 killed on the Italian side, slightly over half of them Italians, and 3,000 to 4,000 prisoners, with more than 5,000 Ethiopians killed and 8,000 wounded; the EBSCO summary gives about 7,000 Italian-side dead, and the Dizionario 9,000 dead and prisoners against 15,000 Ethiopian losses. The Dizionario places responsibility on Arimondi’s argument and the lack of coordination; Wylde blames Baratieri, who like a gamester threw for a big coup and lost, and thought the truth did not come out at the court-martial that acquitted him. The sources even date Crispi’s telegram differently, 25 and 28 February.",
        evidence: "uncertainty",
        studies: ["adwa"],
        refs: [{ source: 0 }, { source: 4 }, { source: 1 }, { source: 2 }],
      },
    ],
    sources: [adwaBr, baratieri, wyldeAbyssinia, adwaLoc, adowaEbsco],
  },
  "east-african-campaign": {
    summary:
      "The British campaign of 1940–1941 against Italian East Africa, opened on the Sudan frontier by the attack on Gallabat in November 1940.",
    narrative: [
      {
        title: "The Sudan frontier",
        text: "Italy took the Sudanese frontier posts of Kassala, Gallabat and Kurmuk in July 1940, a month after entering the war; the Indian official history sets over 100,000 Italian troops in East Africa against about 9,000 British in the Sudan. Wavell ordered step-by-step action rather than a general offensive. In his despatch he writes that the ruling idea in his mind was to foster the Patriot movement in Abyssinia: attacks on Kassala and Kismayu were to secure the flanks, and he did not then intend a large-scale invasion. He appointed Wingate to the Patriot effort.",
        evidence: "fact",
        studies: ["gallabat"],
        refs: [{ source: 0 }, { source: 1 }, { source: 2 }],
      },
      {
        title: "Gallabat",
        text: "On 6 November 1940 Slim’s 10th Indian Infantry Brigade attacked Gallabat to open an entry into Ethiopia for the revolt, and the fort was overrun early that morning. But the tanks broke down, and the Italian air force gained complete command of the sky over the battlefield; after repeated heavy raids Slim withdrew. The Indian history names those two causes of failure and draws the lesson that forward troops need protection against air attack, and Playfair writes that the operation failed of its object.",
        evidence: "fact",
        studies: ["gallabat"],
        refs: [{ source: 1 }, { source: 0 }],
      },
      {
        title: "From Kassala to Amba Alagi",
        text: "The Italians abandoned Kassala in January 1941 before they could be attacked, and Platt pursued them to Keren, where the long fight ended with its capture on 27 March; Massawa fell on 8 April. From Kenya, Wavell writes, Cunningham’s forces took over 50,000 prisoners and some 360,000 square miles in two months at a cost of about 500 casualties, entering Addis Ababa on 6 April. The Emperor entered his capital on 5 May, and the Duke of Aosta surrendered at Amba Alagi in May. The Italians had withdrawn from Gallabat at the end of January.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 0 }, { source: 2 }, { source: 3 }],
      },
      {
        title: "An improvisation",
        text: "Wavell called the converging result an improvisation after the British fashion of war rather than a set piece in the German manner, not foreseen in his original plan; Playfair writes that the campaign grew from the progress of events. The Ministry of Information’s official story of 1942 is triumphant wartime publicity, calling the advance a well-organised miracle. The sources differ in detail: the Italians left Kassala on 17 or 18 January, Aosta surrendered on 16 or 18 May, and the British losses at Gallabat are given as 42 killed and 125 wounded by Playfair and 33 and 154 by the Indian history.",
        evidence: "uncertainty",
        studies: ["gallabat"],
        refs: [{ source: 2 }, { source: 0 }, { source: 3 }, { source: 1 }],
      },
    ],
    sources: [
      playfairEastAfrica,
      eastAfricaIndian,
      wavellDespatch,
      abyssinianCampaigns,
    ],
  },
  "baltic-fleet-voyage": {
    summary:
      "The voyage of Russia’s Baltic Fleet around the world in 1904–1905 and its destruction at Tsushima.",
    narrative: [
      {
        title: "Seven months at sea",
        text: "Russia sent the Baltic Fleet under Rozhestvensky to join the Pacific Squadron. It sailed from Liepāja on 15 October 1904; off the Dogger Bank it fired on British trawlers in the belief that they were Japanese torpedo boats, and only a prompt apology avoided war. At Nossi-Bé Rozhestvensky learned that Port Arthur had fallen and proposed turning back, but he went on, joined by Nebogatov’s reinforcements at Cam Ranh Bay, and made for Vladivostok through the Tsushima Strait. Semenoff, who sailed in the flagship, calls the voyage a long indictment of the boilers and machinery, and the squadron a chance concourse of vessels rather than a fleet.",
        evidence: "fact",
        studies: ["tsushima"],
        refs: [{ source: 0 }, { source: 4 }, { source: 2 }],
      },
      {
        title: "Watched across the world",
        text: "Japanese diplomatic archives show legations from Stockholm to Manila tracking the fleet through informants, foreign newspapers and telegraph companies; early reports were often wrong, but they followed it to its last anchorage in Indochina, which it left on 14 May. Lloyd describes Tōgō waiting in the Korea Strait behind a cordon of scouts, uncertain whether the Russians would come by Tsushima or by the northern straits; fog nearly let them through unseen.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 1 }, { source: 3 }],
      },
      {
        title: "Tsushima",
        text: "On 27 May Tōgō signalled that the rise or fall of the Empire depended on the battle. The 1911 Britannica describes him concentrating his fire first on the Oslyabya and then on each Russian ship in turn. Aboard the Suvorov, Semenoff saw Japanese shells burst on touching anything and set the ship ablaze; Rozhestvensky, badly wounded, was carried to a destroyer and the command passed to Nebogatov. Night torpedo attacks followed, and on the 28th Nebogatov surrendered his remaining battleships.",
        evidence: "fact",
        studies: ["tsushima"],
        refs: [{ source: 3 }, { source: 4 }, { source: 2 }],
      },
      {
        title: "Counting the disaster",
        text: "Britannica reports two-thirds of the Russian fleet sunk, six ships captured, four reaching Vladivostok and six taking refuge in neutral ports; Lloyd has only the cruiser Almaz and one destroyer reach Vladivostok, the Japanese archives two destroyers. Lloyd counts 113 Japanese killed and 424 wounded and estimates that some 14,000 of about 18,000 Russians went down with their ships. Britannica dates the battle 27–29 May, the catalog 27–28 May. Semenoff wrote as a wounded survivor; Lloyd, in Tokyo in 1905, credited the victory to Japanese training and spirit.",
        evidence: "uncertainty",
        studies: [],
        refs: [{ source: 0 }, { source: 3 }, { source: 1 }, { source: 2 }],
      },
    ],
    sources: [
      tsushimaBr,
      jacarTsushima,
      semenoffTsushima,
      lloydTogo,
      russoJapanese1911,
    ],
  },
  "northwestern-campaign-of-1953-1954": {
    summary:
      "The French and Viet Minh campaign of 1953–1954 in north-western Vietnam, ended by the fall of Dien Bien Phu.",
    narrative: [
      {
        title: "Navarre’s plan",
        text: "General Navarre, appointed in May 1953 without knowledge of Indochina, was sent to find an honourable way out, bringing the Viet Minh to negotiate after weakening them. His two-year plan kept the corps on the defensive in the north for the first year; Cadeau calls it fragile, since it assumed no Viet Minh offensive towards Laos and no growth in Chinese aid. Giáp’s answer was to attack where the French were weak, at Lai Chau, in Laos and the Central Highlands. Navarre ordered the valley of Dien Bien Phu reoccupied, and Operation Castor dropped paratroops there on 20 November 1953.",
        evidence: "fact",
        studies: ["dien-bien-phu"],
        refs: [{ source: 0 }, { source: 2 }],
      },
      {
        title: "The siege",
        text: "Giáp saw in a garrison dependent on air supply the chance of a major victory, and by the end of December it was surrounded by three divisions and part of a fourth, with the heavy 351st Division and its artillery. In late January he postponed the attack: he writes that the troops lacked experience against fortified camps, so he chose to strike surely and advance cautiously, hauled the guns out again and dug them into the hillsides, while supplies came forward by truck, pack-bicycle and over three million days of civilian labour. The bombardment opened on 13 March; Béatrice and Gabrielle fell, the airstrip was lost by 26 March, and after the battle for the eastern hills and the final assault de Castries ordered the fighting to stop on 7 May.",
        evidence: "fact",
        studies: ["dien-bien-phu"],
        refs: [{ source: 0 }, { source: 2 }],
      },
      {
        title: "Washington and Geneva",
        text: "The American record shows the garrison’s chances discussed in Washington from January. On 21 March the French chief of staff put them at fifty-fifty; on 3 April Admiral Radford told congressional leaders that airpower was now too late, and they wanted no more Koreas. On 5 April the French asked for immediate American air intervention, and the next day Eisenhower called Indochina the first in a row of dominoes. The State Department records that Washington would act only within a coalition, which Britain declined. At Geneva, where French and Vietnamese representatives met the United States and China, a cease-fire and a temporary division of the country were agreed, though the United States did not sign the second agreement.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 3 }, { source: 1 }],
      },
      {
        title: "Counting and judging",
        text: "Cadeau counts a little over 10,000 French Union prisoners, 60 per cent of whom died in the camps, and sets Vietnam’s official 4,020 killed against the 22,000 dead and wounded commonly accepted by historians. Giáp gives the garrison as 16,200 and its battle as 55 days; Cadeau counts 56, and the State Department speaks of a four-month siege. Navarre argued that the battle saved Laos and tied down 33 Viet Minh battalions, a tactical defeat but a strategic victory; Cadeau finds the case arguable but calls the fall a major political and psychological defeat, and Giáp that Navarre saw only Dien Bien Phu’s strong points.",
        evidence: "uncertainty",
        studies: ["dien-bien-phu"],
        refs: [{ source: 0 }, { source: 2 }, { source: 1 }],
      },
    ],
    sources: [dbpDefense, dbpState, giapDienBienPhu, frusIndochina],
  },
  "sebastian-s-moroccan-expedition": {
    summary:
      "The Portuguese expedition of 1578 to restore a deposed Moroccan sultan, destroyed at Alcácer Quibir on 4 August.",
    narrative: [
      {
        title: "The exile’s bargain",
        text: "Muhammad al-Mutawakkil, deposed by his uncle Abd al-Malik in 1576, offered Sebastian the Moroccan coast in return for his throne. Sebastian, who had already visited Africa and dreamed of conquest there, collected about 20,000 men: raw Portuguese levies, gentleman volunteers, Germans, Italians and a Spanish contingent lent by Philip II. A large train of priests, servants and families went with them.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 1, locator: "ch. XXIV" }, { source: 3 }],
      },
      {
        title: "By sea or by land",
        text: "The army landed at Arzila in July and lost about two weeks there while Abd al-Malik gathered his forces. Larache, its first aim, could have been reached by ship. Conestaggio describes a council in which one party argued for the sea, warning that the army would have to go far inland to find a ford, and says that many saw the danger but did not dare to contradict the king. He chose the land road and marched on 29 July.",
        evidence: "fact",
        studies: [],
        refs: [
          { source: 2, locator: "book 2" },
          { source: 0, locator: "Nieto, pp. 437–505" },
        ],
      },
      {
        title: "4 August",
        text: "The Portuguese forded the Makhazin and found the Moroccan army across their way near Ksar el-Kebir. Enclosed by a crescent of cavalry, they broke the enemy’s centre and then lost their order. Abd al-Malik died of his illness during the fight and his officers hid it; Sebastian was killed among his men; Muhammad drowned in the river. Hardly anyone reached the coast.",
        evidence: "fact",
        studies: ["alcacer-quibir"],
        refs: [
          { source: 2, locator: "book 2" },
          { source: 1, locator: "ch. XXIV" },
          { source: 0, locator: "Nieto, pp. 437–505" },
        ],
      },
      {
        title: "A victory and an empty throne",
        text: "Ahmad al-Mansur used the victory to secure Fez and Marrakesh and grew rich on ransoms; ambassadors came from Christian and Ottoman rulers. In Portugal the regents at first kept the news secret. The old Cardinal Henry succeeded, and after him Philip II of Spain took the crown in 1580.",
        evidence: "fact",
        studies: [],
        refs: [
          { source: 3 },
          { source: 2, locator: "book 2" },
          { source: 1, locator: "pp. 138–143" },
        ],
      },
      {
        title: "Who was to blame",
        text: "The accounts were written by men with a case. Conestaggio blames the king’s youth and the courtiers who flattered him; Nieto admires Abd al-Malik and is hostile to his brother; al-Ifrani sees a snare laid by a wise sultan. They contradict each other on numbers, on what the exiled sultan advised and on whether Abd al-Malik was ill or poisoned. Castries notes how few witnesses wrote at all.",
        evidence: "uncertainty",
        studies: ["alcacer-quibir"],
        refs: [
          { source: 2, locator: "book 2" },
          { source: 0, locator: "critical note, pp. 395–405" },
          { source: 1, locator: "chs. XXIV–XXV" },
        ],
      },
    ],
    sources: alcacerSources,
  },
  "judar-pasha-s-expedition-to-the-niger": {
    summary:
      "The Moroccan army’s crossing of the Sahara in 1590–1591, its victory over the Songhay at Tondibi and the occupation of Gao and Timbuktu.",
    narrative: [
      {
        title: "Salt and gold",
        text: "Salt from Taghaza was the Sudan’s most precious import, Dubois writes, because the interior had none of its own. After his victory of 1578 Ahmad al-Mansur took the oases on the road south, sent envoys who studied the Songhay kingdom, and then claimed a tax on every load of salt. Askia Ishaq II answered with javelins. A runaway from Gao who called himself the Askia’s brother urged the sultan on; he was found to be an impostor when the army arrived.",
        evidence: "fact",
        studies: [],
        refs: [
          { source: 2, locator: "pp. 437–444, 452" },
          { source: 0, locator: "ch. XXI" },
          { source: 3, locator: "pp. 122–125" },
        ],
      },
      {
        title: "Across the desert",
        text: "Judar Pasha left Marrakesh on 16 October 1590 with some 3,000 soldiers and a train of thousands of camels. Castries traces the route by the Draa, the dunes of Iguidi and the salt pans of Taoudenni across the Tanezrouft, where wells lay 80 kilometres apart, and has the army reach the Niger near Kabara on 28 February 1591, after 135 days. The survivors were worn out, but no Songhay force met them there.",
        evidence: "fact",
        studies: [],
        refs: [
          { source: 2, locator: "pp. 440–450" },
          { source: 0, locator: "ch. XXI" },
        ],
      },
      {
        title: "Tondibi",
        text: "Judar passed Timbuktu by and marched on Gao. At Tondibi on 13 March the Songhay army met him, far larger but without firearms. Its cattle charge failed, its picked vanguard died where it knelt, and the rest crossed the Niger. Gao, almost empty, held rice, butter and honey but not the gold that the soldiers had been promised.",
        evidence: "fact",
        studies: ["tondibi"],
        refs: [
          { source: 2, locator: "pp. 450–452, 468–474" },
          { source: 0, locator: "ch. XXI" },
          { source: 1, locator: "ch. XXXIV" },
        ],
      },
      {
        title: "Peace refused",
        text: "Fever killed men and animals, and Judar, who thought the country poor, sent the Askia’s offer of tribute to Marrakesh and went to Timbuktu. Al-Mansur dismissed him and sent Mahmud ben Zarqun, who beat Ishaq again in October 1591. The Askia’s own army turned against him; Mahmud had his successor killed with his followers and later deported the scholars of Timbuktu.",
        evidence: "fact",
        studies: [],
        refs: [
          { source: 2, locator: "pp. 452–455" },
          { source: 3, locator: "pp. 127–129" },
          { source: 0, locator: "ch. XXI" },
        ],
      },
      {
        title: "What the conquest was worth",
        text: "The court poets of Marrakesh praised the victory of the army of day over the army of night, and al-Ifrani describes gold in such quantity that al-Mansur paid his officials in pure metal. Al-Sadi, in Timbuktu, describes ruin and insecurity. By 1613 the garrison elected its own pashas. Castries calls the attempt to tie the Sudan to Morocco a chimera. Each verdict belongs to the place where it was written, and they cannot be reconciled.",
        evidence: "uncertainty",
        studies: ["tondibi"],
        refs: [
          { source: 1, locator: "chs. XXXV–XXXVI" },
          { source: 0, locator: "ch. XXI" },
          { source: 2, locator: "p. 439" },
          { source: 3, locator: "pp. 127–131" },
        ],
      },
    ],
    sources: tondibiSources,
  },
  "kumasi-campaign-of-1874": {
    summary:
      "Wolseley’s march from the Pra to Kumasi in January and February 1874, fought at Amoaful and Ordahsu.",
    narrative: [
      {
        title: "Elmina and the invasion of 1873",
        text: "The transfer of Elmina from the Dutch to Britain in 1872 threatened the Asante kingdom’s way to the sea and reopened an older quarrel. In early 1873 Amankwatia’s army crossed the Pra and beat the coastal allies, whom the British governor at first told to defend themselves. By the end of the year disease, hunger and Wolseley’s first operations had driven it back over the river.",
        evidence: "fact",
        studies: [],
        refs: [
          { source: 1, locator: "pp. 3–5, 11–13" },
          { source: 2, locator: "pp. 290–291" },
        ],
      },
      {
        title: "To the Adanse hills",
        text: "European battalions landed at the New Year and marched up a road that engineers had cut to the Pra. Letters went back and forth: Kofi Karikari freed his European captives and asked for time, while Wolseley demanded gold and the heirs of the great chiefs as hostages. Other columns, above all Glover’s from the Volta, drew off part of the Asante army; Claridge puts the men who left to defend Dwaben at 12,000.",
        evidence: "fact",
        studies: [],
        refs: [
          { source: 2, locator: "pp. 291–293" },
          { source: 1, locator: "pp. 118–121" },
        ],
      },
      {
        title: "Amoaful",
        text: "On 31 January the column met the main Asante army in the forest south of Amoaful. The Highlanders and two light guns forced a swamp and ridge by about noon, while Asante detachments fought round the whole square and struck the road behind it until evening. Amankwatia was killed.",
        evidence: "fact",
        studies: ["amoaful"],
        refs: [
          { source: 0, locator: "pp. 157–183" },
          { source: 1, locator: "pp. 120–126" },
          { source: 3, locator: "pp. 191–206" },
        ],
      },
      {
        title: "Kumasi burned",
        text: "The army left most of its baggage and pushed on. On 4 February it fought for seven hours at Ordahsu under the eyes of the king and entered Kumasi that evening. No envoy came to make peace, heavy rain began, and on the 6th the palace was mined and the town set on fire. A week later at Fomena Asante envoys brought about 1,000 ounces of gold and took away a draft treaty.",
        evidence: "fact",
        studies: [],
        refs: [
          { source: 2, locator: "pp. 294–296" },
          { source: 0, locator: "pp. 207–209, 267–270" },
        ],
      },
      {
        title: "A short war and a long result",
        text: "British writers celebrated a quick campaign; Ramseyer and Kühne saw a judgement on the kingdom. The treaty promised 50,000 ounces of gold, which Brackenbury himself did not expect to be paid. The kingdom survived but lost control of several states, and its king was deposed the same year. Whether the war could have been avoided is a question Claridge puts to British policy over Elmina rather than to Kumasi.",
        evidence: "interpretation",
        studies: ["amoaful"],
        refs: [
          { source: 0, locator: "pp. 267–273" },
          { source: 1, locator: "pp. 3–5, 190–193" },
          { source: 2, locator: "pp. 295–297" },
        ],
      },
    ],
    sources: amoafulSources,
  },
  "first-invasion-of-zululand": {
    summary:
      "The British advance into Zululand in January 1879, broken by the destruction of the camp at Isandlwana.",
    narrative: [
      {
        title: "An ultimatum",
        text: "In December 1878 British commissioners gave Cetshwayo’s deputies thirty days to accept demands that would have ended the Zulu military system. Gibson, who knew the country, thought them very hard to meet. When it ran out, columns crossed the border on 11 January 1879 at the lower Tugela and at Rorke’s Drift, with Wood’s force further north; the plan was to converge on Ulundi.",
        evidence: "fact",
        studies: [],
        refs: [
          { source: 1, locator: "pp. 159–171" },
          { source: 0, locator: "pp. 27–30" },
        ],
      },
      {
        title: "A slow advance",
        text: "Rain turned the tracks to mud, and the centre column needed ten days for ten miles. Chelmsford now meant to clear the border districts from fixed camps and hoped that hunger would force the king to attack. The Zulu army gathered near Ulundi, left on 17 January and marched against the centre column.",
        evidence: "fact",
        studies: [],
        refs: [
          { source: 1, locator: "pp. 171–175" },
          { source: 0, locator: "pp. 27–49" },
        ],
      },
      {
        title: "Isandlwana",
        text: "On 22 January Chelmsford took half the column to look for Zulus in the south-east. The main Zulu army, disturbed on the heights north of the camp, attacked at once and overran it in about two hours. More than 800 white soldiers and some hundreds of Africans in British service died, and perhaps 1,000 Zulus or more.",
        evidence: "fact",
        studies: ["isandlwana"],
        refs: [
          { source: 0, locator: "pp. 31–49" },
          { source: 1, locator: "pp. 173–180" },
          { source: 2, locator: "pp. 88–95" },
        ],
      },
      {
        title: "Retreat to the border",
        text: "The same night a small garrison held Rorke’s Drift against the Zulu reserve. The centre column went back to Natal without transport or tents. On the coast Pearson’s column had won at Inyezane but was shut up in Eshowe until April. Cetshwayo did not follow up into Natal. Britain sent reinforcements, and the second invasion ended the war at Ulundi in July.",
        evidence: "fact",
        studies: [],
        refs: [
          { source: 0, locator: "pp. 47–50, 116–117" },
          { source: 1, locator: "pp. 181–200" },
        ],
      },
      {
        title: "The search for a culprit",
        text: "A court of inquiry collected statements but gave no judgement. Chelmsford’s supporters accused the dead Durnford of disobeying orders; his brother and Frances Colenso replied with the orders themselves, and Bishop Colenso attacked the justice of the war. The Zulu accounts, taken down by Mitford, Gibson and others, agree that the battle began before its commanders wished.",
        evidence: "uncertainty",
        studies: ["isandlwana"],
        refs: [
          { source: 3, locator: "pp. 315–318" },
          { source: 4 },
          { source: 1, locator: "pp. 175–178" },
          { source: 2, locator: "pp. 88–95" },
        ],
      },
    ],
    sources: isandlwanaSources,
  },
  "romanus-iv-s-eastern-campaign-of-1071": {
    summary:
      "The march of the emperor Romanus IV to Lake Van in 1071, ended by his defeat and capture at Manzikert on 26 August.",
    narrative: [
      {
        title: "A soldier on the throne",
        text: "Romanus Diogenes was a general under suspicion of treason when the widowed empress Eudocia pardoned and married him. He owed his throne to the need for a commander against the Turks, and he campaigned every year. Psellus, who served the rival Ducas family, says that the raids went on and calls him a braggart.",
        evidence: "interpretation",
        studies: [],
        refs: [
          { source: 2, locator: "Romanus IV, chs. 6–17" },
          { source: 5, locator: "pp. 58–61" },
        ],
      },
      {
        title: "Eleven hundred kilometres",
        text: "The army left Constantinople on 13 March 1071 and marched for five months. Haldon and his colleagues have worked out what such a march asks for: grain, fodder and water for tens of thousands of men and animals, in a country that could not have fed the hundreds of thousands of whom the chroniclers speak. Matthew of Edessa remembers the army for the sack of Sebastea, where Armenians were the victims.",
        evidence: "fact",
        studies: [],
        refs: [
          { source: 3, locator: "pp. 212–215, 224" },
          { source: 4, locator: "pp. 150–157" },
          { source: 1, locator: "ch. CIII, pp. 166–170" },
        ],
      },
      {
        title: "Two fortresses and two enemies",
        text: "The aims were Mantzikert and Khliat. Romanus sent a strong corps to Khliat and took Mantzikert himself. He believed the sultan to be far off, but Alp Arslan had given up the siege of Aleppo and come north by forced marches. The corps at Khliat withdrew to Melitene without a fight and without a word, for reasons nobody has explained.",
        evidence: "fact",
        studies: [],
        refs: [
          { source: 3, locator: "pp. 212–215" },
          { source: 1, locator: "ch. CIII, pp. 166–170" },
          { source: 2, locator: "Romanus IV, chs. 18–27" },
        ],
      },
      {
        title: "26 August",
        text: "The sultan offered peace and was refused. On the Friday his horsemen attacked, Turkic troops in the emperor’s service went over, and part of the army left the field while Romanus was still fighting. Bar Hebraeus tells how Alp Arslan asked what Romanus would have done in his place, and then set him free.",
        evidence: "fact",
        studies: ["manzikert"],
        refs: [
          { source: 0, locator: "pp. 220–223" },
          { source: 1, locator: "ch. CIII, pp. 166–170" },
          { source: 2, locator: "Romanus IV, chs. 18–27" },
        ],
      },
      {
        title: "The war after the battle",
        text: "The court had already deposed him. Romanus fought for his throne, sent what money he could to the sultan, gave himself up and was blinded so cruelly that he died. The treaty lapsed. For ten years rival generals fought over the empire, some with Turkish help, and Turkish bands settled behind them. Laurent put the loss of Asia Minor down to these years.",
        evidence: "interpretation",
        studies: ["manzikert"],
        refs: [
          { source: 5, locator: "pp. 58–61" },
          { source: 0, locator: "pp. 220–223" },
          { source: 2, locator: "Romanus IV, chs. 28–43" },
          { source: 4, locator: "pp. 150–157" },
        ],
      },
    ],
    sources: manzikertSources,
  },
  "timur-s-anatolian-campaign": {
    summary:
      "Timur’s invasion of Ottoman Anatolia, from the fall of Sivas in 1400 to the victory at Ankara in July 1402 and his withdrawal.",
    narrative: [
      {
        title: "Two conquerors and their guests",
        text: "Bayezid I had taken the lands of the Turkish princes of Anatolia, and some of them went to Timur for help. Bayezid for his part sheltered two of Timur’s enemies, Ahmad Jalayir and Qara Yusuf. Ibn Arabshah quotes a letter in which Timur complains that Bayezid had written his own name in gold above his.",
        evidence: "fact",
        studies: [],
        refs: [
          { source: 0, locator: "chs. XIX–XX, pp. 175–177" },
          { source: 4, locator: "pp. 243–250" },
        ],
      },
      {
        title: "Sivas and a pause",
        text: "In August 1400 Timur took Sivas after eighteen days. He did not go on into Anatolia but turned against Syria and Baghdad. Bayezid had two years to prepare, which he used to press the blockade of Constantinople. In the city the young co-emperor promised to hand it over if the Ottomans won the coming battle.",
        evidence: "fact",
        studies: [],
        refs: [
          { source: 4, locator: "pp. 247–250" },
          { source: 3, locator: "pp. 23–25" },
        ],
      },
      {
        title: "Round the Ottoman army",
        text: "In the summer of 1402 Bayezid marched towards Sivas. Timur slipped away to the south-west, reached Kirşehir by way of Kayseri and went on to Ankara, with well-diggers in front. Yazdi presents this as a plan made in council: the enemy’s foot soldiers would have to hurry after them. Bayezid came back to find the enemy before Ankara and the water taken.",
        evidence: "fact",
        studies: [],
        refs: [
          { source: 1, locator: "book V, chs. XLVI–XLVII" },
          { source: 0, locator: "chs. XXII–XXIII, pp. 179–183" },
        ],
      },
      {
        title: "Ankara",
        text: "The Tatars and the men of the former princes changed sides early in the battle. The Serbian vassals fought hard and Suleiman rode away with a large part of the army. Bayezid stood on his hill until dark and was taken as he tried to get away. Schiltberger, a prisoner of the Ottomans since Nicopolis, now became a prisoner of Timur.",
        evidence: "fact",
        studies: ["ankara"],
        refs: [
          { source: 1, locator: "book V, chs. XLVIII–XLIX" },
          { source: 0, locator: "chs. XXIII–XXIV, pp. 180–185" },
          { source: 2, locator: "chs. 12–13, pp. 20–21" },
        ],
      },
      {
        title: "Conquered and left",
        text: "Timur’s men plundered Bursa and western Anatolia and took Smyrna from the Knights of Rhodes. The princes came back to their old lands. Then Timur went home and was dead within three years. The sultan’s sons fought for ten years over what was left. Gibbons, against most writers, thinks the defeat only an interruption, since the Ottoman lands in Europe had not been touched.",
        evidence: "interpretation",
        studies: ["ankara"],
        refs: [
          { source: 4, locator: "pp. 255–259" },
          { source: 0, locator: "chs. XXIV–XXVII, pp. 184–189" },
        ],
      },
    ],
    sources: ankaraSources,
  },
  "selim-i-s-conquest-of-syria-and-egypt": {
    summary:
      "Selim I’s campaign of 1516–1517, which took Syria at Marj Dabiq and Egypt at Raydaniyya and ended the Mamluk Sultanate.",
    narrative: [
      {
        title: "Between shah and sultan",
        text: "Selim I had beaten the Persian shah at Chaldiran in 1514 and meant to march against him again. A Mamluk army on the Syrian border would have stood on his flank. Creasy, after Hammer, describes a council in Constantinople at which his secretary argued for war with Egypt and was made a vizier for it. The old sultan al-Ghuri left Cairo on 18 May 1516 with his amirs, the caliph and the chief judges.",
        evidence: "fact",
        studies: [],
        refs: [
          { source: 4, locator: "pp. 141–142" },
          { source: 2, locator: "pp. 196–199" },
          { source: 3, locator: "pp. 352–353" },
        ],
      },
      {
        title: "Marj Dabiq",
        text: "Embassies went back and forth, and each side insulted the other’s envoys. The armies met north of Aleppo on 24 August. The Mamluk veterans’ charge shook the Ottomans, but the two parts of al-Ghuri’s army distrusted each other, Khayrbak’s wing left, and the sultan died on the field. Aleppo, which had suffered from its garrison, closed its gates to the fugitives and opened them to Selim.",
        evidence: "fact",
        studies: ["marj-dabiq-raydaniyya"],
        refs: [
          { source: 0, locator: "pp. 41–51" },
          { source: 1, locator: "pp. 440–442" },
          { source: 2, locator: "pp. 199–200" },
        ],
      },
      {
        title: "A new sultan in Cairo",
        text: "Cairo chose Tuman Bay, who took the throne unwillingly. Selim offered to leave him Egypt if Ottoman authority was named on the coinage and in the prayers. Lane-Poole thinks that he would have accepted; the amirs had the envoys killed. A force sent to Gaza was beaten by Sinan Pasha, and the people of Gaza and Ramla, who had risen during the fight, were massacred on Selim’s order.",
        evidence: "fact",
        studies: [],
        refs: [
          { source: 3, locator: "p. 354" },
          { source: 1, locator: "pp. 446–447" },
          { source: 0, locator: "pp. 98–99" },
        ],
      },
      {
        title: "Raydaniyya and Cairo",
        text: "Selim’s army crossed Sinai in about ten days, with rain for water. On 22 January 1517 it turned the trench at Raydaniyya. Cairo was sacked, and a few nights later Tuman Bay was back in the streets with his men and Bedouin allies. The city was fought over house by house. Ibn Iyas, who lived through it, describes the sack at length.",
        evidence: "fact",
        studies: ["marj-dabiq-raydaniyya"],
        refs: [
          { source: 0, locator: "pp. 108–117" },
          { source: 2, locator: "pp. 204–206" },
          { source: 1, locator: "pp. 446–448" },
        ],
      },
      {
        title: "The end of the Mamluk state",
        text: "Tuman Bay offered to submit and was again overruled by his amirs. Beaten near Giza and betrayed, he spoke so boldly before Selim that the sultan was inclined to spare him; Khayrbak and Janbirdi al-Ghazali advised against it. He was hanged in April. Hammer’s Ottoman historians and Ibn Iyas agree on his courage. They differ on the numbers of the dead, up to 50,000 in Cairo for Hammer, which no modern reader should take as a count.",
        evidence: "uncertainty",
        studies: ["marj-dabiq-raydaniyya"],
        refs: [
          { source: 2, locator: "pp. 206–209" },
          { source: 1, locator: "pp. 447–452" },
          { source: 3, locator: "pp. 354–355" },
        ],
      },
    ],
    sources: marjDabiqSources,
  },
  "mesopotamian-campaign-of-1914-1918": {
    summary:
      "The British and Indian campaign on the Tigris, its check at Ctesiphon in November 1915 and the loss of the garrison of Kut in April 1916.",
    narrative: [
      {
        title: "Up the river",
        text: "An Indian force landed in November 1914 to hold Basra and the head of the Gulf. Easy victories drew it on: Amara in June 1915, Kut in September. Townshend had about 15,000 men for the last stage to Baghdad, and the inquiry held afterwards found them too tired and too few, with too little transport.",
        evidence: "fact",
        studies: [],
        refs: [
          { source: 3, locator: "p. 112" },
          { source: 2, locator: "pp. 73–74" },
        ],
      },
      {
        title: "Ctesiphon and retreat",
        text: "On 22 November 1915 Townshend took the first Ottoman line at Ctesiphon, near the great arch of the Persian kings, and could not take the second. Each side thought itself beaten: Moberly prints a Turkish account of despair at Nurettin’s headquarters. But the Ottoman army had fresh men, and Townshend had lost about 4,600 of his. He fell back to Kut in ten days.",
        evidence: "fact",
        studies: [],
        refs: [
          { source: 1, locator: "pp. 98–99" },
          { source: 2, locator: "pp. 74–77" },
          { source: 0, locator: "pp. 7–8" },
        ],
      },
      {
        title: "Kut besieged",
        text: "Townshend stopped at Kut and was surrounded by 7 December. The Ottoman assaults failed, and both armies turned to the question of food. When a search of the houses in January showed that the garrison could last until April, Aylmer’s first costly attacks had already been made.",
        evidence: "fact",
        studies: ["kut"],
        refs: [
          { source: 1, locator: "pp. 158–187" },
          { source: 0, locator: "pp. 83–86, 95–96" },
          { source: 2, locator: "pp. 77–80" },
        ],
      },
      {
        title: "The relief that failed",
        text: "From January to April the Tigris Corps attacked one position after another in mud and flood: Shaikh Saad, the Wadi, Hanna, Dujaila, Fallahiya, Sannaiyat. It lost over 23,000 men. Aeroplanes dropped food into the town, too little to help, and the steamer Julnar tried to run past the Ottoman guns. Kut surrendered on 29 April 1916.",
        evidence: "fact",
        studies: ["kut"],
        refs: [
          { source: 1, locator: "pp. 243–277, 310–349, 422–438" },
          { source: 2, locator: "pp. 80–86" },
        ],
      },
      {
        title: "Captivity and return",
        text: "More than 4,000 of the men captured at Kut died as prisoners. Halil sent a corps into Persia; Liman von Sanders thought that he should have attacked the weakened British instead. They used the summer to improve the river line and came back in strength. By March 1917 they held Kut and Baghdad. Turkish writers remember the siege as a triumph and British ones as a scandal of supply and command, and each side’s books are short on the other’s dead.",
        evidence: "interpretation",
        studies: ["kut"],
        refs: [
          { source: 1, locator: "pp. 459–463" },
          { source: 3, locator: "pp. 133–134" },
          { source: 4, locator: "pp. 262–263, 310–312" },
          { source: 0, locator: "pp. 264–267" },
          { source: 2, locator: "pp. 86, 91" },
        ],
      },
    ],
    sources: kutSources,
  },
  "the-sultans-campaign-of-1564-1565": {
    summary:
      "The league of four Deccan sultans against Vijayanagara, from the marriages that sealed it to the sack of the imperial city in 1565.",
    narrative: [
      {
        title: "The regent and his neighbours",
        text: "Rama Raya ruled for an emperor whom he kept shut away. He made war beside Bijapur against Ahmadnagar and was paid in land. Ali Adil Shah of Bijapur had come to him in person for help when his own kingdom was overrun, and Rama Raya’s wife had called him her son. According to Firishta the campaigns that followed turned friend and enemy alike against Vijayanagara, because its soldiers spared no mosque.",
        evidence: "interpretation",
        studies: [],
        refs: [
          { source: 2, locator: "pp. 87–88, 200–205" },
          { source: 1, locator: "pp. 196–199" },
          { source: 0, locator: "pp. 124–126" },
        ],
      },
      {
        title: "Marriages and a demand",
        text: "Bijapur and Ahmadnagar had fought for years over Sholapur. Now it went to Ali Adil Shah as the dowry of Chand Bibi, and the quarrel was closed for a time. Golkonda and Bidar joined. Bijapur asked Rama Raya for four districts, and he sent the envoy away.",
        evidence: "fact",
        studies: [],
        refs: [
          { source: 0, locator: "pp. 124–126" },
          { source: 1, locator: "pp. 198–199" },
          { source: 3, locator: "pp. 91–96" },
        ],
      },
      {
        title: "The ford on the Krishna",
        text: "The four armies left the plains of Bijapur in the last week of December 1564 and camped at Talikota. The one good ford was held against them. For three days they marched along the bank, and the enemy marched with them on the other side. Then they went back and crossed where they had started.",
        evidence: "fact",
        studies: [],
        refs: [
          { source: 0, locator: "pp. 126–128" },
          { source: 1, locator: "pp. 199–202" },
          { source: 3, locator: "pp. 96–97" },
        ],
      },
      {
        title: "The battle",
        text: "Both wings of the allies gave ground. In the centre the guns of Ahmadnagar fired at close range into the mass that came at them, and Rama Raya was taken in the confusion and beheaded. Sarkar places the battle on 5 January and Sewell on the 23rd, which shows how much of the story still hangs on the reading of one Persian date.",
        evidence: "uncertainty",
        studies: ["talikota"],
        refs: [
          { source: 0, locator: "pp. 127–130, 247–249" },
          { source: 1, locator: "pp. 200–204" },
          { source: 3, locator: "pp. 97–102" },
        ],
      },
      {
        title: "The city and after",
        text: "Tirumala came back to the capital with the news, loaded elephants with treasure and left with the royal family. The people had nobody to defend them. The victors destroyed for five months, by Sewell’s account, and the city was given up. Federici, who passed through in 1567, saw houses still standing and nobody in them but wild animals. The sultans had soon fallen out again, and Tirumala reigned at Penukonda.",
        evidence: "fact",
        studies: ["talikota"],
        refs: [
          { source: 1, locator: "pp. 204–208" },
          { source: 2, locator: "pp. 213–223" },
          { source: 0, locator: "pp. 130, 249" },
        ],
      },
    ],
    sources: talikotaSources,
  },
  "man-singh-s-mewar-campaign-of-1576": {
    summary:
      "Akbar’s attempt in the summer of 1576 to destroy Rana Pratap of Mewar, which won a battle at Haldighati and missed its purpose.",
    narrative: [
      {
        title: "One kingdom left",
        text: "Chitor had fallen in 1568, and Mewar’s eastern plain with it. Pratap ruled what was left from the hills. Other Rajput houses had joined the emperor, and Man Singh of Amber, who was given the command, belonged to the first of them. Tod tells a story of an insult at dinner between the two men; the Mughal writers do not have it.",
        evidence: "interpretation",
        studies: [],
        refs: [
          { source: 4, locator: "pp. 89–90, 151–152" },
          { source: 5, locator: "pp. 75–76" },
          { source: 3, locator: "pp. 390–393" },
        ],
      },
      {
        title: "Into the hills",
        text: "The army gathered at Mandalgarh in eastern Mewar and moved west to Khamnor, a day’s march from Gogunda. Badauni had asked the emperor’s leave to go, to dye his black beard in blood out of loyalty, as he put it. He served with Asaf Khan in the van.",
        evidence: "fact",
        studies: [],
        refs: [
          { source: 0, locator: "pp. 233–236" },
          { source: 1, locator: "ch. XXXII, pp. 244–245" },
          { source: 5, locator: "pp. 76–77" },
        ],
      },
      {
        title: "Haldighati",
        text: "On 18 June the Rana attacked from the pass. For some hours the outcome was open. The Sayyids of Barha held, the reserve came up, and the Rana’s elephants were shot down or taken. Pratap was led away wounded while the Jhala chief drew the pursuit on himself.",
        evidence: "fact",
        studies: ["haldighati"],
        refs: [
          { source: 0, locator: "pp. 236–239" },
          { source: 5, locator: "pp. 77–83" },
          { source: 2, locator: "pp. 78–80" },
        ],
      },
      {
        title: "Hungry in Gogunda",
        text: "The army found the town empty and walled itself in. There was little grown in those hills, and the grain merchants did not come. The soldiers lived on meat and mangoes, and Nizamuddin says that Man Singh would still not let them plunder the country. Akbar called the commanders back and for a time would not see them.",
        evidence: "fact",
        studies: ["haldighati"],
        refs: [
          { source: 0, locator: "pp. 239–243" },
          { source: 2, locator: "pp. 80–81" },
          { source: 1, locator: "ch. XXXII, pp. 246–247" },
        ],
      },
      {
        title: "The war without a battle",
        text: "Akbar came to the Mewar country himself in October, and Shahbaz Khan took Kumbhalgarh in 1578. Pratap moved from one hill to another. When the emperor went to the Punjab for thirteen years the pressure eased, and the Rana recovered nearly everything but Chitor. The peace that Akbar wanted was made by their sons.",
        evidence: "interpretation",
        studies: ["haldighati"],
        refs: [
          { source: 4, locator: "pp. 152–154" },
          { source: 3, locator: "pp. 396–407" },
          { source: 5, locator: "p. 83" },
        ],
      },
    ],
    sources: haldighatiSources,
  },
  "panipat-campaign-of-1760-1761": {
    summary:
      "The Maratha march to Delhi in 1760 and the long blockade at Panipat that ended in the destruction of Sadashivrao Bhau’s army.",
    narrative: [
      {
        title: "The road to Delhi",
        text: "The Bhau left the Deccan in the spring of 1760 with regular infantry, heavy guns and a court’s worth of tents. Holkar and Suraj Mal the Jat, who knew the north, told him to leave guns, women and baggage behind and to fight as Marathas had always fought. He took Delhi in August, found little in its treasury, and had the silver ceiling of the audience hall melted for pay.",
        evidence: "fact",
        studies: [],
        refs: [
          { source: 0, locator: "pp. 13–18" },
          { source: 3, locator: "pp. 141–146" },
          { source: 2, locator: "pp. 272–279" },
        ],
      },
      {
        title: "Kunjpura and the crossing",
        text: "The Jumna in flood kept the armies apart all summer. In October the Marathas stormed Kunjpura, with its stores and its Afghan garrison. Ahmad Shah was so angry that he led his men across the river at Baghpat, where many drowned, and came between the Bhau and Delhi.",
        evidence: "fact",
        studies: [],
        refs: [
          { source: 3, locator: "pp. 146–148" },
          { source: 0, locator: "pp. 18–21" },
          { source: 2, locator: "pp. 279–282, 298–300" },
        ],
      },
      {
        title: "Two camps",
        text: "From the beginning of November the armies lay a few kilometres apart. At first it was the Afghans who went short. Then Govind Ballal, whose horsemen had been stopping their grain, was surprised and killed. After that nothing reached the Marathas from any side. The Bhau asked for terms. Shuja and the vizier were for granting them; Najib was against, and Ahmad Shah listened to him.",
        evidence: "fact",
        studies: ["panipat-1761"],
        refs: [
          { source: 0, locator: "pp. 22–30" },
          { source: 2, locator: "pp. 300–318" },
          { source: 1, locator: "pp. 149–152" },
        ],
      },
      {
        title: "14 January 1761",
        text: "The officers told the Bhau that they would rather die fighting than of hunger. He wrote a last note to Kashi Raj that the cup was now full to the brim. By midday his left and centre had broken the troops in front of them. By three o’clock his army was running, with Afghan horse behind it.",
        evidence: "fact",
        studies: ["panipat-1761"],
        refs: [
          { source: 0, locator: "pp. 30–38" },
          { source: 2, locator: "pp. 317–346" },
          { source: 3, locator: "pp. 150–153" },
        ],
      },
      {
        title: "Who won?",
        text: "The news reached the Peshwa as he was marching north with help, and he died within half a year. Ahmad Shah’s soldiers would not stay. Maratha armies returned to Delhi in the 1770s, and patriotic historians therefore called the battle a disaster without consequences. Sarkar disagrees: a dynasty lost its heir and its best men, and the years of recovery were those in which the British settled in Bengal.",
        evidence: "interpretation",
        studies: ["panipat-1761"],
        refs: [
          { source: 2, locator: "pp. 351–360" },
          { source: 3, locator: "pp. 153–157" },
          { source: 0, locator: "pp. 48–52" },
        ],
      },
    ],
    sources: panipat1761Sources,
  },
  "delhi-campaign-of-1857": {
    summary:
      "The struggle for Delhi from the rising of May 1857 to its storming in September, which decided the course of the Indian Rebellion.",
    narrative: [
      {
        title: "An emperor again",
        text: "The soldiers from Meerut found no British regiment in Delhi. A handful of men blew up the magazine rather than lose it, and the rest of the Europeans fled or were killed. Bahadur Shah had not sought the crown that was put on him. Orders went out in his name, and the soldiers camped in his gardens.",
        evidence: "fact",
        studies: [],
        refs: [
          { source: 3, locator: "pp. 71–77" },
          { source: 2, locator: "pp. 235–236" },
        ],
      },
      {
        title: "To the ridge",
        text: "General Anson gathered what British troops there were in the hills and died of cholera on the way. Barnard joined the force from Meerut, broke through at Badli-ki-Serai on 8 June and camped behind the ridge. He was too weak to surround the city. The road to the south stayed open, and mutinied regiments went on arriving through June and July.",
        evidence: "fact",
        studies: ["delhi-1857"],
        refs: [
          { source: 3, locator: "pp. 78–85" },
          { source: 0, locator: "pp. 21–22" },
        ],
      },
      {
        title: "Summer",
        text: "The attacks on the ridge were brave and never coordinated. Bakht Khan, who came with money and guns from Bareilly, was given the command, and the princes resented it. On the feast of Id the king forbade the killing of cows so that Hindus and Muslims should not quarrel. On the ridge, Sen writes, cholera, dysentery and sunstroke claimed as many as sword and bullet. John Lawrence in the Punjab pressed for action.",
        evidence: "interpretation",
        studies: ["delhi-1857"],
        refs: [
          { source: 3, locator: "pp. 86–101" },
          { source: 2, locator: "pp. 222–227" },
          { source: 1, locator: "p. 150" },
        ],
      },
      {
        title: "The guns arrive",
        text: "Nicholson’s victory at Najafgarh saved the siege train. From 7 September the batteries went up in the dark, dug by Indian labourers of whom many were killed. On the night of the 13th four engineers climbed down into the ditch to look at the breaches. The assault, planned for three in the morning of the 14th, started just after dawn.",
        evidence: "fact",
        studies: ["delhi-1857"],
        refs: [
          { source: 0, locator: "pp. 10–24" },
          { source: 3, locator: "pp. 91–92, 101–105" },
          { source: 1, locator: "pp. 143–145" },
        ],
      },
      {
        title: "Inside",
        text: "The first day won little more than a strip inside the northern wall, and the rest took six. Many of the attackers were drunk on the 15th, and Wilson had the stores of liquor destroyed. Bakht Khan asked the king to come away with him and go on with the war in Oudh. The king went to Humayun’s tomb and waited there.",
        evidence: "fact",
        studies: ["delhi-1857"],
        refs: [
          { source: 0, locator: "pp. 36–49" },
          { source: 3, locator: "pp. 105–110" },
          { source: 2, locator: "pp. 229–231" },
        ],
      },
      {
        title: "After the fall",
        text: "The loss of Delhi took away the one name that could bind the rebels together. The war moved to Lucknow and central India. In Delhi itself came hangings, plunder and the trial of the king. Kaye and Malleson close their account with praise of the besiegers and the roll of their losses. Sen gives as much room to what the victors did to the city, for which no roll of the dead was kept.",
        evidence: "interpretation",
        studies: ["delhi-1857"],
        refs: [
          { source: 0, locator: "pp. 56–60" },
          { source: 3, locator: "pp. 107–114" },
          { source: 1, locator: "pp. 147–151" },
        ],
      },
    ],
    sources: delhi1857Sources,
  },
  "emperor-yang-s-goguryeo-campaign-of-612": {
    summary:
      "The great Sui expedition of 612 against Goguryeo, from the march out of north China to the disaster at the Salsu.",
    narrative: [
      {
        title: "A summons refused",
        text: "In 607 Emperor Yang found envoys of Goguryeo with the khagan of the eastern Turks. A minister told him that the land had once been Chinese and that its king could be frightened into coming to court. The king was told to come, and stayed away. Yang began to gather ships, horses and grain.",
        evidence: "fact",
        studies: [],
        refs: [
          { source: 1, locator: "Yeongyang years 18–23" },
          { source: 4 },
          { source: 5 },
        ],
      },
      {
        title: "A column of 960 li",
        text: "The histories write that no army so splendid had set out in recent times. One division left each day with its banners, colours and drums, and the last of them forty days after the first. Choi’s reading of the same sources is that twice as many labourers as soldiers were taken from almost every part of the empire to feed it.",
        evidence: "fact",
        studies: [],
        refs: [
          { source: 1, locator: "Yeongyang year 23 (612)" },
          { source: 5 },
        ],
      },
      {
        title: "Stopped at Liaodong",
        text: "The Liao was crossed at the second attempt. Then the city of Liaodong held out through the early summer. The generals had to ask before they acted, and each offer of surrender won the defenders a few days. The emperor came to look at the walls in the sixth month and threatened to behead his commanders.",
        evidence: "interpretation",
        studies: [],
        refs: [
          { source: 1, locator: "Yeongyang year 23 (612)" },
          { source: 4 },
        ],
      },
      {
        title: "By sea and by land to Pyongyang",
        text: "Lai Huer’s fleet arrived first. He chased a beaten force through the outer wall, his men scattered to plunder, and an ambush broke them. He went back to the coast and waited. The nine land armies crossed the Yalu with little food, and Eulji Mundeok led them on from one small victory to the next.",
        evidence: "fact",
        studies: ["salsu"],
        refs: [
          { source: 1, locator: "Yeongyang year 23 (612)" },
          { source: 2 },
          { source: 3, locator: "Yu Zhongwen" },
          { source: 0 },
        ],
      },
      {
        title: "The way back",
        text: "Thirty li from the capital Yuwen Shu accepted an offer of surrender that he can hardly have believed. It gave him a reason to leave. The army was cut in two at the Salsu. The fleet sailed home when the news came, and the emperor turned back to China with his generals in chains.",
        evidence: "interpretation",
        studies: ["salsu"],
        refs: [
          { source: 2 },
          { source: 1, locator: "Yeongyang year 23 (612)" },
          { source: 0 },
        ],
      },
      {
        title: "Twice more",
        text: "Yang said in 613 that a small enemy had insulted a great country, and called up new men. A rebellion ended that campaign, and in 614 many of the troops did not arrive because rebels held the roads. Goguryeo was worn out too and asked for peace. Its king was summoned once more and did not come.",
        evidence: "fact",
        studies: ["salsu"],
        refs: [
          { source: 1, locator: "Yeongyang years 24–25" },
          { source: 4 },
          { source: 6, locator: "pp. 91–92" },
        ],
      },
    ],
    sources: salsuSources,
  },
  "mongol-expedition-to-japan-of-1281": {
    summary:
      "Kublai Khan’s second attempt on Japan, in which fleets from Korea and south China failed to land in force and were wrecked by a typhoon.",
    narrative: [
      {
        title: "After 1274",
        text: "The first landing had shown the Japanese what they were facing. The landholders of Kyushu were made to build a wall along Hakata Bay and to take turns on guard. In 1280 Kublai heard that his envoys had been killed. He put off an answer until he had men and ships from the conquered Song.",
        evidence: "fact",
        studies: [],
        refs: [
          { source: 0 },
          { source: 4, locator: "pp. 133, 174" },
          { source: 5, locator: "pp. 516–518" },
        ],
      },
      {
        title: "Korea’s share",
        text: "Goryeo provided 900 ships, 15,000 sailors, 10,000 soldiers and a hundred thousand measures of grain. Fan Wenhu asked for two thousand horses and for engineers who could work the great stone-throwers. Kublai refused both: of what use were they in ships, he said.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 3 }, { source: 5, locator: "pp. 517–518" }],
      },
      {
        title: "One fleet alone",
        text: "The two forces were to join at Iki. The eastern fleet attacked the islands by itself and entered Hakata Bay in June. It took the spit of Shiga and an island and could not get past the wall. Murdoch says that what happened from day to day until the storm cannot be told, because the records are poor and contradict each other.",
        evidence: "uncertainty",
        studies: ["hakata-bay-1281"],
        refs: [
          { source: 5, locator: "pp. 518–520" },
          { source: 2 },
          { source: 4, locator: "pp. 179–183" },
        ],
      },
      {
        title: "War in small boats",
        text: "Japanese warriors rowed out by day and night to board ships at anchor. Yamada tells their stories as legend had kept them. The invaders answered by lashing their hulls together. The southern army came late and landed on the islands and shores west of the bay, and no attack on Dazaifu followed.",
        evidence: "interpretation",
        studies: ["hakata-bay-1281"],
        refs: [
          { source: 4, locator: "pp. 184–191" },
          { source: 5, locator: "pp. 519–522" },
          { source: 6 },
        ],
      },
      {
        title: "The storm and the island",
        text: "The typhoon caught the ships off Takashima and Hirado. Zhang Xi’s ships, moored well apart, came through. He threw seventy horses overboard to make room for stranded men. Fan Wenhu had left by then, and tens of thousands stayed behind and were killed or enslaved. A wreck with thousands of objects was found off Takashima in 2011.",
        evidence: "fact",
        studies: ["hakata-bay-1281"],
        refs: [
          { source: 1 },
          { source: 0 },
          { source: 5, locator: "pp. 521–522" },
          { source: 8 },
        ],
      },
      {
        title: "What the victory cost",
        text: "The guard on the coast went on for a generation. The warriors asked for rewards that the shogunate did not have. Shrines and temples were served first. Modern historians have taken the credit back from the wind and given it to the men on the wall, and they still argue about how far.",
        evidence: "interpretation",
        studies: ["hakata-bay-1281"],
        refs: [
          { source: 5, locator: "pp. 523–526" },
          { source: 7, locator: "pp. 211–213" },
          { source: 6 },
        ],
      },
    ],
    sources: hakata1281Sources,
  },
  "toghan-s-campaign-of-1287-1288": {
    summary:
      "The third Mongol invasion of Đại Việt, which took an empty capital, ran out of food and lost its fleet on the Bạch Đằng.",
    narrative: [
      {
        title: "A prince’s second chance",
        text: "Toghan had come back from Đại Việt in 1285, by the Vietnamese account hidden in a bronze vessel. His father gave him another army, put off the war with Japan and set up a new office to govern a country that had still to be conquered. Trần Hưng Đạo was asked how things stood. This year the enemy will be easy, he said.",
        evidence: "fact",
        studies: [],
        refs: [
          { source: 0, locator: "1285–1287" },
          { source: 1 },
          { source: 6, locator: "pp. 446–448" },
        ],
      },
      {
        title: "The way in",
        text: "The columns crossed the border passes in the eleventh lunar month. The Yuan history counts seventeen fights on one road and says that all were won. The fleet broke through at the mouth of the rivers. At Vạn Kiếp the forces met and built stockades.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 1 }, { source: 2 }, { source: 0, locator: "1287" }],
      },
      {
        title: "Khánh Dư waits",
        text: "Trần Khánh Dư had let the war fleet through at Vân Đồn, and the retired emperor sent to have him put in chains. He asked for a delay. The warships had passed, he reasoned, so the transports must be behind. He took grain and weapons beyond counting and was forgiven. The chronicle adds that he was greedy, and had made money by ordering his garrison to wear a kind of hat that he sold.",
        evidence: "fact",
        studies: ["bach-dang-1288"],
        refs: [{ source: 0, locator: "1287" }, { source: 1 }],
      },
      {
        title: "Winter in Thăng Long",
        text: "The city was empty, and the grain fleet did not come. Toghan’s men went out to look for food and fought for every village. Messages came that the emperor would surrender. Abachi did not believe them. In the second month of 1288 the generals told Toghan that there was no city to hold, no store to eat, and hot weather on the way.",
        evidence: "fact",
        studies: ["bach-dang-1288"],
        refs: [
          { source: 1 },
          { source: 2 },
          { source: 3 },
          { source: 0, locator: "1288" },
        ],
      },
      {
        title: "The river",
        text: "The fleet left first, by the Bạch Đằng. The stakes had been driven in and covered. At the turn of the tide the ships were caught, and troops led by both emperors came up to finish the fight. The annals report some 400 vessels taken.",
        evidence: "fact",
        studies: ["bach-dang-1288"],
        refs: [
          { source: 0, locator: "1288" },
          { source: 2 },
          { source: 4 },
          { source: 5 },
          { source: 7 },
        ],
      },
      {
        title: "Home by the mountains",
        text: "Trần troops held the passes for more than a hundred li, and Toghan slipped past them on side roads. Abachi was hit by three poisoned arrows. The Trần sent an apology and a golden man. The capital had been burned, the taxes of the ruined districts were remitted, and the chronicle records a famine in 1290 and 1291.",
        evidence: "fact",
        studies: ["bach-dang-1288"],
        refs: [
          { source: 1 },
          { source: 3 },
          { source: 0, locator: "1288–1291" },
        ],
      },
    ],
    sources: bachDang1288Sources,
  },
  "port-arthur-campaign-of-1904-1905": {
    summary:
      "The isolation, siege and surrender of Russia’s naval base in Manchuria, fought in the hills above the harbour from May 1904 to January 1905.",
    narrative: [
      {
        title: "Blocked from the sea",
        text: "The war began with an attack on the ships at Port Arthur. The Japanese shelled the harbour from beyond the hills and sank old steamers in the entrance. On 5 May troops came ashore to the north, and the viceroy left by train just before the line was cut.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 0, locator: "pp. 11–12" }],
      },
      {
        title: "The road to the fortress",
        text: "The Russians lost Nanshan on 26 May and left Dalny in such a hurry that the Japanese could use its port. General Kuropatkin ordered Stessel to give up his command and come out. Stessel kept the order from Smirnov, according to Nozhin, and two generals went on giving orders in one fortress.",
        evidence: "interpretation",
        studies: [],
        refs: [
          { source: 0, locator: "pp. 12, 141" },
          { source: 1, locator: "pp. 55–58" },
          { source: 3, locator: "p. 174" },
        ],
      },
      {
        title: "August",
        text: "The attack of 19 August went in against the north-eastern forts, across open ground. Sakurai, a lieutenant, describes men lying for thirteen hours below the wire, unable to move. He walked to the next attack over the dead of the last one. More than 15,000 were lost in six days.",
        evidence: "fact",
        studies: ["port-arthur"],
        refs: [
          { source: 2, locator: "pp. 203–205, 215–218, 229–231" },
          { source: 0, locator: "pp. 43–53, 133" },
        ],
      },
      {
        title: "Down into the ground",
        text: "The Japanese sent home for coast-defence howitzers and dug. News came in late September that Kuropatkin had retreated from Liaoyang, and the garrison understood that nobody would come. Beriberi filled the Japanese hospitals and scurvy the Russian ones. The second general assault, at the end of October, took trenches and no fort.",
        evidence: "fact",
        studies: ["port-arthur"],
        refs: [
          { source: 0, locator: "pp. 54–80" },
          { source: 4, locator: "pp. 190–191" },
          { source: 1, locator: "pp. 286, 294" },
        ],
      },
      {
        title: "203 Metre Hill",
        text: "The attack of 26 November failed like the others. On the next evening the Japanese began on the western hill, whose defenders were partly sailors. It changed hands several times in eight days. When it fell on 5 December a naval lieutenant went up with a telephone and began to direct the fire on the ships.",
        evidence: "fact",
        studies: ["port-arthur"],
        refs: [
          { source: 0, locator: "pp. 89–99" },
          { source: 4, locator: "pp. 246–259" },
          { source: 1, locator: "pp. 271–288" },
        ],
      },
      {
        title: "The last weeks",
        text: "Kondratenko was killed on 15 December. The forts were blown up one after another by mines dug under their walls. On the 29th most of the senior officers voted to fight on. Three days later Stessel’s envoy rode out with a white flag. Admiral Wiren was told that he had one night to destroy what was left of his ships.",
        evidence: "fact",
        studies: ["port-arthur"],
        refs: [
          { source: 0, locator: "pp. 102–104, 121–123" },
          { source: 3, locator: "pp. 303–309, 325–327" },
        ],
      },
      {
        title: "After the surrender",
        text: "Tretyakov’s officers wanted to refuse the privilege of going home on parole and share the captivity of their men. The Third Army marched north. Stessel was tried in Russia. Nogi entered the town on 13 January with a detachment from every unit of his army.",
        evidence: "fact",
        studies: ["port-arthur"],
        refs: [
          { source: 1, locator: "pp. 298–301" },
          { source: 0, locator: "pp. 123–124, 141–143" },
          { source: 4, locator: "pp. 290–291" },
        ],
      },
    ],
    sources: portArthurSources,
  },
  "cortes-s-campaign-of-1521": {
    summary:
      "Cortés’s return to the valley of Mexico with Tlaxcalan and Texcocan allies, from the end of 1520 to the fall of Tenochtitlan.",
    narrative: [
      {
        title: "The year of smallpox",
        text: "After the Spaniards had been driven out the Mexica cleaned their city and thought that they would not come back. Then the sickness came. It lasted sixty days, says the Codex, and nobody could walk or tend the sick. The lord of Tlaxcala died of it too. Cortés was asked to name successors to dead rulers, and did so to his own advantage.",
        evidence: "fact",
        studies: [],
        refs: [
          { source: 0, locator: "ff. 51r–53v" },
          { source: 1, locator: "pp. 4–5" },
        ],
      },
      {
        title: "Texcoco",
        text: "Cortés marched in the last days of December. Texcoco lay on the eastern shore. Most of its people left by canoe when he came, and he set up a ruler of his own choice. From there he could reach the lake and still get food from Tlaxcala. The new ruler’s brother Ixtlilxochitl brought him tens of thousands of men in the summer.",
        evidence: "fact",
        studies: [],
        refs: [
          { source: 1, locator: "pp. 10–25, 77–78" },
          { source: 3, locator: "pp. 43–44" },
        ],
      },
      {
        title: "Timbers over the mountains",
        text: "The brigantines were built in pieces in Tlaxcala. Eight thousand men carried them to Texcoco, with an escort in front and behind. A canal had to be dug to float them. Díaz says that thousands of Indian labourers worked on it every day.",
        evidence: "fact",
        studies: [],
        refs: [
          { source: 1, locator: "pp. 5, 31–32, 59" },
          { source: 2, locator: "pp. 1–40" },
        ],
      },
      {
        title: "Round the lakes",
        text: "In April Cortés took horse and foot right round the valley. At Xochimilco the Mexica attacked by land and water. He fell from his horse in the fight and was nearly dragged off. Some of his men were caught and sacrificed. When he came back the ships were ready.",
        evidence: "fact",
        studies: ["tenochtitlan-1521"],
        refs: [{ source: 1, locator: "pp. 42–59" }],
      },
      {
        title: "The siege",
        text: "Three camps closed the causeways at the end of May. The brigantines broke the canoes, and the lake towns began to change sides. On 30 June the besiegers were badly beaten, and for some days nearly all the allies stayed away. When they returned the city was taken down house by house.",
        evidence: "fact",
        studies: ["tenochtitlan-1521"],
        refs: [
          { source: 1, locator: "pp. 60–108" },
          { source: 2, locator: "pp. 137–160" },
          { source: 0, locator: "ff. 54r–68v" },
        ],
      },
      {
        title: "Whose victory?",
        text: "Cuauhtemoc was taken on 13 August. Cortés wrote that he had fewer than a thousand Spaniards among 150,000 allies on the last days, and could not stop the killing and plunder. The Texcocan historian turns this round: it was his people’s war, and the Spaniards were ungrateful. The Mexica of the Codex remember a wail, a smell of the dead and the search for gold.",
        evidence: "interpretation",
        studies: ["tenochtitlan-1521"],
        refs: [
          { source: 1, locator: "pp. 124–129" },
          { source: 3, locator: "pp. 103–107" },
          { source: 0, locator: "ff. 80r–86v" },
        ],
      },
    ],
    sources: tenochtitlan1521Sources,
  },
  "leclerc-s-campaign-of-1802": {
    summary:
      "The French attempt to take Saint-Domingue back from Toussaint Louverture, from the landing early in 1802 to his arrest and the fever.",
    narrative: [
      {
        title: "Fifty-four ships",
        text: "The first squadrons brought 10,500 soldiers, veterans of the Rhine, Egypt and Italy. Toussaint watched them gather off Cape Samaná. All France has come, he is said to have told his officers. His own regular army was over 20,000 strong but spread over the whole island, and his orders to resist did not reach everyone in time.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 0, locator: "pp. 62–66" }],
      },
      {
        title: "Ashes on the coast",
        text: "Christophe refused to hand over Le Cap without orders and burned it. Port-au-Prince was taken before it could be set on fire. In Santo Domingo and the south, commanders went over to the French, Toussaint’s brother among them. Dessalines burned Saint-Marc behind him.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 0, locator: "pp. 82–112, 142–144" }],
      },
      {
        title: "Into the mountains",
        text: "On 23 February Rochambeau attacked Toussaint in the narrow Ravine à Couleuvre. Toussaint’s guards fought well and were driven out, with 800 dead by Lacroix’s count. Maurepas, who had been beating off the French in the north, then gave up. What was left fell back towards the Artibonite and the Cahos.",
        evidence: "fact",
        studies: ["crete-a-pierrot"],
        refs: [{ source: 0, locator: "pp. 133–135" }],
      },
      {
        title: "Three weeks at one fort",
        text: "Crête-à-Pierrot should have been a day’s work. It held four divisions from 4 to 24 March and cost more men than any other fight of the campaign. Toussaint meanwhile went north and raised the country behind Leclerc.",
        evidence: "fact",
        studies: ["crete-a-pierrot"],
        refs: [
          { source: 0, locator: "pp. 149–172" },
          { source: 1, locator: "pp. 210–225" },
          { source: 2, locator: "pp. 341–368" },
          { source: 3, locator: "pp. 253–261" },
        ],
      },
      {
        title: "The generals make peace",
        text: "Leclerc promised freedom and rank to those who submitted. Christophe wrote on 20 April that he would. Without him the north was open, and Toussaint went to Le Cap to make his own peace. The colonial regiments cheered him as he rode in. Madiou thinks that Dessalines gave way only because he had no choice.",
        evidence: "interpretation",
        studies: ["crete-a-pierrot"],
        refs: [{ source: 1, locator: "pp. 240–251" }],
      },
      {
        title: "Arrest and fever",
        text: "Leclerc had Toussaint seized at a meeting and sent to France. They have cut down only the trunk of the tree of liberty, he is reported to have said; it will grow again from the roots. Fever was already in the army. Métral, from the expedition’s own lists, gives 1,500 officers, 20,000 soldiers and 9,000 sailors dead of it.",
        evidence: "fact",
        studies: ["crete-a-pierrot"],
        refs: [{ source: 3, locator: "pp. 122–134" }],
      },
      {
        title: "The war begins again",
        text: "Ships brought word that slavery was back in the other French islands. The generals who had made peace took up arms once more, first in small bands and then as an army under Dessalines. War with Britain shut the sea. The last French troops left Le Cap in November 1803.",
        evidence: "fact",
        studies: ["crete-a-pierrot"],
        refs: [
          { source: 3, locator: "pp. 131, 139–145, 212–216" },
          { source: 1, locator: "close of the volume" },
        ],
      },
    ],
    sources: creteAPierrotSources,
  },
  "ayacucho-campaign-of-1824": {
    summary:
      "The last campaign for Peru, from Bolívar’s crossing of the Andes and Junín to the surrender of the viceroy’s army at Ayacucho.",
    narrative: [
      {
        title: "The viceroy’s quarrel",
        text: "At the start of 1824 the royalists were winning. Callao fell into their hands and they took Lima again. Then Olañeta, in Upper Peru, declared against the viceroy and his constitution. Valdés signed an agreement with him at Tarapaya, and it did not hold. The viceroy told the king that Olañeta had cost him a whole campaign.",
        evidence: "interpretation",
        studies: [],
        refs: [
          { source: 2, locator: "pp. 186–206" },
          { source: 0, locator: "pp. 112–115" },
        ],
      },
      {
        title: "Junín",
        text: "Bolívar brought about 9,000 men over the mountains. On 6 August 900 of his horsemen met some 1,200 royalists on the plain by the lake. They were thrown back at first, and a Peruvian squadron that had been passed over charged from behind. Hardly a shot was fired. Canterac’s retreat did more damage than the fight.",
        evidence: "fact",
        studies: [],
        refs: [{ source: 0, locator: "pp. 158–170" }],
      },
      {
        title: "Two armies in the gorges",
        text: "Bolívar left for the coast in October. La Serna, with Valdés’s troops back from the south, came out of Cuzco and marched round Sucre by the west. For three weeks the armies moved within sight of each other. The villages behind Sucre rose against him, and more than a hundred of his sick were killed with their escort.",
        evidence: "fact",
        studies: ["ayacucho"],
        refs: [
          { source: 0, locator: "pp. 170–192" },
          { source: 1, locator: "pp. 488–490" },
        ],
      },
      {
        title: "Corpahuaico",
        text: "The rearguard was caught in the ravine on 3 December. Sucre lost 300 men, his baggage and a gun. He wrote that this unhappy fight had given Peru its liberty, for it made the royalists sure of themselves.",
        evidence: "fact",
        studies: ["ayacucho"],
        refs: [
          { source: 1, locator: "pp. 489–490" },
          { source: 0, locator: "pp. 187–188" },
        ],
      },
      {
        title: "The ninth of December",
        text: "The royalists had nothing left to eat and came down to fight. Within about an hour their centre was gone and the viceroy taken. García Camba saw soldiers who would not rally, and says that they killed a captain who tried to make them.",
        evidence: "fact",
        studies: ["ayacucho"],
        refs: [
          { source: 2, locator: "pp. 298–309" },
          { source: 0, locator: "pp. 192–201" },
          { source: 3, locator: "pp. 61–69" },
        ],
      },
      {
        title: "The end in the south",
        text: "The capitulation gave up Peru as far as the Desaguadero. Beyond that river Olañeta would not hear of it. The towns behind him declared for the republic one after another, and in April 1825 his own troops turned on him. Upper Peru became Bolivia. Rodil, at Callao, ate his horses and waited for a fleet until January 1826.",
        evidence: "fact",
        studies: ["ayacucho"],
        refs: [
          { source: 3, locator: "pp. 86–89" },
          { source: 0, locator: "pp. 231–247" },
        ],
      },
    ],
    sources: ayacuchoSources,
  },
  "scott-s-campaign-of-1847": {
    summary:
      "The American march from Veracruz to Mexico City between March and September 1847, and the peace that followed.",
    narrative: [
      {
        title: "The landing",
        text: "Scott had asked for more men and got fewer than twelve thousand. They went ashore near Veracruz in one day in March without a fight. The city was shelled and occupied on the 29th. He needed to be out of the lowlands before the yellow fever season.",
        evidence: "fact",
        studies: [],
        refs: [
          { source: 1, locator: "pp. 414–430" },
          { source: 3, locator: "pp. 41–42" },
        ],
      },
      {
        title: "Cerro Gordo",
        text: "Santa Anna left the capital on 2 April to stop him on the road to Jalapa. His engineers told him that the hills on his left could be passed. He said that a rabbit could not get through. On 18 April the Americans came that way. Scott reports about 3,000 prisoners and 43 guns.",
        evidence: "fact",
        studies: [],
        refs: [
          { source: 3, locator: "pp. 41–59" },
          { source: 1, locator: "pp. 437–443" },
        ],
      },
      {
        title: "A halt at Puebla",
        text: "Many of Scott’s volunteers would not sign on again and went home. He waited at Puebla for others until August and then gave up his line to the sea. In the city Santa Anna put together a new army out of the garrison, the Army of the North and the National Guard.",
        evidence: "fact",
        studies: ["mexico-city-1847"],
        refs: [
          { source: 3, locator: "pp. 63–64, 92–93" },
          { source: 1, locator: "pp. 453–460, 530" },
          { source: 0, locator: "pp. 238–268" },
        ],
      },
      {
        title: "Padierna and Churubusco",
        text: "Two quarrelling generals were more use to Scott than a division. Valencia stayed at Padierna against orders, and Santa Anna watched his troops being beaten and did not come. In the convent of Churubusco the National Guard fought until its cartridges were gone. Many of them had been given the wrong calibre.",
        evidence: "interpretation",
        studies: ["mexico-city-1847"],
        refs: [
          { source: 0, locator: "pp. 268–299" },
          { source: 3, locator: "pp. 99–120" },
        ],
      },
      {
        title: "Truce and mill",
        text: "Trist met Mexican commissioners during the armistice, and nothing came of it. On 8 September Worth attacked Molino del Rey at dawn. It was the bloodiest day of the campaign for the number engaged. A staff officer called it a sad mistake.",
        evidence: "fact",
        studies: ["mexico-city-1847"],
        refs: [
          { source: 1, locator: "pp. 499–505, 530–531" },
          { source: 3, locator: "pp. 140–147" },
          { source: 0, locator: "pp. 335–346" },
        ],
      },
      {
        title: "Chapultepec and the gates",
        text: "Nicolás Bravo held the hill with 832 men. He asked for more, and few came. The ladders arrived late, the walls were climbed about half past nine, and cadets of the college were among the last to fight. By night both western gates had gone. Santa Anna’s council decided to leave.",
        evidence: "fact",
        studies: ["mexico-city-1847"],
        refs: [
          { source: 2, locator: "pp. 249, 263–265" },
          { source: 0, locator: "pp. 355–373" },
          { source: 3, locator: "pp. 154–163" },
        ],
      },
      {
        title: "Occupation and treaty",
        text: "For more than a day there was firing from the roofs. Then the city lived under an American governor. The treaty was signed on 2 February 1848 by a commissioner whom his own president had dismissed.",
        evidence: "fact",
        studies: ["mexico-city-1847"],
        refs: [
          { source: 0, locator: "pp. 374–376" },
          { source: 1, locator: "pp. 526–529" },
          { source: 3, locator: "pp. 236–242" },
        ],
      },
    ],
    sources: mexicoCity1847Sources,
  },
  "bolivar-s-new-granada-campaign-of-1819": {
    summary:
      "Bolívar’s march from the plains of Venezuela over the Andes into New Granada, from Mantecal in May to Santa Fe in August 1819.",
    narrative: [
      {
        title: "A plan kept secret",
        text: "Bolívar set out from Mantecal in late May with the army of the plains. Páez was to invade New Granada by Cúcuta at the same time and did not. The staff letter says that the plan was kept so secret that the Spaniards waited for the army on the easier roads.",
        evidence: "fact",
        studies: [],
        refs: [
          { source: 0, locator: "pp. 664–665, 679, 685" },
          { source: 2, locator: "pp. 7–9" },
        ],
      },
      {
        title: "Over the Pisba",
        text: "For a month the army waded through the flooded plains of Casanare. In four marches over the mountains, Bolívar wrote, it lost nearly all its transport and the cattle it drove with it. The British legion lost a quarter of its men. Vowell says that the army reached the valley of Sogamoso before the royalist commander knew it had crossed.",
        evidence: "fact",
        studies: ["boyaca"],
        refs: [
          { source: 0, locator: "pp. 666–668, 676" },
          { source: 3, locator: "pp. 167–168" },
        ],
      },
      {
        title: "Barreiro waits",
        text: "Torrente writes that Morillo had sent Barreiro, a young artillery officer, to command the division, and that he refused to hand over to the more experienced Calzada when the viceroy sent him. The patriot letter admits that the royalists made good their losses, paid their men well and lost only one deserter. Barreiro held strong positions and waited for help.",
        evidence: "interpretation",
        studies: ["boyaca"],
        refs: [
          { source: 1, locator: "pp. 533–535" },
          { source: 2, locator: "pp. 5–6" },
          { source: 0, locator: "pp. 673–674, 679" },
        ],
      },
      {
        title: "Vargas",
        text: "On 25 July the royalists caught the patriots in the marsh of Vargas. Barreiro’s report says that despair gave the enemy unexampled courage. Both sides had heavy losses; Torrente claims that one company of grenadiers saved the royal army.",
        evidence: "fact",
        studies: ["boyaca"],
        refs: [
          { source: 0, locator: "pp. 677–679" },
          { source: 1, locator: "pp. 535–536" },
          { source: 3, locator: "pp. 168–169" },
        ],
      },
      {
        title: "Recruits in ponchos",
        text: "Martial law brought in peasants in woollen ruanas who had never held a gun. Within days 800 of them were drilled into companies. Then Bolívar marched round Barreiro by night and entered Tunja, where the people clothed his army from the royal stores.",
        evidence: "fact",
        studies: ["boyaca"],
        refs: [
          { source: 0, locator: "pp. 680–681" },
          { source: 2, locator: "pp. 6–7, 9–10" },
        ],
      },
      {
        title: "The bridge and the capital",
        text: "At Boyacá the royal army surrendered almost whole. The viceroy left Santa Fe as soon as the news came, and many Spanish families fled on foot towards Honda. Bolívar entered the capital on 10 August and sent columns to the provinces, which went over without a fight.",
        evidence: "fact",
        studies: ["boyaca"],
        refs: [
          { source: 0, locator: "pp. 682–689" },
          { source: 4, locator: "pp. 537–539" },
          { source: 1, locator: "pp. 536–539" },
        ],
      },
      {
        title: "The prisoners",
        text: "Bolívar proposed an exchange of prisoners to the viceroy. While he was away Santander had Barreiro and 38 officers shot in the main square on 11 October. O’Leary calls it a cowardly crime; Torrente lays it on Bolívar. The letter published by Santander praises Bolívar for never ordering a death.",
        evidence: "interpretation",
        studies: ["boyaca"],
        refs: [
          { source: 0, locator: "pp. 690–693" },
          { source: 1, locator: "p. 536" },
          { source: 2, locator: "p. 13" },
        ],
      },
    ],
    sources: boyacaSources,
  },
  "waikato-campaign-of-1863-1864": {
    summary:
      "The British invasion of the Waikato, the heart of the Māori King movement, from the crossing of the Mangatāwhiri in July 1863 to Ōrākau in April 1864.",
    narrative: [
      {
        title: "The King and the press",
        text: "The King movement chose Pōtatau te Wherowhero in 1857. In the Waikato the King’s newspaper and the government’s answered each other. On 24 March 1863 eighty armed Ngāti Maniapoto entered Te Awamutu and took away Gorst’s printing press, while Rewi Maniapoto sat nearby.",
        evidence: "fact",
        studies: [],
        refs: [
          { source: 0, locator: "pp. 145–147" },
          { source: 3, locator: "pp. 336–341" },
        ],
      },
      {
        title: "Into the Waikato",
        text: "On 12 July 1863 the first troops crossed the Mangatāwhiri. Military settlers were promised farms from the land that would be confiscated. On 20 November the army stormed Rangiriri and took many prisoners, whose fate the Māori did not forget.",
        evidence: "fact",
        studies: [],
        refs: [
          { source: 0, locator: "pp. 237, 245, 317" },
          { source: 2, locator: "pp. 209–210" },
        ],
      },
      {
        title: "Rangiaowhia",
        text: "In February 1864 the troops entered Rangiaowhia behind the Māori lines. Gudgeon tells that Colonel Nixon called on men in a house to surrender, was shot, and that the house was burned with its defenders.",
        evidence: "fact",
        studies: [],
        refs: [
          { source: 0, locator: "pp. 341–345" },
          { source: 4, locator: "pp. 17–18" },
        ],
      },
      {
        title: "Ōrākau",
        text: "At the end of March the tribes built a new fort near Kihikihi. It held for three days, and most of its people broke out when it could hold no longer.",
        evidence: "fact",
        studies: ["orakau"],
        refs: [
          { source: 0, locator: "pp. 355–397" },
          { source: 1, locator: "pp. 159–174" },
          { source: 2, locator: "pp. 204–209" },
        ],
      },
      {
        title: "The Pūniu line",
        text: "The army stopped at the Pūniu and the King movement built new forts beyond it. The war turned to Tauranga. The government confiscated land up to the river and settled soldiers on it.",
        evidence: "fact",
        studies: ["orakau"],
        refs: [
          { source: 0, locator: "pp. 397–402" },
          { source: 2, locator: "p. 210" },
          { source: 1, locator: "p. 175" },
        ],
      },
    ],
    sources: orakauSources,
  },
  "allied-invasion-of-paraguay-of-1866": {
    summary:
      "The allied crossing into Paraguay in April 1866 and the battles at the Estero Bellaco and Tuyutí that destroyed López’s first army.",
    narrative: [
      {
        title: "A war on the rivers",
        text: "The war began on the rivers that were Paraguay’s only road to the sea. After its invasions of Brazil and Argentina had failed, Paraguay had to defend its own soil.",
        evidence: "fact",
        studies: [],
        refs: [
          { source: 0, locator: "pp. 25–26, 58–60, 76–80" },
          { source: 2, locator: "pp. 1–2" },
        ],
      },
      {
        title: "Across the Paraná",
        text: "In mid-April 1866 the allies crossed the Paraná and camped on its banks. López left his lines at Paso de la Patria without a fight.",
        evidence: "fact",
        studies: [],
        refs: [
          { source: 4, locator: "p. 132" },
          { source: 2, locator: "pp. 2–4" },
        ],
      },
      {
        title: "Estero Bellaco",
        text: "On 2 May Díaz surprised Flores’s vanguard and took four guns before reinforcements drove his men back. Flores blamed Mitre, who he said had refused to move the camp.",
        evidence: "fact",
        studies: ["tuyuti"],
        refs: [
          { source: 0, locator: "pp. 134–139" },
          { source: 2, locator: "pp. 9–10" },
        ],
      },
      {
        title: "Tuyutí",
        text: "On 24 May López attacked the allied camp with most of his army. Centurión calls the day the tomb of the finest army the nation had.",
        evidence: "fact",
        studies: ["tuyuti"],
        refs: [
          { source: 0, locator: "pp. 140–149" },
          { source: 1, locator: "pp. 95–119" },
          { source: 3, locator: "pp. 20–26" },
        ],
      },
      {
        title: "Paralysis",
        text: "Instead of marching on, the allies stayed where they were for months. Paranhos asks why, and finds no reason that explains it. López rebuilt his army and fortified his lines towards Humaitá.",
        evidence: "interpretation",
        studies: ["tuyuti"],
        refs: [
          { source: 0, locator: "p. 150" },
          { source: 2, locator: "p. 43" },
          { source: 4, locator: "p. 133" },
        ],
      },
    ],
    sources: tuyutiSources,
  },
  "chinese-spring-offensive-of-1951": {
    summary:
      "The Chinese offensive of 22–30 April 1951 against the UN line north of Seoul, in which the British 29th Brigade fought on the Imjin and the Commonwealth brigade at Kapyong (Gapyeong).",
    narrative: [
      {
        title: "Before the offensive",
        text: "The Chinese had hoped for air support. Their engineers repaired airfields in North Korea, and American bombers struck them from 17 to 23 April. There would be no air cover. Peng planned to converge on Seoul with three army groups.",
        evidence: "fact",
        studies: [],
        refs: [
          { source: 0, locator: "pp. 378–381" },
          { source: 1, locator: "pp. 16–17" },
        ],
      },
      {
        title: "The front gives way",
        text: "The attack began on the night of 21–22 April. A South Korean division in the centre broke, and the British 27th Commonwealth Brigade, with Canadian and Australian battalions, stopped the Chinese at Kapyong (Gapyeong). In the west the Chinese crossed the Imjin.",
        evidence: "fact",
        studies: [],
        refs: [
          { source: 1, locator: "pp. 17–19" },
          { source: 2, locator: "col. 1190" },
        ],
      },
      {
        title: "The Glosters",
        text: "On the Imjin the 29th Brigade held for three days. Its left battalion was cut off on a hill near Solma-ri and, after attempts to relieve it failed, was destroyed.",
        evidence: "fact",
        studies: ["imjin-river-1951"],
        refs: [
          { source: 0, locator: "pp. 385–429" },
          { source: 2, locator: "cols 1190–1191" },
        ],
      },
      {
        title: "Seoul holds",
        text: "The Eighth Army fell back to a line north of Seoul by 28 April. The Chinese announced that they had destroyed more than 15,000 American, British and South Korean troops in eight days and retaken Kaesong (Gaeseong) and other towns.",
        evidence: "fact",
        studies: ["imjin-river-1951"],
        refs: [{ source: 1, locator: "pp. 19–20" }, { source: 3 }],
      },
      {
        title: "Two kinds of report",
        text: "In London Shinwell gave the House the British casualties and Van Fleet’s guess of 70,000 Chinese losses. In Beijing the People’s Daily quoted an American news agency on the loss of the Glosters. Peng’s report of 1953 counts 190,000 enemy destroyed in all five offensives.",
        evidence: "interpretation",
        studies: ["imjin-river-1951"],
        refs: [
          { source: 2, locator: "cols 1191–1192" },
          { source: 4 },
          { source: 5 },
        ],
      },
    ],
    sources: imjin1951Sources,
  },
};
