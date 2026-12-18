"use client";

import { Navbar } from "@/app/components/navbar";
import { Footer } from "@/app/components/footer";
import { AppFragments } from "@/app/components/app-fragments";
import { FaqSection } from "@/app/components/faq-section";
import { FeaturesSection } from "@/app/components/features-section";
import { DownloadSection } from "@/app/components/download-section";
import { OpenSourceSection } from "@/app/components/open-source-section";
import {
  PLATFORMS,
  downloadUrl,
  useDesktopRelease,
  usePlatform,
} from "@/app/lib/desktop-release";
import { ArrowUpRight, Download } from "lucide-react";

const facts = [
  "0 trackers",
  "PMs and calls end-to-end encrypted",
  "AGPL-3.0",
  "6 languages",
];

const selfHostSteps = [
  "$ git clone https://github.com/StrafeChat/deploy",
  "$ cd deploy",
  "$ ./setup.sh && docker compose up -d --build",
];

function SelfHostCard() {
  return (
    <div className="w-full max-w-100 rounded-2xl border border-border bg-card shadow-2xl shadow-black/40">
      <div className="flex items-center gap-2 border-b border-border px-4 py-2.5">
        <span className="size-2.5 rounded-full bg-red-500/70" />
        <span className="size-2.5 rounded-full bg-yellow-500/70" />
        <span className="size-2.5 rounded-full bg-primary/80" />
        <span className="ml-1 font-mono text-xs text-muted-foreground">
          self-host
        </span>
      </div>
      <div className="space-y-2 p-4 font-mono text-[11px] leading-relaxed">
        <pre>
          <code className="block whitespace-pre text-foreground/90">
            {selfHostSteps.join("\n")}
          </code>
        </pre>
      </div>
      <div className="border-t border-border px-4 py-3 text-xs leading-relaxed text-muted-foreground">
        One host, one domain, one{" "}
        <span className="font-mono">.env</span> file. The{" "}
        <a
          href="https://github.com/StrafeChat/deploy"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-0.5 font-medium text-foreground hover:text-primary"
        >
          deploy repo
          <ArrowUpRight className="size-3" />
        </a>{" "}
        runs everything behind Caddy.
      </div>
    </div>
  );
}

export default function Home() {
  const { release } = useDesktopRelease();
  const platform = usePlatform();
  const canDownload = platform !== null && release !== null;

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-background text-foreground">
      <section aria-labelledby="hero-heading" className="relative px-6 pt-28 pb-8 sm:pt-40">
        <div className="max-w-6xl mx-auto grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_400px]">
          <div>
            <p className="font-mono text-xs font-medium tracking-widest text-primary uppercase">
              Open source · Federated · Self-hostable
            </p>
            <h1
              id="hero-heading"
              className="mt-4 text-4xl font-semibold tracking-tight text-balance text-foreground sm:text-6xl sm:leading-[1.1]"
            >
              FOSS and{" "}
              <span className="whitespace-nowrap">free speech,</span>
              <br className="hidden sm:block" /> done right.
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-pretty text-muted-foreground">
              Spaces with rooms and roles, private messages, encrypted voice
              and video.{" "}
              <span className="whitespace-nowrap">No tracking</span>,{" "}
              <span className="whitespace-nowrap">no ads</span>,{" "}
              <span className="whitespace-nowrap">no telemetry</span>. Run it
              here or on your own instance.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={
                  canDownload
                    ? downloadUrl(release, PLATFORMS[platform].downloads[0])
                    : "/download"
                }
                className="inline-flex h-12 items-center gap-2 rounded-full bg-primary px-6 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary-hover"
              >
                <Download className="size-4" />
                {platform
                  ? `Download for ${PLATFORMS[platform].name}`
                  : "Download"}
              </a>
              <a
                href="https://strafe.chat/app"
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-12 items-center gap-1.5 rounded-full border border-border px-6 text-sm font-medium text-foreground transition-colors hover:bg-muted"
              >
                Open Web
                <ArrowUpRight className="size-4 text-muted-foreground" />
              </a>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs text-muted-foreground">
              {facts.map((fact, i) => (
                <span key={fact} className="flex items-center gap-2">
                  {fact}
                  {i < facts.length - 1 && (
                    <span className="text-primary">·</span>
                  )}
                </span>
              ))}
            </div>
          </div>

          <div className="min-w-0 flex max-lg:justify-center">
            <SelfHostCard />
          </div>
        </div>
      </section>

      <AppFragments />
      <FeaturesSection />
      <DownloadSection />
      <OpenSourceSection />
      <FaqSection />

      <Footer />
    </main>
    </>
  );
}
