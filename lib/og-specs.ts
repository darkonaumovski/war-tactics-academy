import { battles, campaigns, wars } from "../data/catalog";
import commanders from "../data/commanders.json" with { type: "json" };
import { collections, collectionBattles } from "../data/collections";
import { courses, scenarios } from "../data/learning";
import { leadershipVolumes } from "../data/leadership";

// What each link-preview image says. Images are published at /og/<page path>.png
// (and /og/site.png for every other page), with an extension so that a static
// host serves them as image/png. Built from the data modules, which the
// database is seeded from, so the list can be tested without a build.
export type OgSpec = {
  path: string[];
  kind: string;
  title: string;
  detail?: string;
};

const plural = (n: number, one: string, many: string) =>
  `${n} ${n === 1 ? one : many}`;

let cached: OgSpec[] | undefined;
export function ogSpecs(): OgSpec[] {
  if (cached) return cached;
  const specs: OgSpec[] = [
    {
      path: ["site.png"],
      kind: "An independent academy of military history",
      title: "War Tactics Academy",
      detail: `${battles.length} battle studies · ${commanders.length} commanders · ${leadershipVolumes.length} Leadership volumes`,
    },
  ];
  for (const b of battles)
    specs.push({
      path: ["battles", `${b.slug}.png`],
      kind: `${b.kind} study`,
      title: b.name,
      detail: `${b.date} · ${b.region}`,
    });
  for (const c of commanders)
    specs.push({
      path: ["commanders", `${c.slug}.png`],
      kind: "Commander profile",
      title: c.name,
      detail: `${c.years} · ${c.state}`,
    });
  for (const w of wars)
    specs.push({
      path: ["wars", `${w.slug}.png`],
      kind: "War",
      title: w.name,
      detail: w.period,
    });
  for (const c of campaigns)
    specs.push({
      path: ["campaigns", `${c.slug}.png`],
      kind: "Campaign",
      title: c.name,
      detail: wars.find((w) => w.slug === c.warId)?.name,
    });
  for (const c of collections)
    specs.push({
      path: ["collections", `${c.slug}.png`],
      kind: "Collection",
      title: c.title,
      detail: plural(collectionBattles(c, battles).length, "study", "studies"),
    });
  for (const s of scenarios)
    specs.push({
      path: ["simulator", `${s.slug}.png`],
      kind: "Decision exercise",
      title: s.title,
      detail: `${s.commander} · ${battles.find((b) => b.slug === s.battleSlug)?.name ?? ""}`,
    });
  for (const v of leadershipVolumes) {
    specs.push({
      path: ["leadership", `${v.commanderSlug}.png`],
      kind: "Leadership Lessons",
      title: v.title,
      detail: plural(v.lessons.length, "lesson", "lessons"),
    });
    for (const l of v.lessons)
      specs.push({
        path: ["leadership", v.commanderSlug, `${l.slug}.png`],
        kind: "Leadership lesson",
        title: l.title,
        detail: v.title,
      });
  }
  for (const c of courses) {
    const advanced = c.level === "Advanced";
    specs.push({
      path: ["academy", `${c.slug}.png`],
      kind: advanced ? "Advanced studies" : `${c.level} learning path`,
      title: c.title,
      detail: plural(c.lessons.length, "lesson", "lessons"),
    });
    for (const l of c.lessons)
      specs.push({
        path: ["academy", c.slug, `${l.slug}.png`],
        kind: advanced ? "Advanced study" : "Academy lesson",
        title: l.title,
        detail: c.title,
      });
  }
  cached = specs;
  return specs;
}

const published = () => new Set(ogSpecs().map((s) => s.path.join("/")));

/**
 * The preview image for a page path such as "/battles/waterloo/": its own
 * image where one is generated, otherwise the site image.
 */
export function ogImagePath(pagePath: string): string {
  const own = `${pagePath.replace(/^\/|\/$/g, "")}.png`;
  return published().has(own) ? `/og/${own}` : "/og/site.png";
}
