"use client";
import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import Form from "next/form";
import { useSearchParams } from "next/navigation";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { matchesQuery, searchRank } from "../lib/logic";
import { Empty } from "./ui";
import type { SearchRecord } from "../lib/search-records";
const types = [
  "Battle",
  "Commander",
  "War",
  "Campaign",
  "Collection",
  "Learning",
  "Leadership",
];

// The index is fetched once per visit, when it is first needed, and kept for
// later searches; a failed fetch can be retried by searching again.
let loaded: SearchRecord[] | undefined;
let request: Promise<SearchRecord[]> | undefined;
function loadIndex(url: string) {
  request ??= fetch(url)
    .then((r) => {
      if (!r.ok) throw new Error(`Search index: ${r.status}`);
      return r.json() as Promise<SearchRecord[]>;
    })
    .then((records) => (loaded = records))
    .catch((error) => {
      request = undefined;
      throw error;
    });
  return request;
}
function useSearchIndex(url: string, wanted: boolean) {
  const [records, setRecords] = useState(loaded);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    if (!wanted || records) return;
    let live = true;
    loadIndex(url).then(
      (r) => live && setRecords(r),
      () => live && setFailed(true),
    );
    return () => {
      live = false;
    };
  }, [url, wanted, records]);
  return { records, failed };
}

// The search page is prerendered without a query; the query string is read in
// the browser, which is all a static host can provide. The records themselves
// are a separate file, so the page stays light until someone searches.
export function SearchResults({ indexUrl }: { indexUrl: string }) {
  return (
    <Suspense fallback={<SearchView indexUrl={indexUrl} query="" type="" />}>
      <SearchFromUrl indexUrl={indexUrl} />
    </Suspense>
  );
}
function SearchFromUrl({ indexUrl }: { indexUrl: string }) {
  const params = useSearchParams();
  const query = params.get("q") ?? "";
  const type = params.get("type") ?? "";
  return (
    <SearchView
      key={`${query}|${type}`}
      indexUrl={indexUrl}
      query={query}
      type={type}
    />
  );
}
function SearchView({
  indexUrl,
  query,
  type,
}: {
  indexUrl: string;
  query: string;
  type: string;
}) {
  // With neither a query nor a type there is nothing to show yet, so the
  // index is not needed until the reader starts a search.
  const idle = !query && !type;
  const { records, failed } = useSearchIndex(indexUrl, !idle);
  const result =
    idle || !records
      ? []
      : records
          .filter(
            (r) =>
              (!type || r.type === type) &&
              matchesQuery(`${r.title} ${r.text} ${r.keywords ?? ""}`, query),
          )
          .map((r) => ({
            r,
            rank: searchRank(r.title, query, `${r.text} ${r.keywords ?? ""}`),
          }))
          .sort((a, b) => a.rank - b.rank)
          .map(({ r }) => r);
  return (
    <>
      <Form action="/search" className="filter-bar">
        <input
          type="search"
          name="q"
          aria-label="Search query"
          defaultValue={query}
          placeholder="A person, battle, campaign or idea…"
          onFocus={() => void loadIndex(indexUrl).catch(() => {})}
        />
        <select name="type" aria-label="Content type" defaultValue={type}>
          <option value="">All content</option>
          {types.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
        <button type="submit" className="button">
          Search <ArrowRight size={15} />
        </button>
      </Form>
      {idle ? (
        <p className="muted search-hint">
          Search by name, place, date, war, commander, collection or idea, or
          choose a content type to browse it.
        </p>
      ) : failed ? (
        <p role="status" className="muted">
          The search index could not be loaded. Check your connection and search
          again.
        </p>
      ) : !records ? (
        <p role="status" className="muted">
          Loading the search index…
        </p>
      ) : (
        <p role="status" className="muted">
          {result.length} results {query && `for “${query}”`}
        </p>
      )}
      {idle || !records ? null : result.length ? (
        <div className="search-results">
          {result.map((r) => (
            <Link href={r.href} key={r.href}>
              <span className="eyebrow">{r.type}</span>
              <h2>
                {r.title}
                <ArrowUpRight size={19} />
              </h2>
              {r.meta && <small className="search-meta">{r.meta}</small>}
              <p>
                {r.text.slice(0, 220)}
                {r.text.length > 220 ? "…" : ""}
              </p>
            </Link>
          ))}
        </div>
      ) : (
        <Empty />
      )}
    </>
  );
}
