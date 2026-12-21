import { describe, it, expect } from "vitest";
import { battles, wars } from "../../data/catalog";
import commanders from "../../data/commanders.json" with { type: "json" };
import { siteStrings } from "./naming-strings";
import { namingRules, ruleRegExp } from "./naming-rules";
import { remaining } from "./naming-exceptions";

// docs/NAMING_STYLE.md. Each rule names a form the site no longer uses; the
// strings that still carry one are listed in naming-exceptions.ts until the
// batch that fixes them (N1–N3) lands.
describe("naming style", () => {
  const strings = siteStrings();

  it("lists each ruled-out form once, with a different form to use", () => {
    const forms = namingRules.map((r) => r.form);
    expect(new Set(forms).size).toBe(forms.length);
    for (const r of namingRules) expect(r.use).not.toBe(r.form);
    for (const form of Object.keys(remaining)) expect(forms).toContain(form);
  });

  it("uses no ruled-out form outside the listed exceptions", () => {
    const found: Record<string, Record<string, number>> = {};
    for (const r of namingRules) {
      const re = ruleRegExp(r.form);
      for (const s of strings) {
        const n = s.text.match(re)?.length ?? 0;
        if (n)
          (found[r.form] ??= {})[s.record] = (found[r.form][s.record] ?? 0) + n;
      }
    }
    for (const form of Object.keys(found))
      found[form] = Object.fromEntries(Object.entries(found[form]).sort());
    // A count below the list means a fix has landed: lower or remove the entry.
    expect(found).toEqual(remaining);
  });

  // Section 4: CE on years from 1 to 999 and on a range that begins BCE, none
  // from 1000; "c." followed by a space.
  const ceExceptions = [
    "battle:milvian-bridge",
    "battle:adrianople",
    "battle:catalaunian-plains",
    "battle:dara",
    "battle:yarmouk",
    "commander:belisarius",
    "commander:khalid-ibn-al-walid",
    "war:byzantine-sasanian-527",
    "war:byzantine-arab",
  ];
  const spacingExceptions = [
    "commander:hannibal-barca",
    "commander:belisarius",
    "commander:khalid-ibn-al-walid",
    "commander:genghis-khan",
    "commander:subutai",
    "commander:shaka",
  ];
  const dateFields = [
    ...battles
      .filter((b) => b.year > 0)
      .map((b) => [`battle:${b.slug}`, b.date]),
    ...commanders.map((c) => [`commander:${c.slug}`, c.years]),
    ...wars.map((w) => [`war:${w.slug}`, w.period]),
  ];
  const latest = (s: string) =>
    Math.max(
      0,
      ...[...s.matchAll(/(?<!\d)(\d{2,4})(?!\d)/g)].map((m) => +m[1]),
      ...[...s.matchAll(/\b(\d{1,2})(?:st|nd|rd|th)\b/g)].map(
        (m) => +m[1] * 100,
      ),
    );

  it("marks CE on dates before 1000 and only there", () => {
    const wrong = dateFields
      .filter(([, s]) => {
        const ce = /\bCE\b/.test(s);
        if (/BCE/.test(s)) return /BCE\s*[–-]\s*\d/.test(s) && !ce;
        return ce ? latest(s) >= 1000 : latest(s) < 1000;
      })
      .map(([id]) => id);
    expect(wrong.sort()).toEqual([...ceExceptions].sort());
  });

  it("spaces c. before a year", () => {
    const wrong = dateFields
      .filter(([, s]) => /c\.\d/.test(s))
      .map(([id]) => id);
    expect(wrong.sort()).toEqual([...spacingExceptions].sort());
  });
});
