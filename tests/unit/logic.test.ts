import { describe, it, expect } from "vitest";
import {
  formatYear,
  filterBattles,
  filterQuery,
  parseFilters,
  sortBattles,
  emptyFilters,
  careerLayout,
  matchesQuery,
  searchRank,
  nextPhase,
  quizScore,
  decisionTransition,
  normalize,
} from "../../lib/logic";
import { battles, campaigns, wars } from "../../data/catalog";
import { collections } from "../../data/collections";
import commanders from "../../data/commanders.json" with { type: "json" };
import { courses, scenarios } from "../../data/learning";
describe("historical date conventions", () => {
  it("formats BCE without a negative sign", () =>
    expect(formatYear(-490)).toBe("490 BCE"));
  it("formats CE", () => expect(formatYear(1815)).toBe("1815 CE"));
  it("rejects year zero and fractional dates", () => {
    expect(() => formatYear(0)).toThrow();
    expect(() => formatYear(1.2)).toThrow();
  });
});
describe("catalog filtering", () => {
  it("finds Waterloo by name", () =>
    expect(filterBattles(battles, { q: " waterLOO " })).toHaveLength(1));
  it("finds a geographic region using text", () =>
    expect(filterBattles(battles, { q: "Moravia" })[0].slug).toBe(
      "austerlitz",
    ));
  it("combines filters rather than replacing them", () => {
    const found = filterBattles(battles, {
      era: "world-wars",
      region: "Pacific",
      kind: "Battle",
    });
    expect(found.map((b) => b.slug)).toContain("midway");
    expect(found.map((b) => b.slug)).not.toContain("pearl-harbor");
    for (const b of found) {
      expect(b.eraId).toBe("world-wars");
      expect(b.region).toBe("Pacific");
      expect(b.kind).toBe("Battle");
    }
    expect(found.length).toBeLessThan(
      filterBattles(battles, { era: "world-wars", region: "Pacific" }).length,
    );
  });
  it("returns an empty result for incompatible filters", () =>
    expect(
      filterBattles(battles, { era: "ancient", region: "Pacific" }),
    ).toEqual([]));
  it("matches accented names", () => expect(normalize("Tōgō")).toBe("togo"));
  it("matches the Vietnamese đ", () =>
    expect(normalize("Bạch Đằng")).toBe("bach dang"));
  it("filters by war and campaign", () => {
    expect(
      filterBattles(battles, { war: "napoleonic" }).every(
        (b) => b.warId === "napoleonic",
      ),
    ).toBe(true);
    expect(
      filterBattles(battles, { campaign: "macedonian-front" }).map(
        (b) => b.slug,
      ),
    ).toEqual([
      "kajmakcalan",
      "monastir-1916",
      "dobro-pole",
      "liberation-of-serbia-1918",
    ]);
  });
  it("filters by commander and collection through their links", () => {
    const kutuzov = filterBattles(
      battles,
      { commander: "mikhail-kutuzov" },
      { commanders },
    ).map((b) => b.slug);
    expect(kutuzov).toEqual(
      commanders
        .find((c) => c.slug === "mikhail-kutuzov")!
        .battleSlugs.filter((s) => battles.some((b) => b.slug === s))
        .sort(
          (a, b) =>
            battles.findIndex((x) => x.slug === a) -
            battles.findIndex((x) => x.slug === b),
        ),
    );
    expect(
      filterBattles(battles, { collection: "alexander" }, { collections }),
    ).toHaveLength(battles.filter((b) => b.warId === "alexander").length);
    expect(
      filterBattles(battles, { commander: "nobody" }, { commanders }),
    ).toEqual([]);
  });
  it("sorts by date either way and by name", () => {
    expect(sortBattles(battles, "date")[0].slug).toBe(battles[0].slug);
    expect(sortBattles(battles, "date-desc")[0].slug).toBe(
      battles[battles.length - 1].slug,
    );
    const names = sortBattles(battles, "name").map((b) => b.name);
    expect(names).toEqual([...names].sort((a, b) => a.localeCompare(b, "en")));
  });
});
describe("catalog filters in the URL", () => {
  it("round-trip through the query string", () => {
    const f = {
      ...emptyFilters,
      q: "river crossing",
      war: "napoleonic",
      sort: "date-desc",
      view: "list",
    };
    expect(filterQuery(f)).toBe(
      "q=river+crossing&war=napoleonic&sort=date-desc&view=list",
    );
    expect(parseFilters(new URLSearchParams(filterQuery(f)))).toEqual(f);
  });
  it("omit defaults and ignore unknown values", () => {
    expect(filterQuery(emptyFilters)).toBe("");
    expect(
      parseFilters(new URLSearchParams("war=atlantis&sort=random&view=grid"), {
        war: ["napoleonic"],
      }),
    ).toEqual(emptyFilters);
  });
});
describe("interactive state", () => {
  it("advances and wraps a phase safely", () => {
    expect(nextPhase(0, 4)).toBe(1);
    expect(nextPhase(3, 4)).toBe(0);
    expect(nextPhase(0, 0)).toBe(0);
  });
  it("scores correct, incorrect and missing answers", () => {
    const q = courses[0].lessons[0].questions;
    expect(quizScore(q, [0])).toBe(1);
    expect(quizScore(q, [1])).toBe(0);
    expect(quizScore(q, [])).toBe(0);
  });
  it("accepts only a valid decision from briefing", () => {
    expect(decisionTransition("briefing", 0, 3)).toBe("feedback");
    expect(() => decisionTransition("briefing", 3, 3)).toThrow();
    expect(() => decisionTransition("feedback", 0, 3)).toThrow();
    expect(() => decisionTransition("briefing", -0.1, 3)).toThrow();
  });
  it("has one historical choice and meaningful feedback in every scenario", () => {
    for (const s of scenarios) {
      expect(s.options.filter((o) => o.historical)).toHaveLength(1);
      expect(s.options.every((o) => o.feedback.length > 80)).toBe(true);
      expect(battles.some((b) => b.slug === s.battleSlug)).toBe(true);
    }
  });
});
describe("career strip", () => {
  const napoleon = commanders.find((c) => c.slug === "napoleon-bonaparte")!;
  const linked = battles.filter((b) => napoleon.battleSlugs.includes(b.slug));
  const career = careerLayout(linked, wars);
  it("places every linked engagement once", () =>
    expect(career.dots.map((d) => d.slug)).toEqual(linked.map((b) => b.slug)));
  it("stacks engagements within a year", () => {
    const of1796 = career.dots.filter((d) => d.year === 1796);
    expect(of1796.map((d) => d.level)).toEqual([0, 1, 2, 3]);
    expect(new Set(of1796.map((d) => d.x)).size).toBe(1);
    expect(career.stack).toBe(5);
  });
  it("covers the career on the axis with at most eight labels", () => {
    const years = career.ticks.map((t) => t.year);
    expect(years.length).toBeLessThanOrEqual(8);
    expect(Math.min(...years)).toBeLessThanOrEqual(1795);
    expect(Math.max(...years)).toBeGreaterThanOrEqual(1815);
  });
  it("draws one band per war with its span", () =>
    expect(
      career.bands.map(({ name, from, to, row }) => ({ name, from, to, row })),
    ).toEqual([
      { name: "French Revolutionary Wars", from: 1793, to: 1800, row: 0 },
      { name: "Napoleonic Wars", from: 1805, to: 1815, row: 0 },
    ]));
});
describe("search", () => {
  const links = { wars, campaigns, commanders, collections };
  const find = (q: string) =>
    filterBattles(battles, { q }, links).map((b) => b.slug);
  const linkedTo = (slug: string) =>
    battles
      .filter((b) =>
        commanders.find((c) => c.slug === slug)!.battleSlugs.includes(b.slug),
      )
      .map((b) => b.slug);
  it("finds every engagement of a commander", () => {
    expect(find("Napoleon")).toEqual(
      expect.arrayContaining(linkedTo("napoleon-bonaparte")),
    );
    expect(find("Kutuzov")).toEqual(linkedTo("mikhail-kutuzov"));
    expect(find("Stepanovic")).toEqual(
      expect.arrayContaining(linkedTo("stepa-stepanovic")),
    );
  });
  it("finds every engagement of a war or campaign", () => {
    const of = (key: "warId" | "campaignId", slug: string) =>
      battles.filter((b) => b[key] === slug).map((b) => b.slug);
    expect(find("Punic")).toEqual(expect.arrayContaining(of("warId", "punic")));
    expect(find("Russian campaign")).toEqual(
      expect.arrayContaining(of("campaignId", "russian-campaign-of-1812")),
    );
    expect(find("Macedonian front")).toEqual(
      expect.arrayContaining(of("campaignId", "macedonian-front")),
    );
  });
  it("needs every word, in any order", () => {
    expect(find("Kutuzov Borodino")).toEqual(["borodino"]);
    expect(find("Borodino Kutuzov")).toEqual(["borodino"]);
    expect(matchesQuery("Battle of Cer", "cer battle")).toBe(true);
    expect(matchesQuery("Battle of Cer", "cer kolubara")).toBe(false);
  });
  it("ignores accents and case", () =>
    expect(matchesQuery("Battle of Kajmakčalan", "KAJMAKCALAN")).toBe(true));
  it("ranks an exact title above partial and text matches", () => {
    expect(searchRank("Waterloo", "waterloo")).toBe(0);
    expect(searchRank("Waterloo campaign", "Waterloo")).toBe(1);
    expect(searchRank("Craonne and Laon", "laon craonne")).toBe(2);
    expect(searchRank("Ligny", "waterloo", "Waterloo campaign")).toBe(3);
    expect(
      searchRank(
        "Persian Gate",
        "Macedonian front",
        "After a failed frontal attack · Macedonian invasion of Persia",
      ),
    ).toBe(4);
  });
});
