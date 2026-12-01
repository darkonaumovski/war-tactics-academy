import { describe, it, expect } from "vitest";
import { courses } from "../../data/learning";
import { advancedCourses } from "../../data/advanced-courses";
import { battles, campaigns, wars } from "../../data/catalog";
import { leadershipVolumes } from "../../data/leadership";
import commanders from "../../data/commanders.json" with { type: "json" };
import { courseSchema } from "../../lib/validation";

// Every site path an advanced lesson links to must be a page that exists.
function exists(href: string): boolean {
  const [, kind, a, b, ...rest] = href.split("/");
  if (rest.length) return false;
  if (kind === "battles") return !b && battles.some((x) => x.slug === a);
  if (kind === "campaigns") return !b && campaigns.some((x) => x.slug === a);
  if (kind === "wars") return !b && wars.some((x) => x.slug === a);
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
        ];
        for (const href of hrefs)
          expect(exists(href), `${l.slug}: ${href}`).toBe(true);
      }
  });
  it("draw each model answer from pages the lesson asks the reader to read", () => {
    for (const course of advancedCourses)
      for (const l of course.lessons) {
        const read = new Set((l.readings ?? []).map((r) => r.href));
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
