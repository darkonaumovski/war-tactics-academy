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
// Recorded in batches N4–N8; every linked profile has a part.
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
  "bussaco-torres-vedras-1810": [
    { commander: "arthur-wellesley", side: 0, role: "commander-in-chief" },
    {
      commander: "rowland-hill",
      side: 0,
      role: "subordinate",
      note: "a division, on the right above the Mondego",
    },
    {
      commander: "william-carr-beresford",
      side: 0,
      role: "subordinate",
      note: "marshal of the Portuguese army, under Wellington",
    },
    {
      commander: "andre-massena",
      side: 1,
      role: "commander-in-chief",
      note: "the Army of Portugal",
    },
    {
      commander: "michel-ney",
      side: 1,
      role: "army or wing",
      note: "the 6th Corps",
    },
  ],
  "badajoz-1812": [
    { commander: "arthur-wellesley", side: 0, role: "commander-in-chief" },
    {
      commander: "william-carr-beresford",
      side: 0,
      role: "subordinate",
      note: "the investing troops, with Picton",
    },
    {
      commander: "jean-de-dieu-soult",
      side: 1,
      role: "army or wing",
      note: "the army marching from Andalusia to relieve the fortress",
    },
  ],
  "salamanca-1812": [
    { commander: "arthur-wellesley", side: 0, role: "commander-in-chief" },
    {
      commander: "william-carr-beresford",
      side: 0,
      role: "subordinate",
      note: "advised against the noon attack; wounded",
    },
    {
      commander: "auguste-de-marmont",
      side: 1,
      role: "commander-in-chief",
      note: "the Army of Portugal, until he was wounded",
    },
  ],
  "smolensk-1812": [
    { commander: "napoleon-bonaparte", side: 0, role: "commander-in-chief" },
    {
      commander: "louis-nicolas-davout",
      side: 0,
      role: "army or wing",
      note: "the 1st Corps, in the centre",
    },
    {
      commander: "michel-ney",
      side: 0,
      role: "army or wing",
      note: "the 3rd Corps",
    },
    {
      commander: "joachim-murat",
      side: 0,
      role: "army or wing",
      note: "the cavalry",
    },
    {
      commander: "barclay-de-tolly",
      side: 1,
      role: "commander-in-chief",
      note: "the First Western Army and the united forces",
    },
    {
      commander: "pyotr-bagration",
      side: 1,
      role: "army or wing",
      note: "the Second Western Army",
    },
  ],
  borodino: [
    { commander: "napoleon-bonaparte", side: 0, role: "commander-in-chief" },
    {
      commander: "louis-nicolas-davout",
      side: 0,
      role: "army or wing",
      note: "the 1st Corps; wounded",
    },
    {
      commander: "michel-ney",
      side: 0,
      role: "army or wing",
      note: "the 3rd Corps, which took the flèches",
    },
    {
      commander: "joachim-murat",
      side: 0,
      role: "army or wing",
      note: "the cavalry",
    },
    {
      commander: "jozef-poniatowski",
      side: 0,
      role: "army or wing",
      note: "the 5th (Polish) Corps",
    },
    {
      commander: "jean-baptiste-bessieres",
      side: 0,
      role: "subordinate",
      note: "the Guard cavalry; advised against committing the Guard",
    },
    {
      commander: "louis-alexandre-berthier",
      side: 0,
      role: "staff",
      note: "chief of staff; advised against committing the Guard",
    },
    { commander: "mikhail-kutuzov", side: 1, role: "commander-in-chief" },
    {
      commander: "pyotr-bagration",
      side: 1,
      role: "army or wing",
      note: "the Second Western Army, on the left; mortally wounded",
    },
    {
      commander: "barclay-de-tolly",
      side: 1,
      role: "army or wing",
      note: "the right wing",
    },
    {
      commander: "levin-von-bennigsen",
      side: 1,
      role: "army or wing",
      note: "the centre; also Kutuzov's chief of staff",
    },
  ],
  "burgos-1812": [
    { commander: "arthur-wellesley", side: 0, role: "commander-in-chief" },
  ],
  maloyaroslavets: [
    { commander: "napoleon-bonaparte", side: 0, role: "commander-in-chief" },
    {
      commander: "louis-nicolas-davout",
      side: 0,
      role: "army or wing",
      note: "the 1st Corps",
    },
    { commander: "mikhail-kutuzov", side: 1, role: "commander-in-chief" },
  ],
  berezina: [
    { commander: "napoleon-bonaparte", side: 0, role: "commander-in-chief" },
    {
      commander: "nicolas-charles-oudinot",
      side: 0,
      role: "army or wing",
      note: "the 2nd Corps, first across; wounded",
    },
    {
      commander: "michel-ney",
      side: 0,
      role: "army or wing",
      note: "the west bank, after Oudinot was wounded",
    },
    {
      commander: "claude-victor-perrin",
      side: 0,
      role: "army or wing",
      note: "a corps, which held the east bank",
    },
  ],
  "lutzen-1813": [
    { commander: "napoleon-bonaparte", side: 0, role: "commander-in-chief" },
    {
      commander: "michel-ney",
      side: 0,
      role: "army or wing",
      note: "a corps, the flank guard at Lützen",
    },
    {
      commander: "jacques-etienne-macdonald",
      side: 0,
      role: "army or wing",
      note: "a corps, sent to cut the Allied retreat to the Elster",
    },
    {
      commander: "auguste-de-marmont",
      side: 0,
      role: "army or wing",
      note: "a corps",
    },
    {
      commander: "gebhard-leberecht-von-blucher",
      side: 1,
      role: "army or wing",
      note: "the Prussian field army",
    },
    {
      commander: "gerhard-von-scharnhorst",
      side: 1,
      role: "staff",
      note: "chief of staff to Blücher; mortally wounded",
    },
  ],
  bautzen: [
    { commander: "napoleon-bonaparte", side: 0, role: "commander-in-chief" },
    {
      commander: "michel-ney",
      side: 0,
      role: "army or wing",
      note: "the northern wing",
    },
    {
      commander: "auguste-de-marmont",
      side: 0,
      role: "army or wing",
      note: "a corps",
    },
    {
      commander: "gebhard-leberecht-von-blucher",
      side: 1,
      role: "army or wing",
      note: "the Allied right wing",
    },
    {
      commander: "august-von-gneisenau",
      side: 1,
      role: "staff",
      note: "on Blücher's staff",
    },
  ],
  "vitoria-1813": [
    { commander: "arthur-wellesley", side: 0, role: "commander-in-chief" },
    {
      commander: "rowland-hill",
      side: 0,
      role: "army or wing",
      note: "the right wing",
    },
    {
      commander: "william-carr-beresford",
      side: 0,
      role: "subordinate",
      note: "fought under Wellington",
    },
    {
      commander: "joseph-bonaparte",
      side: 1,
      role: "commander-in-chief",
      note: "the Armies of the South, the Centre and Portugal",
    },
    {
      commander: "jean-baptiste-jourdan",
      side: 1,
      role: "staff",
      note: "chief of staff to King Joseph",
    },
  ],
  "gross-beeren": [
    {
      commander: "nicolas-charles-oudinot",
      side: 0,
      role: "commander-in-chief",
      note: "the army sent against Berlin, with his own XII Corps",
    },
    {
      commander: "jean-baptiste-bernadotte",
      side: 1,
      role: "commander-in-chief",
      note: "the Army of the North",
    },
  ],
  katzbach: [
    {
      commander: "jacques-etienne-macdonald",
      side: 0,
      role: "commander-in-chief",
      note: "the Army of the Bober",
    },
    {
      commander: "gebhard-leberecht-von-blucher",
      side: 1,
      role: "commander-in-chief",
      note: "the Army of Silesia",
    },
    {
      commander: "august-von-gneisenau",
      side: 1,
      role: "staff",
      note: "chief of staff to Blücher",
    },
  ],
  dresden: [
    { commander: "napoleon-bonaparte", side: 0, role: "commander-in-chief" },
    {
      commander: "laurent-de-gouvion-saint-cyr",
      side: 0,
      role: "army or wing",
      note: "the garrison, until Napoleon arrived",
    },
    {
      commander: "auguste-de-marmont",
      side: 0,
      role: "army or wing",
      note: "a corps, brought up on the night of the 26th",
    },
    {
      commander: "claude-victor-perrin",
      side: 0,
      role: "army or wing",
      note: "a corps, brought up on the night of the 26th",
    },
    {
      commander: "karl-philipp-schwarzenberg",
      side: 1,
      role: "commander-in-chief",
      note: "the Army of Bohemia",
    },
    {
      commander: "barclay-de-tolly",
      side: 1,
      role: "army or wing",
      note: "the Russo-Prussian forces",
    },
  ],
  dennewitz: [
    {
      commander: "michel-ney",
      side: 0,
      role: "commander-in-chief",
      note: "the army sent against Berlin",
    },
    {
      commander: "nicolas-charles-oudinot",
      side: 0,
      role: "army or wing",
      note: "the XII Corps",
    },
    {
      commander: "jean-baptiste-bernadotte",
      side: 1,
      role: "commander-in-chief",
      note: "the Army of the North",
    },
  ],
  leipzig: [
    { commander: "napoleon-bonaparte", side: 0, role: "commander-in-chief" },
    {
      commander: "joachim-murat",
      side: 0,
      role: "army or wing",
      note: "the cavalry",
    },
    {
      commander: "jacques-etienne-macdonald",
      side: 0,
      role: "army or wing",
      note: "a corps, awaited on the first morning",
    },
    {
      commander: "auguste-de-marmont",
      side: 0,
      role: "army or wing",
      note: "a corps, at Möckern and Schönefeld",
    },
    {
      commander: "jozef-poniatowski",
      side: 0,
      role: "army or wing",
      note: "the Polish corps; drowned in the Elster",
    },
    {
      commander: "michel-ney",
      side: 0,
      role: "army or wing",
      note: "the northern wing; wounded at Schönefeld",
    },
    {
      commander: "karl-philipp-schwarzenberg",
      side: 1,
      role: "commander-in-chief",
    },
    {
      commander: "gebhard-leberecht-von-blucher",
      side: 1,
      role: "army or wing",
      note: "the Army of Silesia",
    },
    {
      commander: "jean-baptiste-bernadotte",
      side: 1,
      role: "army or wing",
      note: "the Army of the North",
    },
    {
      commander: "levin-von-bennigsen",
      side: 1,
      role: "army or wing",
      note: "the Army of Poland",
    },
    {
      commander: "barclay-de-tolly",
      side: 1,
      role: "army or wing",
      note: "the attack in the south, against Probstheida",
    },
    {
      commander: "august-von-gneisenau",
      side: 1,
      role: "staff",
      note: "chief of staff to Blücher",
    },
  ],
  hanau: [
    { commander: "napoleon-bonaparte", side: 0, role: "commander-in-chief" },
    {
      commander: "auguste-de-marmont",
      side: 0,
      role: "army or wing",
      note: "a corps",
    },
    {
      commander: "jacques-etienne-macdonald",
      side: 0,
      role: "subordinate",
      note: "with the retreating army",
    },
  ],
  "la-rothiere": [
    { commander: "napoleon-bonaparte", side: 0, role: "commander-in-chief" },
    {
      commander: "auguste-de-marmont",
      side: 0,
      role: "army or wing",
      note: "a corps",
    },
    {
      commander: "claude-victor-perrin",
      side: 0,
      role: "army or wing",
      note: "a corps",
    },
    { commander: "michel-ney", side: 0, role: "army or wing", note: "a corps" },
    {
      commander: "gebhard-leberecht-von-blucher",
      side: 1,
      role: "commander-in-chief",
      note: "led the Allied attack",
    },
  ],
  "six-days-campaign": [
    { commander: "napoleon-bonaparte", side: 0, role: "commander-in-chief" },
    {
      commander: "auguste-de-marmont",
      side: 0,
      role: "army or wing",
      note: "a corps, at Champaubert with Ney",
    },
    {
      commander: "michel-ney",
      side: 0,
      role: "army or wing",
      note: "a corps, at Champaubert with Marmont",
    },
    {
      commander: "edouard-mortier",
      side: 0,
      role: "army or wing",
      note: "a corps",
    },
    {
      commander: "gebhard-leberecht-von-blucher",
      side: 1,
      role: "commander-in-chief",
      note: "the Army of Silesia",
    },
  ],
  laon: [
    { commander: "napoleon-bonaparte", side: 0, role: "commander-in-chief" },
    {
      commander: "auguste-de-marmont",
      side: 0,
      role: "army or wing",
      note: "a corps, surprised by night near Athies",
    },
    {
      commander: "edouard-mortier",
      side: 0,
      role: "army or wing",
      note: "the Young Guard, behind the main body",
    },
    {
      commander: "gebhard-leberecht-von-blucher",
      side: 1,
      role: "commander-in-chief",
      note: "the Army of Silesia",
    },
    {
      commander: "august-von-gneisenau",
      side: 1,
      role: "staff",
      note: "chief of staff to Blücher",
    },
  ],
  "arcis-sur-aube": [
    { commander: "napoleon-bonaparte", side: 0, role: "commander-in-chief" },
    {
      commander: "karl-philipp-schwarzenberg",
      side: 1,
      role: "commander-in-chief",
      note: "the Army of Bohemia",
    },
  ],
  ligny: [
    { commander: "napoleon-bonaparte", side: 0, role: "commander-in-chief" },
    {
      commander: "emmanuel-de-grouchy",
      side: 0,
      role: "army or wing",
      note: "the reserve cavalry",
    },
    {
      commander: "jean-de-dieu-soult",
      side: 0,
      role: "staff",
      note: "chief of staff of the army",
    },
    {
      commander: "gebhard-leberecht-von-blucher",
      side: 1,
      role: "commander-in-chief",
    },
    {
      commander: "august-von-gneisenau",
      side: 1,
      role: "staff",
      note: "chief of staff to Blücher; chose Wavre as the rallying point",
    },
  ],
  waterloo: [
    { commander: "napoleon-bonaparte", side: 0, role: "commander-in-chief" },
    {
      commander: "michel-ney",
      side: 0,
      role: "army or wing",
      note: "the left wing; sent the cavalry against the plateau",
    },
    {
      commander: "jean-de-dieu-soult",
      side: 0,
      role: "staff",
      note: "chief of staff of the army",
    },
    {
      commander: "arthur-wellesley",
      side: 1,
      role: "army or wing",
      note: "the Anglo-Allied army",
    },
    {
      commander: "rowland-hill",
      side: 1,
      role: "army or wing",
      note: "a corps of the Anglo-Allied army",
    },
    {
      commander: "gebhard-leberecht-von-blucher",
      side: 1,
      role: "allied",
      note: "the Prussian army, which came in on the French right",
    },
    {
      commander: "august-von-gneisenau",
      side: 1,
      role: "staff",
      note: "chief of staff to Blücher; led the pursuit",
    },
  ],
  cer: [
    {
      commander: "radomir-putnik",
      side: 0,
      role: "commander-in-chief",
      note: "the Serbian Supreme Command",
    },
    {
      commander: "stepa-stepanovic",
      side: 0,
      role: "army or wing",
      note: "the Second Army",
    },
    {
      commander: "petar-bojovic",
      side: 0,
      role: "army or wing",
      note: "the First Army",
    },
    {
      commander: "pavle-jurisic-sturm",
      side: 0,
      role: "army or wing",
      note: "the Third Army",
    },
    { commander: "oskar-potiorek", side: 1, role: "commander-in-chief" },
    {
      commander: "franz-conrad-von-hotzendorf",
      side: 1,
      role: "staff",
      note: "chief of the General Staff; planned the invasion and turned the Second Army east",
    },
  ],
  tannenberg: [
    {
      commander: "paul-von-hindenburg",
      side: 0,
      role: "commander-in-chief",
      note: "the Eighth Army",
    },
    {
      commander: "august-von-mackensen",
      side: 0,
      role: "army or wing",
      note: "the XVII Army Corps",
    },
    {
      commander: "erich-ludendorff",
      side: 0,
      role: "staff",
      note: "chief of staff of the Eighth Army",
    },
  ],
  "syrmia-1914": [
    {
      commander: "radomir-putnik",
      side: 0,
      role: "commander-in-chief",
      note: "the Serbian Supreme Command",
    },
    {
      commander: "petar-bojovic",
      side: 0,
      role: "army or wing",
      note: "the First Army",
    },
  ],
  "marne-1914": [
    {
      commander: "joseph-joffre",
      side: 0,
      role: "commander-in-chief",
      note: "the French armies",
    },
    {
      commander: "ferdinand-foch",
      side: 0,
      role: "army or wing",
      note: "the Ninth Army",
    },
    {
      commander: "louis-franchet-desperey",
      side: 0,
      role: "army or wing",
      note: "the Fifth Army",
    },
    {
      commander: "helmuth-von-moltke-the-younger",
      side: 1,
      role: "commander-in-chief",
      note: "the German armies, from Luxembourg",
    },
  ],
  "drina-1914": [
    {
      commander: "radomir-putnik",
      side: 0,
      role: "commander-in-chief",
      note: "the Serbian Supreme Command",
    },
    {
      commander: "petar-bojovic",
      side: 0,
      role: "army or wing",
      note: "the First Army; wounded",
    },
    {
      commander: "stepa-stepanovic",
      side: 0,
      role: "army or wing",
      note: "the Second Army",
    },
    {
      commander: "pavle-jurisic-sturm",
      side: 0,
      role: "army or wing",
      note: "the Third Army, driven off Gučevo",
    },
    {
      commander: "oskar-potiorek",
      side: 1,
      role: "commander-in-chief",
      note: "the Fifth and Sixth Armies",
    },
  ],
  "romanija-1914": [
    {
      commander: "radomir-putnik",
      side: 0,
      role: "commander-in-chief",
      note: "drew up the joint plan with Montenegro",
    },
    { commander: "oskar-potiorek", side: 1, role: "commander-in-chief" },
  ],
  "first-ypres": [
    {
      commander: "douglas-haig",
      side: 0,
      role: "army or wing",
      note: "the British I Corps",
    },
    {
      commander: "edmund-allenby",
      side: 0,
      role: "army or wing",
      note: "the Cavalry Corps, on the Messines ridge",
    },
    {
      commander: "ferdinand-foch",
      side: 0,
      role: "allied",
      note: "coordinated the Allied effort for Joffre",
    },
    {
      commander: "erich-von-falkenhayn",
      side: 1,
      role: "commander-in-chief",
      note: "the German armies, as chief of the General Staff",
    },
  ],
  kolubara: [
    {
      commander: "radomir-putnik",
      side: 0,
      role: "commander-in-chief",
      note: "the Serbian Supreme Command",
    },
    {
      commander: "zivojin-misic",
      side: 0,
      role: "army or wing",
      note: "the First Army, which led the counteroffensive",
    },
    {
      commander: "stepa-stepanovic",
      side: 0,
      role: "army or wing",
      note: "the Second Army",
    },
    {
      commander: "pavle-jurisic-sturm",
      side: 0,
      role: "army or wing",
      note: "the Third Army",
    },
    {
      commander: "oskar-potiorek",
      side: 1,
      role: "commander-in-chief",
      note: "the Fifth and Sixth Armies",
    },
  ],
  gallipoli: [
    {
      commander: "mustafa-kemal-ataturk",
      side: 1,
      role: "subordinate",
      note: "the 19th Division, then the Anafarta sector",
    },
  ],
  "second-ypres": [
    {
      commander: "edmund-allenby",
      side: 0,
      role: "army or wing",
      note: "V Corps, in May",
    },
    {
      commander: "ferdinand-foch",
      side: 0,
      role: "allied",
      note: "ordered the French counter-attack",
    },
  ],
  "belgrade-1915": [
    { commander: "august-von-mackensen", side: 1, role: "commander-in-chief" },
    {
      commander: "hermann-kovess",
      side: 1,
      role: "army or wing",
      note: "the Austro-Hungarian Third Army, which took the city",
    },
  ],
  "invasion-of-serbia-1915": [
    {
      commander: "radomir-putnik",
      side: 0,
      role: "commander-in-chief",
      note: "the Serbian Supreme Command",
    },
    {
      commander: "stepa-stepanovic",
      side: 0,
      role: "army or wing",
      note: "the Second Army, facing the Bulgarians in the east",
    },
    { commander: "august-von-mackensen", side: 1, role: "commander-in-chief" },
    {
      commander: "hermann-kovess",
      side: 1,
      role: "army or wing",
      note: "the Austro-Hungarian Third Army",
    },
    {
      commander: "max-von-gallwitz",
      side: 1,
      role: "army or wing",
      note: "the German Eleventh Army",
    },
    {
      commander: "stjepan-sarkotic",
      side: 1,
      role: "army or wing",
      note: "the troops from Bosnia",
    },
    {
      commander: "hans-von-seeckt",
      side: 1,
      role: "staff",
      note: "planned the campaign with Mackensen",
    },
    {
      commander: "erich-von-falkenhayn",
      side: 1,
      role: "staff",
      note: "chief of the German General Staff; launched the attack",
    },
  ],
  "serbian-retreat-1915": [
    {
      commander: "radomir-putnik",
      side: 0,
      role: "commander-in-chief",
      note: "ill, carried in a sedan chair",
    },
    {
      commander: "stepa-stepanovic",
      side: 0,
      role: "army or wing",
      note: "the Second Army",
    },
  ],
  verdun: [
    {
      commander: "joseph-joffre",
      side: 0,
      role: "commander-in-chief",
      note: "the French armies",
    },
    {
      commander: "philippe-petain",
      side: 0,
      role: "army or wing",
      note: "the Second Army, from 26 February",
    },
    {
      commander: "adolphe-guillaumat",
      side: 0,
      role: "army or wing",
      note: "took part in the defence; the Second Army from December 1916",
    },
    {
      commander: "erich-von-falkenhayn",
      side: 1,
      role: "commander-in-chief",
      note: "the German armies, as chief of the General Staff",
    },
    {
      commander: "max-von-gallwitz",
      side: 1,
      role: "army or wing",
      note: "the Fifth Army, from December 1916",
    },
  ],
  jutland: [
    {
      commander: "john-jellicoe",
      side: 0,
      role: "commander-in-chief",
      note: "the Grand Fleet",
    },
    {
      commander: "reinhard-scheer",
      side: 1,
      role: "commander-in-chief",
      note: "the High Seas Fleet",
    },
  ],
  "brusilov-offensive": [
    {
      commander: "aleksei-brusilov",
      side: 0,
      role: "commander-in-chief",
      note: "the Southwestern Front",
    },
    {
      commander: "franz-conrad-von-hotzendorf",
      side: 1,
      role: "commander-in-chief",
      note: "the Austro-Hungarian army",
    },
  ],
  somme: [
    {
      commander: "douglas-haig",
      side: 0,
      role: "army or wing",
      note: "the British armies",
    },
    {
      commander: "joseph-joffre",
      side: 0,
      role: "army or wing",
      note: "the French armies; agreed the date with Haig",
    },
    {
      commander: "ferdinand-foch",
      side: 0,
      role: "army or wing",
      note: "the French forces in the battle",
    },
    {
      commander: "arthur-currie",
      side: 0,
      role: "subordinate",
      note: "the 1st Canadian Division, at Courcelette",
    },
    {
      commander: "adolphe-guillaumat",
      side: 0,
      role: "subordinate",
      note: "took part in the offensive",
    },
    {
      commander: "max-von-gallwitz",
      side: 1,
      role: "army or wing",
      note: "the Second Army, and the First Army until the end of August",
    },
  ],
  "monastir-1916": [
    {
      commander: "otto-von-below",
      side: 1,
      role: "commander-in-chief",
      note: "the German–Bulgarian army group in Macedonia",
    },
  ],
  "toplica-uprising": [
    {
      commander: "kosta-pecanac",
      side: 0,
      role: "army or wing",
      note: "insurgent forces, beside Vojinović and other leaders",
    },
  ],
  passchendaele: [
    { commander: "douglas-haig", side: 0, role: "commander-in-chief" },
    {
      commander: "arthur-currie",
      side: 0,
      role: "army or wing",
      note: "the Canadian Corps",
    },
    {
      commander: "john-monash",
      side: 0,
      role: "subordinate",
      note: "the 3rd Australian Division",
    },
  ],
  caporetto: [
    {
      commander: "otto-von-below",
      side: 0,
      role: "army or wing",
      note: "the Fourteenth Army, which made the breakthrough",
    },
    {
      commander: "erwin-rommel",
      side: 0,
      role: "subordinate",
      note: "a junior officer, promoted captain for his part",
    },
  ],
  "operation-michael": [
    {
      commander: "erich-ludendorff",
      side: 0,
      role: "commander-in-chief",
      note: "the German army, as first quartermaster-general",
    },
    {
      commander: "ferdinand-foch",
      side: 1,
      role: "commander-in-chief",
      note: "the Allied armies in the west, from 26 March",
    },
    {
      commander: "douglas-haig",
      side: 1,
      role: "army or wing",
      note: "the British Expeditionary Force",
    },
  ],
  "amiens-1918": [
    {
      commander: "ferdinand-foch",
      side: 0,
      role: "commander-in-chief",
      note: "the Allied armies in the west",
    },
    {
      commander: "douglas-haig",
      side: 0,
      role: "army or wing",
      note: "the British armies and the French First Army",
    },
    {
      commander: "arthur-currie",
      side: 0,
      role: "army or wing",
      note: "the Canadian Corps",
    },
    {
      commander: "john-monash",
      side: 0,
      role: "army or wing",
      note: "the Australian Corps",
    },
  ],
  "dobro-pole": [
    {
      commander: "louis-franchet-desperey",
      side: 0,
      role: "commander-in-chief",
      note: "the Allied armies at Salonika",
    },
    {
      commander: "zivojin-misic",
      side: 0,
      role: "army or wing",
      note: "the Serbian armies, as chief of the Supreme Command",
    },
    {
      commander: "stepa-stepanovic",
      side: 0,
      role: "army or wing",
      note: "the Second Army",
    },
    {
      commander: "petar-bojovic",
      side: 0,
      role: "army or wing",
      note: "the First Army",
    },
  ],
  "megiddo-1918": [
    {
      commander: "edmund-allenby",
      side: 0,
      role: "commander-in-chief",
      note: "the Egyptian Expeditionary Force",
    },
    {
      commander: "mustafa-kemal-ataturk",
      side: 1,
      role: "army or wing",
      note: "the Seventh Army",
    },
  ],
  "meuse-argonne": [
    {
      commander: "ferdinand-foch",
      side: 0,
      role: "commander-in-chief",
      note: "the Allied armies in the west",
    },
    {
      commander: "john-j-pershing",
      side: 0,
      role: "army or wing",
      note: "the American First Army",
    },
  ],
  "liberation-of-serbia-1918": [
    {
      commander: "louis-franchet-desperey",
      side: 0,
      role: "commander-in-chief",
      note: "the Allied armies",
    },
    {
      commander: "zivojin-misic",
      side: 0,
      role: "army or wing",
      note: "the Serbian armies, as chief of the Supreme Command",
    },
    {
      commander: "petar-bojovic",
      side: 0,
      role: "army or wing",
      note: "the First Army, which led the pursuit",
    },
    {
      commander: "crown-prince-alexander",
      side: 0,
      role: "nominal",
      note: "commander-in-chief while the Supreme Command directed operations",
    },
    {
      commander: "kosta-pecanac",
      side: 0,
      role: "subordinate",
      note: "guerrillas in occupied Serbia",
    },
  ],
  "poland-1939": [
    {
      commander: "gerd-von-rundstedt",
      side: 0,
      role: "army or wing",
      note: "Army Group South",
    },
    {
      commander: "heinz-guderian",
      side: 0,
      role: "army or wing",
      note: "XIX Army Corps",
    },
    {
      commander: "erich-von-manstein",
      side: 0,
      role: "staff",
      note: "chief of staff to Rundstedt",
    },
  ],
  "battle-of-the-atlantic": [
    {
      commander: "karl-donitz",
      side: 1,
      role: "commander-in-chief",
      note: "the U-boat arm, and the whole navy from 1943",
    },
  ],
  "france-1940": [
    {
      commander: "gerd-von-rundstedt",
      side: 0,
      role: "army or wing",
      note: "Army Group A",
    },
    {
      commander: "heinz-guderian",
      side: 0,
      role: "army or wing",
      note: "XIX Panzer Corps",
    },
    {
      commander: "erich-von-manstein",
      side: 0,
      role: "army or wing",
      note: "XXXVIII Army Corps in June; author of the Ardennes plan",
    },
    {
      commander: "erwin-rommel",
      side: 0,
      role: "subordinate",
      note: "the 7th Panzer Division",
    },
  ],
  "battle-of-britain": [
    {
      commander: "hugh-dowding",
      side: 0,
      role: "commander-in-chief",
      note: "Fighter Command",
    },
  ],
  gallabat: [
    {
      commander: "william-slim",
      side: 0,
      role: "commander-in-chief",
      note: "the 10th Indian Infantry Brigade",
    },
  ],
  barbarossa: [
    {
      commander: "gerd-von-rundstedt",
      side: 0,
      role: "army or wing",
      note: "Army Group South",
    },
    {
      commander: "heinz-guderian",
      side: 0,
      role: "army or wing",
      note: "Panzer Group 2",
    },
    {
      commander: "erich-von-manstein",
      side: 0,
      role: "army or wing",
      note: "LVI Panzer Corps",
    },
    {
      commander: "walter-model",
      side: 0,
      role: "subordinate",
      note: "the 3rd Panzer Division, later XXXXI Panzer Corps",
    },
    {
      commander: "georgy-zhukov",
      side: 1,
      role: "army or wing",
      note: "chief of the General Staff to July, then the Moscow front",
    },
  ],
  "moscow-1941": [
    {
      commander: "georgy-zhukov",
      side: 0,
      role: "commander-in-chief",
      note: "the Moscow front",
    },
    {
      commander: "ivan-konev",
      side: 0,
      role: "army or wing",
      note: "the Western Front, encircled in October",
    },
    {
      commander: "heinz-guderian",
      side: 1,
      role: "army or wing",
      note: "the 2nd Panzer Army; dismissed in December",
    },
    {
      commander: "walter-model",
      side: 1,
      role: "army or wing",
      note: "XXXXI Panzer Corps",
    },
  ],
  "pearl-harbor": [
    {
      commander: "isoroku-yamamoto",
      side: 0,
      role: "commander-in-chief",
      note: "the Combined Fleet; planned the attack",
    },
  ],
  "singapore-1942": [
    {
      commander: "tomoyuki-yamashita",
      side: 0,
      role: "commander-in-chief",
      note: "the 25th Army",
    },
  ],
  "burma-1942": [
    {
      commander: "william-slim",
      side: 0,
      role: "army or wing",
      note: "Burma Corps",
    },
    {
      commander: "joseph-stilwell",
      side: 0,
      role: "allied",
      note: "the Chinese Fifth and Sixth Armies",
    },
  ],
  midway: [
    {
      commander: "chester-w-nimitz",
      side: 0,
      role: "commander-in-chief",
      note: "the Pacific Fleet",
    },
    {
      commander: "raymond-spruance",
      side: 0,
      role: "army or wing",
      note: "Task Force 16",
    },
    {
      commander: "isoroku-yamamoto",
      side: 1,
      role: "commander-in-chief",
      note: "the Combined Fleet",
    },
  ],
  stalingrad: [
    {
      commander: "vasily-chuikov",
      side: 0,
      role: "army or wing",
      note: "the 62nd Army, in the city",
    },
    {
      commander: "konstantin-rokossovsky",
      side: 0,
      role: "army or wing",
      note: "the Don Front, which reduced the pocket",
    },
    {
      commander: "georgy-zhukov",
      side: 0,
      role: "staff",
      note: "helped plan the November counteroffensive",
    },
    {
      commander: "erich-von-manstein",
      side: 1,
      role: "army or wing",
      note: "Army Group Don, which failed to relieve the pocket",
    },
  ],
  guadalcanal: [
    {
      commander: "william-halsey",
      side: 0,
      role: "commander-in-chief",
      note: "the South Pacific, from 18 October 1942",
    },
  ],
  "first-arakan": [
    {
      commander: "william-slim",
      side: 0,
      role: "army or wing",
      note: "XV Corps, from 14 April 1943",
    },
  ],
  "el-alamein": [
    {
      commander: "bernard-montgomery",
      side: 0,
      role: "commander-in-chief",
      note: "the Eighth Army",
    },
    {
      commander: "erwin-rommel",
      side: 1,
      role: "commander-in-chief",
      note: "the Axis army; away ill when the offensive began",
    },
  ],
  kursk: [
    {
      commander: "konstantin-rokossovsky",
      side: 0,
      role: "army or wing",
      note: "the Central Front, on the northern face",
    },
    {
      commander: "ivan-konev",
      side: 0,
      role: "army or wing",
      note: "the Steppe Front, in reserve",
    },
    {
      commander: "georgy-zhukov",
      side: 0,
      role: "staff",
      note: "coordinated the northern fronts for the high command",
    },
    {
      commander: "erich-von-manstein",
      side: 1,
      role: "army or wing",
      note: "the southern attack",
    },
    {
      commander: "walter-model",
      side: 1,
      role: "army or wing",
      note: "the Ninth Army, attacking from the north",
    },
  ],
  "admin-box": [
    {
      commander: "louis-mountbatten",
      side: 0,
      role: "commander-in-chief",
      note: "supreme commander, South East Asia",
    },
    {
      commander: "william-slim",
      side: 0,
      role: "army or wing",
      note: "the Fourteenth Army",
    },
  ],
  "operation-thursday": [
    {
      commander: "william-slim",
      side: 0,
      role: "commander-in-chief",
      note: "the Fourteenth Army, over Special Force until 17 May",
    },
    {
      commander: "orde-wingate",
      side: 0,
      role: "army or wing",
      note: "Special Force; killed on 24 March",
    },
    {
      commander: "joseph-stilwell",
      side: 0,
      role: "army or wing",
      note: "the northern front, over Special Force from 17 May",
    },
  ],
  "imphal-kohima": [
    {
      commander: "louis-mountbatten",
      side: 0,
      role: "commander-in-chief",
      note: "supreme commander, South East Asia",
    },
    {
      commander: "william-slim",
      side: 0,
      role: "army or wing",
      note: "the Fourteenth Army, which fought the battle",
    },
  ],
  normandy: [
    {
      commander: "dwight-d-eisenhower",
      side: 0,
      role: "commander-in-chief",
      note: "Supreme Allied Commander",
    },
    {
      commander: "bernard-montgomery",
      side: 0,
      role: "army or wing",
      note: "the Allied ground forces",
    },
    {
      commander: "george-s-patton",
      side: 0,
      role: "army or wing",
      note: "the Third Army, in the August breakout",
    },
    {
      commander: "gerd-von-rundstedt",
      side: 1,
      role: "commander-in-chief",
      note: "the western theatre; removed in July",
    },
    {
      commander: "erwin-rommel",
      side: 1,
      role: "army or wing",
      note: "Army Group B; wounded in July",
    },
  ],
  bagration: [
    {
      commander: "konstantin-rokossovsky",
      side: 0,
      role: "army or wing",
      note: "the 1st Belorussian Front, on the southern wing",
    },
    {
      commander: "walter-model",
      side: 1,
      role: "commander-in-chief",
      note: "Army Group Centre, from 28 June",
    },
  ],
  "market-garden": [
    {
      commander: "dwight-d-eisenhower",
      side: 0,
      role: "commander-in-chief",
      note: "Supreme Allied Commander; approved the plan",
    },
    {
      commander: "bernard-montgomery",
      side: 0,
      role: "army or wing",
      note: "the 21st Army Group; proposed the plan",
    },
    {
      commander: "walter-model",
      side: 1,
      role: "commander-in-chief",
      note: "Army Group B",
    },
  ],
  "leyte-gulf": [
    {
      commander: "douglas-macarthur",
      side: 0,
      role: "commander-in-chief",
      note: "the Leyte operation",
    },
    {
      commander: "chester-w-nimitz",
      side: 0,
      role: "army or wing",
      note: "the Pacific Fleet, to which the Third Fleet reported",
    },
    {
      commander: "william-halsey",
      side: 0,
      role: "army or wing",
      note: "the Third Fleet",
    },
  ],
  "battle-of-the-bulge": [
    {
      commander: "dwight-d-eisenhower",
      side: 0,
      role: "commander-in-chief",
      note: "Supreme Allied Commander",
    },
    {
      commander: "bernard-montgomery",
      side: 0,
      role: "army or wing",
      note: "the northern flank",
    },
    {
      commander: "george-s-patton",
      side: 0,
      role: "army or wing",
      note: "the Third Army, which relieved Bastogne",
    },
    {
      commander: "gerd-von-rundstedt",
      side: 1,
      role: "commander-in-chief",
      note: "overall command of the offensive",
    },
    {
      commander: "walter-model",
      side: 1,
      role: "army or wing",
      note: "Army Group B, which made the attack",
    },
  ],
  "meiktila-mandalay": [
    {
      commander: "william-slim",
      side: 0,
      role: "commander-in-chief",
      note: "the Fourteenth Army",
    },
  ],
  "iwo-jima": [
    {
      commander: "chester-w-nimitz",
      side: 0,
      role: "commander-in-chief",
      note: "the Pacific Ocean Areas",
    },
    {
      commander: "raymond-spruance",
      side: 0,
      role: "army or wing",
      note: "the Fifth Fleet",
    },
    {
      commander: "tadamichi-kuribayashi",
      side: 1,
      role: "commander-in-chief",
      note: "the garrison",
    },
  ],
  "rangoon-1945": [
    {
      commander: "louis-mountbatten",
      side: 0,
      role: "commander-in-chief",
      note: "supreme commander, South East Asia",
    },
    {
      commander: "william-slim",
      side: 0,
      role: "army or wing",
      note: "the Fourteenth Army",
    },
  ],
  okinawa: [
    {
      commander: "chester-w-nimitz",
      side: 0,
      role: "commander-in-chief",
      note: "the Pacific Ocean Areas",
    },
    {
      commander: "raymond-spruance",
      side: 0,
      role: "army or wing",
      note: "the Fifth Fleet",
    },
    {
      commander: "william-halsey",
      side: 0,
      role: "army or wing",
      note: "the naval operations, from 28 May",
    },
  ],
  "berlin-1945": [
    {
      commander: "georgy-zhukov",
      side: 0,
      role: "army or wing",
      note: "the 1st Belorussian Front",
    },
    {
      commander: "ivan-konev",
      side: 0,
      role: "army or wing",
      note: "the 1st Ukrainian Front",
    },
    {
      commander: "konstantin-rokossovsky",
      side: 0,
      role: "army or wing",
      note: "the 2nd Belorussian Front",
    },
    {
      commander: "vasily-chuikov",
      side: 0,
      role: "army or wing",
      note: "the 8th Guards Army",
    },
  ],
  "thebes-335-bce": [
    { commander: "alexander-the-great", side: 0, role: "commander-in-chief" },
  ],
  granicus: [
    {
      commander: "alexander-the-great",
      side: 0,
      role: "commander-in-chief",
      note: "also led the right wing",
    },
    {
      commander: "parmenion",
      side: 0,
      role: "army or wing",
      note: "the left wing",
    },
  ],
  "halicarnassus-334-bce": [
    { commander: "alexander-the-great", side: 0, role: "commander-in-chief" },
  ],
  issus: [
    {
      commander: "alexander-the-great",
      side: 0,
      role: "commander-in-chief",
      note: "also led the right wing",
    },
    {
      commander: "parmenion",
      side: 0,
      role: "army or wing",
      note: "the left wing, by the sea",
    },
    {
      commander: "darius-iii",
      side: 1,
      role: "commander-in-chief",
      note: "the royal army",
    },
  ],
  tyre: [
    { commander: "alexander-the-great", side: 0, role: "commander-in-chief" },
  ],
  "gaza-332-bce": [
    { commander: "alexander-the-great", side: 0, role: "commander-in-chief" },
  ],
  gaugamela: [
    {
      commander: "alexander-the-great",
      side: 0,
      role: "commander-in-chief",
      note: "also led the right wing",
    },
    {
      commander: "parmenion",
      side: 0,
      role: "army or wing",
      note: "the left wing",
    },
    {
      commander: "darius-iii",
      side: 1,
      role: "commander-in-chief",
      note: "the royal army",
    },
  ],
  "persian-gate": [
    { commander: "alexander-the-great", side: 0, role: "commander-in-chief" },
  ],
  jaxartes: [
    { commander: "alexander-the-great", side: 0, role: "commander-in-chief" },
    {
      commander: "spitamenes",
      side: 1,
      role: "allied",
      note: "leader of the Sogdian revolt, besieging Maracanda to the south",
    },
  ],
  "sogdian-rock": [
    { commander: "alexander-the-great", side: 0, role: "commander-in-chief" },
  ],
  hydaspes: [
    { commander: "alexander-the-great", side: 0, role: "commander-in-chief" },
    {
      commander: "porus",
      side: 1,
      role: "commander-in-chief",
      note: "the army of the Paurava; wounded",
    },
  ],
  "malli-town-325-bce": [
    { commander: "alexander-the-great", side: 0, role: "commander-in-chief" },
  ],
  ticinus: [
    { commander: "hannibal-barca", side: 0, role: "commander-in-chief" },
  ],
  trebia: [
    { commander: "hannibal-barca", side: 0, role: "commander-in-chief" },
  ],
  "lake-trasimene": [
    { commander: "hannibal-barca", side: 0, role: "commander-in-chief" },
  ],
  cannae: [
    { commander: "hannibal-barca", side: 0, role: "commander-in-chief" },
  ],
  "new-carthage": [
    { commander: "scipio-africanus", side: 0, role: "commander-in-chief" },
  ],
  baecula: [
    { commander: "scipio-africanus", side: 0, role: "commander-in-chief" },
    { commander: "hasdrubal-barca", side: 1, role: "commander-in-chief" },
  ],
  metaurus: [
    {
      commander: "hasdrubal-barca",
      side: 1,
      role: "commander-in-chief",
      note: "the second Carthaginian army in Italy; killed",
    },
  ],
  ilipa: [
    { commander: "scipio-africanus", side: 0, role: "commander-in-chief" },
    {
      commander: "masinissa",
      side: 1,
      role: "subordinate",
      note: "the cavalry, with Mago",
    },
  ],
  zama: [
    { commander: "scipio-africanus", side: 0, role: "commander-in-chief" },
    {
      commander: "masinissa",
      side: 0,
      role: "allied",
      note: "the Numidian cavalry",
    },
    { commander: "hannibal-barca", side: 1, role: "commander-in-chief" },
  ],
  bibracte: [
    { commander: "julius-caesar", side: 0, role: "commander-in-chief" },
    {
      commander: "titus-labienus",
      side: 0,
      role: "subordinate",
      note: "the force sent to seize the height",
    },
  ],
  sabis: [
    { commander: "julius-caesar", side: 0, role: "commander-in-chief" },
    {
      commander: "titus-labienus",
      side: 0,
      role: "subordinate",
      note: "took the Nervian camp and sent the Tenth back",
    },
  ],
  carrhae: [
    {
      commander: "marcus-licinius-crassus",
      side: 0,
      role: "commander-in-chief",
    },
  ],
  gergovia: [
    { commander: "julius-caesar", side: 0, role: "commander-in-chief" },
    {
      commander: "vercingetorix",
      side: 1,
      role: "commander-in-chief",
      note: "the Gallic coalition",
    },
  ],
  alesia: [
    { commander: "julius-caesar", side: 0, role: "commander-in-chief" },
    {
      commander: "titus-labienus",
      side: 0,
      role: "subordinate",
      note: "with Caesar at the siege",
    },
    {
      commander: "vercingetorix",
      side: 1,
      role: "commander-in-chief",
      note: "the besieged army",
    },
  ],
  ilerda: [{ commander: "julius-caesar", side: 0, role: "commander-in-chief" }],
  dyrrhachium: [
    { commander: "julius-caesar", side: 0, role: "commander-in-chief" },
    {
      commander: "mark-antony",
      side: 0,
      role: "subordinate",
      note: "commanded on the siege lines",
    },
    { commander: "pompey", side: 1, role: "commander-in-chief" },
    {
      commander: "titus-labienus",
      side: 1,
      role: "subordinate",
      note: "served Pompey",
    },
  ],
  pharsalus: [
    { commander: "julius-caesar", side: 0, role: "commander-in-chief" },
    {
      commander: "mark-antony",
      side: 0,
      role: "army or wing",
      note: "the left wing",
    },
    { commander: "pompey", side: 1, role: "commander-in-chief" },
    {
      commander: "titus-labienus",
      side: 1,
      role: "army or wing",
      note: "the massed cavalry, archers and slingers",
    },
  ],
  actium: [
    { commander: "augustus", side: 0, role: "commander-in-chief" },
    {
      commander: "marcus-agrippa",
      side: 0,
      role: "army or wing",
      note: "the fleet, in charge of the battle at sea",
    },
    { commander: "mark-antony", side: 1, role: "commander-in-chief" },
  ],
  teutoburg: [
    {
      commander: "arminius",
      side: 1,
      role: "commander-in-chief",
      note: "the Cheruscan-led coalition",
    },
  ],
  "watling-street": [
    {
      commander: "boudica",
      side: 1,
      role: "commander-in-chief",
      note: "the Iceni, the Trinovantes and their allies",
    },
  ],
  "jerusalem-70": [{ commander: "titus", side: 0, role: "commander-in-chief" }],
  "milvian-bridge": [
    { commander: "constantine-i", side: 0, role: "commander-in-chief" },
  ],
  "catalaunian-plains": [
    {
      commander: "flavius-aetius",
      side: 0,
      role: "commander-in-chief",
      note: "the Roman and allied coalition",
    },
    { commander: "attila", side: 1, role: "commander-in-chief" },
  ],
  dara: [
    {
      commander: "belisarius",
      side: 0,
      role: "commander-in-chief",
      note: "with Hermogenes",
    },
  ],
  yarmouk: [
    {
      commander: "khalid-ibn-al-walid",
      side: 0,
      role: "commander-in-chief",
      note: "the direction of the battle, left to him by Abu Ubaidah",
    },
  ],
  hattin: [{ commander: "saladin", side: 0, role: "commander-in-chief" }],
  arsuf: [
    { commander: "richard-i", side: 0, role: "commander-in-chief" },
    { commander: "saladin", side: 1, role: "commander-in-chief" },
  ],
  yehuling: [
    { commander: "genghis-khan", side: 0, role: "commander-in-chief" },
  ],
  mohi: [
    {
      commander: "subutai",
      side: 0,
      role: "subordinate",
      note: "senior general, with Batu in the centre",
    },
  ],
  constantinople: [
    { commander: "mehmed-ii", side: 0, role: "commander-in-chief" },
  ],
  nagashino: [
    {
      commander: "oda-nobunaga",
      side: 0,
      role: "army or wing",
      note: "the Oda army",
    },
    {
      commander: "tokugawa-ieyasu",
      side: 0,
      role: "allied",
      note: "the Tokugawa army",
    },
  ],
  okpo: [
    {
      commander: "yi-sun-sin",
      side: 0,
      role: "army or wing",
      note: "the Left Jeolla fleet",
    },
    {
      commander: "won-gyun",
      side: 0,
      role: "army or wing",
      note: "what was left of the Right Gyeongsang fleet",
    },
  ],
  "sacheon-1592": [
    {
      commander: "yi-sun-sin",
      side: 0,
      role: "army or wing",
      note: "the Left Jeolla fleet",
    },
    {
      commander: "won-gyun",
      side: 0,
      role: "army or wing",
      note: "what was left of the Right Gyeongsang fleet",
    },
  ],
  danghangpo: [
    {
      commander: "yi-sun-sin",
      side: 0,
      role: "army or wing",
      note: "the Left Jeolla fleet, beside Yi Eok-gi's Right Jeolla fleet",
    },
  ],
  "hansan-island": [
    {
      commander: "yi-sun-sin",
      side: 0,
      role: "army or wing",
      note: "the Left Jeolla fleet, beside Yi Eok-gi's Right Jeolla fleet",
    },
    {
      commander: "won-gyun",
      side: 0,
      role: "army or wing",
      note: "the Right Gyeongsang fleet",
    },
  ],
  busanpo: [
    {
      commander: "yi-sun-sin",
      side: 0,
      role: "army or wing",
      note: "the Left Jeolla fleet, beside Yi Eok-gi's Right Jeolla fleet",
    },
    {
      commander: "won-gyun",
      side: 0,
      role: "army or wing",
      note: "the Right Gyeongsang fleet",
    },
  ],
  chilcheollyang: [
    {
      commander: "won-gyun",
      side: 0,
      role: "commander-in-chief",
      note: "the navies of the three provinces; killed",
    },
    {
      commander: "yi-sun-sin",
      side: 0,
      role: "subordinate",
      note: "removed and serving without rank, not with the fleet",
    },
  ],
  myeongnyang: [
    {
      commander: "yi-sun-sin",
      side: 0,
      role: "commander-in-chief",
      note: "the fleet that survived Chilcheollyang",
    },
  ],
  sekigahara: [
    {
      commander: "tokugawa-ieyasu",
      side: 0,
      role: "commander-in-chief",
      note: "the eastern coalition",
    },
  ],
  breitenfeld: [
    {
      commander: "gustavus-adolphus",
      side: 0,
      role: "army or wing",
      note: "the Swedish army, beside the Saxon elector's",
    },
  ],
  pratapgad: [{ commander: "shivaji", side: 0, role: "commander-in-chief" }],
  blenheim: [
    {
      commander: "john-churchill",
      side: 0,
      role: "army or wing",
      note: "the allied army, sharing the command with Prince Eugene",
    },
  ],
  karnal: [{ commander: "nader-shah", side: 0, role: "commander-in-chief" }],
  leuthen: [
    { commander: "frederick-the-great", side: 0, role: "commander-in-chief" },
  ],
  rymnik: [
    {
      commander: "alexander-suvorov",
      side: 0,
      role: "commander-in-chief",
      note: "the whole allied force, on his arrival",
    },
  ],
  "assaye-1803": [
    { commander: "arthur-wellesley", side: 0, role: "commander-in-chief" },
  ],
  "fort-donelson": [
    { commander: "ulysses-s-grant", side: 0, role: "commander-in-chief" },
  ],
  shiloh: [
    {
      commander: "ulysses-s-grant",
      side: 0,
      role: "commander-in-chief",
      note: "the Army of the Tennessee",
    },
    {
      commander: "william-t-sherman",
      side: 0,
      role: "subordinate",
      note: "a division, whose camps were surprised",
    },
  ],
  chancellorsville: [
    {
      commander: "robert-e-lee",
      side: 1,
      role: "commander-in-chief",
      note: "the Army of Northern Virginia",
    },
    {
      commander: "thomas-j-jackson",
      side: 1,
      role: "army or wing",
      note: "the Second Corps, on the flank march; mortally wounded",
    },
  ],
  vicksburg: [
    {
      commander: "ulysses-s-grant",
      side: 0,
      role: "commander-in-chief",
      note: "the Army of the Tennessee",
    },
    {
      commander: "william-t-sherman",
      side: 0,
      role: "army or wing",
      note: "a corps",
    },
  ],
  gettysburg: [
    {
      commander: "george-g-meade",
      side: 0,
      role: "commander-in-chief",
      note: "the Army of the Potomac",
    },
    {
      commander: "robert-e-lee",
      side: 1,
      role: "commander-in-chief",
      note: "the Army of Northern Virginia",
    },
    {
      commander: "james-longstreet",
      side: 1,
      role: "army or wing",
      note: "the First Corps",
    },
  ],
  "atlanta-campaign": [
    {
      commander: "william-t-sherman",
      side: 0,
      role: "commander-in-chief",
      note: "three armies, under Thomas, McPherson and Schofield",
    },
  ],
  wilderness: [
    {
      commander: "ulysses-s-grant",
      side: 0,
      role: "commander-in-chief",
      note: "all the Union armies, from Meade's headquarters",
    },
    {
      commander: "george-g-meade",
      side: 0,
      role: "army or wing",
      note: "the Army of the Potomac, under Grant's direction",
    },
    {
      commander: "philip-h-sheridan",
      side: 0,
      role: "army or wing",
      note: "the Cavalry Corps",
    },
    {
      commander: "robert-e-lee",
      side: 1,
      role: "commander-in-chief",
      note: "the Army of Northern Virginia",
    },
    {
      commander: "james-longstreet",
      side: 1,
      role: "army or wing",
      note: "the First Corps; wounded by his own men",
    },
  ],
  spotsylvania: [
    {
      commander: "ulysses-s-grant",
      side: 0,
      role: "commander-in-chief",
      note: "all the Union armies, with Meade's",
    },
    {
      commander: "george-g-meade",
      side: 0,
      role: "army or wing",
      note: "the Army of the Potomac, under Grant's direction",
    },
    {
      commander: "philip-h-sheridan",
      side: 0,
      role: "army or wing",
      note: "the Cavalry Corps, away on a raid from 9 May",
    },
    {
      commander: "robert-e-lee",
      side: 1,
      role: "commander-in-chief",
      note: "the Army of Northern Virginia",
    },
  ],
  petersburg: [
    {
      commander: "ulysses-s-grant",
      side: 0,
      role: "commander-in-chief",
      note: "the Armies of the Potomac and the James",
    },
    {
      commander: "george-g-meade",
      side: 0,
      role: "army or wing",
      note: "the Army of the Potomac, under Grant's direction",
    },
    {
      commander: "philip-h-sheridan",
      side: 0,
      role: "army or wing",
      note: "the cavalry, in the last offensive",
    },
    {
      commander: "robert-e-lee",
      side: 1,
      role: "commander-in-chief",
      note: "the Army of Northern Virginia",
    },
    {
      commander: "james-longstreet",
      side: 1,
      role: "army or wing",
      note: "the First Corps, from October 1864",
    },
  ],
  sedan: [
    {
      commander: "helmuth-von-moltke",
      side: 0,
      role: "commander-in-chief",
      note: "the German armies, as chief of the General Staff",
    },
  ],
  adwa: [{ commander: "menelik-ii", side: 0, role: "commander-in-chief" }],
  tsushima: [
    {
      commander: "togo-heihachiro",
      side: 0,
      role: "commander-in-chief",
      note: "the Combined Fleet",
    },
  ],
  "dien-bien-phu": [
    { commander: "vo-nguyen-giap", side: 0, role: "commander-in-chief" },
  ],
};
