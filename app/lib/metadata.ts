import type { Metadata } from "next";

export const SITE_NAME = "Strafe";

// Link previews are cached by URL (Discord, Cloudflare): give a new picture a new file name.
const previewImage = {
  url: "/preview-1.png",
  width: 1200,
  height: 630,
  alt: "Group chat you can host yourself. The Strafe turtle beside the app, open on a conversation in a space.",
};

/** A page's own title, description, address and link preview. Next replaces `openGraph` as a
 * whole rather than merging it, so every page has to state all of it. `title` is what a link
 * preview shows, under the site name; `tabTitle` is the browser tab and search result. */
export function pageMetadata({
  path,
  title,
  tabTitle = `${title} - ${SITE_NAME}`,
  description,
  image = previewImage,
  published,
}: {
  path: string;
  title: string;
  tabTitle?: string;
  description: string;
  image?: typeof previewImage;
  /** Set on a blog post: its date, YYYY-MM-DD. */
  published?: string;
}): Metadata {
  return {
    title: tabTitle,
    description,
    alternates: {
      canonical: path,
      ...(path.startsWith("/blog/") && { types: { "application/atom+xml": "/blog/feed.xml" } }),
    },
    openGraph: {
      ...(published ? { type: "article", publishedTime: published } : { type: "website" }),
      siteName: SITE_NAME,
      url: path,
      title,
      description,
      images: [image],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}
