import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/app/components/reveal";
import { Terminal } from "@/app/components/terminal";

export function SelfHostSection() {
  return (
    <section id="self-host" aria-labelledby="self-host-heading" className="scroll-mt-16 border-y border-border bg-card">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-24 sm:py-32 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
        <Reveal>
          <h2
            id="self-host-heading"
            className="font-display text-3xl font-semibold tracking-[-0.02em] text-balance sm:text-[44px] sm:leading-[1.1]"
          >
            Run your own instance
          </h2>
          <p className="mt-5 max-w-lg text-[17px] leading-relaxed text-pretty text-muted-foreground">
            You need a machine, a domain and the three commands shown here. Your
            instance gets everything on this page. We don&apos;t hold anything back for
            strafe.chat. It can talk to other
            instances, and an allowlist lets you pick which ones.
          </p>
          <dl className="mt-8 grid max-w-lg gap-6 sm:grid-cols-2 border-t border-border pt-6 text-[15px]">
            <div>
              <dt className="font-semibold">One config file</dt>
              <dd className="mt-1 leading-relaxed text-muted-foreground">
                Settings live in .env, and setup.sh writes the first version for you.
              </dd>
            </div>
            <div>
              <dt className="font-semibold">It runs on your machine</dt>
              <dd className="mt-1 leading-relaxed text-muted-foreground">
                That includes uploads, the captcha, voice and push.
              </dd>
            </div>
            <div>
              <dt className="font-semibold">Our apps work with it</dt>
              <dd className="mt-1 leading-relaxed text-muted-foreground">
                The desktop, Android and iOS apps sign in to any instance. The phone apps
                aren&apos;t in the stores yet.
              </dd>
            </div>
            <div>
              <dt className="font-semibold">Several accounts at once</dt>
              <dd className="mt-1 leading-relaxed text-muted-foreground">
                Stay signed in on different instances and switch from the user menu.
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
          <Terminal />
        </Reveal>
      </div>
    </section>
  );
}
