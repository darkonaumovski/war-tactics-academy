import { describe, it, expect } from "vitest";
import { emptyProgress, type Progress } from "../../lib/persistence";
import {
  isEmptyProgress,
  maxProgressFileBytes,
  mergeProgress,
  parseProgressFile,
  progressFileName,
  progressFormat,
  replaceProgress,
  serializeProgress,
  summarizeProgress,
} from "../../lib/progress-transfer";

const waterloo = {
  href: "/battles/waterloo",
  title: "Waterloo",
  kind: "Battle",
};
const cannae = { href: "/battles/cannae", title: "Cannae", kind: "Battle" };
const slim = {
  href: "/commanders/william-slim",
  title: "William Slim",
  kind: "Commander",
};
const date = new Date("2026-12-01T10:30:00Z");
const sample: Progress = {
  ...emptyProgress(),
  bookmarks: [waterloo, slim],
  recent: [cannae],
  lessons: { "foundations/terrain": 3, "leadership/x": 2 },
  scenarios: { "hold-the-ridge": 1 },
  responses: { "weighing-the-witnesses/the-late-witness": "From the file." },
  theme: "light",
};
const fileWith = (fields: Record<string, unknown>) =>
  JSON.stringify({
    format: progressFormat,
    version: 1,
    exportedAt: date.toISOString(),
    progress: sample,
    ...fields,
  });

describe("progress files", () => {
  it("names the file by the day it was downloaded", () =>
    expect(progressFileName(date)).toBe(
      "war-tactics-academy-progress-2026-12-01.json",
    ));

  it("round-trips a progress record", () => {
    const parsed = parseProgressFile(serializeProgress(sample, date));
    expect(parsed).toEqual({
      ok: true,
      progress: sample,
      exportedAt: "2026-12-01T10:30:00.000Z",
    });
  });

  it("labels the file with its format and version", () => {
    const file = JSON.parse(serializeProgress(sample, date));
    expect(file.format).toBe(progressFormat);
    expect(file.version).toBe(1);
  });

  it.each([
    ["broken JSON", "{broken"],
    ["an array", "[]"],
    ["a plain progress record", JSON.stringify(sample)],
    ["another format", fileWith({ format: "something-else" })],
    ["a missing record", fileWith({ progress: undefined })],
    ["a malformed record", fileWith({ progress: { version: 1 } })],
  ])("rejects %s", (_, text) => {
    const parsed = parseProgressFile(text);
    expect(parsed.ok).toBe(false);
    if (!parsed.ok) expect(parsed.error).toMatch(/not a War Tactics Academy/);
  });

  it("explains a file from another version", () => {
    const parsed = parseProgressFile(fileWith({ version: 2 }));
    expect(parsed.ok).toBe(false);
    if (!parsed.ok) expect(parsed.error).toMatch(/different version/);
  });

  it("refuses files far larger than any progress record", () => {
    const parsed = parseProgressFile(" ".repeat(maxProgressFileBytes + 1));
    expect(parsed.ok).toBe(false);
    if (!parsed.ok) expect(parsed.error).toMatch(/too large/);
  });

  it("keeps only safe destinations and whole scores from a file", () => {
    const parsed = parseProgressFile(
      fileWith({
        progress: {
          ...sample,
          bookmarks: [
            waterloo,
            { ...waterloo, href: "javascript:alert(1)" },
            { ...waterloo, href: "https://example.com/battles/x" },
            null,
          ],
          lessons: { a: 2, b: "oops", c: -1, d: 1.5 },
          theme: "neon",
        },
      }),
    );
    expect(parsed.ok).toBe(true);
    if (!parsed.ok) return;
    expect(parsed.progress.bookmarks).toEqual([waterloo]);
    expect(parsed.progress.lessons).toEqual({ a: 2 });
    expect(parsed.progress.theme).toBe("dark");
  });

  it("ignores an unreadable download date", () => {
    const parsed = parseProgressFile(fileWith({ exportedAt: "yesterday" }));
    expect(parsed.ok && parsed.exportedAt).toBe(null);
  });

  it("summarizes a record", () => {
    expect(summarizeProgress(sample)).toEqual({
      bookmarks: 2,
      recent: 1,
      lessons: 2,
      scenarios: 1,
      responses: 1,
    });
    expect(isEmptyProgress(emptyProgress())).toBe(true);
    expect(isEmptyProgress(sample)).toBe(false);
  });
});

describe("restoring progress", () => {
  const current: Progress = {
    ...emptyProgress(),
    bookmarks: [cannae, waterloo],
    recent: [waterloo, slim],
    lessons: { "foundations/terrain": 1, "classical/cannae": 3 },
    scenarios: { "hold-the-ridge": 0 },
    responses: {},
    theme: "dark",
  };

  it("adds a file without losing what the browser holds", () => {
    expect(mergeProgress(current, sample)).toEqual({
      version: 1,
      bookmarks: [cannae, waterloo, slim],
      recent: [waterloo, slim, cannae],
      lessons: {
        "foundations/terrain": 3,
        "classical/cannae": 3,
        "leadership/x": 2,
      },
      scenarios: { "hold-the-ridge": 0 },
      responses: {
        "weighing-the-witnesses/the-late-witness": "From the file.",
      },
      theme: "dark",
    });
  });

  it("keeps a written answer made here over the file’s", () => {
    const key = "weighing-the-witnesses/the-late-witness";
    const merged = mergeProgress(
      { ...current, responses: { [key]: "Written here." } },
      sample,
    );
    expect(merged.responses).toEqual({ [key]: "Written here." });
  });

  it("restores files made before written answers existed", () => {
    const old: Partial<Progress> = { ...sample };
    delete old.responses;
    const parsed = parseProgressFile(fileWith({ progress: old }));
    expect(parsed.ok && parsed.progress.responses).toEqual({});
  });

  it("keeps the better lesson score whichever side holds it", () => {
    const merged = mergeProgress(
      { ...current, lessons: { a: 3 } },
      { ...sample, lessons: { a: 1 } },
    );
    expect(merged.lessons).toEqual({ a: 3 });
  });

  it("keeps at most six recent readings", () => {
    const many = (n: number, from: number) =>
      Array.from({ length: n }, (_, i) => ({
        href: `/battles/b${from + i}`,
        title: `B${from + i}`,
        kind: "Battle",
      }));
    const merged = mergeProgress(
      { ...current, recent: many(4, 0) },
      { ...sample, recent: many(4, 10) },
    );
    expect(merged.recent.map((r) => r.href)).toEqual([
      "/battles/b0",
      "/battles/b1",
      "/battles/b2",
      "/battles/b3",
      "/battles/b10",
      "/battles/b11",
    ]);
  });

  it("replaces the browser's record but keeps its theme", () =>
    expect(replaceProgress(current, sample)).toEqual({
      ...sample,
      theme: "dark",
    }));
});
