// Strings that still carry a form ruled out by docs/NAMING_STYLE.md, by form and
// record, with the number of times. Batch N1 cleared the text outside the
// diagrams; N2 and N3 empty the rest. The test fails when a count goes up or a
// new record appears, and asks for the entry to be lowered or removed when a
// fix lands.
export const remaining: Record<string, Record<string, number>> = {
  "Baha al-Din": {
    "diagram:arsuf": 1,
  },
  "Bahā' al-Dīn": {
    "diagram:hattin": 2,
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
  Cristobal: {
    "diagram:coral-sea": 1,
    "diagram:munda": 2,
  },
  Portina: {
    "diagram:talavera-1809": 4,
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
  Galliéni: {
    "diagram:marne-1914": 1,
  },
  Malmédy: {
    "diagram:battle-of-the-bulge": 2,
  },
  Zürich: {
    "diagram:zurich-1799": 11,
  },
  Shokaku: {
    "diagram:coral-sea": 5,
  },
  Shoho: {
    "diagram:coral-sea": 2,
  },
  Ōsaka: {
    "diagram:sekigahara": 1,
  },
  Kutusov: {
    "diagram:austerlitz": 2,
    "diagram:borodino": 3,
    "diagram:maloyaroslavets": 11,
  },
  Baylen: {
    "diagram:bailen-1808": 9,
  },
  Busaco: {
    "diagram:bussaco-torres-vedras-1810": 3,
  },
  Auerstädt: {
    "diagram:jena-auerstedt": 5,
  },
  Dyrrachium: {
    "diagram:dyrrhachium": 1,
  },
  Mameluke: {
    "diagram:pyramids": 4,
  },
  Mamelukes: {
    "diagram:pyramids": 4,
  },
};
