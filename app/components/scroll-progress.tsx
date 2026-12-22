"use client";

import { useEffect, useRef, type ReactNode } from "react";

type Mode = "start" | "enter" | "through";

/**
 * Publishes how far an element has scrolled as `--p` (0 to 1) for CSS to use, so scrolling
 * never re-renders React.
 *
 * - start: the page's first 420px of scrolling (for something visible on load)
 * - enter: from the element's top touching the bottom of the window to it being 60% of the way up
 * - through: from entering at the bottom to leaving at the top
 *
 * With reduced motion `--p` is never set, and every style falls back to its resting state.
 * Transform a child, not this element: its own box is what gets measured.
 */
export function ScrollProgress({
  children,
  className,
  mode = "enter",
}: {
  children: ReactNode;
  className?: string;
  mode?: Mode;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    const measure = () => {
      frame = 0;
      const vh = window.innerHeight;
      const r = el.getBoundingClientRect();
      const raw =
        mode === "start"
          ? window.scrollY / 420
          : mode === "enter"
            ? (vh - r.top) / (vh * 0.6)
            : (vh - r.top) / (vh + r.height);
      el.style.setProperty("--p", Math.min(1, Math.max(0, raw)).toFixed(4));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    const listen = (on: boolean) => {
      const fn = on ? "addEventListener" : "removeEventListener";
      window[fn]("scroll", schedule);
      window[fn]("resize", schedule);
    };
    measure();
    // Only elements near the window do any work while scrolling.
    const observer = new IntersectionObserver(
      ([entry]) => {
        listen(entry.isIntersecting);
        schedule();
      },
      { rootMargin: "100px" },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      listen(false);
      cancelAnimationFrame(frame);
    };
  }, [mode]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
