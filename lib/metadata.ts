import type { Metadata } from "next";
import { ogImagePath } from "./og-specs";

export const siteName = "War Tactics Academy";
export const siteDescription =
  "Learn from history. Think like a general. An independent academy of military history, source-backed battle studies and historical decision learning.";

// Public origin including any base path, e.g. https://user.github.io/repo.
// Root-relative paths in metadata resolve beneath it.
export const siteUrl = new URL(
  (process.env.SITE_URL ?? "http://127.0.0.1:3000").replace(/\/?$/, "/"),
);

export function pageMetadata(
  title: string,
  description: string,
  path: string,
  type: "website" | "article" = "website",
): Metadata {
  // Each detail page has its own preview image; other pages share the site’s.
  const image = {
    url: ogImagePath(path),
    width: 1200,
    height: 630,
    alt: `${title}: War Tactics Academy`,
  };
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      type,
      siteName,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image.url],
    },
  };
}
