"use client";

import { useState } from "react";
import { ArrowUpRight, Download } from "lucide-react";
import {
  PLATFORMS,
  WEB_APP_URL,
  downloadUrl,
  useDesktopRelease,
  usePlatform,
} from "@/app/lib/desktop-release";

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
  const [theme, setTheme] = useState<ThemeId>("dark");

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
          Chat that stays yours.
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-pretty text-muted-foreground">
          Spaces, rooms, voice and video for your friends and communities.
          Private messages and calls are end-to-end encrypted, there are no ads
          or trackers, and you can run the whole thing on your own server.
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
          Free and open source. Windows, macOS, Linux, Android, iOS and the web.
        </p>
      </div>

      <div className="relative mt-16 sm:mt-20">
        {/* A flat band behind the lower half of the screenshot. */}
        <div aria-hidden className="absolute inset-x-0 top-1/2 bottom-0 border-t border-border bg-card" />

        <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-4 hidden items-center justify-center gap-1 sm:flex" role="radiogroup" aria-label="Preview a theme">
            {THEMES.map((t) => {
              const active = t.id === theme;
              return (
                <button
                  key={t.id}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => setTheme(t.id)}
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
          <div className="relative hidden aspect-[16/10] overflow-hidden rounded-xl border border-white/10 bg-surface shadow-[0_30px_80px_-20px_rgba(0,0,0,0.7)] sm:block">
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
                className={`absolute inset-0 size-full object-cover object-top transition-opacity duration-300 ${
                  t.id === theme ? "opacity-100" : "opacity-0"
                }`}
              />
            ))}
          </div>
          <div className="mx-auto max-w-[300px] overflow-hidden rounded-[28px] border border-white/10 bg-surface shadow-[0_30px_60px_-20px_rgba(0,0,0,0.7)] sm:hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/screens/phone-chat.webp"
              alt="The Strafe mobile app showing a conversation with an image and reactions."
              width={720}
              height={1496}
              className="block w-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
