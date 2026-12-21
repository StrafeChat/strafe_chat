import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/app/components/reveal";

const steps = [
  { cmd: "git clone https://github.com/StrafeChat/deploy", note: null },
  { cmd: "cd deploy && ./setup.sh", note: "asks a few questions, generates every secret, writes .env" },
  { cmd: "docker compose up -d --build", note: "web, API, gateway, storage and voice, behind Caddy" },
];

export function SelfHostSection() {
  return (
    <section id="self-host" aria-labelledby="self-host-heading" className="scroll-mt-16 border-y border-border bg-card">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-24 sm:py-32 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
        <Reveal>
          <h2
            id="self-host-heading"
            className="font-display text-3xl font-semibold tracking-[-0.02em] text-balance sm:text-[44px] sm:leading-[1.1]"
          >
            Everything on this page can be yours.
          </h2>
          <p className="mt-5 max-w-lg text-[17px] leading-relaxed text-pretty text-muted-foreground">
            Voice and video, activity, bots, OAuth2, push: none of it is held
            back for strafe.chat. Your own instance takes one machine, one
            domain and three commands, and it talks to every other instance, or
            to none.
          </p>
          <dl className="mt-8 grid max-w-lg gap-6 sm:grid-cols-2 border-t border-border pt-6 text-[15px]">
            <div>
              <dt className="font-semibold">Configured in one file</dt>
              <dd className="mt-1 leading-relaxed text-muted-foreground">
                Every setting is an environment variable. No hardcoded secrets.
              </dd>
            </div>
            <div>
              <dt className="font-semibold">No hosted dependencies</dt>
              <dd className="mt-1 leading-relaxed text-muted-foreground">
                Uploads, captcha, voice and push run on your machine.
              </dd>
            </div>
            <div>
              <dt className="font-semibold">The apps work with it</dt>
              <dd className="mt-1 leading-relaxed text-muted-foreground">
                The desktop apps, and the Android and iOS apps coming soon to the stores, sign in to any instance.
              </dd>
            </div>
            <div>
              <dt className="font-semibold">Several instances, one app</dt>
              <dd className="mt-1 leading-relaxed text-muted-foreground">
                Stay signed in to accounts on different instances and switch between them in a click.
              </dd>
            </div>
          </dl>
          <a
            href="https://github.com/StrafeChat/deploy"
            target="_blank"
            rel="noreferrer"
            className="mt-8 inline-flex items-center gap-1.5 text-[15px] font-medium text-primary hover:text-primary-hover"
          >
            Read the deploy guide
            <ArrowUpRight className="size-4" aria-hidden />
          </a>
        </Reveal>

        <Reveal delay={80}>
          <div className="overflow-hidden rounded-xl border border-border bg-background font-mono text-[13px] leading-relaxed shadow-[0_20px_60px_-20px_rgba(0,0,0,0.6)]">
            <div className="flex items-center gap-2 border-b border-border px-4 py-3 text-xs text-muted-foreground">
              <span className="size-2.5 rounded-full bg-[#3d424c]" />
              <span className="size-2.5 rounded-full bg-[#3d424c]" />
              <span className="size-2.5 rounded-full bg-[#3d424c]" />
              <span className="ml-2">~/</span>
            </div>
            <pre className="overflow-x-auto p-5 sm:p-6">
              <code>
                {steps.map((s, i) => (
                  <span key={s.cmd} className="block">
                    {s.note && (
                      <span className={`block text-muted-foreground/70 ${i > 0 ? "mt-4" : ""}`}># {s.note}</span>
                    )}
                    <span className="text-primary">$ </span>
                    <span className="text-foreground">{s.cmd}</span>
                  </span>
                ))}
              </code>
            </pre>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
