import type { CommandLink, CommandRole } from "../lib/types";

export const commandRoleLabels: Record<CommandRole, string> = {
  "commander-in-chief": "Commander-in-chief",
  "army or wing": "Army or wing commander",
  subordinate: "Subordinate commander",
  staff: "Staff",
  nominal: "Nominal command",
  allied: "Allied commander",
};

// Each linked commander's side and part, by engagement, written only from the
// engagement's study, the commander's profile or a source read for them.
// Batch N4 gives the format and three pilots; N5–N8 fill the rest.
export const commandRoles: Record<string, CommandLink[]> = {
  munda: [
    {
      commander: "julius-caesar",
      side: 0,
      role: "commander-in-chief",
    },
    {
      commander: "titus-labienus",
      side: 1,
      role: "subordinate",
      note: "served Gnaeus Pompeius, with Attius Varus",
    },
  ],
  "talavera-1809": [
    {
      commander: "arthur-wellesley",
      side: 0,
      role: "army or wing",
      note: "the British army, beside Cuesta's Spanish army",
    },
    {
      commander: "rowland-hill",
      side: 0,
      role: "subordinate",
      note: "a division, on the Cerro de Medellín",
    },
    {
      commander: "joseph-bonaparte",
      side: 1,
      role: "commander-in-chief",
      note: "advised by Marshal Jourdan",
    },
    {
      commander: "jean-baptiste-jourdan",
      side: 1,
      role: "staff",
      note: "chief of staff to King Joseph",
    },
    {
      commander: "claude-victor-perrin",
      side: 1,
      role: "army or wing",
      note: "the 1st Corps",
    },
  ],
  noryang: [
    {
      commander: "yi-sun-sin",
      side: 0,
      role: "army or wing",
      note: "the Korean fleet",
    },
    {
      commander: "chen-lin",
      side: 0,
      role: "allied",
      note: "the Ming fleet",
    },
  ],
};
