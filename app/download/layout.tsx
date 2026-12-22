import type { ReactNode } from "react";
import { pageMetadata } from "@/app/lib/metadata";

// The page itself is a client component, which cannot export metadata.
export const metadata = pageMetadata({
  path: "/download/",
  title: "Download Strafe",
  tabTitle: "Download Strafe for Windows, macOS and Linux",
  description:
    "Get the Strafe desktop app for Windows, macOS or Linux. It signs in to any instance, keeps several accounts open and updates itself.",
});

export default function DownloadLayout({ children }: { children: ReactNode }) {
  return children;
}
