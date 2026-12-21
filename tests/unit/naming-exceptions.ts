// Strings that still carry a form ruled out by docs/NAMING_STYLE.md, by form and
// record, with the number of times. Batches N1–N3 empty it; the test fails when
// a count goes up or a new record appears, and asks for the entry to be
// lowered or removed when a fix lands.
export const remaining: Record<string, Record<string, number>> = {
  "Tōgō Heihachirō": {
    "commander:togo-heihachiro": 1,
    "media:togo-portrait-ndl": 1,
    "study:tsushima": 2,
  },
  "Yamamoto Isoroku": {
    "media:yamamoto-portrait-ndl": 1,
    "study:pearl-harbor": 1,
  },
  "Nagumo Chūichi": {
    "study:pearl-harbor": 1,
  },
  "Kuribayashi Tadamichi": {
    "study:iwo-jima": 2,
  },
  Yarmuk: {
    "campaign:conquest-of-syria": 4,
    "commander:khalid-ibn-al-walid": 3,
    "study:yarmouk": 5,
    "war:byzantine-arab": 2,
  },
  "ʿAyn Jālūt": {
    "campaign:campaign-in-syria-and-palestine": 2,
  },
  "Ayn Jalut": {
    "war:mongol": 1,
  },
  "Baha al-Din": {
    "diagram:arsuf": 1,
    "study:arsuf": 15,
  },
  "Bahā' al-Dīn": {
    "diagram:hattin": 2,
    "study:hattin": 9,
  },
  "Ibn Shaddād": {
    "study:hattin": 1,
  },
  Chinggis: {
    "battle:yehuling": 1,
    "campaign:campaign-of-1211-against-the-jin": 6,
    "commander:genghis-khan": 2,
    "commander:subutai": 1,
    "study:karnal": 1,
    "study:yehuling": 8,
    "war:mongol-jin": 5,
  },
  "Nadir Shah": {
    "campaign:indian-campaign-of-1738-1739": 3,
    "study:karnal": 3,
  },
  Hülegü: {
    "campaign:campaign-in-syria-and-palestine": 2,
    "study:ain-jalut": 6,
    "war:mongol": 1,
  },
  Temüjin: {
    "commander:genghis-khan": 1,
    "study:yehuling": 2,
  },
  Menilek: {
    "campaign:adwa-campaign": 6,
  },
  Massena: {
    "diagram:arcole": 4,
    "diagram:aspern-essling": 6,
    "diagram:bussaco-torres-vedras-1810": 9,
    "diagram:castiglione": 11,
    "diagram:eckmuhl": 4,
    "diagram:lodi": 7,
    "diagram:montenotte": 9,
    "diagram:rivoli": 6,
    "diagram:wagram": 7,
    "diagram:zurich-1799": 6,
  },
  Kleber: {
    "diagram:aboukir-1799": 1,
    "diagram:acre": 6,
  },
  Serurier: {
    "diagram:castiglione": 3,
    "diagram:lodi": 3,
    "diagram:montenotte": 6,
    "diagram:rivoli": 1,
  },
  Senarmont: {
    "diagram:friedland": 2,
  },
  Menard: {
    "diagram:lodi": 4,
  },
  Phelippeaux: {
    "diagram:acre": 1,
  },
  Peronne: {
    "media:westpoint-map-wwone13": 1,
  },
  Jerome: {
    "campaign:russian-campaign-of-1812": 1,
  },
  Rhone: {
    "campaign:caesar-s-conquest-of-gaul-58-53-bce": 1,
    "diagram:bibracte": 1,
    "leadership:julius-caesar": 1,
    "study:bibracte": 5,
    "study:ticinus": 1,
  },
  Mondovi: {
    "commander:jean-mathieu-philibert-serurier": 2,
    "leadership:napoleons-marshals": 4,
  },
  Salo: {
    "leadership:napoleon-bonaparte": 2,
  },
  Cristobal: {
    "diagram:coral-sea": 1,
    "diagram:munda": 2,
  },
  Medellin: {
    "study:talavera-1809": 9,
  },
  Merida: {
    "study:badajoz-1812": 1,
  },
  Cadiz: {
    "commander:claude-victor-perrin": 1,
    "commander:jean-de-dieu-soult": 1,
    "leadership:arthur-wellesley": 3,
    "study:bailen-1808": 4,
    "study:salamanca-1812": 1,
  },
  Elvina: {
    "diagram:corunna-1809": 1,
    "study:corunna-1809": 9,
  },
  Arinez: {
    "diagram:vitoria-1813": 1,
    "study:vitoria-1813": 4,
  },
  Portina: {
    "diagram:talavera-1809": 4,
  },
  Carrion: {
    "study:corunna-1809": 2,
  },
  Santarem: {
    "battle:bussaco-torres-vedras-1810": 1,
    "campaign:peninsular-war": 1,
    "commander:andre-massena": 2,
    "study:bussaco-torres-vedras-1810": 4,
  },
  Kosciuszko: {
    "study:saratoga": 2,
  },
  Lwow: {
    "diagram:poland-1939": 1,
  },
  Bialystok: {
    "diagram:barbarossa": 2,
    "diagram:poland-1939": 1,
  },
  Poznan: {
    "diagram:poland-1939": 3,
  },
  Giap: {
    "campaign:northwestern-campaign-of-1953-1954": 4,
    "study:dien-bien-phu": 4,
  },
  "Điện Biên Phủ": {
    "commander:vo-nguyen-giap": 2,
    "war:indochina": 1,
  },
  Zürich: {
    "diagram:zurich-1799": 11,
  },
  Tojo: {
    "commander:tadamichi-kuribayashi": 1,
    "commander:tomoyuki-yamashita": 1,
    "leadership:william-slim": 7,
    "study:imphal-kohima": 3,
  },
  Hiryu: {
    "campaign:japanese-midway-operation": 2,
    "study:midway": 3,
  },
  Soryu: {
    "campaign:japanese-midway-operation": 1,
    "study:midway": 1,
  },
  Shokaku: {
    "campaign:solomon-islands-campaign": 1,
    "campaign:south-pacific-operations-of-1942": 1,
    "diagram:coral-sea": 5,
  },
  Shoho: {
    "campaign:south-pacific-operations-of-1942": 1,
    "diagram:coral-sea": 2,
  },
  Ryujo: {
    "campaign:solomon-islands-campaign": 1,
  },
  Kyōto: {
    "study:sekigahara": 1,
  },
  Ōsaka: {
    "diagram:sekigahara": 1,
    "leadership:alexander-the-great": 1,
    "study:sekigahara": 8,
  },
  Kutusov: {
    "diagram:austerlitz": 2,
    "diagram:borodino": 3,
    "diagram:maloyaroslavets": 11,
  },
  "Mikhail Barclay": {
    "study:smolensk-1812": 1,
  },
  Rozhdestvensky: {
    "commander:togo-heihachiro": 1,
  },
  Rokossovskiy: {
    "campaign:kursk-and-soviet-counteroffensives": 2,
  },
  Baylen: {
    "diagram:bailen-1808": 10,
    "study:bailen-1808": 15,
  },
  Busaco: {
    "commander:william-carr-beresford": 1,
    "diagram:bussaco-torres-vedras-1810": 3,
  },
  Buçaco: {
    "battle:bussaco-torres-vedras-1810": 1,
  },
  Auerstädt: {
    "diagram:jena-auerstedt": 5,
  },
  Auerstaedt: {
    "commander:louis-nicolas-davout": 1,
  },
  "Gouvion-Saint-Cyr": {
    "study:dresden": 6,
    "study:leipzig": 1,
  },
  Dyrrachium: {
    "commander:pompey": 2,
    "commander:titus-labienus": 1,
    "diagram:dyrrhachium": 1,
  },
  Mameluke: {
    "diagram:pyramids": 4,
  },
  Mamelukes: {
    "diagram:pyramids": 4,
  },
  Boudicca: {
    "commander:boudica": 1,
  },
  Trebbia: {
    "battle:trebia": 1,
    "commander:alexander-suvorov": 1,
    "commander:claude-victor-perrin": 1,
    "commander:jacques-etienne-macdonald": 3,
  },
  Rimnik: {
    "study:rymnik": 1,
  },
  "Yi Sun-shin": {
    "study:hansan-island": 1,
  },
  Pusan: {
    "study:tsushima": 2,
  },
  Noryangjin: {
    "commander:yi-sun-sin": 1,
  },
  Mahratta: {
    "study:pratapgad": 1,
  },
  "Market-Garden": {
    "campaign:north-west-europe-campaign": 2,
  },
  "Gorlice-Tarnów": {
    "campaign:serbian-campaign-of-1915": 1,
    "campaign:western-front-in-1915": 1,
  },
  "Flers-Courcelette": {
    "campaign:western-front-in-1916": 1,
    "leadership:douglas-haig": 1,
  },
};
