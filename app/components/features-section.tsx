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
    title: "A home for your community",
    body: "A space holds everything: text rooms grouped into sections, voice rooms you can drop into, forums for longer threads and announcement rooms other spaces can follow.",
    points: [
      "Roles with fine-grained permissions, per room if you need them",
      "Threads, pins, reactions, custom emoji and replies",
      "Moderation tools with an audit log of every action",
    ],
    image: "/screens/phone-rooms.webp",
    alt: "The room list of a space called Pixel Forge, with Info, Community and Voice sections and three people in the Lounge voice room.",
    tint: "bg-tint-sage",
  },
  {
    title: "Private messages stay private",
    body: "Private messages and group chats are end-to-end encrypted by default, with a real ratchet per conversation. The server relays them, but it can't read them, and neither can we.",
    points: [
      "Voice and video calls are encrypted too, everywhere, always",
      "A recovery code brings your history to a new device",
      "Space rooms can turn encryption on, one room at a time",
    ],
    image: "/screens/phone-pm.webp",
    alt: "A private message conversation with Leo, headed by a note that messages are end-to-end encrypted and nobody outside the conversation can read them.",
    tint: "bg-tint-ocean",
  },
  {
    title: "Make it look like yours",
    body: "Pick a theme, build your own from any colours, or share one with everyone on Discover. Text size, corner style, density and motion are all yours to set.",
    points: [
      "Light, dark and in-between, with your own CSS if you want it",
      "Reduced motion and text scaling for accessibility",
      "Keybinds, notification rules and emoji style per device",
    ],
    image: "/screens/phone-themes.webp",
    alt: "Appearance settings with theme cards for Strafe Dark, Strafe Light, Midnight, Ocean and Dusk, plus text size and corner options.",
    tint: "bg-tint-dusk",
  },
];

export function FeaturesSection() {
  return (
    <section id="features" aria-label="Features" className="scroll-mt-16 bg-card">
      <div className="mx-auto max-w-6xl space-y-24 px-6 py-24 sm:space-y-32 sm:py-32">
        {features.map((f, i) => (
          <div
            key={f.title}
            className="grid items-center gap-10 md:grid-cols-2 md:gap-16"
          >
            <Reveal className={i % 2 === 1 ? "md:order-2" : undefined}>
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

            <Reveal delay={80}>
              <div className={`flex justify-center overflow-hidden rounded-2xl ${f.tint} px-8 pt-10 sm:px-12 sm:pt-14`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={f.image}
                  alt={f.alt}
                  width={720}
                  height={1496}
                  loading="lazy"
                  className="-mb-[38%] block w-full max-w-[300px] rounded-t-[26px] border-x border-t border-white/10 shadow-[0_20px_60px_-10px_rgba(0,0,0,0.6)]"
                />
              </div>
            </Reveal>
          </div>
        ))}
      </div>
    </section>
  );
}
