import { useId } from "react";
import { FRAME, type Diagram, type DiagramConfidence } from "../lib/diagrams";

// Draws one phase of a battle diagram. Line style says how sure each element
// is: solid where a source states it, dashed where a modern historian placed
// it, dotted where the diagram itself infers it. Sides follow the order of the
// study's factions, in the colours of the panel's legend.
const SIDE = ["#84a9ae", "#a75b4d"] as const;
const SIDE_EDGE = ["#d2e5df", "#e8b1a1"] as const;
const UNIT_DASH: Record<DiagramConfidence, string | undefined> = {
  attested: undefined,
  reconstructed: "16 6",
  conjectural: "4 6",
};
const MOVE_DASH: Record<DiagramConfidence, string | undefined> = {
  attested: undefined,
  reconstructed: "10 7",
  conjectural: "2 7",
};
const UNIT_WIDTH = {
  infantry: 14,
  cavalry: 10,
  light: 4,
  artillery: 8,
  ships: 8,
  air: 6,
} as const;
type Point = [number, number];

const d = (points: Point[]) =>
  points.map(([x, y], i) => `${i ? "L" : "M"}${x} ${y}`).join(" ");
const closed = (points: Point[]) =>
  points.length > 3 &&
  points[0][0] === points[points.length - 1][0] &&
  points[0][1] === points[points.length - 1][1];
const scaleDash = (dash: string | undefined, k: number) =>
  dash
    ?.split(" ")
    .map((n) => +(Number(n) * k).toFixed(2))
    .join(" ");
// The middle of a line: its middle point, or the middle of its middle segment.
const middle = (points: Point[]): Point => {
  const n = points.length;
  if (n % 2) return points[(n - 1) / 2];
  const [a, b] = [points[n / 2 - 1], points[n / 2]];
  return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
};

const centroid = (points: Point[]): Point => {
  const ring = points.slice(0, -1);
  return [
    ring.reduce((t, p) => t + p[0], 0) / ring.length,
    ring.reduce((t, p) => t + p[1], 0) / ring.length,
  ];
};

export function visible<T extends { variant?: string }>(
  items: T[],
  variant?: string,
) {
  return items.filter((i) => !i.variant || i.variant === variant);
}

// The part of the frame the battle occupies, in every phase and alternative,
// widened to the panel's proportions so that the forces fill the view.
export function viewBoxOf(diagram: Diagram) {
  const points: Point[] = [
    ...diagram.phases.flatMap((p) => [
      ...p.units.flatMap((u) => u.points),
      ...p.moves.flatMap((m) => m.points),
    ]),
    ...diagram.terrain
      .filter((t) => t.kind === "town" || t.kind === "camp")
      .flatMap((t) => t.points),
  ];
  const pad = 70;
  let x0 = Math.max(0, Math.min(...points.map((p) => p[0])) - pad);
  let x1 = Math.min(FRAME.width, Math.max(...points.map((p) => p[0])) + pad);
  let y0 = Math.max(0, Math.min(...points.map((p) => p[1])) - pad);
  let y1 = Math.min(FRAME.height, Math.max(...points.map((p) => p[1])) + pad);
  const ratio = FRAME.width / FRAME.height;
  if ((x1 - x0) / (y1 - y0) < ratio) {
    const w = (y1 - y0) * ratio;
    const cx = (x0 + x1) / 2;
    x0 = Math.max(0, Math.min(FRAME.width - w, cx - w / 2));
    x1 = Math.min(FRAME.width, x0 + w);
  } else {
    const h = (x1 - x0) / ratio;
    const cy = (y0 + y1) / 2;
    y0 = Math.max(0, Math.min(FRAME.height - h, cy - h / 2));
    y1 = Math.min(FRAME.height, y0 + h);
  }
  return { x: x0, y: y0, width: x1 - x0, height: y1 - y0 };
}

export function BattleDiagram({
  diagram,
  phase,
  variant,
}: {
  diagram: Diagram;
  phase: number;
  variant?: string;
}) {
  const id = useId().replace(/:/g, "");
  const current = diagram.phases[phase];
  const terrain = visible(diagram.terrain, variant);
  const units = visible(current.units, variant);
  const moves = visible(current.moves, variant);
  const box = viewBoxOf(diagram);
  // Sizes are given for the full frame and scaled to the part in view.
  const s = box.width / FRAME.width;
  const font = (px: number) => ({ fontSize: px * s, strokeWidth: 6 * s });
  const margin = 150 * s;
  const anchor = (x: number) =>
    x < box.x + margin
      ? "start"
      : x > box.x + box.width - margin
        ? "end"
        : "middle";
  const edgeX = (x: number) =>
    Math.min(box.x + box.width - 8 * s, Math.max(box.x + 8 * s, x));
  const edgeY = (y: number) =>
    Math.min(box.y + box.height - 8 * s, Math.max(box.y + 24 * s, y));
  const centre: Point = [box.x + box.width / 2, box.y + box.height / 2];
  const nearestCentre = (points: Point[]) =>
    points.reduce((best, p) =>
      Math.hypot(p[0] - centre[0], p[1] - centre[1]) <
      Math.hypot(best[0] - centre[0], best[1] - centre[1])
        ? p
        : best,
    );
  return (
    <svg
      viewBox={`${box.x} ${box.y} ${box.width} ${box.height}`}
      className="battle-diagram"
      role="img"
      aria-label={`${current.title}. ${current.text}`}
    >
      <defs>
        {SIDE.map((colour, side) => (
          <marker
            key={side}
            id={`${id}-arrow-${side}`}
            markerWidth="10"
            markerHeight="10"
            refX="8"
            refY="5"
            orient="auto"
          >
            <path d="m0 0 10 5-10 5z" fill={colour} />
          </marker>
        ))}
      </defs>
      <rect
        width={FRAME.width}
        height={FRAME.height}
        className="diagram-ground"
      />
      <g className="diagram-terrain" strokeWidth={2 * s}>
        {terrain.map((t, i) => {
          // Terrain is drawn solid: the diagram's plan is named once, below the panel.
          const dash = undefined;
          if (t.kind === "town" || t.kind === "camp") {
            const [x, y] = t.points[0];
            return (
              <g key={i} className={`terrain-${t.kind}`}>
                {t.kind === "camp" ? (
                  <rect
                    x={x - 13 * s}
                    y={y - 9 * s}
                    width={26 * s}
                    height={18 * s}
                    strokeWidth={2 * s}
                    strokeDasharray={dash}
                  />
                ) : (
                  <circle cx={x} cy={y} r={6 * s} />
                )}
                {t.label && (
                  <text
                    x={edgeX(t.labelAt?.[0] ?? x)}
                    y={edgeY(
                      t.labelAt?.[1] ?? y + (t.labelBelow ? 40 : -22) * s,
                    )}
                    textAnchor={anchor(t.labelAt?.[0] ?? x)}
                    style={font(26)}
                  >
                    {t.label}
                  </text>
                )}
              </g>
            );
          }
          const area =
            closed(t.points) ||
            ["sea", "land", "height", "wood", "reef"].includes(t.kind);
          const [lx, ly] =
            t.labelAt ?? (area ? middle(t.points) : nearestCentre(t.points));
          return (
            <g key={i} className={`terrain-${t.kind}`}>
              <path
                d={d(t.points) + (area ? " Z" : "")}
                strokeWidth={(t.kind === "river" ? 7 : 2) * s}
                strokeDasharray={t.kind === "road" ? scaleDash("8 6", s) : dash}
              />
              {t.label && (
                <text
                  x={edgeX(lx)}
                  y={edgeY(ly + (area || t.labelAt ? 0 : 40 * s))}
                  textAnchor={anchor(lx)}
                  className="terrain-label"
                  style={font(26)}
                >
                  {t.label}
                </text>
              )}
            </g>
          );
        })}
      </g>
      <g className="diagram-moves">
        {moves.map((m, i) => {
          const [lx, ly] = m.labelAt ?? middle(m.points);
          return (
            <g key={i}>
              <path
                d={d(m.points)}
                fill="none"
                stroke={SIDE[m.side]}
                strokeWidth={3 * s}
                strokeDasharray={scaleDash(MOVE_DASH[m.confidence], s)}
                markerEnd={`url(#${id}-arrow-${m.side})`}
              />
              {m.label && (
                <text
                  x={edgeX(lx)}
                  y={edgeY(m.labelAt ? ly : ly - 14 * s)}
                  textAnchor={anchor(lx)}
                  className="move-label"
                  style={font(23)}
                >
                  {m.label}
                </text>
              )}
            </g>
          );
        })}
      </g>
      {/* Only where the diagram knows its orientation. */}
      {diagram.north !== undefined && (
        <g
          className="diagram-north"
          transform={`translate(${box.x + box.width - 50 * s} ${box.y + 60 * s}) rotate(${diagram.north})`}
          aria-hidden="true"
        >
          <path
            d={`M0 ${-26 * s} L${9 * s} ${10 * s} L0 ${4 * s} L${-9 * s} ${10 * s} Z`}
          />
          <text y={-32 * s} textAnchor="middle" style={font(22)}>
            N
          </text>
        </g>
      )}
      <g className="diagram-units">
        {units.map((u, i) => {
          const dash = scaleDash(UNIT_DASH[u.confidence], s);
          const opacity = u.confidence === "conjectural" ? 0.6 : 1;
          const [lx, ly] =
            u.labelAt ??
            (closed(u.points) ? centroid(u.points) : middle(u.points));
          const shape =
            u.points.length === 1 ? (
              <rect
                x={u.points[0][0] - 16 * s}
                y={u.points[0][1] - 7 * s}
                width={32 * s}
                height={14 * s}
                rx={(u.kind === "ships" ? 7 : 1) * s}
                fill={SIDE[u.side]}
                stroke={SIDE_EDGE[u.side]}
                strokeWidth={1.5 * s}
                strokeDasharray={dash}
                opacity={opacity}
              />
            ) : closed(u.points) ? (
              <path
                d={d(u.points) + " Z"}
                fill={SIDE[u.side]}
                fillOpacity="0.55"
                stroke={SIDE_EDGE[u.side]}
                strokeWidth={2 * s}
                strokeDasharray={dash}
                opacity={opacity}
              />
            ) : (
              <path
                d={d(u.points)}
                fill="none"
                stroke={SIDE[u.side]}
                strokeWidth={UNIT_WIDTH[u.kind] * s}
                strokeDasharray={dash}
                strokeLinejoin="round"
                opacity={opacity}
              />
            );
          return (
            <g key={i}>
              {shape}
              {/* Skirmish lines are named in the text; their labels would crowd the map. */}
              {u.kind !== "light" && (
                <text
                  x={edgeX(lx)}
                  y={edgeY(
                    u.labelAt || closed(u.points)
                      ? ly
                      : ly + (u.labelBelow ? 36 : -18) * s,
                  )}
                  textAnchor={anchor(lx)}
                  className="unit-label"
                  style={font(24)}
                >
                  {u.label}
                </text>
              )}
            </g>
          );
        })}
      </g>
    </svg>
  );
}
