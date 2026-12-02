import { ogImage } from "../../../lib/og";
import { ogSpecs } from "../../../lib/og-specs";

// Link-preview images at /og/<page path>.png, generated once at build time.
export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return ogSpecs().map((s) => ({ path: s.path }));
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ path: string[] }> },
) {
  const { path } = await params;
  const spec = ogSpecs().find((s) => s.path.join("/") === path.join("/"));
  if (!spec) return new Response("Not found", { status: 404 });
  return ogImage(spec);
}
