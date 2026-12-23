export interface Post {
  slug: string;
  title: string;
  /** One or two sentences, shown on the blog page, in link previews and in the feed. */
  description: string;
  /** YYYY-MM-DD */
  date: string;
  cover: { src: string; width: number; height: number; alt: string };
  /** 1200x630. Link previews are cached by URL, so a new picture needs a new file name. */
  preview: string;
}

/** Newest first. A new post is an entry here plus `app/blog/<slug>/page.tsx`. */
export const POSTS: Post[] = [
  {
    slug: "now-in-germany",
    title: "Strafe is now in Germany",
    description:
      "strafe.chat now runs from two places, St. Louis and Germany. People in Europe, Africa and the Middle East connect to the closer one, and each can cover for the other.",
    date: "2026-12-22",
    cover: {
      src: "/blog/now-in-germany/cover-1.webp",
      width: 1600,
      height: 900,
      alt: "The Strafe turtle standing on a map of Germany, next to the words Hallo, Deutschland.",
    },
    preview: "/blog/now-in-germany/preview-1.png",
  },
];

export const postPath = (post: Post) => `/blog/${post.slug}/`;

export function getPost(slug: string): Post {
  const post = POSTS.find((p) => p.slug === slug);
  if (!post) throw new Error(`No blog post called ${slug}`);
  return post;
}

export const formatDate = (date: string) =>
  new Intl.DateTimeFormat("en-US", { dateStyle: "long", timeZone: "UTC" }).format(new Date(date));
