import type { Catalog } from "./types";
import { collections } from "../data/collections";
import { leadershipVolumes } from "../data/leadership";
import { battleSearchText, formatYear } from "./logic";

// One entry of the search index, published at /search-index.json.
export type SearchRecord = {
  title: string;
  text: string;
  // Searched but not shown, e.g. an engagement’s war and commanders.
  keywords?: string;
  // A short line shown under the title.
  meta?: string;
  href: string;
  type: string;
};

/** Every record the search page can find, built at build time. */
export function searchRecords(c: Catalog): SearchRecord[] {
  const warName = (slug: string) => c.wars.find((w) => w.slug === slug)?.name;
  const campaignName = (slug: string) =>
    c.campaigns.find((x) => x.slug === slug)?.name;
  return [
    ...c.battles.map((b) => ({
      title: b.name,
      text: b.summary,
      // The name and summary are already the title and text.
      keywords: battleSearchText(
        { ...b, name: "", summary: "" },
        {
          wars: c.wars,
          campaigns: c.campaigns,
          commanders: c.commanders,
          collections,
        },
      ),
      meta: [
        b.kind,
        formatYear(b.year),
        warName(b.warId),
        campaignName(b.campaignId),
      ]
        .filter(Boolean)
        .join(" · "),
      href: `/battles/${b.slug}`,
      type: "Battle",
    })),
    ...c.commanders.map((b) => ({
      title: b.name,
      text: b.summary,
      keywords: `${b.state} ${b.role} ${b.details?.titles ?? ""}`,
      href: `/commanders/${b.slug}`,
      type: "Commander",
    })),
    ...c.wars.map((b) => ({
      title: b.name,
      text: b.summary,
      href: `/wars/${b.slug}`,
      type: "War",
    })),
    ...c.campaigns.map((b) => ({
      title: b.name,
      text: b.summary,
      keywords: warName(b.warId),
      href: `/campaigns/${b.slug}`,
      type: "Campaign",
    })),
    ...collections.map((x) => ({
      title: x.title,
      text: x.summary,
      keywords: x.introduction,
      href: `/collections/${x.slug}`,
      type: "Collection",
    })),
    ...c.courses.flatMap((course) => [
      {
        title: course.title,
        text: course.description,
        href: `/academy/${course.slug}`,
        type: "Learning",
      },
      ...course.lessons.map((l) => ({
        title: l.title,
        text: l.paragraphs.join(" "),
        href: `/academy/${course.slug}/${l.slug}`,
        type: "Learning",
      })),
    ]),
    // Lessons are found by title, claim, themes and episode titles; the full
    // text stays on the lesson pages to keep this page light.
    ...leadershipVolumes.flatMap((v) => [
      {
        title: v.title,
        text: v.summary,
        keywords: v.question,
        href: `/leadership/${v.commanderSlug}`,
        type: "Leadership",
      },
      ...v.lessons.map((l) => ({
        title: l.title,
        text: l.claim,
        keywords: [l.part, ...l.themes, ...l.episodes.map((e) => e.title)].join(
          " ",
        ),
        meta: v.title,
        href: `/leadership/${v.commanderSlug}/${l.slug}`,
        type: "Leadership",
      })),
    ]),
  ];
}
