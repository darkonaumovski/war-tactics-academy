import { z } from "zod";
import { diagrams as records } from "../data/diagrams";

// Battle diagrams drawn from named plans (docs/BATTLE_DIAGRAM_SCAN.md). Every
// unit, movement and terrain feature cites a source and says how sure it is.
// Coordinates are in a 1000 × 600 frame laid out after the diagram's plan.
export const FRAME = { width: 1000, height: 600 } as const;

const point = z.tuple([
  z.number().min(0).max(FRAME.width),
  z.number().min(0).max(FRAME.height),
]);
const ref = z.object({
  source: z.number().int().min(0),
  locator: z.string().min(1).optional(),
});
// attested: the placement is stated by an ancient or period source;
// reconstructed: drawn by a named modern historian from the sources;
// conjectural: this diagram's own inference.
export const confidence = z.enum(["attested", "reconstructed", "conjectural"]);
const placed = {
  refs: z.array(ref).min(1),
  confidence,
  // Shown only when this alternative of a dispute is selected.
  variant: z.string().min(1).optional(),
};
const terrain = z.object({
  kind: z.enum([
    "river",
    "coast",
    "sea",
    "land",
    "height",
    "wood",
    "town",
    "camp",
    "road",
    "reef",
  ]),
  label: z.string().min(1).optional(),
  points: z.array(point).min(1),
  // Put a town or camp label below its marker instead of above it.
  labelBelow: z.boolean().optional(),
  // Where to put the label, where the default spot is crowded.
  labelAt: point.optional(),
  ...placed,
});
const unit = z.object({
  side: z.number().int().min(0).max(1),
  label: z.string().min(1),
  kind: z.enum(["infantry", "cavalry", "light", "artillery", "ships", "air"]),
  // One point is a marker; two or more draw the unit's front as a line.
  points: z.array(point).min(1),
  // Put the label below the unit instead of above it.
  labelBelow: z.boolean().optional(),
  // Where to put the label, where the default spot is crowded.
  labelAt: point.optional(),
  ...placed,
});
const move = z.object({
  side: z.number().int().min(0).max(1),
  label: z.string().min(1).optional(),
  points: z.array(point).min(2),
  labelAt: point.optional(),
  ...placed,
});
export const diagramSchema = z.object({
  slug: z.string().min(1),
  after: z.string().min(1),
  scaleNote: z.string().min(1),
  // Where north points, in degrees clockwise from the top of the frame.
  north: z.number().min(0).max(359).optional(),
  sources: z
    .array(
      z.object({
        title: z.string().min(1),
        url: z.url().refine((u) => u.startsWith("https://")),
        publisher: z.string().min(1),
        supplies: z.string().min(1),
      }),
    )
    .min(1),
  dispute: z
    .object({
      question: z.string().min(1),
      options: z
        .array(
          z.object({
            id: z.string().min(1),
            label: z.string().min(1),
            note: z.string().min(1),
            refs: z.array(ref).min(1),
          }),
        )
        .min(2),
    })
    .optional(),
  terrain: z.array(terrain),
  phases: z
    .array(
      z.object({
        title: z.string().min(1),
        units: z.array(unit),
        moves: z.array(move),
        text: z.string().min(1),
      }),
    )
    .min(1),
});
export type Diagram = z.infer<typeof diagramSchema>;
export type DiagramConfidence = z.infer<typeof confidence>;

export const diagrams: Diagram[] = z.array(diagramSchema).parse(records);

export function diagramFor(slug: string): Diagram | undefined {
  return diagrams.find((d) => d.slug === slug);
}

// Every reference a diagram makes, for checks: sources it cites must exist and
// alternatives it names must belong to its dispute.
export function diagramProblems(d: Diagram): string[] {
  const problems: string[] = [];
  const ids = new Set(d.dispute?.options.map((o) => o.id) ?? []);
  const check = (
    where: string,
    item: { refs: { source: number }[]; variant?: string },
  ) => {
    for (const r of item.refs)
      if (r.source >= d.sources.length)
        problems.push(`${where}: source ${r.source} does not exist`);
    if (item.variant && !ids.has(item.variant))
      problems.push(
        `${where}: variant ${item.variant} is not a dispute option`,
      );
  };
  d.terrain.forEach((t, i) => check(`terrain ${i}`, t));
  d.phases.forEach((p, i) => {
    p.units.forEach((u, j) => check(`phase ${i + 1} unit ${j}`, u));
    p.moves.forEach((m, j) => check(`phase ${i + 1} move ${j}`, m));
  });
  d.dispute?.options.forEach((o) =>
    o.refs.forEach((r) => {
      if (r.source >= d.sources.length)
        problems.push(
          `dispute option ${o.id}: source ${r.source} does not exist`,
        );
    }),
  );
  return problems;
}
