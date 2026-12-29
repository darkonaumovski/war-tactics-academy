import { it, expect } from "vitest";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { research } from "../../data/research";
import { researchSchema } from "../../lib/validation";
import {
  citationClass,
  citationProblems,
  isConverted,
  pageLocator,
  sectionNotes,
  shortTitle,
} from "../../lib/citations";
import { Sources } from "../../components/ui";

const studies = researchSchema.parse(research);
const converted = studies.filter(isConverted);

it("converts every study, in batches C0 to C36, to sentence-level citations", () => {
  expect(converted).toHaveLength(studies.length);
  expect(converted.map((s) => s.slug).sort()).toEqual([
    "aboukir-1799",
    "acre",
    "actium",
    "admin-box",
    "adrianople",
    "adwa",
    "agincourt",
    "ain-jalut",
    "alcacer-quibir",
    "alesia",
    "amiens-1918",
    "amoaful",
    "ankara",
    "arcis-sur-aube",
    "arcole",
    "arsuf",
    "aspern-essling",
    "assaye-1803",
    "atlanta-campaign",
    "austerlitz",
    "ayacucho",
    "bach-dang-1288",
    "badajoz-1812",
    "baecula",
    "bagration",
    "bailen-1808",
    "barbarossa",
    "battle-of-britain",
    "battle-of-the-atlantic",
    "battle-of-the-bulge",
    "bautzen",
    "belgrade-1915",
    "berezina",
    "berlin-1945",
    "bibracte",
    "blenheim",
    "borodino",
    "boyaca",
    "breitenfeld",
    "brusilov-offensive",
    "burgos-1812",
    "burma-1942",
    "busanpo",
    "bussaco-torres-vedras-1810",
    "cambrai-1917",
    "cannae",
    "caporetto",
    "carrhae",
    "castiglione",
    "catalaunian-plains",
    "cer",
    "chancellorsville",
    "chilcheollyang",
    "constantinople",
    "coral-sea",
    "corunna-1809",
    "crete-a-pierrot",
    "cynoscephalae",
    "danghangpo",
    "dara",
    "delhi-1857",
    "dennewitz",
    "dien-bien-phu",
    "dobro-pole",
    "dresden",
    "drina-1914",
    "dyrrhachium",
    "eckmuhl",
    "el-alamein",
    "eylau",
    "first-arakan",
    "first-ypres",
    "fort-donelson",
    "france-1940",
    "friedland",
    "gallabat",
    "gallipoli",
    "gaugamela",
    "gaza-332-bce",
    "gergovia",
    "gettysburg",
    "granicus",
    "gross-beeren",
    "guadalcanal",
    "hakata-bay-1281",
    "haldighati",
    "halicarnassus-334-bce",
    "hanau",
    "hansan-island",
    "hastings",
    "hattin",
    "hydaspes",
    "ilerda",
    "ilipa",
    "imjin-river-1951",
    "imphal-kohima",
    "invasion-of-serbia-1915",
    "isandlwana",
    "issus",
    "iwo-jima",
    "jaxartes",
    "jena-auerstedt",
    "jerusalem-70",
    "jutland",
    "kajmakcalan",
    "karnal",
    "katzbach",
    "kolubara",
    "kursk",
    "kut",
    "la-rothiere",
    "lake-trasimene",
    "laon",
    "leipzig",
    "leuthen",
    "leyte-gulf",
    "liberation-of-serbia-1918",
    "ligny",
    "lodi",
    "lutzen-1813",
    "malli-town-325-bce",
    "maloyaroslavets",
    "manzikert",
    "marathon",
    "marengo",
    "marj-dabiq-raydaniyya",
    "market-garden",
    "marne-1914",
    "megiddo-1918",
    "meiktila-mandalay",
    "metaurus",
    "meuse-argonne",
    "mexico-city-1847",
    "midway",
    "milvian-bridge",
    "mohi",
    "mojkovac",
    "monastir-1916",
    "montenotte",
    "moscow-1941",
    "munda",
    "myeongnyang",
    "nagashino",
    "new-carthage",
    "normandy",
    "noryang",
    "okinawa",
    "okpo",
    "operation-michael",
    "operation-thursday",
    "orakau",
    "panipat",
    "panipat-1761",
    "passchendaele",
    "pearl-harbor",
    "persian-gate",
    "petersburg",
    "pharsalus",
    "poland-1939",
    "port-arthur",
    "pratapgad",
    "pydna",
    "pyramids",
    "rangoon-1945",
    "red-cliffs",
    "rivoli",
    "romanija-1914",
    "rymnik",
    "sabis",
    "sacheon-1592",
    "salamanca-1812",
    "salsu",
    "saratoga",
    "second-ypres",
    "sedan",
    "sekigahara",
    "serbian-retreat-1915",
    "shiloh",
    "singapore-1942",
    "six-days-campaign",
    "smolensk-1812",
    "sogdian-rock",
    "somme",
    "spotsylvania",
    "stalingrad",
    "syrmia-1914",
    "talavera-1809",
    "talikota",
    "tannenberg",
    "tenochtitlan-1521",
    "teutoburg",
    "thebes-335-bce",
    "ticinus",
    "tondibi",
    "toplica-uprising",
    "toulon",
    "trebia",
    "tsushima",
    "tuyuti",
    "tyre",
    "ulm",
    "vendemiaire",
    "verdun",
    "vicksburg",
    "vitoria-1813",
    "wagram",
    "waterloo",
    "watling-street",
    "wilderness",
    "yarmouk",
    "yehuling",
    "zama",
    "zurich-1799",
  ]);
});

it("gives every sentence of a converted study a reference and a locator where one is needed", () => {
  for (const study of converted) {
    expect(citationProblems(study), study.slug).toEqual([]);
    for (const s of study.sections) {
      expect(s.sentences?.length, `${study.slug}: ${s.title}`).toBeTruthy();
      // The section text is the sentences joined, and its refs are theirs.
      expect(s.text).toBe(s.sentences!.map((x) => x.text).join(" "));
      expect(s.refs!.length).toBeGreaterThan(0);
    }
  }
});

it("leaves every other study's sections as they were", () => {
  for (const study of studies.filter((s) => !isConverted(s))) {
    expect(citationProblems(study)).toEqual([]);
    for (const s of study.sections) expect(s.sentences).toBeUndefined();
  }
});

it("rejects a section with both text and sentences, and one with neither", () => {
  // Every study is now converted, so build a block-of-text section from the
  // first study's first section, with section-level refs.
  const study = research[0];
  const first = study.sections[0] as {
    title: string;
    evidence: string;
    sentences: { text: string; refs: object[] }[];
  };
  const section = {
    title: first.title,
    evidence: first.evidence,
    text: first.sentences.map((x) => x.text).join(" "),
    refs: first.sentences[0].refs,
  };
  const bad = (s: object) =>
    researchSchema.safeParse([
      { ...study, sections: [s, ...study.sections.slice(1)] },
    ]).success;
  expect(bad(section)).toBe(true);
  expect(
    bad({ ...section, sentences: [{ text: "x.", refs: [{ source: 0 }] }] }),
  ).toBe(false);
  expect(bad({ title: section.title, evidence: section.evidence })).toBe(false);
});

it("finds the problems the checks are for", () => {
  const study = studies.find((s) => s.slug === "tuyuti")!;
  const broken = {
    ...study,
    sections: study.sections.map((s, i) =>
      i === 0
        ? {
            ...s,
            sentences: [
              { text: "In 1864 the war began.", refs: [{ source: 0 }] },
              { text: "It went badly.", refs: [{ source: 9 }] },
            ],
          }
        : s,
    ),
  };
  expect(citationProblems(broken)).toEqual([
    "tuyuti: Historical background, sentence 1: a book needs a page locator",
    "tuyuti: Historical background, sentence 1: a number or quotation needs a located reference",
    "tuyuti: Historical background, sentence 2: source 9 does not exist",
  ]);
});

it("classifies sources and page locators", () => {
  expect(citationClass("https://archive.org/details/x")).toBe("book");
  expect(
    citationClass(
      "https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Polybius/3*.html",
    ),
  ).toBe("text");
  expect(citationClass("https://www.britannica.com/event/x")).toBe("article");
  expect(
    citationClass(
      "https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Trebia",
    ),
  ).toBe("article");
  expect(
    citationClass(
      "https://en.wikisource.org/wiki/From_the_Founding_of_the_City/Book_21",
    ),
  ).toBe("text");
  expect(citationClass("https://www.gutenberg.org/ebooks/12582")).toBe("text");
  expect(pageLocator.test("pp. 143–146")).toBe(true);
  expect(pageLocator.test("title page")).toBe(true);
  expect(pageLocator.test("3.113")).toBe(false);
});

it("numbers each section's notes in order of first use and merges repeats", () => {
  const { notes, marks } = sectionNotes([
    { refs: [{ source: 0, locator: "p. 1" }] },
    { refs: [{ source: 1 }, { source: 0, locator: "p. 1" }] },
    { refs: [{ source: 0, locator: "p. 2" }] },
  ]);
  expect(notes.map((n) => n.n)).toEqual([1, 2, 3]);
  expect(marks).toEqual([[1], [2, 1], [3]]);
  expect(
    shortTitle({
      title:
        "George Thompson, The War in Paraguay, with a Historical Sketch (London: Longmans, 1869)",
      url: "https://archive.org/details/x",
      publisher: "Internet Archive",
    }),
  ).toBe("George Thompson, The War in Paraguay");
});

it("labels the kind of a source in the source list", () => {
  const html = renderToStaticMarkup(
    createElement(Sources, {
      sources: [
        {
          title: "A",
          url: "https://example.org/a",
          publisher: "P",
          kind: "primary",
        },
        { title: "B", url: "https://example.org/b", publisher: "Q" },
      ],
    }),
  );
  expect(html).toContain("Primary source");
  expect(html.match(/source-kind/g)).toHaveLength(1);
});
