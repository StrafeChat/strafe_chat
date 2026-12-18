"use client";

import { useEffect, useState, useSyncExternalStore } from "react";

export const DESKTOP_REPO = "StrafeChat/desktop";
export const RELEASES_URL = `https://github.com/${DESKTOP_REPO}/releases`;
export const WEB_APP_URL = "https://strafe.chat/app";

export type Platform = "windows" | "mac" | "linux";

export interface DownloadKind {
  label: string;
  hint: string;
  match: RegExp;
}

export interface PlatformInfo {
  name: string;
  note?: string;
  downloads: DownloadKind[];
}

export const PLATFORMS: Record<Platform, PlatformInfo> = {
  windows: {
    name: "Windows",
    downloads: [
      { label: "Installer", hint: "Windows 10 or newer, 64-bit (.exe)", match: /_x64-setup\.exe$/i },
      { label: "MSI package", hint: "for scripted and managed installs (.msi)", match: /_x64_en-US\.msi$/i },
    ],
  },
  mac: {
    name: "macOS",
    note: "First launch: open Strafe, then click Open Anyway in System Settings → Privacy & Security. It is not notarized by Apple yet.",
    downloads: [
      { label: "Apple Silicon", hint: "M1 and newer (.dmg)", match: /_aarch64\.dmg$/i },
      { label: "Intel", hint: "Intel Macs (.dmg)", match: /_x64\.dmg$/i },
    ],
  },
  linux: {
    name: "Linux",
    note: "Voice, video and screen sharing, end-to-end encrypted",
    downloads: [
      { label: "AppImage", hint: "any 64-bit distribution, nothing to install (.AppImage)", match: /\.AppImage$/i },
      { label: "Debian / Ubuntu", hint: "Debian, Ubuntu, Mint and relatives (.deb)", match: /\.deb$/i },
      { label: "Fedora / openSUSE", hint: "Fedora, openSUSE, RHEL and relatives (.rpm)", match: /\.rpm$/i },
    ],
  },
};

export const PLATFORM_ORDER: Platform[] = ["windows", "mac", "linux"];

export interface ReleaseAsset {
  name: string;
  url: string;
  size: number;
}

export interface DesktopRelease {
  version: string;
  url: string;
  publishedAt: string;
  prerelease: boolean;
  assets: ReleaseAsset[];
}

type GitHubRelease = {
  tag_name: string;
  html_url: string;
  draft: boolean;
  prerelease: boolean;
  published_at: string;
  assets: { name: string; browser_download_url: string; size: number }[];
};

export function detectPlatform(): Platform | null {
  if (typeof navigator === "undefined") return null;
  const ua = navigator.userAgent;
  if (/Android|iPhone|iPad|iPod/i.test(ua)) return null;
  if (/Windows/i.test(ua)) return "windows";
  if (/Macintosh|Mac OS X/i.test(ua)) return "mac";
  if (/Linux|X11|CrOS/i.test(ua)) return "linux";
  return null;
}

const subscribeToNothing = () => () => {};

export function usePlatform(): Platform | null {
  return useSyncExternalStore(subscribeToNothing, detectPlatform, () => null);
}

export function assetFor(release: DesktopRelease | null, kind: DownloadKind): ReleaseAsset | undefined {
  return release?.assets.find((a) => kind.match.test(a.name));
}

export function downloadUrl(release: DesktopRelease | null, kind: DownloadKind): string {
  return assetFor(release, kind)?.url ?? RELEASES_URL;
}

export function formatSize(bytes: number): string {
  const mb = bytes / (1024 * 1024);
  if (mb >= 1) return `${mb.toFixed(mb >= 100 ? 0 : 1)} MB`;
  return `${Math.round(bytes / 1024)} KB`;
}

export function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" });
}

const CACHE_KEY = "desktopRelease";

function readCache(): DesktopRelease | null {
  try {
    const cached = sessionStorage.getItem(CACHE_KEY);
    return cached ? (JSON.parse(cached) as DesktopRelease) : null;
  } catch {
    return null;
  }
}

function writeCache(rel: DesktopRelease): void {
  try {
    sessionStorage.setItem(CACHE_KEY, JSON.stringify(rel));
  } catch {
  }
}

let sharedFetch: Promise<DesktopRelease> | null = null;

function fetchLatest(): Promise<DesktopRelease> {
  if (!sharedFetch) {
    sharedFetch = doFetchLatest().catch((err) => {
      sharedFetch = null;
      throw err;
    });
  }
  return sharedFetch;
}

async function doFetchLatest(): Promise<DesktopRelease> {
  const headers = { Accept: "application/vnd.github+json" };
  let list: GitHubRelease[];
  const stable = await fetch(`https://api.github.com/repos/${DESKTOP_REPO}/releases/latest`, { headers });
  if (stable.ok) {
    list = [(await stable.json()) as GitHubRelease];
  } else {
    const fallback = await fetch(`https://api.github.com/repos/${DESKTOP_REPO}/releases?per_page=1`, { headers });
    if (!fallback.ok) throw new Error(String(fallback.status));
    list = (await fallback.json()) as GitHubRelease[];
  }
  const candidates = list.filter((r) => !r.draft && r.assets.length > 0);
  const pick = candidates.find((r) => !r.prerelease) ?? candidates[0];
  if (!pick) throw new Error("no release");
  const rel: DesktopRelease = {
    version: pick.tag_name.replace(/^v/, ""),
    url: pick.html_url,
    publishedAt: pick.published_at,
    prerelease: pick.prerelease,
    assets: pick.assets
      .filter((a) => !a.name.endsWith(".sig") && !a.name.endsWith(".json"))
      .map((a) => ({ name: a.name, url: a.browser_download_url, size: a.size })),
  };
  writeCache(rel);
  return rel;
}

export function useDesktopRelease(enabled = true): {
  release: DesktopRelease | null;
  failed: boolean;
} {
  const [release, setRelease] = useState<DesktopRelease | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (!enabled) return;
    let cancelled = false;
    const cached = readCache();
    (cached ? Promise.resolve(cached) : fetchLatest())
      .then((rel) => {
        if (!cancelled) setRelease(rel);
      })
      .catch(() => {
        if (!cancelled) setFailed(true);
      });
    return () => {
      cancelled = true;
    };
  }, [enabled]);

  return { release, failed };
}
