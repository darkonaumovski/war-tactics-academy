import { getCatalog } from "../../lib/content";
import { searchRecords } from "../../lib/search-records";

// The search index, written once at build time and fetched by the search page
// when it is first needed.
export const dynamic = "force-static";

export async function GET() {
  return Response.json(searchRecords(await getCatalog()));
}
