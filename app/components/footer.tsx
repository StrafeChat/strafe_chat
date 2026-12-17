import Link from "next/link";
import Image from "next/image";
import { Github } from "lucide-react";

const footerLinks = {
  Product: ["Features", "Download", "Changelog", "Strafe Space"],
  Resources: ["Documentation", "API Reference", "Community"],
  Legal: ["Privacy Policy", "Terms of Service", "Acceptable Use"],
};

const legalPaths: Record<string, string> = {
  "Privacy Policy": "/privacy",
  "Terms of Service": "/terms",
  "Acceptable Use": "/acceptable-use",
  Download: "/download",
  // The official Strafe space, on Strafe itself.
  "Strafe Space": "https://app.strafe.chat/invite/CATAHMjw",
  Features: "#features",
  // The developer docs are served by the web client on every instance, at /docs/.
  Documentation: "https://app.strafe.chat/docs/",
  "API Reference": "https://app.strafe.chat/docs/rest/",
  // The Strafe community space, on Strafe itself.
  Community: "https://app.strafe.chat/invite/ePOILtxn",
};

export function Footer() {
  return (
    <footer className="relative border-t border-border bg-card">
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <Image
                src="/favicon.ico"
                alt="Strafe Logo"
                width={32}
                height={32}
              />
              <span className="font-semibold text-foreground">Strafe</span>
            </Link>
            <p className="text-sm text-muted-foreground mb-4 text-pretty">
              FOSS and Free Speech done right.
            </p>
            <div className="flex gap-4">
              <Link
                href="https://app.strafe.chat/invite/CATAHMjw"
                className="text-muted-foreground hover:text-foreground transition-colors"
                aria-label="Strafe Space"
              >
                <Image
                  src="/favicon.ico"
                  alt=""
                  width={20}
                  height={20}
                  className="size-5"
                />
              </Link>
              <Link
                href="https://github.com/StrafeChat"
                className="text-muted-foreground hover:text-foreground transition-colors"
                aria-label="GitHub"
              >
                <Github className="size-5" />
              </Link>
              <Link
                href="https://x.com/strafechat"
                className="text-muted-foreground hover:text-foreground transition-colors"
                aria-label="X"
              >
                <svg
                  className="size-5"
                  xmlns="http://www.w3.org/2000/svg"
                  shapeRendering="geometricPrecision"
                  textRendering="geometricPrecision"
                  imageRendering="optimizeQuality"
                  fillRule="evenodd"
                  clipRule="evenodd"
                  viewBox="0 0 512 462.799"
                  fill="currentColor"
                >
                  <path
                    fillRule="nonzero"
                    d="M403.229 0h78.506L310.219 196.04 512 462.799H354.002L230.261 301.007 88.669 462.799h-78.56l183.455-209.683L0 0h161.999l111.856 147.88L403.229 0zm-27.556 415.805h43.505L138.363 44.527h-46.68l283.99 371.278z"
                  />
                </svg>
              </Link>
            </div>
          </div>

          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="font-medium text-foreground mb-4">{category}</h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link}>
                    <Link
                      href={legalPaths[link] || "#"}
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {link}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            {new Date().getFullYear()} Strafe. Open source under GNU Affero
            General Public License v3.0.
          </p>
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <span>
              Designed with{" "}
              <Image
                src="https://cdn.jsdelivr.net/gh/twitter/twemoji@14.0.2/assets/svg/1f95e.svg"
                alt="pancake"
                width={14}
                height={14}
                className="inline-block w-3.5 h-3.5"
              />{" "}
              and{" "}
              <Image
                src="https://cdn.jsdelivr.net/gh/twitter/twemoji@14.0.2/assets/svg/2764.svg"
                alt="heart"
                className="inline-block w-3.5 h-3.5"
                width={14}
                height={14}
              />{" "}
              by{" "}
              <Link
                href="https://pancake.wtf"
                className="underline hover:text-primary"
                rel="noopener noreferrer"
                target="_blank"
              >
                Pancake
              </Link>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
