import { advancedCourses } from "../data/advanced-courses";
import type { Course, Lesson } from "./types";

// Links from the rest of the site back to the advanced studies that use a
// page: a Leadership lesson, a comparison problem or a Decision Room exercise.
// Used only by server-rendered views, so the course data stays on the server.
export type AcademyLink = { href: string; title: string; course: string };

const lessons = advancedCourses.flatMap((course) =>
  course.lessons.map((lesson) => ({ course, lesson })),
);
const pagesUsed = (l: Lesson) => [
  ...(l.readings ?? []).map((r) => r.href),
  ...(l.decisions ?? []).map((d) => d.lesson.href),
  ...(l.response?.modelFrom ?? []).map((m) => m.href),
];
const toLink = ({ course, lesson }: { course: Course; lesson: Lesson }) => ({
  href: `/academy/${course.slug}/${lesson.slug}`,
  title: lesson.title,
  course: course.title,
});

/** Advanced lessons that send the reader to this page. */
export const academyLessonsUsing = (href: string): AcademyLink[] =>
  lessons.filter(({ lesson }) => pagesUsed(lesson).includes(href)).map(toLink);

/** Advanced lessons that embed this Decision Room exercise. */
export const academyLessonsForScenario = (slug: string): AcademyLink[] =>
  lessons
    .filter(({ lesson }) =>
      (lesson.decisions ?? []).some((d) => d.slug === slug),
    )
    .map(toLink);
