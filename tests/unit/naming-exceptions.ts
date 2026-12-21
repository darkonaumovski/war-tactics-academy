// Strings that still carry a form ruled out by docs/NAMING_STYLE.md, by form and
// record, with the number of times. Batches N1 and N2 emptied it. When a rule
// is added for a variant already on the site, the strings that carry it are
// listed here until the fix lands; the test fails when a count goes up or a
// new record appears, and asks for the entry to be lowered or removed when a
// fix lands.
export const remaining: Record<string, Record<string, number>> = {};
