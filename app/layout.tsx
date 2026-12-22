import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Outfit } from "next/font/google";
import { preconnect } from "react-dom";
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
  title: 'Strafe - FOSS and Free Speech done right',
  description: 'Strafe is free, open source chat for friends and communities. Private messages and calls are end-to-end encrypted, and you can host it yourself.',
  keywords: [
    'free speech',
    'open source',
    'FOSS',
    'chat platform',
    'messaging',
    'communication',
    'privacy',
    'discord alternative',
    'VOIP',
  ],
  authors: [{ name: 'Strafe' }],
  icons: { icon: '/favicon.ico' },
  manifest: '/manifest.webmanifest',
  openGraph: {
    type: 'website',
    url: 'https://strafe.chat/',
    title: 'Strafe - FOSS and Free Speech done right',
    description: 'Free, open source chat for friends and communities. Private messages and calls are end-to-end encrypted, and you can host it yourself.',
    images: [
      {
        url: '/strafebanner.jpg',
        width: 1200,
        height: 630,
        alt: 'Strafe - FOSS and Free Speech done right',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Strafe - FOSS and Free Speech done right',
    description: 'Free, open source chat for friends and communities. Private messages and calls are end-to-end encrypted, and you can host it yourself.',
    images: ['/strafebanner.jpg'],
  },
  robots: 'index, follow',
  metadataBase: new URL('https://strafe.chat/'),
  alternates: {
    canonical: '/',
  },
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
      </body>
    </html>
  );
}
