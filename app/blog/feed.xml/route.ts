import { POSTS, postPath } from "../posts";

export const dynamic = "force-static";

const base = "https://strafe.chat";
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export function GET() {
  const entries = POSTS.map(
    (post) => `  <entry>
    <title>${esc(post.title)}</title>
    <id>${base}${postPath(post)}</id>
    <link href="${base}${postPath(post)}"/>
    <updated>${post.date}T00:00:00Z</updated>
    <summary>${esc(post.description)}</summary>
  </entry>`,
  ).join("\n");
  return new Response(
    `<?xml version="1.0" encoding="utf-8"?>
<feed xmlns="http://www.w3.org/2005/Atom">
  <title>Strafe blog</title>
  <id>${base}/blog/</id>
  <link href="${base}/blog/"/>
  <link rel="self" href="${base}/blog/feed.xml"/>
  <updated>${POSTS[0].date}T00:00:00Z</updated>
  <author><name>Strafe</name></author>
${entries}
</feed>
`,
    { headers: { "Content-Type": "application/atom+xml; charset=utf-8" } },
  );
}
