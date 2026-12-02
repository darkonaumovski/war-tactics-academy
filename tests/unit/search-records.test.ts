import { it, expect } from "vitest";
import { searchRecords } from "../../lib/search-records";
import { battles, campaigns, wars } from "../../data/catalog";
import commanders from "../../data/commanders.json" with { type: "json" };
import { collections } from "../../data/collections";
import { courses, scenarios } from "../../data/learning";
import { leadershipVolumes } from "../../data/leadership";
import type { Catalog } from "../../lib/types";

const catalog = {
  battles,
  commanders,
  wars,
  campaigns,
  courses,
  scenarios,
} as unknown as Catalog;

it("indexes every page the search can reach, once each", () => {
  const records = searchRecords(catalog);
  const hrefs = records.map((r) => r.href);
  expect(new Set(hrefs).size).toBe(hrefs.length);
  const expected =
    battles.length +
    commanders.length +
    wars.length +
    campaigns.length +
    collections.length +
    courses.reduce((n, c) => n + 1 + c.lessons.length, 0) +
    leadershipVolumes.reduce((n, v) => n + 1 + v.lessons.length, 0);
  expect(records).toHaveLength(expected);
  expect(new Set(records.map((r) => r.type))).toEqual(
    new Set([
      "Battle",
      "Commander",
      "War",
      "Campaign",
      "Collection",
      "Learning",
      "Leadership",
    ]),
  );
});
