import { it, expect } from "vitest";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { diagrams as records } from "../../data/diagrams";
import { research } from "../../data/research";
import { battles } from "../../data/catalog";
import {
  diagrams,
  diagramSchema,
  diagramFor,
  diagramProblems,
} from "../../lib/diagrams";
import {
  BattleDiagram,
  visible,
  viewBoxOf,
} from "../../components/battle-diagram";

it("validates every battle diagram and its references", () => {
  expect(records.map((d) => diagramSchema.parse(d).slug)).toEqual(
    diagrams.map((d) => d.slug),
  );
  expect(new Set(diagrams.map((d) => d.slug)).size).toBe(diagrams.length);
  for (const d of diagrams) expect(diagramProblems(d), d.slug).toEqual([]);
});

it("follows the study's phases and gives each phase a text equivalent", () => {
  for (const d of diagrams) {
    const study = research.find((r) => r.slug === d.slug);
    expect(study, d.slug).toBeDefined();
    expect(
      battles.some((b) => b.slug === d.slug),
      d.slug,
    ).toBe(true);
    expect(
      d.phases.map((p) => p.title),
      d.slug,
    ).toEqual(study!.phases.map((p) => p.title));
    for (const p of d.phases) {
      expect(p.text.length, `${d.slug}: ${p.title}`).toBeGreaterThan(120);
      expect(p.units.length + p.moves.length).toBeGreaterThan(0);
    }
  }
});

it("draws the battles of batches D0 to D10, E1 to E5, F1 and F2 and leaves the others to the schematic", () => {
  expect(diagrams.map((d) => d.slug).sort()).toEqual([
    "aboukir-1799",
    "acre",
    "actium",
    "admin-box",
    "adwa",
    "agincourt",
    "alesia",
    "amiens-1918",
    "arcis-sur-aube",
    "arcole",
    "arsuf",
    "aspern-essling",
    "assaye-1803",
    "atlanta-campaign",
    "austerlitz",
    "badajoz-1812",
    "baecula",
    "bagration",
    "bailen-1808",
    "barbarossa",
    "battle-of-britain",
    "battle-of-the-atlantic",
    "battle-of-the-bulge",
    "bautzen",
    "berezina",
    "berlin-1945",
    "bibracte",
    "blenheim",
    "borodino",
    "breitenfeld",
    "brusilov-offensive",
    "burgos-1812",
    "burma-1942",
    "bussaco-torres-vedras-1810",
    "cambrai-1917",
    "cannae",
    "caporetto",
    "castiglione",
    "cer",
    "chancellorsville",
    "constantinople",
    "coral-sea",
    "corunna-1809",
    "crete-a-pierrot",
    "cynoscephalae",
    "dara",
    "delhi-1857",
    "dennewitz",
    "dobro-pole",
    "dresden",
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
    "halicarnassus-334-bce",
    "hanau",
    "hastings",
    "hattin",
    "hydaspes",
    "ilerda",
    "ilipa",
    "imjin-river-1951",
    "imphal-kohima",
    "invasion-of-serbia-1915",
    "issus",
    "iwo-jima",
    "jaxartes",
    "jena-auerstedt",
    "jutland",
    "kajmakcalan",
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
    "marathon",
    "marengo",
    "market-garden",
    "marne-1914",
    "megiddo-1918",
    "meiktila-mandalay",
    "metaurus",
    "meuse-argonne",
    "mexico-city-1847",
    "midway",
    "mohi",
    "monastir-1916",
    "montenotte",
    "moscow-1941",
    "munda",
    "new-carthage",
    "normandy",
    "okinawa",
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
    "pydna",
    "pyramids",
    "rangoon-1945",
    "rivoli",
    "sabis",
    "salamanca-1812",
    "saratoga",
    "second-ypres",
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
    "talavera-1809",
    "tannenberg",
    "tenochtitlan-1521",
    "thebes-335-bce",
    "ticinus",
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
    "wilderness",
    "zama",
    "zurich-1799",
  ]);
  expect(diagramFor("adrianople")).toBeUndefined();
});

it("draws a north arrow only where the diagram knows its orientation", () => {
  const draw = (slug: string) =>
    renderToStaticMarkup(
      createElement(BattleDiagram, { diagram: diagramFor(slug)!, phase: 0 }),
    );
  expect(diagramFor("ilipa")!.north).toBeUndefined();
  expect(draw("ilipa")).not.toContain("diagram-north");
  expect(draw("trebia")).toContain("diagram-north");
});

it("shows a disputed placement only for its chosen alternative", () => {
  const cannae = diagramFor("cannae")!;
  const units = cannae.phases[0].units;
  const first = visible(units, "first");
  const second = visible(units, "second");
  expect(first.length).toBeGreaterThan(0);
  expect(second.length).toBeGreaterThan(0);
  expect(first.every((u) => u.variant !== "second")).toBe(true);
  expect(second.every((u) => u.variant !== "first")).toBe(true);
});

it("frames every diagram inside the drawing frame, no wider than the panel", () => {
  for (const d of diagrams) {
    const box = viewBoxOf(d);
    expect(box.x, d.slug).toBeGreaterThanOrEqual(0);
    expect(box.y, d.slug).toBeGreaterThanOrEqual(0);
    expect(box.x + box.width, d.slug).toBeLessThanOrEqual(1000);
    expect(box.y + box.height, d.slug).toBeLessThanOrEqual(600);
    expect(box.width / box.height, d.slug).toBeLessThanOrEqual(5 / 3 + 0.001);
  }
});

it("renders labels, confidence line styles and a north arrow", () => {
  const html = renderToStaticMarkup(
    createElement(BattleDiagram, {
      diagram: diagramFor("waterloo")!,
      phase: 3,
      variant: undefined,
    }),
  );
  expect(html).toContain("Maitland");
  expect(html).toContain("Plancenoit");
  expect(html).toContain("diagram-north");
  expect(html).toMatch(/stroke-dasharray/);
});
