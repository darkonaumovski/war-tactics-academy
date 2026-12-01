export type Reading = { href: string; title: string; kind: string };
export type Progress = {
  version: 1;
  bookmarks: Reading[];
  recent: Reading[];
  lessons: Record<string, number>;
  scenarios: Record<string, number>;
  // Written answers, by lesson progress key: "course/lesson" for advanced
  // lessons and course seminars, "leadership/volume/lesson" for Leadership
  // seminars.
  responses: Record<string, string>;
  theme: "dark" | "light";
};
/** The longest written answer kept; the answer box stops at the same length. */
export const maxResponseLength = 3000;
export const emptyProgress = (): Progress => ({
  version: 1,
  bookmarks: [],
  recent: [],
  lessons: {},
  scenarios: {},
  responses: {},
  theme: "dark",
});
const key = "wta-progress-v1";
export const eventName = "wta-progress";
export function readProgress(storage?: Pick<Storage, "getItem">): Progress {
  try {
    const s =
      storage ??
      (typeof window !== "undefined" ? window.localStorage : undefined);
    const raw = s?.getItem(key);
    if (!raw) return emptyProgress();
    return sanitizeProgress(JSON.parse(raw)) ?? emptyProgress();
  } catch {
    return emptyProgress();
  }
}
const isReading = (x: unknown): x is Reading => {
  const r = x as Reading | null;
  return (
    !!r &&
    typeof r === "object" &&
    typeof r.href === "string" &&
    /^\/(battles|commanders)\/[a-z0-9-]+$/.test(r.href) &&
    typeof r.title === "string" &&
    typeof r.kind === "string"
  );
};
const isRecord = (v: unknown): v is Record<string, unknown> =>
  !!v && typeof v === "object" && !Array.isArray(v);
// Records saved before written answers existed have no responses: that is an
// empty set, not a malformed record.
const texts = (v: unknown): Record<string, string> =>
  isRecord(v)
    ? Object.fromEntries(
        Object.entries(v).filter(
          (entry): entry is [string, string] =>
            /^[a-z0-9-]+(\/[a-z0-9-]+){1,2}$/.test(entry[0]) &&
            typeof entry[1] === "string" &&
            entry[1].trim().length > 0 &&
            entry[1].length <= maxResponseLength,
        ),
      )
    : {};
const numbers = (v: Record<string, unknown>): Record<string, number> =>
  Object.fromEntries(
    Object.entries(v).filter(
      (entry): entry is [string, number] =>
        typeof entry[1] === "number" &&
        Number.isInteger(entry[1]) &&
        entry[1] >= 0,
    ),
  );
/**
 * Keeps only the parts of an untrusted value that a Progress record may hold:
 * local reading destinations, whole non-negative scores, written answers of
 * bounded length and a known theme.
 * Returns null when the value is not a version-1 progress record at all.
 * Used for browser storage and for imported progress files alike.
 */
export function sanitizeProgress(value: unknown): Progress | null {
  if (!isRecord(value)) return null;
  const p = value;
  if (
    p.version !== 1 ||
    !Array.isArray(p.bookmarks) ||
    !Array.isArray(p.recent) ||
    !isRecord(p.lessons) ||
    !isRecord(p.scenarios)
  )
    return null;
  return {
    version: 1,
    bookmarks: p.bookmarks.filter(isReading),
    recent: p.recent.filter(isReading).slice(0, 6),
    lessons: numbers(p.lessons),
    scenarios: numbers(p.scenarios),
    responses: texts(p.responses),
    theme: p.theme === "light" ? "light" : "dark",
  };
}
export function writeProgress(
  update: (p: Progress) => Progress,
  storage?: Pick<Storage, "getItem" | "setItem">,
): boolean {
  try {
    const s =
      storage ??
      (typeof window !== "undefined" ? window.localStorage : undefined);
    if (!s) return false;
    s.setItem(key, JSON.stringify(update(readProgress(s))));
    if (typeof window !== "undefined")
      window.dispatchEvent(new Event(eventName));
    return true;
  } catch {
    return false;
  }
}
export function toggleBookmark(record: Reading, p: Progress): Progress {
  return {
    ...p,
    bookmarks: p.bookmarks.some((r) => r.href === record.href)
      ? p.bookmarks.filter((r) => r.href !== record.href)
      : [record, ...p.bookmarks],
  };
}
