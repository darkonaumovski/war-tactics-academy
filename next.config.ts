import type { NextConfig } from "next";
// Project pages on GitHub Pages are served from /<repository-name>/; the deploy
// workflow sets BASE_PATH. Local builds serve from the root.
const basePath = (process.env.BASE_PATH ?? "").replace(/\/$/, "");
const config: NextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  poweredByHeader: false,
  serverExternalPackages: ["@prisma/client", "@prisma/adapter-better-sqlite3"],
  devIndicators: false,
  images: {
    // Static hosting has no image optimizer; portraits load from the archive.
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "catalog.archives.gov",
        pathname: "/medialz/presidential-libraries/truman/photographs/**",
      },
      // CC0 and public-domain images, each checked to load in a browser.
      {
        protocol: "https",
        hostname: "images.metmuseum.org",
        pathname: "/CRDImages/**",
      },
      {
        protocol: "https",
        hostname: "openaccess-cdn.clevelandart.org",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "s3-ap-southeast-2.amazonaws.com",
        pathname: "/awm-media/collection/**",
      },
      // National Diet Library, "Portraits of Modern Japanese Historical Figures".
      {
        protocol: "https",
        hostname: "www.ndl.go.jp",
        pathname: "/portrait/img/portrait/**",
      },
      // Museum of Ethnography, Stockholm (Carlotta image service).
      {
        protocol: "https",
        hostname: "collections.smvk.se",
        pathname: "/carlotta-em/web/image/**",
      },
      // Gallica (BnF) IIIF images, reused non-commercially with the source credit.
      {
        protocol: "https",
        hostname: "gallica.bnf.fr",
        pathname: "/iiif/ark:/12148/**",
      },
      // British Library images on Flickr Commons.
      {
        protocol: "https",
        hostname: "farm4.staticflickr.com",
        pathname: "/**",
      },
    ],
  },
};
export default config;
