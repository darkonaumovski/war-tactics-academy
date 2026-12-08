import { it, expect } from "vitest";
import { research } from "../../data/research";
import commanders from "../../data/commanders.json";
import {
  researchSchema,
  commanderSchema,
  courseSchema,
} from "../../lib/validation";
import { battles, wars, campaigns, eras } from "../../data/catalog";
import { courses } from "../../data/learning";
it("validates source-backed analyses and the commander corpus", () => {
  expect(researchSchema.parse(research)).toHaveLength(189);
  expect(commanderSchema.parse(commanders)).toHaveLength(156);
});
it("provides 189 unique engagement slugs and a connected hierarchy", () => {
  expect(battles).toHaveLength(189);
  expect(new Set(battles.map((b) => b.slug)).size).toBe(189);
  for (const b of battles) {
    expect(wars.some((w) => w.slug === b.warId)).toBe(true);
    expect(
      campaigns.some((c) => c.slug === b.campaignId && c.warId === b.warId),
    ).toBe(true);
    expect(eras.some((e) => e.id === b.eraId)).toBe(true);
    expect(b.lat).toBeGreaterThanOrEqual(-90);
    expect(b.lat).toBeLessThanOrEqual(90);
  }
});
it("orders engagements in the same year by date", () => {
  const order = battles.map((b) => b.slug);
  for (const [earlier, later] of [
    ["tyre", "gaza-332-bce"],
    ["gergovia", "alesia"],
    ["dyrrhachium", "pharsalus"],
    ["toulon", "vendemiaire"],
    ["vendemiaire", "montenotte"],
    ["montenotte", "lodi"],
    ["castiglione", "arcole"],
    ["acre", "aboukir-1799"],
    ["eylau", "friedland"],
    ["eckmuhl", "aspern-essling"],
    ["aspern-essling", "wagram"],
    ["smolensk-1812", "borodino"],
    ["borodino", "maloyaroslavets"],
    ["maloyaroslavets", "berezina"],
    ["lutzen-1813", "bautzen"],
    ["bautzen", "dresden"],
    ["dresden", "leipzig"],
    ["leipzig", "hanau"],
    ["la-rothiere", "six-days-campaign"],
    ["six-days-campaign", "laon"],
    ["laon", "arcis-sur-aube"],
    ["ligny", "waterloo"],
    ["cer", "tannenberg"],
    ["tannenberg", "marne-1914"],
    ["marne-1914", "first-ypres"],
    ["first-ypres", "kolubara"],
    ["gallipoli", "second-ypres"],
    ["second-ypres", "belgrade-1915"],
    ["syrmia-1914", "drina-1914"],
    ["drina-1914", "kolubara"],
    ["invasion-of-serbia-1915", "serbian-retreat-1915"],
    ["mojkovac", "verdun"],
    ["verdun", "jutland"],
    ["jutland", "brusilov-offensive"],
    ["brusilov-offensive", "somme"],
    ["somme", "kajmakcalan"],
    ["toplica-uprising", "passchendaele"],
    ["passchendaele", "caporetto"],
    ["caporetto", "cambrai-1917"],
    ["kajmakcalan", "monastir-1916"],
    ["operation-michael", "amiens-1918"],
    ["amiens-1918", "dobro-pole"],
    ["dobro-pole", "megiddo-1918"],
    ["megiddo-1918", "meuse-argonne"],
    ["megiddo-1918", "liberation-of-serbia-1918"],
    ["dobro-pole", "liberation-of-serbia-1918"],
    ["france-1940", "battle-of-britain"],
    ["barbarossa", "moscow-1941"],
    ["moscow-1941", "pearl-harbor"],
    ["pearl-harbor", "singapore-1942"],
    ["poland-1939", "battle-of-the-atlantic"],
    ["coral-sea", "midway"],
    ["midway", "guadalcanal"],
    ["guadalcanal", "el-alamein"],
    ["imphal-kohima", "normandy"],
    ["normandy", "bagration"],
    ["bagration", "market-garden"],
    ["market-garden", "leyte-gulf"],
    ["leyte-gulf", "battle-of-the-bulge"],
    ["iwo-jima", "okinawa"],
    ["okinawa", "berlin-1945"],
    ["midway", "el-alamein"],
  ])
    expect(order.indexOf(earlier), later).toBeLessThan(order.indexOf(later));
});
it("links all commander assignments to real engagement records", () => {
  for (const c of commanders)
    for (const slug of c.battleSlugs)
      expect(battles.some((b) => b.slug === slug)).toBe(true);
});
it("has source-backed examples and valid answers in every lesson", () => {
  for (const course of courses)
    for (const l of course.lessons) {
      expect(l.paragraphs.length).toBeGreaterThanOrEqual(3);
      expect(
        l.battleSlugs.every((s) => research.some((r) => r.slug === s)),
      ).toBe(true);
      for (const q of l.questions) {
        expect(q.answer).toBeGreaterThanOrEqual(0);
        expect(q.answer).toBeLessThan(q.choices.length);
      }
    }
});
it("validates the ten learning paths and the advanced studies in order", () => {
  const parsed = courseSchema.parse(courses);
  expect(parsed.map((c) => c.slug)).toEqual([
    "foundations",
    "classical-warfare",
    "alexanders-campaigns",
    "rome-at-war",
    "napoleonic-warfare",
    "napoleons-campaigns",
    "industrial-world-wars",
    "first-world-war",
    "second-world-war",
    "serbian-front",
    "weighing-the-witnesses",
    "fourteen-decisions",
    "rome-in-ten-decisions",
    "first-world-war-in-ten-decisions",
    "reading-across-the-volumes",
  ]);
  // "Advanced" names only the advanced format, whose courses come last.
  expect(
    parsed.filter((c) => c.level === "Advanced").map((c) => c.slug),
  ).toEqual([
    "weighing-the-witnesses",
    "fourteen-decisions",
    "rome-in-ten-decisions",
    "first-world-war-in-ten-decisions",
    "reading-across-the-volumes",
  ]);
  for (const course of parsed) {
    const slugs = course.lessons.map((l) => l.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    if (course.level !== "Advanced")
      expect(course.lessons.length).toBeGreaterThanOrEqual(5);
  }
});
it("gives every extended-path lesson a diagram, seminar and traceable sources", () => {
  for (const slug of [
    "classical-warfare",
    "alexanders-campaigns",
    "rome-at-war",
    "napoleons-campaigns",
    "industrial-world-wars",
    "first-world-war",
    "second-world-war",
    "serbian-front",
  ]) {
    const course = courses.find((c) => c.slug === slug)!;
    for (const l of course.lessons) {
      expect(l.diagram?.length, l.slug).toBeGreaterThanOrEqual(2);
      expect(l.seminar?.prompt, l.slug).toBeTruthy();
      // A lesson without its own reading must lean on a referenced battle study.
      expect(
        (l.sources?.length ?? 0) + l.battleSlugs.length,
        l.slug,
      ).toBeGreaterThan(0);
    }
  }
});
it("gives profile bibliographies annotated, unique sources that include the linked one", () => {
  const withBibliography = commanderSchema
    .parse(commanders)
    .filter((c) => c.bibliography);
  expect(withBibliography.map((c) => c.slug)).toEqual([
    "alexander-the-great",
    "darius-iii",
    "porus",
    "parmenion",
    "antipater",
    "spitamenes",
    "hannibal-barca",
    "scipio-africanus",
    "quintus-fabius-maximus",
    "hasdrubal-barca",
    "masinissa",
    "marcus-licinius-crassus",
    "pompey",
    "julius-caesar",
    "titus-labienus",
    "vercingetorix",
    "mark-antony",
    "augustus",
    "marcus-agrippa",
    "arminius",
    "boudica",
    "titus",
    "constantine-i",
    "flavius-aetius",
    "attila",
    "belisarius",
    "khalid-ibn-al-walid",
    "genghis-khan",
    "subutai",
    "saladin",
    "richard-i",
    "mehmed-ii",
    "yi-sun-sin",
    "won-gyun",
    "gwon-yul",
    "ryu-seong-ryong",
    "chen-lin",
    "oda-nobunaga",
    "tokugawa-ieyasu",
    "gustavus-adolphus",
    "john-churchill",
    "frederick-the-great",
    "nader-shah",
    "shivaji",
    "alexander-suvorov",
    "napoleon-bonaparte",
    "louis-nicolas-davout",
    "michel-ney",
    "joachim-murat",
    "andre-massena",
    "jean-lannes",
    "louis-alexandre-berthier",
    "jean-de-dieu-soult",
    "emmanuel-de-grouchy",
    "bon-adrien-jeannot-de-moncey",
    "jean-baptiste-jourdan",
    "pierre-francois-charles-augereau",
    "jean-baptiste-bernadotte",
    "guillaume-marie-anne-brune",
    "edouard-mortier",
    "jean-baptiste-bessieres",
    "francois-christophe-kellermann",
    "francois-joseph-lefebvre",
    "dominique-catherine-de-perignon",
    "jean-mathieu-philibert-serurier",
    "claude-victor-perrin",
    "jacques-etienne-macdonald",
    "nicolas-charles-oudinot",
    "louis-gabriel-suchet",
    "laurent-de-gouvion-saint-cyr",
    "jozef-poniatowski",
    "arthur-wellesley",
    "william-carr-beresford",
    "rowland-hill",
    "john-moore",
    "joseph-bonaparte",
    "auguste-de-marmont",
    "gebhard-leberecht-von-blucher",
    "august-von-gneisenau",
    "gerhard-von-scharnhorst",
    "archduke-charles",
    "karl-philipp-schwarzenberg",
    "mikhail-kutuzov",
    "pyotr-bagration",
    "barclay-de-tolly",
    "levin-von-bennigsen",
    "ulysses-s-grant",
    "robert-e-lee",
    "william-t-sherman",
    "george-g-meade",
    "thomas-j-jackson",
    "james-longstreet",
    "philip-h-sheridan",
    "helmuth-von-moltke",
    "shaka",
    "menelik-ii",
    "togo-heihachiro",
    "ferdinand-foch",
    "douglas-haig",
    "aleksei-brusilov",
    "mustafa-kemal-ataturk",
    "radomir-putnik",
    "stepa-stepanovic",
    "zivojin-misic",
    "petar-bojovic",
    "crown-prince-alexander",
    "pavle-jurisic-sturm",
    "kosta-pecanac",
    "oskar-potiorek",
    "franz-conrad-von-hotzendorf",
    "hermann-kovess",
    "stjepan-sarkotic",
    "august-von-mackensen",
    "erich-von-falkenhayn",
    "max-von-gallwitz",
    "hans-von-seeckt",
    "otto-von-below",
    "joseph-joffre",
    "helmuth-von-moltke-the-younger",
    "paul-von-hindenburg",
    "erich-ludendorff",
    "john-jellicoe",
    "reinhard-scheer",
    "philippe-petain",
    "louis-franchet-desperey",
    "adolphe-guillaumat",
    "edmund-allenby",
    "john-j-pershing",
    "john-monash",
    "arthur-currie",
    "georgy-zhukov",
    "konstantin-rokossovsky",
    "ivan-konev",
    "vasily-chuikov",
    "dwight-d-eisenhower",
    "bernard-montgomery",
    "hugh-dowding",
    "william-slim",
    "orde-wingate",
    "joseph-stilwell",
    "louis-mountbatten",
    "george-s-patton",
    "erwin-rommel",
    "gerd-von-rundstedt",
    "erich-von-manstein",
    "heinz-guderian",
    "walter-model",
    "karl-donitz",
    "chester-w-nimitz",
    "william-halsey",
    "raymond-spruance",
    "isoroku-yamamoto",
    "tomoyuki-yamashita",
    "tadamichi-kuribayashi",
    "douglas-macarthur",
    "vo-nguyen-giap",
  ]);
  for (const c of withBibliography) {
    const list = c.bibliography!;
    expect(list.length, c.slug).toBeGreaterThanOrEqual(3);
    expect(new Set(list.map((s) => s.url)).size, c.slug).toBe(list.length);
    expect(list[0].url, c.slug).toBe(c.source.url);
  }
  // A profile whose bibliography omits its linked source is rejected.
  const [grant] = withBibliography.filter((c) => c.slug === "ulysses-s-grant");
  expect(() =>
    commanderSchema.parse([
      {
        ...grant,
        bibliography: [
          ...grant.bibliography!.slice(1),
          { ...grant.bibliography![1], url: "https://example.org/other" },
        ],
      },
    ]),
  ).toThrow();
});
