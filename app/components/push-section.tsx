import { Reveal } from "@/app/components/reveal";

const path = [
  {
    where: "Your instance",
    what: "Encrypts the notification to your phone before it leaves the server.",
  },
  {
    where: "ntfy, NextPush or any UnifiedPush server",
    what: "Passes along bytes it can't read. Run your own if you like.",
  },
  {
    where: "Your phone",
    what: "Decrypts it and shows the notification. Nothing in between knew what it said.",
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
            Notifications, without Google.
          </h2>
          <p className="mt-5 max-w-lg text-[17px] leading-relaxed text-pretty text-muted-foreground">
            Most chat apps on Android stop notifying you the moment Google Play
            Services goes away. Strafe uses standard, encrypted Web Push, so on
            a de-Googled phone it delivers through UnifiedPush instead.
          </p>
          <dl className="mt-8 grid max-w-lg gap-6 sm:grid-cols-2 border-t border-border pt-6 text-[15px]">
            <div>
              <dt className="font-semibold">Unreadable on the way</dt>
              <dd className="mt-1 leading-relaxed text-muted-foreground">
                Whatever carries it, Google and Apple included, sees only ciphertext.
              </dd>
            </div>
            <div>
              <dt className="font-semibold">No accounts to set up</dt>
              <dd className="mt-1 leading-relaxed text-muted-foreground">
                A self-hosted instance sends push with no Google or Apple developer account.
              </dd>
            </div>
          </dl>
        </Reveal>

        <Reveal delay={80}>
          <div className="rounded-2xl bg-tint-ocean px-6 py-8 sm:px-10 sm:py-10">
            <ol>
              {path.map((step, i) => (
                <li key={step.where} className="relative flex gap-5 pb-8 last:pb-0">
                  {i < path.length - 1 && (
                    <span aria-hidden className="absolute top-9 bottom-1 left-[15px] w-px bg-white/15" />
                  )}
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-full border border-white/15 bg-background font-mono text-[13px] text-primary">
                    {i + 1}
                  </span>
                  <div className="pt-1">
                    <p className="font-semibold">{step.where}</p>
                    <p className="mt-1 text-[15px] leading-relaxed text-muted-foreground">{step.what}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="mt-8 border-t border-white/10 pt-6 text-[14px] leading-relaxed text-muted-foreground">
              Using Google or Apple&rsquo;s push instead? The app&rsquo;s push gateway
              relays it to them without being able to read anything either.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
