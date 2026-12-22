import { Reveal } from "@/app/components/reveal";
import { ScrollProgress } from "@/app/components/scroll-progress";

const voiceFacts = [
  {
    title: "Every call is encrypted",
    body: "Voice, video and screen shares are end-to-end encrypted, and the keys change whenever someone joins or leaves. A browser that can't encrypt the call can't join it.",
  },
  {
    title: "Screen share at 1440p, 60 fps",
    body: "Pick the resolution and frame rate when you share. Strafe has no subscription, so everyone gets the same options.",
  },
  {
    title: "Noise suppression on your device",
    body: "RNNoise filters out keyboards and fans before your voice leaves your computer. We don't send your microphone to another company to clean it up.",
  },
];

const activityPoints = [
  "The desktop app spots games from Steam, Epic, Heroic and Lutris, plus any you add",
  "It picks up songs from Spotify, Apple Music and most desktop players",
  "Only friends and people in your spaces can see it",
  "You can list recent games on your profile. Each one disappears after 14 days",
];

export function HighlightsSection() {
  return (
    <section aria-label="Voice, video and activity" className="border-b border-border">
      <div className="mx-auto max-w-6xl px-6 pt-24 sm:pt-32">
        <Reveal>
          <h2 className="max-w-3xl font-display text-3xl font-semibold tracking-[-0.02em] text-balance sm:text-[44px] sm:leading-[1.1]">
            Voice, video and screen sharing
          </h2>
          <p className="mt-5 max-w-2xl text-[17px] leading-relaxed text-pretty text-muted-foreground">
            Click a voice room and you&apos;re in. Nobody has to call anybody. Turn on
            your camera or stream your game to the room, from the desktop app, your
            phone or a browser.
          </p>
        </Reveal>

        <ScrollProgress className="mt-12">
          <div className="grow-in overflow-hidden rounded-xl border border-foreground/10 bg-surface shadow-[0_30px_80px_-20px_rgba(0,0,0,0.7)]">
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
        </ScrollProgress>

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
            See what your friends are playing
          </h2>
          <p className="mt-5 max-w-lg text-[17px] leading-relaxed text-pretty text-muted-foreground">
            A profile can show the game someone is playing and the song they have on,
            with the cover art and how far into the track they are. Some people love
            this and some find it creepy, so it stays off until you turn it on.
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

        <ScrollProgress mode="through">
          <div className="flex flex-col items-center gap-5 overflow-hidden rounded-2xl bg-tint-dusk px-6 py-16 sm:px-10">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/screens/activity-game.webp"
              alt="Maya's profile card: playing Stardew Valley by ConcernedApe, for 49 minutes, with the game's cover."
              width={638}
              height={632}
              loading="lazy"
              className="drift-down w-full max-w-[300px] self-start drop-shadow-[0_20px_40px_rgba(0,0,0,0.5)] sm:ml-[4%]"
            />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/screens/activity-song.webp"
              alt="Leo's profile card: listening to Nightcall by Kavinsky on Spotify, with the album cover and a progress bar."
              width={638}
              height={690}
              loading="lazy"
              className="drift-up w-full max-w-[300px] self-end drop-shadow-[0_20px_40px_rgba(0,0,0,0.5)] sm:mr-[4%]"
            />
          </div>
        </ScrollProgress>
      </div>
    </section>
  );
}
