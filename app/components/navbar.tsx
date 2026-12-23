"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { WEB_APP_URL } from "@/app/lib/desktop-release";

const links: { label: string; href: string; external?: boolean }[] = [
  { label: "Features", href: "/#features" },
  { label: "Developers", href: "/#developers" },
  { label: "Self-hosting", href: "/#self-host" },
  { label: "Compare", href: "/compare/" },
  { label: "Download", href: "/download" },
  { label: "Blog", href: "/blog/" },
  { label: "Docs", href: "https://strafe.chat/docs/", external: true },
  { label: "GitHub", href: "https://github.com/StrafeChat", external: true },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-200 ${
        scrolled || open
          ? "border-border bg-background/90 backdrop-blur-md"
          : "border-transparent bg-transparent"
      }`}
    >
      <nav
        aria-label="Primary"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6"
      >
        <Link href="/" className="flex items-center gap-2.5" aria-label="Strafe home">
          <Image src="/favicon.ico" alt="" width={28} height={28} />
          <span className="font-display text-lg font-semibold tracking-tight">
            Strafe
          </span>
        </Link>

        <ul className="hidden items-center gap-7 lg:flex">
          {links.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                target={link.external ? "_blank" : undefined}
                rel={link.external ? "noreferrer" : undefined}
                className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden lg:block">
          <a
            href={WEB_APP_URL}
            className="inline-flex h-9 items-center rounded-lg bg-foreground px-4 text-sm font-medium text-background transition-colors hover:bg-foreground/85"
          >
            Open Strafe
          </a>
        </div>

        <button
          type="button"
          className="-mr-2 p-2 text-foreground lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-border px-6 pt-2 pb-6 lg:hidden">
          <ul className="flex flex-col">
            {links.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  target={link.external ? "_blank" : undefined}
                  rel={link.external ? "noreferrer" : undefined}
                  onClick={() => setOpen(false)}
                  className="block py-3 text-base text-muted-foreground hover:text-foreground"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={WEB_APP_URL}
            className="mt-3 flex h-11 items-center justify-center rounded-lg bg-foreground text-sm font-medium text-background"
          >
            Open Strafe
          </a>
        </div>
      )}
    </header>
  );
}
