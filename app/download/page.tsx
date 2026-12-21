"use client";

import { ArrowUpRight, Download, Globe, Laptop, Monitor, Terminal } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Navbar } from "@/app/components/navbar";
import { Footer } from "@/app/components/footer";
import {
  PLATFORMS,
  PLATFORM_ORDER,
  RELEASES_URL,
  WEB_APP_URL,
  assetFor,
  downloadUrl,
  formatDate,
  formatSize,
  useDesktopRelease,
  usePlatform,
  type Platform,
} from "@/app/lib/desktop-release";

const icons: Record<Platform, LucideIcon> = { windows: Monitor, mac: Laptop, linux: Terminal };

const primaryButton =
  "inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-primary px-6 text-[15px] font-medium text-primary-foreground transition-colors hover:bg-primary-hover";
const outlineButton =
  "inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-input px-6 text-[15px] font-medium text-foreground transition-colors hover:bg-muted";

export default function DownloadPage() {
  const { release, failed } = useDesktopRelease();
  const platform = usePlatform();
  const mine = platform ? PLATFORMS[platform] : null;
  // A Mac gets both builds up front, since the visitor may not know which chip they have.
  const primary = mine ? (platform === "mac" ? mine.downloads : mine.downloads.slice(0, 1)) : [];

  return (
    <>
      <Navbar />
      <main>
        <section aria-labelledby="download-heading" className="overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-24">
          <div className="mx-auto grid max-w-6xl items-center gap-14 px-6 lg:grid-cols-[1fr_1.15fr]">
            <div>
              <h1
                id="download-heading"
                className="font-display text-5xl font-semibold tracking-[-0.03em] text-balance sm:text-6xl"
              >
                Download Strafe.
              </h1>
              <p className="mt-6 max-w-lg text-lg leading-relaxed text-pretty text-muted-foreground">
                The desktop app for Windows, macOS and Linux. Sign in to any Strafe
                instance, switch between accounts on several of them at once, and
                stay reachable for calls and mentions with the window closed.
                Updates install themselves.
              </p>

              <div className="mt-9 flex flex-wrap gap-3">
                {mine ? (
                  <>
                    {primary.map((kind) => (
                      <a key={kind.label} href={downloadUrl(release, kind)} className={primaryButton}>
                        <Download className="size-4" aria-hidden />
                        {primary.length > 1 ? kind.label : `Download for ${mine.name}`}
                      </a>
                    ))}
                    <a href={WEB_APP_URL} className={outlineButton}>
                      Open in your browser
                      <ArrowUpRight className="size-4 text-muted-foreground" aria-hidden />
                    </a>
                  </>
                ) : (
                  <a href={WEB_APP_URL} className={primaryButton}>
                    <Globe className="size-4" aria-hidden />
                    Open Strafe in your browser
                  </a>
                )}
              </div>

              <p className="mt-5 flex items-center gap-2 text-sm text-muted-foreground" aria-live="polite">
                {release ? (
                  <>
                    <span>
                      Version {release.version}, released {formatDate(release.publishedAt)}
                    </span>
                    {release.prerelease && (
                      <span className="rounded-full bg-muted px-2 py-0.5 text-xs text-foreground">Pre-release</span>
                    )}
                  </>
                ) : failed ? (
                  <span>The latest release is on GitHub.</span>
                ) : (
                  <span>Finding the latest version…</span>
                )}
              </p>
            </div>

            <div className="relative hidden lg:block">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/screens/app-dark.webp"
                alt="The Strafe desktop app showing a space's rooms, a conversation and its member list."
                width={2400}
                height={1500}
                className="block w-[130%] max-w-none rounded-xl border border-white/10 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.7)]"
              />
            </div>
          </div>
        </section>

        <section aria-labelledby="platforms-heading" className="border-y border-border bg-card">
          <div className="mx-auto max-w-6xl px-6 py-20 sm:py-24">
            <h2
              id="platforms-heading"
              className="font-display text-3xl font-semibold tracking-[-0.02em] sm:text-4xl"
            >
              Every platform
            </h2>

            <div className="mt-12 grid gap-12 md:grid-cols-3 md:gap-10">
              {PLATFORM_ORDER.map((key) => {
                const info = PLATFORMS[key];
                const Icon = icons[key];
                const current = key === platform;
                return (
                  <section key={key} aria-labelledby={`platform-${key}`} className="flex flex-col">
                    <div className="flex items-center gap-3">
                      <Icon className="size-5 text-primary" aria-hidden strokeWidth={1.75} />
                      <h3 id={`platform-${key}`} className="text-lg font-semibold">
                        {info.name}
                      </h3>
                      {current && (
                        <span className="rounded-full bg-muted px-2 py-0.5 text-xs text-muted-foreground">
                          This computer
                        </span>
                      )}
                    </div>
                    <p className="mt-3 min-h-[3lh] text-sm leading-relaxed text-pretty text-muted-foreground">
                      {info.note ?? "Windows 10 or newer. The installer is the usual choice; the MSI is for managed installs."}
                    </p>
                    <ul className="mt-5 border-t border-border">
                      {info.downloads.map((kind) => {
                        const asset = assetFor(release, kind);
                        return (
                          <li key={kind.label} className="border-b border-border">
                            <a
                              href={downloadUrl(release, kind)}
                              className="group -mx-3 flex items-center justify-between gap-3 rounded-lg px-3 py-4 transition-colors hover:bg-muted"
                            >
                              <span className="min-w-0">
                                <span className="block text-[15px] font-medium">{kind.label}</span>
                                <span className="mt-0.5 block text-[13px] text-muted-foreground">{kind.hint}</span>
                              </span>
                              <span className="flex shrink-0 items-center gap-2.5 text-[13px] text-muted-foreground">
                                {asset && <span className="tabular-nums">{formatSize(asset.size)}</span>}
                                <Download
                                  className="size-4 text-muted-foreground transition-colors group-hover:text-primary"
                                  aria-hidden
                                />
                              </span>
                            </a>
                          </li>
                        );
                      })}
                    </ul>
                  </section>
                );
              })}
            </div>
          </div>
        </section>

        <section aria-label="More ways to run Strafe" className="mx-auto max-w-6xl px-6 py-20 sm:py-24">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            <div className="border-t border-border pt-6">
              <h3 className="text-base font-semibold">Every instance, every account</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">
                One app works with any Strafe instance: sign-in asks which one. The account
                switcher in your user menu keeps accounts from as many instances as you like
                signed in at once, and moves between them in a click.
              </p>
            </div>
            <div className="border-t border-border pt-6">
              <h3 className="text-base font-semibold">On a phone or tablet</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">
                Strafe runs in your browser: open{" "}
                <a href={WEB_APP_URL} className="text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground">
                  {WEB_APP_URL.replace("https://", "")}
                </a>{" "}
                and sign in. Android and iOS apps are in preview.
              </p>
            </div>
            <div className="border-t border-border pt-6">
              <h3 className="text-base font-semibold">Coming from 1.3 or earlier on Linux</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">
                The Linux app now runs on Chromium, so calls and screen sharing work as on Windows and
                macOS. It updates itself; afterwards, enter your recovery code once to unlock your
                encrypted history.
              </p>
            </div>
            <div className="border-t border-border pt-6">
              <h3 className="text-base font-semibold">Every release</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">
                Older versions and the update signatures are published on GitHub with each release.
              </p>
              <a
                href={release?.url ?? RELEASES_URL}
                target="_blank"
                rel="noreferrer"
                className="mt-3 inline-flex items-center gap-1.5 text-[15px] font-medium text-primary hover:text-primary-hover"
              >
                Releases on GitHub
                <ArrowUpRight className="size-4" aria-hidden />
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
