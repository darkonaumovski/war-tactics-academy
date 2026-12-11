import React from "react";
import { it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import {
  MediaLibrary,
  HistoricalPortrait,
  RelatedMedia,
} from "../../components/media-library";
import type { Media } from "../../lib/media";
import { media } from "../../lib/media";
vi.mock("next/link", () => ({
  default: ({
    children,
    ...props
  }: React.AnchorHTMLAttributes<HTMLAnchorElement>) => (
    <a {...props}>{children}</a>
  ),
}));
vi.mock("next/image", () => ({
  default: ({ alt, ...props }: React.ImgHTMLAttributes<HTMLImageElement>) => (
    // eslint-disable-next-line @next/next/no-img-element
    <img alt={alt} {...props} />
  ),
}));
const labels = { normandy: "Normandy campaign" };
it("filters media by type and clears an empty result", () => {
  render(<MediaLibrary items={media} labels={labels} />);
  expect(screen.getByRole("status")).toHaveTextContent(
    `${media.length} resources`,
  );
  fireEvent.change(screen.getByLabelText("Media type"), {
    target: { value: "map" },
  });
  const maps = media.filter((m) => m.kind === "map").length;
  expect(screen.getByRole("status")).toHaveTextContent(`${maps} resources`);
  fireEvent.change(screen.getByLabelText("Search media"), {
    target: { value: "no such resource" },
  });
  expect(screen.getByText("No media match these filters")).toBeVisible();
  fireEvent.click(screen.getByRole("button", { name: "Clear media filters" }));
  expect(screen.getByRole("status")).toHaveTextContent(
    `${media.length} resources`,
  );
});
it("shows only videos on the video tab and loads a player on request", () => {
  render(<MediaLibrary items={media} labels={labels} videos />);
  const videos = media.filter((m) => m.kind === "video");
  expect(screen.getByRole("status")).toHaveTextContent(
    `${videos.length} resources`,
  );
  expect(screen.queryByLabelText("Media type")).toBeNull();
  expect(document.querySelector("iframe")).toBeNull();
  fireEvent.click(
    screen.getByRole("button", { name: `Load video: ${videos[0].title}` }),
  );
  expect(screen.getByTitle(videos[0].title)).toHaveAttribute(
    "src",
    videos[0].embedUrl,
  );
  expect(
    screen.getAllByRole("link", { name: "Study: Normandy campaign →" })[0],
  ).toHaveAttribute("href", "/battles/normandy");
});
it("replaces a failed portrait with a fallback that keeps attribution", () => {
  const portrait = media.find((m) => m.kind === "portrait")!;
  render(<HistoricalPortrait item={portrait} />);
  fireEvent.error(screen.getByRole("img", { name: portrait.title }));
  expect(screen.queryByRole("img")).toBeNull();
  expect(screen.getByText(/Image unavailable/)).toBeVisible();
  expect(screen.getByText(portrait.attribution)).toBeVisible();
});
it("says a link-only portrait has no image here, not that it failed", () => {
  const portrait = media.find((m) => m.kind === "portrait")!;
  const linkOnly: Media = { ...portrait, imageUrl: undefined };
  render(<HistoricalPortrait item={linkOnly} />);
  expect(screen.queryByRole("img")).toBeNull();
  expect(screen.queryByText(/Image unavailable/)).toBeNull();
  expect(screen.getByText(/No image is shown here/)).toBeVisible();
  expect(
    screen.getByRole("link", { name: (name) => name.includes(portrait.title) }),
  ).toHaveAttribute("href", portrait.url);
});
const artwork: Media = {
  id: "test-artwork",
  title: "A battle print",
  kind: "artwork",
  publisher: "Test Museum",
  description: "A later imagining of the battle.",
  url: "https://example.org/record",
  eraId: "industrial",
  battleSlugs: ["gettysburg"],
  commanderSlugs: ["robert-e-lee"],
  license: "CC0",
  attribution: "Test Museum, accession 1",
  verifiedOn: "2026-12-10",
};
it("shows an artwork image only when the record has one", () => {
  const { rerender } = render(
    <RelatedMedia items={[artwork]} labels={{}} current="gettysburg" />,
  );
  expect(screen.queryByRole("img")).toBeNull();
  expect(screen.queryByText(/Image unavailable/)).toBeNull();
  rerender(
    <RelatedMedia
      items={[{ ...artwork, imageUrl: "https://example.org/print.jpg" }]}
      labels={{}}
      current="gettysburg"
    />,
  );
  expect(screen.getByRole("img", { name: "A battle print" })).toHaveAttribute(
    "src",
    "https://example.org/print.jpg",
  );
});
it("lists related media without linking back to the current page", () => {
  render(
    <RelatedMedia
      items={[artwork]}
      labels={{ gettysburg: "Gettysburg", "robert-e-lee": "Robert E. Lee" }}
      current="gettysburg"
    />,
  );
  expect(screen.getByRole("heading", { name: "A battle print" })).toBeVisible();
  expect(screen.queryByRole("link", { name: /^Study:/ })).toBeNull();
  expect(
    screen.getByRole("link", { name: "Profile: Robert E. Lee →" }),
  ).toHaveAttribute("href", "/commanders/robert-e-lee");
});
it("offers artwork as a media type", () => {
  render(<MediaLibrary items={[...media, artwork]} labels={labels} />);
  fireEvent.change(screen.getByLabelText("Media type"), {
    target: { value: "artwork" },
  });
  const artworks = media.filter((m) => m.kind === "artwork").length + 1;
  expect(screen.getByRole("status")).toHaveTextContent(
    `${artworks} ${artworks === 1 ? "resource" : "resources"}`,
  );
});
