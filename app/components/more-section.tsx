import {
  Compass,
  Gavel,
  Globe,
  Languages,
  MonitorSmartphone,
  ShieldOff,
} from "lucide-react";
import { Reveal } from "@/app/components/reveal";

const items = [
  {
    icon: Compass,
    title: "Discover",
    body: "Browse public spaces, bots and themes, including ones from other instances. You can join a listed space without an invite.",
  },
  {
    icon: Globe,
    title: "Federated",
    body: "Every instance has its own domain, and your handle is name@domain. You can join a space on another instance without making a second account.",
  },
  {
    icon: ShieldOff,
    title: "No ads, no trackers",
    body: "The app has no analytics scripts and sends no telemetry. We store the data it needs to work and stop there.",
  },
  {
    icon: Gavel,
    title: "Moderation",
    body: "Automod catches what you tell it to. Verification levels slow down brand new accounts, and you can set permissions room by room.",
  },
  {
    icon: MonitorSmartphone,
    title: "Desktop, browser and phone",
    body: "Install the desktop app on Windows, macOS or Linux, or use the full client in your browser. The Android and iOS apps are in preview.",
  },
  {
    icon: Languages,
    title: "Six languages",
    body: "English, Español, Français, Deutsch, Português and العربية. Arabic gets a right-to-left layout.",
  },
];

export function MoreSection() {
  return (
    <section aria-labelledby="more-heading" className="mx-auto max-w-6xl px-6 py-24 sm:py-32">
      <Reveal>
        <h2
          id="more-heading"
          className="max-w-2xl font-display text-3xl font-semibold tracking-[-0.02em] text-balance sm:text-[44px] sm:leading-[1.1]"
        >
          Also in Strafe
        </h2>
      </Reveal>
      <div className="mt-14 grid gap-x-12 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {items.map(({ icon: Icon, title, body }, i) => (
          <Reveal key={title} delay={(i % 3) * 60}>
            <div className="border-t border-border pt-6">
              <Icon className="size-5 text-primary" aria-hidden strokeWidth={1.75} />
              <h3 className="mt-4 text-base font-semibold">{title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">{body}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
