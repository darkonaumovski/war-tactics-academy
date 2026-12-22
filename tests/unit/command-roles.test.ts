import { describe, it, expect } from "vitest";
import { battles } from "../../data/catalog";
import commanders from "../../data/commanders.json" with { type: "json" };
import { commandRoleLabels, commandRoles } from "../../data/command-roles";
import { commandGroups } from "../../lib/command";
import type { Commander } from "../../lib/types";

// docs/NAMING_STYLE.md, section 6: each link between a profile and an
// engagement carries a side and a part.
describe("command roles", () => {
  const profiles = commanders as Commander[];

  it("records the engagements done so far", () =>
    expect(Object.keys(commandRoles).sort()).toEqual([
      "aboukir-1799",
      "acre",
      "admin-box",
      "amiens-1918",
      "arcis-sur-aube",
      "arcole",
      "aspern-essling",
      "austerlitz",
      "badajoz-1812",
      "bagration",
      "barbarossa",
      "battle-of-britain",
      "battle-of-the-atlantic",
      "battle-of-the-bulge",
      "bautzen",
      "belgrade-1915",
      "berezina",
      "berlin-1945",
      "borodino",
      "brusilov-offensive",
      "burgos-1812",
      "burma-1942",
      "bussaco-torres-vedras-1810",
      "caporetto",
      "castiglione",
      "cer",
      "corunna-1809",
      "dennewitz",
      "dobro-pole",
      "dresden",
      "drina-1914",
      "eckmuhl",
      "el-alamein",
      "eylau",
      "first-arakan",
      "first-ypres",
      "france-1940",
      "friedland",
      "gallabat",
      "gallipoli",
      "gross-beeren",
      "guadalcanal",
      "hanau",
      "imphal-kohima",
      "invasion-of-serbia-1915",
      "iwo-jima",
      "jena-auerstedt",
      "jutland",
      "katzbach",
      "kolubara",
      "kursk",
      "la-rothiere",
      "laon",
      "leipzig",
      "leyte-gulf",
      "liberation-of-serbia-1918",
      "ligny",
      "lodi",
      "lutzen-1813",
      "maloyaroslavets",
      "marengo",
      "market-garden",
      "marne-1914",
      "megiddo-1918",
      "meiktila-mandalay",
      "meuse-argonne",
      "midway",
      "monastir-1916",
      "montenotte",
      "moscow-1941",
      "munda",
      "normandy",
      "noryang",
      "okinawa",
      "operation-michael",
      "operation-thursday",
      "passchendaele",
      "pearl-harbor",
      "poland-1939",
      "pyramids",
      "rangoon-1945",
      "rivoli",
      "romanija-1914",
      "salamanca-1812",
      "second-ypres",
      "serbian-retreat-1915",
      "singapore-1942",
      "six-days-campaign",
      "smolensk-1812",
      "somme",
      "stalingrad",
      "syrmia-1914",
      "talavera-1809",
      "tannenberg",
      "toplica-uprising",
      "toulon",
      "ulm",
      "vendemiaire",
      "verdun",
      "vitoria-1813",
      "wagram",
      "waterloo",
      "zurich-1799",
    ]));

  for (const [slug, links] of Object.entries(commandRoles))
    it(`gives every profile linked to ${slug} one side and one part`, () => {
      const battle = battles.find((b) => b.slug === slug);
      expect(battle, slug).toBeDefined();
      const linked = profiles
        .filter((c) => c.battleSlugs.includes(slug))
        .map((c) => c.slug);
      expect(links.map((l) => l.commander).sort()).toEqual(linked.sort());
      for (const l of links) {
        expect(l.side).toBeGreaterThanOrEqual(0);
        expect(l.side).toBeLessThan(battle!.factions.length);
        expect(Object.keys(commandRoleLabels)).toContain(l.role);
        // A phrase, not a sentence; a unit name may open it ("V Corps").
        if (l.note !== undefined) {
          expect(l.note).not.toMatch(/^(The|An?|He|His) /);
          expect(l.note).toMatch(/^[\p{L}\d].*[^.]$/u);
        }
      }
    });

  it("groups an engagement's profiles by side", () => {
    const munda = battles.find((b) => b.slug === "munda")!;
    const groups = commandGroups(munda, profiles);
    expect(groups.sides.map((s) => s.faction)).toEqual(munda.factions);
    expect(groups.sides[1].entries[0].role).toBe(
      "Subordinate commander: served Gnaeus Pompeius, with Attius Varus",
    );
    expect(groups.unplaced).toEqual([]);
  });

  it("leaves profiles unplaced where no part is recorded", () => {
    // An invented slug, so that recording more engagements cannot break this.
    const battle = { ...battles[0], slug: "unrecorded" };
    const linked = profiles
      .slice(0, 2)
      .map((c) => ({ ...c, battleSlugs: ["unrecorded"] }));
    const groups = commandGroups(battle, linked);
    expect(groups.sides).toEqual([]);
    expect(groups.unplaced).toEqual(linked);
  });
});
