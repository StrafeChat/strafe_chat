"use client";

import { useEffect, useRef, useState } from "react";
import { Reveal } from "@/app/components/reveal";

type Feature = {
  title: string;
  body: string;
  points: string[];
  image: string;
  alt: string;
  tint: string;
};

// Every image is a capture of the real mobile app, not a mockup.
const features: Feature[] = [
  {
    title: "Make a space for your group",
    body: "Text rooms go in sections, so a busy space stays findable. Add voice rooms people can drop into, forums for longer discussions, and announcement rooms that other spaces can follow.",
    points: [
      "Roles and permissions, with overrides for a single room",
      "Threads, pins, replies, reactions and custom emoji",
      "An audit log of what every moderator did",
    ],
    image: "/screens/phone-rooms.webp",
    alt: "The room list of a space called Pixel Forge, with Info, Community and Voice sections and three people in the Lounge voice room.",
    tint: "bg-tint-sage",
  },
  {
    title: "We can't read your private messages",
    body: "Private messages and group chats between people are end-to-end encrypted by default. The keys live on your devices and keep changing as you talk. Our server passes the messages along and has no way to open them.",
    points: [
      "Voice and video calls are encrypted too, and nobody can switch that off",
      "A recovery code restores your history on a new device. Keep it safe, because we don't have a copy",
      "Rooms in a space start unencrypted. You can turn encryption on per room, but bots can't read the ones you do",
    ],
    image: "/screens/phone-pm.webp",
    alt: "A private message conversation with Leo, headed by a note that messages are end-to-end encrypted and nobody outside the conversation can read them.",
    tint: "bg-tint-ocean",
  },
  {
    title: "Change how it looks",
    body: "Pick a built-in theme or make one from your own colours. If it turns out well, share it on Discover. You can also set the corner style and how tightly messages are packed.",
    points: [
      "Your own CSS, for when colours aren't enough",
      "Reduced motion and adjustable text size",
      "Keybinds, notification rules and emoji style, set per device",
    ],
    image: "/screens/phone-themes.webp",
    alt: "Appearance settings with theme cards for Strafe Dark, Strafe Light, Midnight, Ocean and Dusk, plus text size and corner options.",
    tint: "bg-tint-dusk",
  },
];

const phone =
  "block w-full max-w-[300px] border-foreground/10 shadow-[0_20px_60px_-10px_rgba(0,0,0,0.6)]";

/** On wide screens the phone stays pinned while the text scrolls past, and changes screen with
 * it. On phones each feature simply has its own picture underneath. */
export function FeaturesSection() {
  const stepsRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const steps = Array.from(stepsRef.current?.children ?? []);
    // A thin band across the middle of the window: whichever step crosses it is the one being read.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(steps.indexOf(e.target));
      },
      { rootMargin: "-50% 0px -49% 0px" },
    );
    steps.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="features" aria-label="Features" className="scroll-mt-16 bg-card">
      <div className="mx-auto max-w-6xl px-6 py-24 md:grid md:grid-cols-2 md:gap-16 md:py-0">
        <div ref={stepsRef} className="space-y-24 md:space-y-0">
          {features.map((f) => (
            <div key={f.title} className="flex flex-col justify-center md:min-h-[90vh]">
              <Reveal>
                <h2 className="font-display text-3xl font-semibold tracking-[-0.02em] text-balance sm:text-[44px] sm:leading-[1.1]">
                  {f.title}
                </h2>
                <p className="mt-5 max-w-lg text-[17px] leading-relaxed text-pretty text-muted-foreground">
                  {f.body}
                </p>
                <ul className="mt-7 max-w-lg space-y-3 border-t border-border pt-6">
                  {f.points.map((p) => (
                    <li key={p} className="flex gap-3 text-[15px] leading-snug text-foreground/90">
                      <span aria-hidden className="mt-[7px] size-1.5 shrink-0 rounded-full bg-primary" />
                      {p}
                    </li>
                  ))}
                </ul>
              </Reveal>
              <div className={`mt-10 flex justify-center overflow-hidden rounded-2xl ${f.tint} px-8 pt-10 md:hidden`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={f.image}
                  alt={f.alt}
                  width={720}
                  height={1496}
                  loading="lazy"
                  className={`${phone} -mb-[38%] rounded-t-[26px] border-x border-t`}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="hidden md:block">
          <div className="sticky top-16 flex h-[calc(100vh-4rem)] items-center">
            <div className="relative h-[min(660px,82vh)] w-full overflow-hidden rounded-2xl">
              {features.map((f, i) => (
                <div
                  key={f.title}
                  aria-hidden={i !== active || undefined}
                  className={`absolute inset-0 flex justify-center px-10 pt-14 transition-opacity duration-500 motion-reduce:transition-none ${f.tint} ${
                    i === active ? "opacity-100" : "opacity-0"
                  }`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={f.image}
                    alt={f.alt}
                    width={720}
                    height={1496}
                    loading="lazy"
                    className={`${phone} h-auto self-start rounded-[26px] border transition-transform duration-700 ease-out motion-reduce:transition-none ${
                      i === active ? "" : i > active ? "translate-y-24" : "-translate-y-24"
                    }`}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
