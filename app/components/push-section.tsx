import type { CSSProperties } from "react";
import { Reveal } from "@/app/components/reveal";
import { ScrollProgress } from "@/app/components/scroll-progress";

const path = [
  {
    where: "Your instance",
    what: "Encrypts the notification for your phone, then sends it.",
  },
  {
    where: "ntfy, NextPush or any UnifiedPush server",
    what: "Passes along bytes it can't read. You can run this part yourself too.",
  },
  {
    where: "Your phone",
    what: "Decrypts the notification and shows it.",
  },
];

export function PushSection() {
  return (
    <section aria-labelledby="push-heading" className="border-b border-border">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-24 sm:py-32 md:grid-cols-2 md:gap-16">
        <Reveal>
          <h2
            id="push-heading"
            className="font-display text-3xl font-semibold tracking-[-0.02em] text-balance sm:text-[44px] sm:leading-[1.1]"
          >
            Notifications without Google
          </h2>
          <p className="mt-5 max-w-lg text-[17px] leading-relaxed text-pretty text-muted-foreground">
            Android apps usually get their notifications through Google Play Services.
            Take that off your phone and they go quiet. Strafe sends encrypted Web Push,
            so on a de-Googled phone it uses UnifiedPush instead.
          </p>
          <dl className="mt-8 grid max-w-lg gap-6 sm:grid-cols-2 border-t border-border pt-6 text-[15px]">
            <div>
              <dt className="font-semibold">Google and Apple can&apos;t read it</dt>
              <dd className="mt-1 leading-relaxed text-muted-foreground">
                If one of them carries the notification, all they get is ciphertext.
              </dd>
            </div>
            <div>
              <dt className="font-semibold">No developer account</dt>
              <dd className="mt-1 leading-relaxed text-muted-foreground">
                Your own instance can send push without registering with Google or Apple.
              </dd>
            </div>
          </dl>
        </Reveal>

        <Reveal delay={80}>
          <div className="rounded-2xl bg-tint-ocean px-6 py-8 sm:px-10 sm:py-10">
            <ScrollProgress>
            <ol>
              {path.map((step, i) => (
                <li
                  key={step.where}
                  style={{ "--at": i / path.length } as CSSProperties}
                  className="relative flex gap-5 pb-10 last:pb-0"
                >
                  {i < path.length - 1 && (
                    <span aria-hidden className="absolute top-9 bottom-1 left-[15px] w-px bg-foreground/15">
                      <span className="push-line absolute inset-0 origin-top bg-primary" />
                    </span>
                  )}
                  <span className="relative flex size-8 shrink-0 items-center justify-center rounded-full border border-foreground/15 bg-background font-mono text-[13px] text-primary">
                    <span
                      aria-hidden
                      className="push-dot absolute -inset-px flex items-center justify-center rounded-full bg-primary text-primary-foreground"
                    >
                      {i + 1}
                    </span>
                    {i + 1}
                  </span>
                  <div className="pt-1">
                    <p className="font-semibold">{step.where}</p>
                    <p className="mt-1 text-[15px] leading-relaxed text-muted-foreground">{step.what}</p>
                  </div>
                </li>
              ))}
            </ol>
            </ScrollProgress>
            <p className="mt-8 border-t border-foreground/10 pt-6 text-[14px] leading-relaxed text-muted-foreground">
              If your phone does use Google or Apple&apos;s push, our gateway hands them
              the encrypted notification. The gateway can&apos;t read it either.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
