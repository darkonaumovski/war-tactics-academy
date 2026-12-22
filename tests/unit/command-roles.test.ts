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

  it("records every engagement that links a profile", () => {
    const linked = new Set(profiles.flatMap((c) => c.battleSlugs));
    expect(Object.keys(commandRoles).sort()).toEqual([...linked].sort());
  });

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
