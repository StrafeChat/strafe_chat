import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Navbar } from "@/app/components/navbar";
import { Footer } from "@/app/components/footer";
import { pageMetadata } from "@/app/lib/metadata";
import { formatDate, postPath, type Post } from "./posts";

export const postMetadata = (post: Post): Metadata =>
  pageMetadata({
    path: postPath(post),
    title: post.title,
    description: post.description,
    image: { url: post.preview, width: 1200, height: 630, alt: post.cover.alt },
    published: post.date,
  });

/** The frame around every post. `media` sits full width under the title, the text is a
 * narrower column below it. */
export function Article({ post, media, children }: { post: Post; media?: ReactNode; children: ReactNode }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    image: `https://strafe.chat${post.preview}`,
    url: `https://strafe.chat${postPath(post)}`,
    author: { "@type": "Organization", name: "Strafe", url: "https://strafe.chat" },
  };
  return (
    <>
      <Navbar />
      <main className="pt-28 pb-24 sm:pt-36">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <article className="mx-auto max-w-4xl px-6">
          <header className="mx-auto max-w-2xl">
            <Link
              href="/blog/"
              className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              <ArrowLeft className="size-4" aria-hidden />
              Blog
            </Link>
            <h1 className="mt-6 font-display text-4xl font-semibold tracking-[-0.03em] text-balance sm:text-6xl">
              {post.title}
            </h1>
            <time dateTime={post.date} className="mt-5 block text-muted-foreground">
              {formatDate(post.date)}
            </time>
          </header>
          {media && <div className="mt-10">{media}</div>}
          <div className="mx-auto mt-10 max-w-2xl space-y-5 text-lg leading-relaxed text-pretty text-foreground/85 [&_a]:text-primary [&_a]:underline-offset-4 [&_a:hover]:underline [&_h2]:pt-7 [&_h2]:font-display [&_h2]:text-2xl [&_h2]:font-semibold [&_h2]:tracking-tight [&_h2]:text-foreground [&_figure]:py-4 [&_figcaption]:mt-3 [&_figcaption]:text-sm [&_figcaption]:text-muted-foreground">
            {children}
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
