import { describe, it, expect } from "vitest";
import { ogImagePath, ogSpecs } from "../../lib/og-specs";
import { battles, campaigns, wars } from "../../data/catalog";
import commanders from "../../data/commanders.json" with { type: "json" };
import { collections } from "../../data/collections";
import { courses, scenarios } from "../../data/learning";
import { leadershipVolumes } from "../../data/leadership";

describe("link-preview images", () => {
  it("are published once each, as .png files", () => {
    const paths = ogSpecs().map((s) => s.path.join("/"));
    expect(new Set(paths).size).toBe(paths.length);
    for (const p of paths) expect(p).toMatch(/^[a-z0-9/-]+\.png$/);
  });
  it("give every detail page its own image", () => {
    const pages = [
      ...battles.map((x) => `/battles/${x.slug}/`),
      ...commanders.map((x) => `/commanders/${x.slug}/`),
      ...wars.map((x) => `/wars/${x.slug}/`),
      ...campaigns.map((x) => `/campaigns/${x.slug}/`),
      ...collections.map((x) => `/collections/${x.slug}/`),
      ...scenarios.map((x) => `/simulator/${x.slug}/`),
      ...leadershipVolumes.flatMap((v) => [
        `/leadership/${v.commanderSlug}/`,
        ...v.lessons.map((l) => `/leadership/${v.commanderSlug}/${l.slug}/`),
      ]),
      ...courses.flatMap((c) => [
        `/academy/${c.slug}/`,
        ...c.lessons.map((l) => `/academy/${c.slug}/${l.slug}/`),
      ]),
    ];
    for (const page of pages)
      expect(ogImagePath(page), page).toBe(`/og${page.replace(/\/$/, "")}.png`);
    expect(ogSpecs()).toHaveLength(pages.length + 1);
  });
  it("send other pages to the site image", () => {
    for (const page of [
      "/",
      "/about/",
      "/battles/",
      "/leadership/compare/",
      "/commanders/compare/",
      "/saved/",
    ])
      expect(ogImagePath(page), page).toBe("/og/site.png");
  });
  it("keep titles and details short enough to fit the image", () => {
    for (const s of ogSpecs()) {
      expect(s.title.length, s.path.join("/")).toBeLessThanOrEqual(110);
      expect((s.detail ?? "").length, s.path.join("/")).toBeLessThanOrEqual(
        110,
      );
    }
  });
});
