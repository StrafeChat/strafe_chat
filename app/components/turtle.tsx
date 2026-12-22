"use client";

import Image from "next/image";
import { useState } from "react";
import { ScrollProgress } from "@/app/components/scroll-progress";

const lines = [
  "Oh. Hello.",
  "Bit to the left. Perfect.",
  "I walked here, you know.",
  "You could be in the space by now.",
];

/** The mascot walks in from the right as the section scrolls into view, and can be petted. */
export function Turtle() {
  const [pets, setPets] = useState(0);
  return (
    <ScrollProgress className="relative">
      <div className="turtle-walk">
        <button
          type="button"
          onClick={() => setPets((n) => n + 1)}
          aria-label="Pet the turtle"
          className="block cursor-pointer rounded-2xl"
        >
          <Image
            key={pets}
            src="/turtle.png"
            alt=""
            width={104}
            height={104}
            className={`size-[104px] ${pets ? "turtle-hop" : ""}`}
          />
        </button>
      </div>
      <p aria-live="polite" className="mt-2 h-6 text-sm text-foreground/80">
        {pets > 0 && lines[(pets - 1) % lines.length]}
      </p>
    </ScrollProgress>
  );
}
