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
    <section aria-labelledby="faq-heading" id="faq" className="relative scroll-mt-28 px-6 py-20">
      <div className="mx-auto max-w-3xl">
        <Reveal>
          <p className="font-mono text-xs font-medium tracking-widest text-primary uppercase">
            Questions
          </p>
          <h2 id="faq-heading" className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Common questions
          </h2>
        </Reveal>
        <div className="mt-8">
          {faqs.map((f, i) => (
            <Reveal key={f.q} delay={i * 40}>
              <details
                className="faq-item border-b border-border"
                open={i === 0}
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-[15px] font-medium text-foreground [&::-webkit-details-marker]:hidden">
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
                <p className="pb-5 pr-8 text-sm leading-relaxed text-muted-foreground">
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
