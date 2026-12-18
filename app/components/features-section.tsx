const capabilities = [
  {
    title: "Markdown & embeds",
    description:
      "Code blocks, rich embeds and message links that open right in the app.",
  },
  {
    title: "File sharing",
    description:
      "Send whatever you need, on Nebula (our storage) or your own. No arbitrary caps.",
  },
  {
    title: "Roles & permissions",
    description:
      "Sections, announcement rooms, roles and per-room permissions keep order at any size.",
  },
  {
    title: "Cross-platform",
    description:
      "Web, desktop and mobile apps built on one core, keeping your chats in sync.",
  },
  {
    title: "Accessible, in 6 languages",
    description:
      "Text size, motion and keybind settings; English, Spanish, French, German, Portuguese and Arabic.",
  },
  {
    title: "Self-hosting in one command",
    description:
      "The deploy repository needs one host, one domain and one .env file.",
  },
];

export function FeaturesSection() {
  return (
    <section id="features" aria-labelledby="features-heading" className="relative scroll-mt-28 px-6 py-20">
      <div className="max-w-6xl mx-auto">
        <h2 id="features-heading" className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          Everything you need to communicate
        </h2>
        <div className="mt-10 grid gap-x-16 gap-y-2 sm:grid-cols-2">
          {capabilities.map((c) => (
            <div key={c.title} className="border-t border-border py-5">
              <h3 className="font-medium text-foreground">{c.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-pretty text-muted-foreground">
                {c.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
