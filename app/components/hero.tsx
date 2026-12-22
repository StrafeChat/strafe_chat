"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Download } from "lucide-react";
import {
  PLATFORMS,
  WEB_APP_URL,
  downloadUrl,
  useDesktopRelease,
  usePlatform,
} from "@/app/lib/desktop-release";
import { ScrollProgress } from "@/app/components/scroll-progress";

// Real captures of the web client (a demo space on a local instance), one per built-in theme.
const THEMES = [
  { id: "dark", label: "Strafe Dark", swatch: "#92c4a0", ring: "#24262b" },
  { id: "light", label: "Strafe Light", swatch: "#316443", ring: "#f6f9f4" },
  { id: "midnight", label: "Midnight", swatch: "#92c4a0", ring: "#0a0b0e", file: "app-midnight-2" },
  { id: "dusk", label: "Dusk", swatch: "#b394d8", ring: "#221c2b" },
  { id: "ocean", label: "Ocean", swatch: "#6ea8e0", ring: "#1a2230" },
] as const satisfies readonly { id: string; label: string; swatch: string; ring: string; file?: string }[];

type ThemeId = (typeof THEMES)[number]["id"];

export function Hero() {
  const { release } = useDesktopRelease();
  const platform = usePlatform();
  // `from` stays underneath while the picked theme's screenshot wipes in over it.
  const [{ theme, from }, setPick] = useState<{ theme: ThemeId; from: ThemeId | null }>({ theme: "dark", from: null });

  // The picked theme recolours the whole page (globals.css), not only the screenshot.
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    return () => {
      delete document.documentElement.dataset.theme;
    };
  }, [theme]);

  const primaryHref =
    platform && release
      ? downloadUrl(release, PLATFORMS[platform].downloads[0])
      : "/download";

  return (
    <section aria-labelledby="hero-heading" className="relative overflow-hidden pt-32 sm:pt-40">
      <div className="mx-auto max-w-6xl px-6 text-center">
        <h1
          id="hero-heading"
          className="font-display text-5xl font-semibold tracking-[-0.03em] text-balance sm:text-7xl"
        >
          Group chat you can host yourself
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-pretty text-muted-foreground">
          Strafe has text rooms, voice and video for your friends and communities.
          Private messages and calls are end-to-end encrypted. We don&apos;t run ads
          or trackers, and if you&apos;d rather not depend on us at all, you can put
          the whole thing on your own server.
        </p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <a
            href={primaryHref}
            className="inline-flex h-12 items-center gap-2 rounded-lg bg-primary px-6 text-[15px] font-medium text-primary-foreground transition-colors hover:bg-primary-hover"
          >
            <Download className="size-4" aria-hidden />
            {platform ? `Download for ${PLATFORMS[platform].name}` : "Download"}
          </a>
          <a
            href={WEB_APP_URL}
            className="inline-flex h-12 items-center gap-1.5 rounded-lg border border-input px-6 text-[15px] font-medium text-foreground transition-colors hover:bg-muted"
          >
            Open in your browser
            <ArrowUpRight className="size-4 text-muted-foreground" aria-hidden />
          </a>
        </div>
        <p className="mt-5 text-sm text-muted-foreground">
          Free and open source. Runs on Windows, macOS, Linux and the web, with
          Android and iOS in preview.
        </p>
      </div>

      <div className="relative mt-16 sm:mt-20">
        {/* A flat band behind the lower half of the screenshot. */}
        <div aria-hidden className="absolute inset-x-0 top-1/2 bottom-0 border-t border-border bg-card" />

        <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-4 hidden items-center justify-center gap-1 sm:flex" role="radiogroup" aria-label="Try a theme on this page">
            {THEMES.map((t) => {
              const active = t.id === theme;
              return (
                <button
                  key={t.id}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => t.id !== theme && setPick({ theme: t.id, from: theme })}
                  className={`inline-flex h-8 items-center gap-2 rounded-full px-3 text-[13px] transition-colors ${
                    active
                      ? "bg-muted text-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <span
                    aria-hidden
                    className="size-3 rounded-full"
                    style={{ background: t.swatch, boxShadow: `0 0 0 2px ${t.ring}` }}
                  />
                  {t.label}
                </button>
              );
            })}
          </div>

          {/* Desktop: the client itself. Phones: the mobile app's capture of the same room. */}
          <ScrollProgress mode="start" className="hero-stage">
          <div className="hero-tilt relative hidden aspect-[16/10] overflow-hidden rounded-xl border border-foreground/10 bg-surface shadow-[0_30px_80px_-20px_rgba(0,0,0,0.7)] sm:block">
            {THEMES.map((t) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={t.id}
                src={`/screens/${"file" in t ? t.file : `app-${t.id}`}.webp`}
                alt={
                  t.id === "dark"
                    ? "The Strafe desktop app: a space called Pixel Forge with its rooms on the left, a conversation in #general with an image and reactions, and the member list grouped by role."
                    : ""
                }
                aria-hidden={t.id !== "dark" || undefined}
                width={2400}
                height={1500}
                loading={t.id === "dark" ? "eager" : "lazy"}
                fetchPriority={t.id === "dark" ? "high" : undefined}
                className={`absolute inset-0 size-full object-cover object-top ${
                  t.id === theme ? `z-20 ${from ? "theme-wipe" : ""}` : t.id === from ? "z-10" : "opacity-0"
                }`}
              />
            ))}
          </div>
          <div className="hero-tilt mx-auto max-w-[300px] overflow-hidden rounded-[28px] border border-foreground/10 bg-surface shadow-[0_30px_60px_-20px_rgba(0,0,0,0.7)] sm:hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/screens/phone-chat.webp"
              alt="The Strafe mobile app showing a conversation with an image and reactions."
              width={720}
              height={1496}
              className="block w-full"
            />
          </div>
          </ScrollProgress>
        </div>
      </div>
    </section>
  );
}
