"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { useState } from "react";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const scrollToSection = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id?: string,
  ) => {
    e.preventDefault();
    const element = id ? document.getElementById(id) : null;
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsOpen(false);
  };

  const links: { label: string; href: string; id?: string }[] = [
    { label: "Features", href: "#features", id: "features" },
    { label: "Open Source", href: "#open-source", id: "open-source" },
    { label: "Docs", href: "https://strafe.chat/docs/" },
  ];

  return (
    <header className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[90%] md:w-auto">
      <nav aria-label="Primary" className="w-full md:w-auto">
        <div className="bg-card border border-border shadow-xl shadow-black/30 flex justify-between items-center px-4 py-2 rounded-3xl [corner-shape:squircle_squircle_squircle_squircle] min-w-80 md:min-w-112.5">
        <Link href="/" aria-label="Strafe" className="flex items-center gap-2">
          <Image src="/favicon.ico" alt="" width={24} height={24} />
          <span className="text-sm font-semibold text-foreground hidden sm:block">
            Strafe
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-6">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={link.id ? (e) => scrollToSection(e, link.id) : undefined}
              target={link.id ? undefined : "_blank"}
              rel={link.id ? undefined : "noreferrer"}
              className="text-xs text-muted-foreground hover:text-foreground transition-colors"
            >
              {link.label}
            </a>
          ))}
          <Link
            href="/download"
            className="bg-primary text-primary-foreground font-medium hover:bg-primary-hover transition-all rounded-full [corner-shape:squircle_squircle_squircle_squircle] px-4 py-1.5 text-xs"
          >
            Download
          </Link>
        </div>

        <button
          type="button"
          className="md:hidden -mr-2 p-2.5 text-foreground"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Close menu" : "Open menu"}
        >
          {isOpen ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {isOpen && (
        <div className="md:hidden mt-2 px-6 py-4 bg-card border border-border shadow-xl shadow-black/30 rounded-3xl">
          <div className="flex flex-col gap-4">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={
                  link.id ? (e) => scrollToSection(e, link.id) : undefined
                }
                target={link.id ? undefined : "_blank"}
                rel={link.id ? undefined : "noreferrer"}
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                {link.label}
              </a>
            ))}
            <hr className="border-border" />
            <Link
              href="/download"
              className="px-4 py-2 bg-primary text-primary-foreground text-sm font-medium text-center hover:bg-primary-hover transition-colors rounded-full [corner-shape:squircle_squircle_squircle_squircle]"
            >
              Download
            </Link>
          </div>
        </div>
      )}
        </nav>
      </header>
  );
}
