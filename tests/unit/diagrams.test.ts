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

it("draws the battles of batches D0 to D6 and leaves the others to the schematic", () => {
  expect(diagrams.map((d) => d.slug).sort()).toEqual([
    "aboukir-1799",
    "acre",
    "alesia",
    "arcole",
    "aspern-essling",
    "austerlitz",
    "berezina",
    "bibracte",
    "borodino",
    "cannae",
    "castiglione",
    "cynoscephalae",
    "dyrrhachium",
    "eckmuhl",
    "eylau",
    "friedland",
    "gaugamela",
    "gergovia",
    "granicus",
    "hydaspes",
    "ilerda",
    "ilipa",
    "issus",
    "jena-auerstedt",
    "lake-trasimene",
    "ligny",
    "lodi",
    "maloyaroslavets",
    "marengo",
    "metaurus",
    "midway",
    "montenotte",
    "munda",
    "pharsalus",
    "pydna",
    "pyramids",
    "rivoli",
    "sabis",
    "smolensk-1812",
    "toulon",
    "trebia",
    "ulm",
    "vendemiaire",
    "wagram",
    "waterloo",
    "zama",
    "zurich-1799",
  ]);
  expect(diagramFor("salamanca-1812")).toBeUndefined();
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
