import type { Battle, Commander, CommandLink } from "./types";
import { commandRoleLabels, commandRoles } from "../data/command-roles";

export type CommandEntry = { commander: Commander; role?: string };
export type CommandGroups = {
  // One group per faction that has a commander with a recorded role.
  sides: { faction: string; entries: CommandEntry[] }[];
  // Linked commanders whose part in this engagement is not yet recorded.
  unplaced: Commander[];
};

export const commandRoleText = (link: CommandLink) =>
  commandRoleLabels[link.role] + (link.note ? `: ${link.note}` : "");

// The profiles linked to an engagement, grouped by the side they fought on.
export function commandGroups(
  battle: Battle,
  commanders: Commander[],
): CommandGroups {
  const linked = commanders.filter((c) => c.battleSlugs.includes(battle.slug));
  const links = commandRoles[battle.slug] ?? [];
  const sides = battle.factions
    .map((faction, side) => ({
      faction,
      entries: links
        .filter((l) => l.side === side)
        .flatMap((l) => {
          const commander = linked.find((c) => c.slug === l.commander);
          return commander ? [{ commander, role: commandRoleText(l) }] : [];
        }),
    }))
    .filter((g) => g.entries.length);
  const placed = new Set(links.map((l) => l.commander));
  return { sides, unplaced: linked.filter((c) => !placed.has(c.slug)) };
}
