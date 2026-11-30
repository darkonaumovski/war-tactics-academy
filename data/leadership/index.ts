import type { LeadershipLesson, LeadershipVolume } from "../../lib/types";
import { alexanderVolume } from "./alexander-the-great";
import { napoleonVolume } from "./napoleon";
import { serbianSupremeCommandVolume } from "./radomir-putnik";
import { westernFrontVolume } from "./douglas-haig";
import { wellingtonVolume } from "./arthur-wellesley";
import { caesarVolume } from "./julius-caesar";
import { hannibalScipioVolume } from "./hannibal-barca";
import { grantLeeVolume } from "./ulysses-s-grant";
import { slimVolume } from "./william-slim";
import { yiVolume } from "./yi-sun-sin";
import { marshalsVolume } from "./napoleons-marshals";
export const leadershipVolumes: LeadershipVolume[] = [
  napoleonVolume,
  alexanderVolume,
  serbianSupremeCommandVolume,
  westernFrontVolume,
  wellingtonVolume,
  caesarVolume,
  hannibalScipioVolume,
  grantLeeVolume,
  slimVolume,
  yiVolume,
  marshalsVolume,
];
export type LessonLink = { volume: LeadershipVolume; lesson: LeadershipLesson };
const allLessons: LessonLink[] = leadershipVolumes.flatMap((volume) =>
  volume.lessons.map((lesson) => ({ volume, lesson })),
);
// Every engagement a lesson links, from its episodes, shadow and counter-case.
export const lessonBattleSlugs = (l: LeadershipLesson) =>
  new Set([
    ...l.episodes.flatMap((e) => e.battleSlugs),
    ...(l.shadow.battleSlugs ?? []),
    ...l.counterCase.battleSlugs,
  ]);
export const lessonsForBattle = (slug: string) =>
  allLessons.filter(({ lesson }) => lessonBattleSlugs(lesson).has(slug));
// Lessons that use a commander as the counter-case to the volume's subject.
export const counterCaseLessons = (commanderSlug: string) =>
  allLessons.filter(
    ({ lesson }) => lesson.counterCase.commanderSlug === commanderSlug,
  );
// Lessons that discuss a commander at length without being about them.
export const lessonsDiscussing = (commanderSlug: string) =>
  allLessons.filter(({ lesson }) => lesson.people?.includes(commanderSlug));
// The volume about a commander, including a shared volume that names them.
export const volumeForCommander = (commanderSlug: string) =>
  leadershipVolumes.find(
    (v) =>
      v.commanderSlug === commanderSlug ||
      v.alsoCommanderSlugs?.includes(commanderSlug),
  );
