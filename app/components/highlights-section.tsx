import { Reveal } from "@/app/components/reveal";

const voiceFacts = [
  {
    title: "Encrypted, every call",
    body: "Voice, video and screen shares are end-to-end encrypted with keys rotated whenever someone joins or leaves. No exceptions, no setting to forget.",
  },
  {
    title: "1440p at 60 fps, for everyone",
    body: "Pick the resolution and frame rate when you share. Nothing is held back for a subscription, because there isn't one.",
  },
  {
    title: "Noise suppression on your device",
    body: "Keyboard clatter and fans are filtered before your voice leaves your computer. Your microphone never goes to a third party.",
  },
];

const activityPoints = [
  "Games are spotted by the desktop app: Steam, Epic, Heroic, Lutris, or anything you add",
  "Songs come from Spotify, Apple Music and most desktop players, cover art included",
  "Off until you turn it on, and only friends and people in your spaces can see it",
  "Optionally list recent games on your profile; they disappear after 14 days",
];

export function HighlightsSection() {
  return (
    <section aria-label="Voice, video and activity" className="border-b border-border">
      <div className="mx-auto max-w-6xl px-6 pt-24 sm:pt-32">
        <Reveal>
          <h2 className="max-w-3xl font-display text-3xl font-semibold tracking-[-0.02em] text-balance sm:text-[44px] sm:leading-[1.1]">
            Hang out like you&rsquo;re in the same room.
          </h2>
          <p className="mt-5 max-w-2xl text-[17px] leading-relaxed text-pretty text-muted-foreground">
            Drop into a voice room, turn on your camera, or stream your game to
            everyone at once. It&rsquo;s the same on desktop, mobile and the web.
          </p>
        </Reveal>

        <Reveal delay={60}>
          <div className="mt-12 overflow-hidden rounded-xl border border-white/10 bg-surface shadow-[0_30px_80px_-20px_rgba(0,0,0,0.7)]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/screens/app-voice.webp"
              alt="A voice room called Dev Stream with five people in it. Priya is live, sharing a pixel-art game, and the speaking indicator glows around Leo and Jordan."
              width={2400}
              height={1500}
              loading="lazy"
              className="block w-full"
            />
          </div>
        </Reveal>

        <div className="mt-12 grid gap-10 sm:grid-cols-3">
          {voiceFacts.map((f, i) => (
            <Reveal key={f.title} delay={i * 60}>
              <div className="border-t border-border pt-6">
                <h3 className="text-base font-semibold">{f.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">{f.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-24 sm:py-32 md:grid-cols-2 md:gap-16">
        <Reveal>
          <h2 className="font-display text-3xl font-semibold tracking-[-0.02em] text-balance sm:text-[44px] sm:leading-[1.1]">
            See what your friends are up to.
          </h2>
          <p className="mt-5 max-w-lg text-[17px] leading-relaxed text-pretty text-muted-foreground">
            The game someone is playing and the song they have on show up on
            their profile, with the cover, the studio and how far into the
            track they are. Shared only if they choose to.
          </p>
          <ul className="mt-7 max-w-lg space-y-3 border-t border-border pt-6">
            {activityPoints.map((p) => (
              <li key={p} className="flex gap-3 text-[15px] leading-snug text-foreground/90">
                <span aria-hidden className="mt-[7px] size-1.5 shrink-0 rounded-full bg-primary" />
                {p}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={80}>
          <div className="flex flex-col items-center gap-5 rounded-2xl bg-tint-dusk px-6 py-10 sm:px-10">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/screens/activity-game.webp"
              alt="Maya's profile card: playing Stardew Valley by ConcernedApe, for 49 minutes, with the game's cover."
              width={638}
              height={632}
              loading="lazy"
              className="w-full max-w-[300px] self-start drop-shadow-[0_20px_40px_rgba(0,0,0,0.5)] sm:ml-[4%]"
            />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/screens/activity-song.webp"
              alt="Leo's profile card: listening to Nightcall by Kavinsky on Spotify, with the album cover and a progress bar."
              width={638}
              height={690}
              loading="lazy"
              className="w-full max-w-[300px] self-end drop-shadow-[0_20px_40px_rgba(0,0,0,0.5)] sm:mr-[4%]"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
