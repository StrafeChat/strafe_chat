"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";

const steps = [
  { cmd: "git clone https://github.com/StrafeChat/deploy", note: null },
  { cmd: "cd deploy && ./setup.sh", note: "asks a few questions, generates the secrets, writes .env" },
  { cmd: "docker compose up -d --build", note: "web, API, gateway, storage and voice, behind Caddy" },
];
const TOTAL = steps.reduce((n, s) => n + s.cmd.length, 0);
const TICK_MS = 28;

/** The three setup commands, typed out the first time they scroll into view. The text is always
 * in the page (untyped characters are only invisible), so nothing shifts and it stays readable
 * to search engines and screen readers. */
export function Terminal() {
  const ref = useRef<HTMLDivElement>(null);
  const [typed, setTyped] = useState(TOTAL);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer: ReturnType<typeof setInterval> | undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        let n = 0;
        setTyped(0);
        timer = setInterval(() => {
          n += 1;
          setTyped(n);
          if (n >= TOTAL) clearInterval(timer);
        }, TICK_MS);
      },
      { threshold: 0.4 },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      clearInterval(timer);
    };
  }, []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(steps.map((s) => s.cmd).join("\n"));
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // Clipboard refused: the commands are still there to select.
    }
  }

  const starts = steps.map((_, i) => steps.slice(0, i).reduce((n, s) => n + s.cmd.length, 0));

  return (
    <div
      ref={ref}
      className="overflow-hidden rounded-xl border border-border bg-background font-mono text-[13px] leading-relaxed shadow-[0_20px_60px_-20px_rgba(0,0,0,0.6)]"
    >
      <div className="flex items-center gap-2 border-b border-border py-1.5 pr-2 pl-4 text-xs text-muted-foreground">
        <span className="size-2.5 rounded-full bg-input" />
        <span className="size-2.5 rounded-full bg-input" />
        <span className="size-2.5 rounded-full bg-input" />
        <span className="ml-2">~/</span>
        <button
          type="button"
          onClick={() => void copy()}
          className="ml-auto inline-flex h-8 items-center gap-1.5 rounded-md px-2.5 font-sans font-medium transition-colors hover:bg-muted hover:text-foreground"
        >
          {copied ? <Check className="size-3.5 text-primary" aria-hidden /> : <Copy className="size-3.5" aria-hidden />}
          <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
        </button>
      </div>
      <pre className="overflow-x-auto p-5 sm:p-6">
        <code>
          {steps.map((s, i) => {
            const shown = Math.min(s.cmd.length, Math.max(0, typed - starts[i]));
            const typing = typed < TOTAL && typed >= starts[i] && shown < s.cmd.length;
            return (
              <span key={s.cmd} className="block">
                {s.note && <span className="mt-4 block text-muted-foreground/70"># {s.note}</span>}
                <span className="text-primary">$ </span>
                <span className="text-foreground">{s.cmd.slice(0, shown)}</span>
                {typing && (
                  <span aria-hidden className="relative">
                    <span className="absolute inset-y-0 left-0 w-[1ch] bg-primary" />
                  </span>
                )}
                <span className="opacity-0">{s.cmd.slice(shown)}</span>
              </span>
            );
          })}
        </code>
      </pre>
    </div>
  );
}
