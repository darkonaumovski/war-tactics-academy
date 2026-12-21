// Collects the site's own text for the naming test (docs/NAMING_STYLE.md).
// Each string is keyed by its record ("study:waterloo"), so the test's list of
// remaining exceptions does not depend on array positions. Source titles and
// publishers, media attributions and a diagram's `after` line quote other
// people's spelling and are left out; so are quotations and parentheses, where
// a source's form or a gloss is allowed.
import { battles, wars, campaigns } from "../../data/catalog";
import { research } from "../../data/research";
import { courses, scenarios } from "../../data/learning";
import { advancedCourses } from "../../data/advanced-courses";
import { leadershipVolumes } from "../../data/leadership/index";
import { leadershipProblems } from "../../data/leadership/problems";
import { collections } from "../../data/collections";
import { lessonExercises } from "../../data/lesson-exercises";
import { diagrams } from "../../data/diagrams";
import commanders from "../../data/commanders.json" with { type: "json" };
import media from "../../data/media.json" with { type: "json" };

export type SiteString = { record: string; text: string };

const skipKeys = new Set([
  "slug",
  "url",
  "href",
  "id",
  "battleSlugs",
  "campaignSlugs",
  "commanderSlugs",
  "alsoCommanderSlugs",
  "battleSlug",
  "campaignSlug",
  "commanderSlug",
  "studies",
  "slugs",
  "eraId",
  "warId",
  "campaignId",
  "kind",
  "evidence",
  "confidence",
  "locator",
  "license",
  "verifiedOn",
  "attribution",
  "after",
  "editorialStatus",
  "base",
]);
const citationLists = /^(sources|source|bibliography|readings|reading)$/;

// Quotations (“…”, "…" and ‘…’) and parentheses are dropped before matching.
export const ownWords = (text: string) =>
  text
    .replace(/https?:\/\/\S+/g, "")
    .replace(/“[^”]*”/g, " ")
    .replace(/"[^"]*"/g, " ")
    .replace(/‘[^’]*’/g, " ")
    .replace(/\([^()]*\)/g, " ");

function walk(
  value: unknown,
  record: string,
  out: SiteString[],
  inCitation = false,
  key = "",
) {
  if (typeof value === "string") {
    if (inCitation && (key === "title" || key === "publisher")) return;
    out.push({ record, text: ownWords(value) });
  } else if (Array.isArray(value))
    for (const v of value) walk(v, record, out, inCitation, key);
  else if (value && typeof value === "object")
    for (const [k, v] of Object.entries(value)) {
      if (skipKeys.has(k)) continue;
      walk(v, record, out, inCitation || citationLists.test(k), k);
    }
}

export function siteStrings(): SiteString[] {
  const out: SiteString[] = [];
  const add = (area: string, items: unknown[], id: (x: never) => string) => {
    for (const x of items) walk(x, `${area}:${id(x as never)}`, out);
  };
  type S = { slug: string };
  add("battle", battles, (b: S) => b.slug);
  add("war", wars, (w: S) => w.slug);
  add("campaign", campaigns, (c: S) => c.slug);
  add("study", research, (r: S) => r.slug);
  add("commander", commanders, (c: S) => c.slug);
  add("media", media, (m: { id: string }) => m.id);
  add("course", [...courses, ...advancedCourses], (c: S) => c.slug);
  add("scenario", scenarios, (s: S) => s.slug);
  add(
    "leadership",
    leadershipVolumes,
    (v: { commanderSlug: string }) => v.commanderSlug,
  );
  add("problem", leadershipProblems, (p: S) => p.slug);
  add("collection", collections, (c: S) => c.slug);
  add("exercises", Object.entries(lessonExercises), ([k]: [string]) => k);
  add("diagram", diagrams, (d: S) => d.slug);
  return out;
}
