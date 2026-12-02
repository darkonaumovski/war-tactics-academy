import { Heading } from "../ui";
import { SearchResults } from "../search";

// The records are published separately, at /search-index.json, and fetched in
// the browser when they are first needed, so this page stays light. The base
// path is the one the deploy builds with.
const indexUrl = `${(process.env.BASE_PATH ?? "").replace(/\/$/, "")}/search-index.json`;

export function SearchPage() {
  return (
    <div className="page-container">
      <Heading eyebrow="FOLLOW YOUR CURIOSITY" title="Search the Academy" />
      <SearchResults indexUrl={indexUrl} />
    </div>
  );
}
