import { Reveal } from "@/app/components/reveal";

const faqs = [
  {
    q: "Is Strafe really open source?",
    a: "All of it: the clients, the backend, the object store and the tooling are public under AGPL-3.0. Anyone can read, run and improve the code, and anyone who runs a modified version for others has to share their changes.",
  },
  {
    q: "Can I run my own instance?",
    a: "Yes. The deploy repository takes one host, one domain and one .env file. ./setup.sh walks you through configuration, and docker compose starts everything, encrypted voice and video included.",
  },
  {
    q: "What is encrypted, exactly?",
    a: "Private messages are end-to-end encrypted by default and every voice and video call is. Space rooms can turn encryption on per room. Keys stay with you, so the instance you talk through cannot read E2EE messages.",
  },
  {
    q: "How does federation work?",
    a: "Every instance is independent, with its own domain, and they talk to each other. Your handle is name@domain, and you can join a space hosted on another instance from your own account.",
  },
  {
    q: "Can bots use it?",
    a: "Yes. Create an application under Settings, then Developers, add a bot, and drive it through the gateway and REST API the same way the client does. Bots always wear a BOT tag and cannot read end-to-end encrypted rooms.",
  },
  {
    q: "Which platforms does it run on?",
    a: "The web app at strafe.chat/app, desktop apps for Windows, macOS (Apple Silicon and Intel) and Linux, and preview builds for Android and iOS, with the same core and encryption everywhere.",
  },
];

export function FaqSection() {
  return (
    <section aria-labelledby="faq-heading" id="faq" className="scroll-mt-16 border-t border-border py-24 sm:py-32">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
        <Reveal>
          <h2 id="faq-heading" className="font-display text-3xl font-semibold tracking-[-0.02em] sm:text-[44px] sm:leading-[1.1]">
            Common questions
          </h2>
        </Reveal>
        <div className="border-t border-border">
          {faqs.map((f, i) => (
            <Reveal key={f.q} delay={i * 40}>
              <details
                className="faq-item border-b border-border"
                open={i === 0}
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-base font-medium text-foreground [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    className="faq-chevron size-4 shrink-0 text-muted-foreground transition-transform duration-200"
                  >
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </summary>
                <p className="pb-6 pr-8 text-[15px] leading-relaxed text-muted-foreground">
                  {f.a}
                </p>
              </details>
            </Reveal>
          ))}
        </div>
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          }),
        }}
      />
    </section>
  );
}
