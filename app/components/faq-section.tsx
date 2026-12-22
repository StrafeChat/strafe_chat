import { Reveal } from "@/app/components/reveal";

const faqs = [
  {
    q: "Is Strafe really open source?",
    a: "Yes, all of it. The clients, the backend, the file storage and the deploy scripts are on GitHub under AGPL-3.0. You can read the code, change it and run it. If you run a modified version for other people, you have to share your changes.",
  },
  {
    q: "Can I run my own instance?",
    a: "Yes. Clone the deploy repository onto a machine with a domain pointed at it. ./setup.sh asks you a few questions and writes the .env file, then docker compose starts everything, including voice and video.",
  },
  {
    q: "What is encrypted, exactly?",
    a: "Every voice and video call is end-to-end encrypted. Private messages between people are too, by default. Messages with a bot are not, because the bot has to read them. Rooms in a space start unencrypted, and you can turn it on for each room. When something is encrypted, the instance you use can't read it.",
  },
  {
    q: "How does federation work?",
    a: "It works a bit like email. Each instance has its own domain and its own operator, and instances send messages to each other. Your handle is name@domain, and you can join a space on another instance from the account you already have.",
  },
  {
    q: "Can bots use it?",
    a: "Yes. Create an application under Settings, then Developers, and add a bot to it. It uses the same gateway and REST API as the client. Bots always have a BOT tag, and they can't read end-to-end encrypted rooms.",
  },
  {
    q: "Which platforms does it run on?",
    a: "Windows, Linux, and macOS on both Apple Silicon and Intel. The web app is at strafe.chat/app. Android and iOS have preview builds. They all use the same encryption.",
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
