import { sanitizeProgress, type Progress, type Reading } from "./persistence";

/**
 * Progress files let a reader keep a copy of what this browser holds, or move
 * it to another browser, without accounts. The file wraps the stored Progress
 * record with a format name and version so that later formats (or account
 * synchronization) can recognize and convert it.
 */
export const progressFormat = "war-tactics-academy-progress";
export const progressFileVersion = 1;
/**
 * Progress files are a few kilobytes, or a few hundred with many written
 * answers (at most 3,000 characters each); anything far larger is not one.
 */
export const maxProgressFileBytes = 2 * 1024 * 1024;

export type ProgressFile = {
  format: typeof progressFormat;
  version: typeof progressFileVersion;
  exportedAt: string;
  progress: Progress;
};

export type ProgressSummary = {
  bookmarks: number;
  recent: number;
  lessons: number;
  scenarios: number;
  responses: number;
};

export type ParsedProgressFile =
  | { ok: true; progress: Progress; exportedAt: string | null }
  | { ok: false; error: string };

export function progressFileName(date: Date): string {
  return `war-tactics-academy-progress-${date.toISOString().slice(0, 10)}.json`;
}

export function serializeProgress(progress: Progress, date: Date): string {
  const file: ProgressFile = {
    format: progressFormat,
    version: progressFileVersion,
    exportedAt: date.toISOString(),
    progress,
  };
  return `${JSON.stringify(file, null, 2)}\n`;
}

export function summarizeProgress(p: Progress): ProgressSummary {
  return {
    bookmarks: p.bookmarks.length,
    recent: p.recent.length,
    lessons: Object.keys(p.lessons).length,
    scenarios: Object.keys(p.scenarios).length,
    responses: Object.keys(p.responses).length,
  };
}

export const isEmptyProgress = (p: Progress): boolean =>
  Object.values(summarizeProgress(p)).every((n) => n === 0);

/**
 * Reads the text of a chosen file. Everything in it is untrusted: the
 * progress record passes through the same sanitizer as browser storage, so
 * only local reading destinations and whole non-negative scores survive.
 */
export function parseProgressFile(text: string): ParsedProgressFile {
  const invalid = {
    ok: false as const,
    error:
      "This file is not a War Tactics Academy progress file. Choose a file downloaded from this page.",
  };
  if (text.length > maxProgressFileBytes)
    return {
      ok: false,
      error: "This file is too large to be a progress file.",
    };
  let value: unknown;
  try {
    value = JSON.parse(text);
  } catch {
    return invalid;
  }
  if (!value || typeof value !== "object" || Array.isArray(value))
    return invalid;
  const file = value as Partial<Record<keyof ProgressFile, unknown>>;
  if (file.format !== progressFormat) return invalid;
  if (file.version !== progressFileVersion)
    return {
      ok: false,
      error:
        "This progress file was made by a different version of the site and cannot be read here.",
    };
  const progress = sanitizeProgress(file.progress);
  if (!progress) return invalid;
  return {
    ok: true,
    progress,
    exportedAt:
      typeof file.exportedAt === "string" &&
      !Number.isNaN(Date.parse(file.exportedAt))
        ? file.exportedAt
        : null,
  };
}

const uniqueByHref = (records: Reading[]): Reading[] => {
  const seen = new Set<string>();
  return records.filter((r) => !seen.has(r.href) && !!seen.add(r.href));
};

/**
 * Adds an imported record to the current one without losing anything this
 * browser already holds: bookmarks and recent reading are combined (current
 * first), a lesson keeps its better score, an exercise keeps the choice made
 * here, a written answer made here is kept over the file’s, and the theme
 * stays as it is.
 */
export function mergeProgress(current: Progress, imported: Progress): Progress {
  const lessons = { ...imported.lessons };
  for (const [id, score] of Object.entries(current.lessons))
    lessons[id] = Math.max(score, lessons[id] ?? 0);
  return {
    version: 1,
    bookmarks: uniqueByHref([...current.bookmarks, ...imported.bookmarks]),
    recent: uniqueByHref([...current.recent, ...imported.recent]).slice(0, 6),
    lessons,
    scenarios: { ...imported.scenarios, ...current.scenarios },
    responses: { ...imported.responses, ...current.responses },
    theme: current.theme,
  };
}

/** Replaces the current record with the imported one, keeping the theme. */
export const replaceProgress = (
  current: Progress,
  imported: Progress,
): Progress => ({ ...imported, theme: current.theme });
