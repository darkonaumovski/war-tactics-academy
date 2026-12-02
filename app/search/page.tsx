import { pageMetadata } from "../../lib/metadata";
import { SearchPage } from "../../components/views/search";
export const metadata = pageMetadata(
  "Search the Academy",
  "Search battles, commanders, wars, campaigns and lessons.",
  "/search/",
);
export default function Page() {
  return <SearchPage />;
}
