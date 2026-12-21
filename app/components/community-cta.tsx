import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { WEB_APP_URL } from "@/app/lib/desktop-release";

export const COMMUNITY_INVITE_URL = "https://strafe.chat/invite/strafe";

export function CommunityCta() {
  return (
    <section aria-labelledby="cta-heading" className="mx-auto max-w-6xl px-6 pb-24 sm:pb-32">
      <div className="flex flex-col items-center rounded-2xl bg-tint-sage px-6 py-16 text-center sm:py-20">
        <Image src="/turtle.png" alt="" width={88} height={88} className="size-[88px]" />
        <h2
          id="cta-heading"
          className="mt-6 font-display text-3xl font-semibold tracking-[-0.02em] text-balance sm:text-5xl"
        >
          Come say hi.
        </h2>
        <p className="mt-4 max-w-md text-[17px] leading-relaxed text-pretty text-muted-foreground">
          The people building Strafe hang out in the Strafe space. Ask anything,
          report a bug, or just see how it feels.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a
            href={COMMUNITY_INVITE_URL}
            className="inline-flex h-12 items-center rounded-lg bg-primary px-6 text-[15px] font-medium text-primary-foreground transition-colors hover:bg-primary-hover"
          >
            Join the Strafe space
          </a>
          <a
            href={WEB_APP_URL}
            className="inline-flex h-12 items-center gap-1.5 rounded-lg border border-white/15 px-6 text-[15px] font-medium text-foreground transition-colors hover:bg-white/5"
          >
            Open Strafe
            <ArrowUpRight className="size-4 text-muted-foreground" aria-hidden />
          </a>
        </div>
      </div>
    </section>
  );
}
