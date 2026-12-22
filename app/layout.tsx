import { OverlayScrollbars } from "@/app/components/overlay-scrollbars";
import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Outfit } from "next/font/google";
import { preconnect } from "react-dom";
import { SITE_NAME, pageMetadata } from "@/app/lib/metadata";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  ...pageMetadata({
    path: "/",
    title: "Group chat you can host yourself",
    tabTitle: "Strafe - Open source group chat you can host yourself",
    description:
      "Free, open source chat with text rooms, voice and video. Private messages and calls are end-to-end encrypted. No ads or trackers.",
  }),
  applicationName: SITE_NAME,
  keywords: [
    "open source chat",
    "self-hosted chat",
    "group chat",
    "encrypted chat",
    "voice and video chat",
    "federated chat",
    "discord alternative",
    "AGPL",
  ],
  authors: [{ name: "Strafe" }],
  icons: { icon: "/favicon.ico" },
  manifest: "/manifest.webmanifest",
  robots: "index, follow",
  metadataBase: new URL("https://strafe.chat/"),
};

export const viewport: Viewport = {
  themeColor: "#121316",
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Strafe",
  url: "https://strafe.chat",
  logo: "https://strafe.chat/favicon.ico",
  description:
    "Strafe is an open source chat platform under AGPL-3.0. Anyone can host an instance, and instances talk to each other.",
  sameAs: [
    "https://github.com/StrafeChat",
    "https://x.com/strafechat",
    "https://reddit.com/r/strafechat",
  ],
};

const softwareJsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Strafe",
  applicationCategory: "CommunicationApplication",
  operatingSystem: "Web, Windows, macOS, Linux, Android, iOS",
  url: "https://strafe.chat",
  description:
    "Spaces with rooms and roles, private messages, voice and video. Private messages and calls are end-to-end encrypted, and you can host it yourself.",
  license: "https://www.gnu.org/licenses/agpl-3.0",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
  author: { "@type": "Organization", name: "Strafe" },
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  preconnect("https://strafe.chat");
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${outfit.variable}`}
    >
      <body className="bg-background font-sans text-foreground antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([organizationJsonLd, softwareJsonLd]),
          }}
        />
        {children}
        <OverlayScrollbars />
      </body>
    </html>
  );
}
