import type { Research, SectionRef, Source } from "./types";

// Sentence-level citations (docs/CITATION_SCAN.md). A converted study gives
// every section a list of sentences, each with its own references; the section
// text and its refs are derived from them when the study is parsed.

// What a source allows a reference to point to: pages of a scanned book or
// document, numbered parts of a text (book and chapter, letter, date entry),
// or an article or web page that can only be cited as a whole.
export type CitationClass = "book" | "text" | "article";
export function citationClass(url: string): CitationClass {
  let host = "";
  try {
    host = new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return "article";
  }
  if (
    /\.pdf($|\?)/i.test(url) ||
    /archive\.org|ibiblio\.org|hathitrust\.org|thegazette\.co\.uk/.test(host)
  )
    return "book";
  // The 1911 Britannica on Wikisource is an encyclopedia article, cited whole.
  if (/wikisource\.org\/wiki\/1911_Encyclop/.test(url)) return "article";
  if (
    // A Project Gutenberg ebook has no pages, so it is cited by its parts.
    /gutenberg\.org|perseus\.tufts\.edu|penelope\.uchicago\.edu|wikisource\.org|lexundria\.com|tertullian\.org|newadvent\.org|fordham\.edu|itkc\.or\.kr|sillok\.history\.go\.kr|history\.state\.gov|api\.parliament\.uk|florentinecodex\.getty\.edu/.test(
      host,
    ) ||
    (/livius\.org/.test(host) && /\/sources\//.test(url)) ||
    /facultystaff\.richmond\.edu\/~wstevens\/romanhistory/.test(url)
  )
    return "text";
  return "article";
}

// A page locator names pages: "p. 143", "pp. 143–146", "p. 12 n."
export const pageLocator = /^(pp?\. \S|title page$)/;
// A sentence that carries a number or a quotation needs a located reference.
const needsLocator = /\d|[“”"]/;

export function isConverted(study: Pick<Research, "sections">): boolean {
  return study.sections.some((s) => s.sentences?.length);
}

// Problems with a converted study's citations; an unconverted study has none.
export function citationProblems(study: Research): string[] {
  if (!isConverted(study)) return [];
  const problems: string[] = [];
  for (const section of study.sections) {
    const where = `${study.slug}: ${section.title}`;
    if (!section.sentences?.length) {
      problems.push(`${where}: not converted`);
      continue;
    }
    section.sentences.forEach((sentence, i) => {
      const at = `${where}, sentence ${i + 1}`;
      if (!sentence.refs.length) problems.push(`${at}: no reference`);
      for (const ref of sentence.refs) {
        const source = study.sources[ref.source];
        if (!source) {
          problems.push(`${at}: source ${ref.source} does not exist`);
          continue;
        }
        const kind = citationClass(source.url);
        if (kind === "book" && !(ref.locator && pageLocator.test(ref.locator)))
          problems.push(`${at}: a book needs a page locator`);
        if (kind === "text" && !ref.locator)
          problems.push(`${at}: a numbered text needs a locator`);
      }
      if (
        needsLocator.test(sentence.text) &&
        !sentence.refs.some((r) => r.locator)
      )
        problems.push(`${at}: a number or quotation needs a located reference`);
    });
  }
  return problems;
}

// The notes of one section, numbered in order of first use, with the note
// number of each sentence's references.
export type Note = { n: number; ref: SectionRef };
export function sectionNotes(sentences: { refs: SectionRef[] }[]): {
  notes: Note[];
  marks: number[][];
} {
  const notes: Note[] = [];
  const key = (r: SectionRef) => `${r.source}|${r.locator ?? ""}`;
  const index = new Map<string, number>();
  const marks = sentences.map((s) =>
    s.refs.map((r) => {
      let n = index.get(key(r));
      if (n === undefined) {
        n = notes.length + 1;
        index.set(key(r), n);
        notes.push({ n, ref: r });
      }
      return n;
    }),
  );
  return { notes, marks };
}

// A short form of a source's title for a note: the author and work, without
// the imprint.
export function shortTitle(source: Source): string {
  const title = source.title.split(" (")[0];
  const parts = title.split(", ");
  const short = parts.slice(0, 2).join(", ");
  return short.length > 70 ? `${short.slice(0, 67)}…` : short;
}
