import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/app/components/reveal";

const tools = [
  {
    title: "Bots",
    body: "Bots can send embeds, react, manage roles and moderate. strafe.js is our TypeScript library. If you've written a Discord bot, you'll recognise most of it.",
  },
  {
    title: "Webhooks",
    body: "Anything that can send an HTTP request can post to a room. Point a GitHub repository at one and its pushes, pull requests and releases show up formatted.",
  },
  {
    title: "Bridges",
    body: "Connect a room to another platform. People on the other side show up under their own name, with a tag saying where they're from.",
  },
  {
    title: "Bots in voice",
    body: "A music bot can join a voice room. Its audio is end-to-end encrypted like everyone else's.",
  },
];

const scopes = [
  ["identify", "their name and avatar"],
  ["email", "their email address"],
  ["spaces", "the spaces they're in"],
  ["spaces.join", "add them to your space"],
];

export function DevelopersSection() {
  return (
    <section
      id="developers"
      aria-labelledby="developers-heading"
      className="scroll-mt-16 border-b border-border"
    >
      <div className="mx-auto max-w-6xl px-6 py-24 sm:py-32">
        <Reveal>
          <h2
            id="developers-heading"
            className="max-w-3xl font-display text-3xl font-semibold tracking-[-0.02em] text-balance sm:text-[44px] sm:leading-[1.1]"
          >
            Bots, webhooks and bridges
          </h2>
          <p className="mt-5 max-w-2xl text-[17px] leading-relaxed text-pretty text-muted-foreground">
            Anyone with an account can use the API, the realtime gateway and OAuth2. You
            don&apos;t wait for approval and you don&apos;t pay. The docs cover all
            three.
          </p>
        </Reveal>

        <Reveal delay={60}>
          <div className="mt-12 overflow-hidden rounded-xl border border-foreground/10 bg-surface shadow-[0_30px_80px_-20px_rgba(0,0,0,0.7)]">
            <picture>
              <source media="(max-width: 639px)" srcSet="/screens/app-bots-crop-2.webp" width={1200} height={1020} />
              <img
                src="/screens/app-bots-2.webp"
                alt="The #showcase room: a GitHub webhook posts three new commits, the Forge bot announces a playtest in an embed with five reactions, and a message from kai arrives over a Discord bridge."
                width={2400}
                height={1733}
                loading="lazy"
                className="block w-full"
              />
            </picture>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {tools.map((t, i) => (
            <Reveal key={t.title} delay={i * 60}>
              <div className="border-t border-border pt-6">
                <h3 className="text-base font-semibold">{t.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">{t.body}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="mt-20 grid items-center gap-10 rounded-2xl bg-card px-6 py-10 sm:px-10 sm:py-12 lg:grid-cols-[1fr_1.05fr] lg:gap-14">
            <div>
              <h3 className="font-display text-2xl font-semibold tracking-[-0.01em] sm:text-[30px] sm:leading-tight">
                Sign in with Strafe
              </h3>
              <p className="mt-4 max-w-md text-[15px] leading-relaxed text-muted-foreground">
                Every instance is an OAuth2 provider, so people can sign in to your website
                or game with the account they already have. You pick which details to ask
                for. The token can&apos;t read messages or post as anyone, and people can
                revoke it in their settings.
              </p>
              <a
                href="https://strafe.chat/docs/oauth2/"
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex items-center gap-1.5 text-[15px] font-medium text-primary hover:text-primary-hover"
              >
                Read the OAuth2 guide
                <ArrowUpRight className="size-4" aria-hidden />
              </a>
            </div>
            <div className="overflow-hidden rounded-xl border border-border bg-background font-mono text-[13px] leading-relaxed">
              <pre className="overflow-x-auto p-5 sm:p-6">
                <code>
                  <span className="block text-muted-foreground/70"># send people to your instance&rsquo;s consent page</span>
                  <span className="block">
                    <span className="text-primary">GET</span>{" "}
                    <span className="text-foreground">/oauth2/authorize</span>
                  </span>
                  <span className="block text-foreground/80">  ?client_id=&hellip;&amp;response_type=code</span>
                  <span className="block text-foreground/80">  &amp;scope=identify%20email</span>
                </code>
              </pre>
              <ul className="grid grid-cols-1 gap-x-6 gap-y-2 border-t border-border p-5 font-sans text-[14px] sm:grid-cols-2 sm:p-6">
                {scopes.map(([s, d]) => (
                  <li key={s} className="flex flex-col">
                    <span className="font-mono text-[13px] text-primary">{s}</span>
                    <span className="text-muted-foreground">{d}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
