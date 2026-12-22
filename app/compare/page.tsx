import { ArrowUpRight } from "lucide-react";
import { Navbar } from "@/app/components/navbar";
import { Footer } from "@/app/components/footer";
import { pageMetadata } from "@/app/lib/metadata";
import { Comparison } from "./comparison";
import { APPS, CATEGORIES, CHECKED, OTHERS } from "./data";

export const metadata = pageMetadata({
  path: "/compare/",
  title: "Discord alternatives compared",
  description: `${APPS.length} chat apps side by side, checked in ${CHECKED}. Encryption, self-hosting, voice, screen sharing, moderation, bots, phone apps and price.`,
});

const link = "text-primary underline-offset-4 hover:underline";

export default function ComparePage() {
  return (
    <>
      <Navbar />
      <main className="pt-32 pb-24 sm:pt-40">
        <div className="mx-auto max-w-6xl px-6">
          <h1 className="max-w-3xl font-display text-5xl font-semibold tracking-[-0.03em] text-balance sm:text-6xl">
            Discord alternatives, compared.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-pretty text-muted-foreground">
            Here are {APPS.length} chat apps and what each one does today, Discord included. We
            make Strafe, so we have a side in this. That is why every app below has its
            sources, and why ours has its missing features listed too.
          </p>
          <p className="mt-4 text-sm text-muted-foreground">
            Checked in {CHECKED}. Prices are in US dollars.
          </p>

          <section aria-label="Comparison" className="mt-14">
            <Comparison />
          </section>

          <section aria-labelledby="apps-heading" className="mt-24">
            <h2 id="apps-heading" className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
              The apps, one by one
            </h2>
            <p className="mt-3 max-w-2xl text-muted-foreground">
              What each one is good at, and the catch.
            </p>
            {CATEGORIES.map((category) => (
              <div key={category.id} className="mt-12">
                <h3 className="font-display text-xl font-semibold tracking-tight">{category.label}</h3>
                <div className="mt-4 border-t border-border">
                  {APPS.filter((app) => app.category === category.id).map((app) => (
                    <article
                      key={app.id}
                      id={app.id}
                      className="grid scroll-mt-24 gap-x-10 gap-y-3 border-b border-border py-7 md:grid-cols-[11rem_1fr]"
                    >
                      <h4 className="font-display text-lg font-semibold">
                        <a
                          href={app.url}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 hover:text-primary"
                        >
                          {app.name}
                          <ArrowUpRight className="size-4 text-muted-foreground" aria-hidden />
                        </a>
                      </h4>
                      <div className="max-w-2xl leading-relaxed">
                        <p>{app.about}</p>
                        <p className="mt-3 text-muted-foreground">
                          <span className="font-medium text-foreground">The catch.</span> {app.catch}
                        </p>
                        <p className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm">
                          <span className="text-muted-foreground">Sources</span>
                          {app.sources.map((source) => (
                            <a key={source.href} href={source.href} target="_blank" rel="noreferrer" className={link}>
                              {source.label}
                            </a>
                          ))}
                        </p>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            ))}
          </section>

          <section aria-labelledby="others-heading" className="mt-24">
            <h2 id="others-heading" className="font-display text-3xl font-semibold tracking-tight">
              Not in the table
            </h2>
            <p className="mt-3 max-w-2xl text-muted-foreground">
              Guilded is gone. We have not checked the others feature by feature.
            </p>
            <dl className="mt-8 grid gap-x-10 gap-y-6 sm:grid-cols-2">
              {OTHERS.map((other) => (
                <div key={other.name}>
                  <dt className="font-medium">
                    <a href={other.href} target="_blank" rel="noreferrer" className={link}>
                      {other.name}
                    </a>
                  </dt>
                  <dd className="mt-1 text-muted-foreground">{other.body}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section aria-labelledby="method-heading" className="mt-24 max-w-2xl">
            <h2 id="method-heading" className="font-display text-3xl font-semibold tracking-tight">
              How we checked
            </h2>
            <div className="mt-4 space-y-4 leading-relaxed text-muted-foreground">
              <p>
                We read the makers&apos; websites, help pages and release notes. For several of
                the smaller open source apps we also searched the code. We did not run every app
                ourselves. Where we could not settle something, the table says so.
              </p>
              <p>
                Many of the answers for the bigger apps come from{" "}
                <a href="https://fluxer.com/compare" target="_blank" rel="noreferrer" className={link}>
                  the comparison Fluxer publishes
                </a>
                , which links a source for nearly every claim. Fluxer is a competitor of ours
                and of most apps here. We checked a sample of its links ourselves.
              </p>
              <p>
                These apps change every month. If we got yours wrong, or it is missing, open an
                issue on{" "}
                <a href="https://github.com/StrafeChat/strafe_chat/issues" target="_blank" rel="noreferrer" className={link}>
                  GitHub
                </a>{" "}
                and we will fix it.
              </p>
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
