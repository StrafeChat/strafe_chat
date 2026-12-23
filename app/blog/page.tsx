import Image from "next/image";
import Link from "next/link";
import { Rss } from "lucide-react";
import { Navbar } from "@/app/components/navbar";
import { Footer } from "@/app/components/footer";
import { pageMetadata } from "@/app/lib/metadata";
import { POSTS, formatDate, postPath } from "./posts";

export const metadata = pageMetadata({
  path: "/blog/",
  title: "Blog",
  description: "News about Strafe: what we shipped, how it works and what is still missing.",
});

export default function BlogPage() {
  const [latest, ...older] = POSTS;
  return (
    <>
      <Navbar />
      <main className="pt-32 pb-24 sm:pt-40">
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex items-end justify-between gap-6">
            <h1 className="font-display text-5xl font-semibold tracking-[-0.03em] sm:text-6xl">Blog</h1>
            <a
              href="/blog/feed.xml"
              className="mb-2 inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              <Rss className="size-4" aria-hidden />
              Feed
            </a>
          </div>

          <article className="group relative mt-12 grid items-center gap-x-12 gap-y-6 lg:grid-cols-[3fr_2fr]">
            <Image
              src={latest.cover.src}
              alt={latest.cover.alt}
              width={latest.cover.width}
              height={latest.cover.height}
              priority
              className="w-full rounded-2xl border border-border"
            />
            <div>
              <time dateTime={latest.date} className="text-sm text-muted-foreground">
                {formatDate(latest.date)}
              </time>
              <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
                <Link
                  href={postPath(latest)}
                  className="transition-colors after:absolute after:inset-0 group-hover:text-primary"
                >
                  {latest.title}
                </Link>
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-pretty text-muted-foreground">
                {latest.description}
              </p>
            </div>
          </article>

          {older.length > 0 && (
            <ul className="mt-20 border-t border-border">
              {older.map((post) => (
                <li
                  key={post.slug}
                  className="group relative grid gap-x-10 gap-y-2 border-b border-border py-7 md:grid-cols-[11rem_1fr]"
                >
                  <time dateTime={post.date} className="text-sm text-muted-foreground md:pt-1">
                    {formatDate(post.date)}
                  </time>
                  <div className="max-w-2xl">
                    <h2 className="font-display text-xl font-semibold tracking-tight">
                      <Link
                        href={postPath(post)}
                        className="transition-colors after:absolute after:inset-0 group-hover:text-primary"
                      >
                        {post.title}
                      </Link>
                    </h2>
                    <p className="mt-2 leading-relaxed text-muted-foreground">{post.description}</p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
