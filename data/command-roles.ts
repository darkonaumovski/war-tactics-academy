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
// Batch N4 gave the format and three pilots, N5 the Napoleon collection to
// 1809; N6–N8 fill the rest.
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
  toulon: [
    {
      commander: "napoleon-bonaparte",
      side: 0,
      role: "subordinate",
      note: "commanded the artillery under Dugommier",
    },
  ],
  vendemiaire: [
    {
      commander: "napoleon-bonaparte",
      side: 0,
      role: "subordinate",
      note: "second in command to Barras",
    },
  ],
  montenotte: [
    { commander: "napoleon-bonaparte", side: 0, role: "commander-in-chief" },
    {
      commander: "andre-massena",
      side: 0,
      role: "subordinate",
      note: "a division",
    },
    {
      commander: "pierre-francois-charles-augereau",
      side: 0,
      role: "subordinate",
      note: "a division",
    },
    {
      commander: "jean-mathieu-philibert-serurier",
      side: 0,
      role: "subordinate",
      note: "a division",
    },
  ],
  lodi: [
    { commander: "napoleon-bonaparte", side: 0, role: "commander-in-chief" },
    {
      commander: "andre-massena",
      side: 0,
      role: "subordinate",
      note: "his division at the bridge",
    },
    {
      commander: "jean-lannes",
      side: 0,
      role: "subordinate",
      note: "at the head of the column, in Bonaparte's account",
    },
    {
      commander: "louis-alexandre-berthier",
      side: 0,
      role: "staff",
      note: "chief of staff; at the head of the column, in Bonaparte's account",
    },
  ],
  castiglione: [
    { commander: "napoleon-bonaparte", side: 0, role: "commander-in-chief" },
    {
      commander: "andre-massena",
      side: 0,
      role: "subordinate",
      note: "a division, in the frontal attack",
    },
    {
      commander: "pierre-francois-charles-augereau",
      side: 0,
      role: "subordinate",
      note: "a division, in the frontal attack",
    },
    {
      commander: "jean-mathieu-philibert-serurier",
      side: 0,
      role: "subordinate",
      note: "a division, in the flank attack",
    },
    {
      commander: "auguste-de-marmont",
      side: 0,
      role: "subordinate",
      note: "the horse artillery of Kilmaine's reserve",
    },
  ],
  arcole: [
    { commander: "napoleon-bonaparte", side: 0, role: "commander-in-chief" },
    {
      commander: "andre-massena",
      side: 0,
      role: "subordinate",
      note: "a division",
    },
    {
      commander: "pierre-francois-charles-augereau",
      side: 0,
      role: "subordinate",
      note: "a division",
    },
  ],
  rivoli: [
    { commander: "napoleon-bonaparte", side: 0, role: "commander-in-chief" },
    {
      commander: "andre-massena",
      side: 0,
      role: "subordinate",
      note: "a division, brought up to the plateau",
    },
  ],
  pyramids: [
    { commander: "napoleon-bonaparte", side: 0, role: "commander-in-chief" },
    {
      commander: "auguste-de-marmont",
      side: 0,
      role: "subordinate",
      note: "supported Rampon's storming of Embabeh",
    },
  ],
  acre: [
    { commander: "napoleon-bonaparte", side: 0, role: "commander-in-chief" },
    {
      commander: "jean-lannes",
      side: 0,
      role: "subordinate",
      note: "a division; wounded in the assault of 8 May",
    },
  ],
  "aboukir-1799": [
    { commander: "napoleon-bonaparte", side: 0, role: "commander-in-chief" },
    {
      commander: "joachim-murat",
      side: 0,
      role: "subordinate",
      note: "the cavalry, in the centre",
    },
    {
      commander: "jean-lannes",
      side: 0,
      role: "subordinate",
      note: "the infantry on the right",
    },
  ],
  "zurich-1799": [
    {
      commander: "andre-massena",
      side: 0,
      role: "commander-in-chief",
      note: "the Army of Helvetia and the Army of the Danube",
    },
    {
      commander: "jean-de-dieu-soult",
      side: 0,
      role: "subordinate",
      note: "a division, on the Linth",
    },
    {
      commander: "edouard-mortier",
      side: 0,
      role: "subordinate",
      note: "a division, before Zurich",
    },
    {
      commander: "nicolas-charles-oudinot",
      side: 0,
      role: "staff",
      note: "chief of staff; led the troops once across",
    },
  ],
  marengo: [
    { commander: "napoleon-bonaparte", side: 0, role: "commander-in-chief" },
    {
      commander: "louis-alexandre-berthier",
      side: 0,
      role: "nominal",
      note: "the Army of the Reserve, which he commanded until Bonaparte joined it; wounded at Marengo",
    },
    {
      commander: "joachim-murat",
      side: 0,
      role: "subordinate",
      note: "the cavalry of the Army of the Reserve",
    },
    {
      commander: "jean-lannes",
      side: 0,
      role: "subordinate",
      note: "held the front with Victor",
    },
    {
      commander: "claude-victor-perrin",
      side: 0,
      role: "subordinate",
      note: "held the front with Lannes",
    },
    {
      commander: "auguste-de-marmont",
      side: 0,
      role: "subordinate",
      note: "the guns that opened Desaix's counter-attack",
    },
  ],
  ulm: [
    { commander: "napoleon-bonaparte", side: 0, role: "commander-in-chief" },
    {
      commander: "michel-ney",
      side: 0,
      role: "army or wing",
      note: "the 6th Corps; won at Elchingen",
    },
    {
      commander: "joachim-murat",
      side: 0,
      role: "army or wing",
      note: "the cavalry reserve",
    },
    {
      commander: "jean-lannes",
      side: 0,
      role: "army or wing",
      note: "a corps",
    },
    {
      commander: "jean-de-dieu-soult",
      side: 0,
      role: "army or wing",
      note: "a corps",
    },
    {
      commander: "jean-baptiste-bernadotte",
      side: 0,
      role: "army or wing",
      note: "a corps",
    },
    {
      commander: "karl-philipp-schwarzenberg",
      side: 1,
      role: "subordinate",
      note: "broke out of Ulm with his cavalry",
    },
  ],
  austerlitz: [
    { commander: "napoleon-bonaparte", side: 0, role: "commander-in-chief" },
    {
      commander: "louis-nicolas-davout",
      side: 0,
      role: "army or wing",
      note: "a corps",
    },
    {
      commander: "joachim-murat",
      side: 0,
      role: "army or wing",
      note: "the cavalry",
    },
    {
      commander: "jean-lannes",
      side: 0,
      role: "army or wing",
      note: "a corps",
    },
    {
      commander: "jean-de-dieu-soult",
      side: 0,
      role: "army or wing",
      note: "a corps, which took the Pratzen Heights",
    },
    {
      commander: "jean-baptiste-bernadotte",
      side: 0,
      role: "army or wing",
      note: "a corps",
    },
    {
      commander: "mikhail-kutuzov",
      side: 1,
      role: "commander-in-chief",
      note: "in the presence of the two emperors",
    },
    {
      commander: "pyotr-bagration",
      side: 1,
      role: "army or wing",
      note: "a column on the Allied right",
    },
  ],
  "jena-auerstedt": [
    {
      commander: "napoleon-bonaparte",
      side: 0,
      role: "commander-in-chief",
      note: "at Jena",
    },
    {
      commander: "louis-nicolas-davout",
      side: 0,
      role: "army or wing",
      note: "the 3rd Corps, alone at Auerstedt",
    },
    {
      commander: "michel-ney",
      side: 0,
      role: "army or wing",
      note: "a corps, at Jena",
    },
    {
      commander: "joachim-murat",
      side: 0,
      role: "army or wing",
      note: "the cavalry, at Jena",
    },
    {
      commander: "jean-lannes",
      side: 0,
      role: "army or wing",
      note: "a corps, at Jena",
    },
    {
      commander: "jean-de-dieu-soult",
      side: 0,
      role: "army or wing",
      note: "a corps, at Jena",
    },
    {
      commander: "pierre-francois-charles-augereau",
      side: 0,
      role: "army or wing",
      note: "a corps, at Jena",
    },
    {
      commander: "jean-baptiste-bernadotte",
      side: 0,
      role: "army or wing",
      note: "a corps that fought on neither field",
    },
    {
      commander: "gebhard-leberecht-von-blucher",
      side: 1,
      role: "subordinate",
      note: "fought at Auerstedt",
    },
    {
      commander: "gerhard-von-scharnhorst",
      side: 1,
      role: "staff",
      note: "quartermaster-general of the main army under Brunswick, at Auerstedt",
    },
  ],
  eylau: [
    { commander: "napoleon-bonaparte", side: 0, role: "commander-in-chief" },
    {
      commander: "louis-nicolas-davout",
      side: 0,
      role: "army or wing",
      note: "a corps, which turned the Russian flank",
    },
    {
      commander: "michel-ney",
      side: 0,
      role: "army or wing",
      note: "a corps, which reached the field at nightfall",
    },
    {
      commander: "joachim-murat",
      side: 0,
      role: "army or wing",
      note: "the cavalry; his charge restored the centre",
    },
    {
      commander: "jean-de-dieu-soult",
      side: 0,
      role: "army or wing",
      note: "a corps",
    },
    {
      commander: "pierre-francois-charles-augereau",
      side: 0,
      role: "army or wing",
      note: "a corps, shattered in the snowstorm",
    },
    {
      commander: "emmanuel-de-grouchy",
      side: 0,
      role: "subordinate",
      note: "charged with Murat's cavalry",
    },
    {
      commander: "levin-von-bennigsen",
      side: 1,
      role: "commander-in-chief",
      note: "the Russian army",
    },
    {
      commander: "gerhard-von-scharnhorst",
      side: 1,
      role: "subordinate",
      note: "with L'Estocq's Prussian corps",
    },
  ],
  friedland: [
    {
      commander: "napoleon-bonaparte",
      side: 0,
      role: "commander-in-chief",
      note: "arrived with the army about two in the afternoon",
    },
    {
      commander: "jean-lannes",
      side: 0,
      role: "army or wing",
      note: "a corps, which held the Russians until Napoleon arrived",
    },
    {
      commander: "michel-ney",
      side: 0,
      role: "army or wing",
      note: "the 6th Corps, which attacked the town",
    },
    {
      commander: "claude-victor-perrin",
      side: 0,
      role: "army or wing",
      note: "the corps of the wounded Bernadotte",
    },
    {
      commander: "edouard-mortier",
      side: 0,
      role: "subordinate",
      note: "engaged beside Lannes",
    },
    {
      commander: "nicolas-charles-oudinot",
      side: 0,
      role: "subordinate",
      note: "his troops before the town, with Lannes",
    },
    {
      commander: "emmanuel-de-grouchy",
      side: 0,
      role: "subordinate",
      note: "the cavalry under Lannes",
    },
    {
      commander: "levin-von-bennigsen",
      side: 1,
      role: "commander-in-chief",
      note: "the Russian army",
    },
    {
      commander: "pyotr-bagration",
      side: 1,
      role: "army or wing",
      note: "the front facing Ney",
    },
  ],
  "corunna-1809": [
    {
      commander: "john-moore",
      side: 0,
      role: "commander-in-chief",
      note: "the British army; killed in the battle",
    },
    {
      commander: "rowland-hill",
      side: 0,
      role: "subordinate",
      note: "a brigade",
    },
    {
      commander: "william-carr-beresford",
      side: 0,
      role: "subordinate",
      note: "fought under Moore",
    },
    {
      commander: "jean-de-dieu-soult",
      side: 1,
      role: "commander-in-chief",
      note: "the pursuit, given him by Napoleon at Astorga",
    },
  ],
  eckmuhl: [
    { commander: "napoleon-bonaparte", side: 0, role: "commander-in-chief" },
    {
      commander: "louis-nicolas-davout",
      side: 0,
      role: "army or wing",
      note: "the 3rd Corps, around Regensburg",
    },
    {
      commander: "andre-massena",
      side: 0,
      role: "army or wing",
      note: "his corps, sent toward Landshut",
    },
    {
      commander: "jean-lannes",
      side: 0,
      role: "army or wing",
      note: "the centre",
    },
    {
      commander: "francois-joseph-lefebvre",
      side: 0,
      role: "army or wing",
      note: "his divisions, facing the main Austrian army",
    },
    {
      commander: "nicolas-charles-oudinot",
      side: 0,
      role: "subordinate",
      note: "his troops, farther west",
    },
    {
      commander: "louis-alexandre-berthier",
      side: 0,
      role: "staff",
      note: "chief of staff; commanding before Napoleon arrived, he left the army dispersed",
    },
    {
      commander: "archduke-charles",
      side: 1,
      role: "commander-in-chief",
      note: "the main Austrian army",
    },
  ],
  "aspern-essling": [
    { commander: "napoleon-bonaparte", side: 0, role: "commander-in-chief" },
    {
      commander: "andre-massena",
      side: 0,
      role: "army or wing",
      note: "the 4th Corps, at Aspern",
    },
    {
      commander: "jean-lannes",
      side: 0,
      role: "army or wing",
      note: "the 2nd Corps, at Essling; mortally wounded",
    },
    {
      commander: "jean-baptiste-bessieres",
      side: 0,
      role: "army or wing",
      note: "the cavalry, in the centre",
    },
    {
      commander: "archduke-charles",
      side: 1,
      role: "commander-in-chief",
      note: "the Austrian main army",
    },
  ],
  wagram: [
    { commander: "napoleon-bonaparte", side: 0, role: "commander-in-chief" },
    {
      commander: "louis-nicolas-davout",
      side: 0,
      role: "army or wing",
      note: "a corps, which took Neusiedl",
    },
    {
      commander: "andre-massena",
      side: 0,
      role: "army or wing",
      note: "a corps, which marched back to block Klenau",
    },
    {
      commander: "nicolas-charles-oudinot",
      side: 0,
      role: "army or wing",
      note: "a corps",
    },
    {
      commander: "jean-baptiste-bernadotte",
      side: 0,
      role: "army or wing",
      note: "a corps, which broke into Wagram and was driven out",
    },
    {
      commander: "jacques-etienne-macdonald",
      side: 0,
      role: "army or wing",
      note: "the column that broke the Austrian centre",
    },
    {
      commander: "louis-alexandre-berthier",
      side: 0,
      role: "staff",
      note: "chief of staff of the army",
    },
    {
      commander: "archduke-charles",
      side: 1,
      role: "commander-in-chief",
      note: "the Austrian main army",
    },
    {
      commander: "karl-philipp-schwarzenberg",
      side: 1,
      role: "army or wing",
      note: "a cavalry corps",
    },
  ],
};
