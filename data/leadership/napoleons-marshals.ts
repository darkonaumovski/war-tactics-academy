import type { LeadershipVolume } from "../../lib/types";
// Volume 11, on Napoleon's marshals: a shared volume about twenty-six
// subordinates. Lessons are added in reviewed batches;
// docs/LEADERSHIP_EVIDENCE_MARSHALS.md records which sources can carry each
// one, and docs/SOURCE_AUDIT.md how each was read. French and German sources
// (Koch's edition of Masséna's memoirs, Clausewitz on 1799, Robert and
// Cougny) are paraphrased; Dunn-Pattison's and the memoirs' quotations of
// Napoleon are given only with the book that prints them.
// The route key is the group, not a profile (decision 1 of the evidence
// pass); every marshal's profile leads here through `alsoCommanderSlugs`.
// Not yet listed in `leadershipVolumes`, so no route goes live until the
// pilot ships.
export const marshalsVolume: LeadershipVolume = {
  commanderSlug: "napoleons-marshals",
  alsoCommanderSlugs: [
    "louis-alexandre-berthier",
    "joachim-murat",
    "bon-adrien-jeannot-de-moncey",
    "jean-baptiste-jourdan",
    "andre-massena",
    "pierre-francois-charles-augereau",
    "jean-baptiste-bernadotte",
    "jean-de-dieu-soult",
    "guillaume-marie-anne-brune",
    "jean-lannes",
    "edouard-mortier",
    "michel-ney",
    "louis-nicolas-davout",
    "jean-baptiste-bessieres",
    "francois-christophe-kellermann",
    "francois-joseph-lefebvre",
    "dominique-catherine-de-perignon",
    "jean-mathieu-philibert-serurier",
    "claude-victor-perrin",
    "jacques-etienne-macdonald",
    "nicolas-charles-oudinot",
    "auguste-de-marmont",
    "louis-gabriel-suchet",
    "laurent-de-gouvion-saint-cyr",
    "jozef-poniatowski",
    "emmanuel-de-grouchy",
  ],
  title:
    "Leadership Lessons from Napoleon’s Marshals: from the Republic’s armies to the trial of Ney, 1792–1815",
  summary:
    "What a person who leads others can take from the twenty-six men Napoleon made marshals: how they rose, how they fought under his eye and out of it, and how they chose in 1814 and 1815, read by a historian, a strategist and a psychologist, with the costs left in.",
  introduction:
    "In May 1804 Napoleon named eighteen marshals of the Empire, four of them old generals of the Republic given the rank as an honour; by 1815 there were twenty-six. They had been sergeants, lawyers, a printer, a painter, officers of the old army and a Polish prince. Under his eye most of them won; given armies of their own, in Spain, in 1813 and elsewhere, many of them lost, though Masséna at Zurich, Davout at Auerstedt and Suchet in Aragon did not. In 1814 they told him to abdicate, and in 1815 they divided: some rallied to him, some kept their oath to the king, one was shot by a firing squad and one was murdered by a mob. This volume asks why men who won under Napoleon’s eye so often failed out of it, and how much of the answer Napoleon wrote himself.",
  question:
    "Why did men who won under Napoleon’s eye so often fail out of it: their talent, his system, or the problems he handed them, and how much of the answer was written by Napoleon himself?",
  parts: [
    "Orientation",
    "Making a marshal",
    "Under his eye",
    "Out of his sight",
    "The reckoning",
    "What remains",
  ],
  lessons: [],
  inProgress:
    "This volume is being written. Its lessons are added in reviewed batches.",
};
