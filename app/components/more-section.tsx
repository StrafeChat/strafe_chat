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
    body: "Browse public spaces, bots and themes, including ones listed on other instances, and join without hunting for an invite.",
  },
  {
    icon: Globe,
    title: "Federated",
    body: "Every instance has its own domain. Your handle is name@domain, and you can join a space on another instance without a second account.",
  },
  {
    icon: ShieldOff,
    title: "No ads, no trackers",
    body: "There is nothing to sell. No analytics scripts, no telemetry, and only the data the app needs to work.",
  },
  {
    icon: Gavel,
    title: "Moderation built in",
    body: "Roles and per-room permissions, an audit log of every moderator action, automod, and verification levels for new members.",
  },
  {
    icon: MonitorSmartphone,
    title: "On every device",
    body: "Desktop apps for Windows, macOS and Linux, apps for Android and iOS, and the full client in any browser.",
  },
  {
    icon: Languages,
    title: "In your language",
    body: "English, Español, Français, Deutsch, Português and العربية, with right-to-left layouts done properly.",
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
          Everything you&rsquo;d expect, without the catch.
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
