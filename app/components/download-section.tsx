"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, Download } from "lucide-react";
import {
  PLATFORMS,
  downloadUrl,
  useDesktopRelease,
  usePlatform,
  type DownloadKind,
  type Platform,
} from "@/app/lib/desktop-release";

const buttons: { platform: Platform; label: string; kind: DownloadKind }[] = [
  {
    platform: "windows",
    label: "Windows",
    kind: PLATFORMS.windows.downloads[0],
  },
  { platform: "linux", label: "Linux", kind: PLATFORMS.linux.downloads[0] },
  {
    platform: "mac",
    label: "macOS · Apple Silicon",
    kind: PLATFORMS.mac.downloads[0],
  },
  { platform: "mac", label: "macOS · Intel", kind: PLATFORMS.mac.downloads[1] },
];

export function DownloadSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [nearViewport, setNearViewport] = useState(false);
  const { release } = useDesktopRelease(nearViewport);
  const platform = usePlatform();

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || nearViewport) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const start = () => setNearViewport(true);
            const idle = window.requestIdleCallback?.(start, { timeout: 600 });
            if (idle === undefined) setTimeout(start, 300);
            observer.disconnect();
          }
        }
      },
      { rootMargin: "300px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [nearViewport]);

  return (
    <section
      ref={sectionRef}
      id="download"
      aria-labelledby="download-heading"
      className="scroll-mt-16 py-24 sm:py-32"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 lg:grid-cols-2 lg:gap-16">
        <div>
          <h2
            id="download-heading"
            className="font-display text-3xl font-semibold tracking-[-0.02em] text-balance sm:text-[44px] sm:leading-[1.1]"
          >
            Strafe on your desktop.
          </h2>
          <p className="mt-5 max-w-lg text-[17px] leading-relaxed text-pretty text-muted-foreground">
            One app for every instance: sign in wherever Strafe runs, switch
            accounts in a click, and get calls and mentions with the window
            closed. Updates install themselves.
          </p>
          {release && (
            <p className="mt-4 text-sm text-muted-foreground">
              Version {release.version}
              {release.prerelease && " (pre-release)"}
            </p>
          )}
        </div>

        <div>
          <div className="grid gap-3 sm:grid-cols-2">
            {buttons.map((b) => {
              const mine = b.platform === platform;
              return (
                <a
                  key={b.label}
                  href={downloadUrl(release, b.kind)}
                  className={`inline-flex h-12 items-center justify-center gap-2 rounded-lg px-5 text-[15px] font-medium transition-colors ${
                    mine
                      ? "bg-primary text-primary-foreground hover:bg-primary-hover"
                      : "border border-input text-foreground hover:bg-muted"
                  }`}
                >
                  <Download className="size-4" aria-hidden />
                  {b.label}
                </a>
              );
            })}
          </div>
          <Link
            href="/download"
            className="mt-5 inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            Other formats and every release
            <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
}
