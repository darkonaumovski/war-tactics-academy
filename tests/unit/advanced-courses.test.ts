import { describe, it, expect } from "vitest";
import { courses, scenarios } from "../../data/learning";
import { collections, collectionBattles } from "../../data/collections";
import { advancedCourses } from "../../data/advanced-courses";
import { battles, campaigns, wars } from "../../data/catalog";
import { leadershipVolumes } from "../../data/leadership";
import { leadershipProblems } from "../../data/leadership/problems";
import commanders from "../../data/commanders.json" with { type: "json" };
import { courseSchema } from "../../lib/validation";

// Every site path an advanced lesson links to must be a page that exists.
function exists(href: string): boolean {
  const [path, hash] = href.split("#");
  // Anchors are allowed only on the comparison page, one per problem.
  if (hash !== undefined)
    return (
      path === "/leadership/compare" &&
      leadershipProblems.some((p) => p.slug === hash)
    );
  const [, kind, a, b, ...rest] = path.split("/");
  if (rest.length) return false;
  if (kind === "battles") return !b && battles.some((x) => x.slug === a);
  if (kind === "campaigns") return !b && campaigns.some((x) => x.slug === a);
  if (kind === "wars") return !b && wars.some((x) => x.slug === a);
  if (kind === "simulator") return !b && scenarios.some((x) => x.slug === a);
  if (kind === "commanders") return !b && commanders.some((x) => x.slug === a);
  if (kind === "leadership") {
    const volume = leadershipVolumes.find((v) => v.commanderSlug === a);
    return !!volume && (!b || volume.lessons.some((l) => l.slug === b));
  }
  return false;
}

describe("advanced studies", () => {
  it("are the only courses marked Advanced, and come after the ten paths", () => {
    const advanced = courses.filter((c) => c.level === "Advanced");
    expect(advanced).toEqual(advancedCourses);
    expect(courses.slice(-advanced.length)).toEqual(advanced);
  });
  it("pass the course schema", () => {
    expect(() => courseSchema.parse(advancedCourses)).not.toThrow();
  });
  it("link only to pages that exist", () => {
    for (const course of advancedCourses)
      for (const l of course.lessons) {
        const hrefs = [
          ...(l.readings ?? []).map((r) => r.href),
          ...(l.response?.modelFrom ?? []).map((m) => m.href),
          ...(l.decisions ?? []).map((d) => d.lesson.href),
          ...(l.decisions ?? []).map((d) => `/simulator/${d.slug}`),
        ];
        for (const href of hrefs)
          expect(exists(href), `${l.slug}: ${href}`).toBe(true);
      }
  });
  it("draw each model answer from pages the lesson asks the reader to use", () => {
    for (const course of advancedCourses)
      for (const l of course.lessons) {
        const read = new Set([
          ...(l.readings ?? []).map((r) => r.href),
          ...(l.decisions ?? []).map((d) => `/simulator/${d.slug}`),
        ]);
        for (const page of l.response!.modelFrom)
          expect(read.has(page.href), `${l.slug}: ${page.href}`).toBe(true);
      }
  });
  it("give every lesson readings, a written task and criteria, and no quiz", () => {
    for (const course of advancedCourses)
      for (const l of course.lessons) {
        expect(l.questions, l.slug).toEqual([]);
        expect(l.readings!.length, l.slug).toBeGreaterThanOrEqual(2);
        expect(l.response!.model.length, l.slug).toBeGreaterThanOrEqual(1);
        expect(l.response!.criteria.length, l.slug).toBeGreaterThanOrEqual(3);
        expect(l.response!.criteria.length, l.slug).toBeLessThanOrEqual(5);
        expect(l.battleSlugs.length, l.slug).toBeGreaterThan(0);
      }
  });
  it.each([
    ["fourteen-decisions", "napoleon"],
    ["rome-in-ten-decisions", "rome"],
    ["first-world-war-in-ten-decisions", "ww1"],
  ])(
    "%s takes the %s collection’s exercises in date order, once each",
    (slug, collection) => {
      const path = advancedCourses.find((c) => c.slug === slug)!;
      const used = path.lessons.flatMap((l) =>
        (l.decisions ?? []).map((d) => d.slug),
      );
      const col = collections.find((c) => c.slug === collection)!;
      const inCollection = new Set(
        collectionBattles(col, battles).map((b) => b.slug),
      );
      const expected = scenarios
        .filter((s) => inCollection.has(s.battleSlug))
        .map((s) => s.slug);
      expect([...used].sort()).toEqual([...expected].sort());
      expect(new Set(used).size).toBe(used.length);
      // Each lesson’s battles, in catalog order, follow its exercises’ order.
      const order = (s: string) =>
        battles.findIndex(
          (b) => b.slug === scenarios.find((x) => x.slug === s)!.battleSlug,
        );
      for (const l of path.lessons) {
        const positions = (l.decisions ?? []).map((d) => order(d.slug));
        expect(positions, l.slug).toEqual([...positions].sort((a, b) => a - b));
      }
    },
  );
  it("pair the comparison page’s fourteen problems, two to a lesson", () => {
    const path = advancedCourses.find(
      (c) => c.slug === "reading-across-the-volumes",
    )!;
    const anchors = path.lessons.map((l) =>
      l.response!.modelFrom.map((m) => m.href.split("#")[1]),
    );
    for (const pair of anchors) expect(pair).toHaveLength(2);
    expect(anchors.flat().sort()).toEqual(
      leadershipProblems.map((p) => p.slug).sort(),
    );
  });
  it("reject an advanced lesson with a quiz, and a quiz-free ordinary lesson", () => {
    const [course] = advancedCourses;
    const lesson = course.lessons[0];
    const quiz = [
      { prompt: "?", choices: ["a", "b"], answer: 0, explanation: "." },
    ];
    expect(() =>
      courseSchema.parse([
        { ...course, lessons: [{ ...lesson, questions: quiz }] },
      ]),
    ).toThrow();
    expect(() =>
      courseSchema.parse([{ ...course, level: "Intermediate" }]),
    ).toThrow();
  });
});

describe("links back to the advanced studies", () => {
  it("reach every advanced lesson from at least one other page", async () => {
    const { academyLessonsUsing, academyLessonsForScenario } =
      await import("../../lib/academy-links");
    const reached = new Set<string>();
    for (const v of leadershipVolumes)
      for (const l of v.lessons)
        academyLessonsUsing(`/leadership/${v.commanderSlug}/${l.slug}`).forEach(
          (x) => reached.add(x.href),
        );
    for (const p of leadershipProblems)
      academyLessonsUsing(`/leadership/compare#${p.slug}`).forEach((x) =>
        reached.add(x.href),
      );
    for (const s of scenarios)
      academyLessonsForScenario(s.slug).forEach((x) => reached.add(x.href));
    for (const c of campaigns)
      academyLessonsUsing(`/campaigns/${c.slug}`).forEach((x) =>
        reached.add(x.href),
      );
    const all = advancedCourses.flatMap((c) =>
      c.lessons.map((l) => `/academy/${c.slug}/${l.slug}`),
    );
    expect(all.filter((h) => !reached.has(h))).toEqual([]);
  });
  it("send each comparison problem to its seminar", async () => {
    const { academyLessonsUsing } = await import("../../lib/academy-links");
    for (const p of leadershipProblems)
      expect(
        academyLessonsUsing(`/leadership/compare#${p.slug}`).map(
          (x) => x.course,
        ),
        p.slug,
      ).toContain("Reading Across the Volumes");
  });
});
