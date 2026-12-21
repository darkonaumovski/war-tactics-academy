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
      "arcole",
      "aspern-essling",
      "austerlitz",
      "castiglione",
      "corunna-1809",
      "eckmuhl",
      "eylau",
      "friedland",
      "jena-auerstedt",
      "lodi",
      "marengo",
      "montenotte",
      "munda",
      "noryang",
      "pyramids",
      "rivoli",
      "talavera-1809",
      "toulon",
      "ulm",
      "vendemiaire",
      "wagram",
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
        if (l.note !== undefined) expect(l.note).toMatch(/^[a-z].*[^.]$/);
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
    const waterloo = battles.find((b) => b.slug === "waterloo")!;
    const groups = commandGroups(waterloo, profiles);
    expect(groups.sides).toEqual([]);
    expect(groups.unplaced.length).toBeGreaterThan(0);
  });
});
