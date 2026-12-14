import cannae from "./diagrams/cannae.json" with { type: "json" };
import midway from "./diagrams/midway.json" with { type: "json" };
import waterloo from "./diagrams/waterloo.json" with { type: "json" };
// Battle diagrams, one file per study; consumers validate with diagramSchema
// (lib/diagrams.ts). See docs/BATTLE_DIAGRAM_SCAN.md.
export const diagrams = [cannae, waterloo, midway];
