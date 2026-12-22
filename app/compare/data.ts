// What each app does today, checked in December 2026 against the makers' own pages, help
// articles and source code. Update CHECKED when you go through it again.
export const CHECKED = "December 2026";

/** y yes, p partly, n no, l planned, u could not confirm, t plain text with no yes or no. */
export type Mark = "y" | "p" | "n" | "l" | "u" | "t";
export type Cell = { mark: Mark; note?: string };

export type Feature = { id: string; label: string; hint?: string };

export const FEATURE_GROUPS: { title: string; features: Feature[] }[] = [
  {
    title: "Price and ownership",
    features: [
      { id: "price", label: "Price" },
      { id: "ads", label: "No ads" },
      { id: "open", label: "Open source" },
      { id: "host", label: "Self-hosting" },
      { id: "fed", label: "Federation", hint: "Servers run by different people can talk to each other" },
    ],
  },
  {
    title: "End-to-end encryption",
    features: [
      { id: "ePm", label: "Private messages" },
      { id: "eRoom", label: "Community rooms" },
      { id: "eCall", label: "Voice and video calls" },
    ],
  },
  {
    title: "Chat",
    features: [
      { id: "threads", label: "Threads" },
      { id: "forums", label: "Forums" },
      { id: "polls", label: "Polls" },
      { id: "upload", label: "Free upload size", hint: "Per file, on the main hosted service or by default" },
    ],
  },
  {
    title: "Voice and video",
    features: [
      { id: "voice", label: "Voice rooms", hint: "Always open, join when you like" },
      { id: "video", label: "Video" },
      { id: "screen", label: "Free screen sharing" },
    ],
  },
  {
    title: "Running a community",
    features: [
      { id: "roles", label: "Roles and permissions" },
      { id: "automod", label: "Built-in automod" },
      { id: "audit", label: "Audit log" },
      { id: "bots", label: "Bots" },
      { id: "hooks", label: "Webhooks" },
    ],
  },
  {
    title: "Apps",
    features: [
      { id: "web", label: "Web" },
      { id: "desktop", label: "Windows, macOS, Linux" },
      { id: "android", label: "Android" },
      { id: "ios", label: "iPhone and iPad" },
    ],
  },
];

export const CATEGORIES = [
  { id: "community", label: "Community chat" },
  { id: "voice", label: "Voice first" },
  { id: "work", label: "Work chat" },
  { id: "messenger", label: "Messengers" },
] as const;

export type App = {
  id: string;
  name: string;
  url: string;
  category: (typeof CATEGORIES)[number]["id"];
  about: string;
  catch: string;
  sources: { label: string; href: string }[];
  cells: Record<string, Cell>;
};

/** One line per feature, "id mark note", which keeps a whole app readable at a glance. */
function cells(text: string): Record<string, Cell> {
  const out: Record<string, Cell> = {};
  for (const line of text.trim().split("\n")) {
    const [id, mark, ...note] = line.trim().split(" ");
    out[id] = { mark: mark as Mark, note: note.length ? note.join(" ") : undefined };
  }
  return out;
}

export const APPS: App[] = [
  {
    id: "strafe",
    name: "Strafe",
    url: "https://strafe.chat/app",
    category: "community",
    about:
      "This is ours. Spaces, rooms, roles and voice in the layout Discord users know. You can host it yourself, and separate instances can talk to each other.",
    catch:
      "It is young and small. The phone apps are still in preview and not in the stores. There are no polls, stickers, scheduled events, soundboard or game overlay, and rooms in a space are unencrypted until someone turns encryption on.",
    sources: [
      { label: "Docs", href: "https://strafe.chat/docs/" },
      { label: "Source code", href: "https://github.com/StrafeChat" },
    ],
    cells: cells(`
      price t Free, no paid tier
      ads y
      open y AGPL-3.0
      host y Free, no limits
      fed y
      ePm y On by default, except with bots
      eRoom p Turned on per room
      eCall y Always on
      threads y
      forums y
      polls n
      upload t 25 MB
      voice y
      video y
      screen y 1440p at 60 fps
      roles y
      automod y
      audit y
      bots y
      hooks y
      web y
      desktop y
      android p Preview, not in stores
      ios p Preview, not in stores`),
  },
  {
    id: "discord",
    name: "Discord",
    url: "https://discord.com",
    category: "community",
    about:
      "The one everyone is compared with. It has the most people, the most bots and features nobody else here matches, such as Activities and apps for PlayStation and Xbox.",
    catch:
      "One company runs all of it. Messages are not end-to-end encrypted, the app shows ads called Quests, and you may be asked for a face scan or ID to open age-restricted content or change some settings.",
    sources: [
      { label: "Call encryption", href: "https://discord.com/blog/every-voice-and-video-call-on-discord-is-now-end-to-end-encrypted" },
      { label: "Nitro", href: "https://discord.com/nitro" },
    ],
    cells: cells(`
      price t Free, Nitro is $9.99 a month
      ads n Quests and sponsored content
      open n
      host n
      fed n
      ePm n
      eRoom n
      eCall y Except Stage channels
      threads y
      forums y
      polls y
      upload t 20 MB
      voice y
      video y
      screen y 720p at 30 fps
      roles y
      automod y
      audit y
      bots y
      hooks y
      web p Desktop browsers only
      desktop y
      android y
      ios y`),
  },
  {
    id: "fluxer",
    name: "Fluxer",
    url: "https://fluxer.com",
    category: "community",
    about:
      "An open source app from Sweden that opened to everyone in January 2026. It is very close to Discord, has stable phone apps on both stores, and you can host it yourself with every feature included.",
    catch:
      "Nothing on it is end-to-end encrypted yet. Encryption and federation are planned for early 2027.",
    sources: [
      { label: "November 2026 update", href: "https://fluxer.com/blog/fluxer-november-2026" },
      { label: "Roadmap", href: "https://fluxer.com/roadmap" },
      { label: "Source code", href: "https://github.com/fluxerapp/fluxer" },
    ],
    cells: cells(`
      price t Free, Plutonium is $4.99 a month
      ads y
      open y AGPL-3.0
      host y Free, no limits
      fed l Early 2027
      ePm l Early 2027
      eRoom l No date yet
      eCall l Stable in early 2027
      threads y
      forums y
      polls y
      upload t 25 MB
      voice y
      video y
      screen y 720p at 30 fps
      roles y
      automod l Early 2027
      audit y
      bots y
      hooks y
      web y
      desktop y
      android y
      ios y`),
  },
  {
    id: "stoat",
    name: "Stoat",
    url: "https://stoat.chat",
    category: "community",
    about:
      "Called Revolt until October 2025. It is an open source community app from Europe, paid for by donations, with nothing held back for a paid plan. Video and screen sharing arrived in July 2026.",
    catch:
      "There is no end-to-end encryption, and no threads, forums or polls. On iPhone you add the web app to your home screen.",
    sources: [
      { label: "FAQ", href: "https://developers.stoat.chat/faq" },
      { label: "Downloads", href: "https://stoat.chat/download" },
      { label: "Self-hosting", href: "https://github.com/stoatchat/self-hosted" },
    ],
    cells: cells(`
      price t Free
      ads y
      open y AGPL-3.0
      host y Free, no limits
      fed n
      ePm l No date yet
      eRoom n
      eCall n
      threads n
      forums n
      polls n
      upload t 20 MB
      voice y
      video y
      screen y 720p at 30 fps
      roles y
      automod n Bots do it
      audit p Not shown in the app yet
      bots y
      hooks y
      web y
      desktop y
      android p Early access
      ios p Web app only`),
  },
  {
    id: "matrix",
    name: "Matrix",
    url: "https://matrix.org",
    category: "community",
    about:
      "An open network that many apps share. Element is the best known. Cinny and Commet look more like Discord and have voice rooms. You choose a server, or run one, and can still reach everyone else.",
    catch:
      "Features change from app to app, and there are more things to learn, such as picking a server and verifying your devices. Permissions are number levels, where Discord has named roles.",
    sources: [
      { label: "matrix.org plans", href: "https://matrix.org/homeserver/pricing/" },
      { label: "Element", href: "https://element.io" },
      { label: "Cinny releases", href: "https://github.com/cinnyapp/cinny/releases" },
      { label: "Commet", href: "https://commet.chat" },
    ],
    cells: cells(`
      price t Free on matrix.org
      ads y
      open y AGPL-3.0 for Element
      host y Free, no limits
      fed y
      ePm y On by default
      eRoom p Private rooms
      eCall y Element Call
      threads y
      forums n
      polls y
      upload t 10 MB on matrix.org
      voice p Cinny and Commet
      video y
      screen y 1080p at 30 fps
      roles p Power levels
      automod n Bots do it
      audit p Room history
      bots y
      hooks p Through bots
      web p Element is desktop only
      desktop y
      android y
      ios y`),
  },
  {
    id: "root",
    name: "Root",
    url: "https://www.rootapp.com",
    category: "community",
    about:
      "A closed source app from Los Angeles. Communities install small apps inside their channels, such as raid sign-ups, task boards and Minecraft server controls. It can also import a Discord template.",
    catch: "One company hosts all of it, you can't run it yourself, and nothing is end-to-end encrypted.",
    sources: [
      { label: "Website", href: "https://www.rootapp.com" },
      { label: "Sudo FAQ", href: "https://support.rootapp.com/docs/sudo/get-started/sudo-faqs" },
    ],
    cells: cells(`
      price t Free, Sudo is $9.99 a month
      ads y
      open n
      host n
      fed n
      ePm n
      eRoom n
      eCall n
      threads y
      forums n
      polls p Through an app
      upload t 10 MB images, 100 MB other files
      voice y
      video y
      screen y 720p at 30 fps
      roles y
      automod p Through an app
      audit y
      bots y
      hooks p Outgoing only
      web y
      desktop y
      android y
      ios y`),
  },
  {
    id: "gamevox",
    name: "GameVox",
    url: "https://gamevox.com",
    category: "community",
    about:
      "A chat app for gaming groups, in open beta. You sign up with a username and no email. It has spatial audio for FiveM and RedM, a game overlay and a tool that copies a Discord server over.",
    catch:
      "It is closed source and not end-to-end encrypted. You can host a server at home, but sign-in still goes through GameVox's cloud. Its apps use Google Analytics.",
    sources: [
      { label: "Encryption", href: "https://gamevox.com/help/is-gamevox-encrypted/" },
      { label: "Privacy policy", href: "https://gamevox.com/privacy" },
      { label: "Website", href: "https://gamevox.com" },
    ],
    cells: cells(`
      price t Free, power-ups from $3 a month
      ads y
      open n
      host p Up to 2 servers, cloud sign-in
      fed n
      ePm n
      eRoom n
      eCall n
      threads y
      forums y
      polls y
      upload t 500 MB
      voice y
      video y
      screen y 1080p at 30 fps
      roles y
      automod y
      audit y
      bots y
      hooks p Owned by apps
      web y
      desktop y
      android y
      ios y`),
  },
  {
    id: "valour",
    name: "Valour",
    url: "https://valour.gg",
    category: "community",
    about:
      "An open source app that encrypts every chat message by default, including in big community channels. Armada is the only other community app here that does. It also has threads, wikis and a village your members can walk around in.",
    catch:
      "Uploaded files and images are not end-to-end encrypted, and threads and wikis are public. Communities on their own servers still use accounts from Valour's hub. There is no iPhone app.",
    sources: [
      { label: "Encryption design", href: "https://github.com/Valour-Software/Valour/blob/main/Docs/EndToEndEncryption.md" },
      { label: "Federation", href: "https://github.com/Valour-Software/Valour/blob/main/Docs/Federation.md" },
      { label: "Source code", href: "https://github.com/Valour-Software/Valour" },
    ],
    cells: cells(`
      price t Free, Stargazer from $4.99 a month
      ads y
      open y AGPL-3.0
      host y
      fed p Accounts stay on one hub
      ePm y Text, not files
      eRoom y Text, not files
      eCall u
      threads y Public
      forums p Thread feeds
      polls n
      upload t 10 MB
      voice y
      video y
      screen y
      roles y
      automod y
      audit y
      bots y
      hooks y
      web y
      desktop y
      android y
      ios p Web app only`),
  },
  {
    id: "nerimity",
    name: "Nerimity",
    url: "https://nerimity.com",
    category: "community",
    about:
      "A small open source app run on donations. It has servers, roles, bots and webhooks, and also profile posts, a bit like a social network.",
    catch: "No end-to-end encrypted messages, threads or forums. There is no iPhone app.",
    sources: [
      { label: "Web client code", href: "https://github.com/Nerimity/nerimity-web" },
      { label: "Server code", href: "https://github.com/Nerimity/nerimity-server" },
    ],
    cells: cells(`
      price t Free, donations
      ads y
      open y GPL-3.0
      host y
      fed n
      ePm n
      eRoom n
      eCall u
      threads n
      forums n
      polls p On profile posts
      upload u
      voice y
      video y
      screen y 1080p at 60 fps
      roles y
      automod n
      audit y
      bots y
      hooks y
      web y
      desktop y
      android y
      ios p Web app only`),
  },
  {
    id: "spacebar",
    name: "Spacebar",
    url: "https://spacebar.chat",
    category: "community",
    about:
      "A server that copies Discord's API, so clients and bots written for Discord can connect to one you run. It was called Fosscord before.",
    catch:
      "It is a server first, so you bring your own client and not all of them work. Voice is unfinished, and its audit log code is still marked as to do.",
    sources: [
      { label: "Docs", href: "https://docs.spacebar.chat" },
      { label: "Source code", href: "https://github.com/spacebarchat/server" },
    ],
    cells: cells(`
      price t Free
      ads y
      open y AGPL-3.0
      host y
      fed n
      ePm n
      eRoom n
      eCall u
      threads y
      forums u
      polls u
      upload t Set by the server
      voice p Unfinished
      video p Unfinished
      screen u
      roles y
      automod u
      audit n
      bots y Discord bots
      hooks y
      web y Third-party clients
      desktop p Third-party clients
      android p Third-party clients
      ios u`),
  },
  {
    id: "haven",
    name: "Haven",
    url: "https://haven-app.com",
    category: "community",
    about:
      "One person runs it at home and friends join from a link, with no email or phone number. It imports your whole Discord history and can bridge channels to Discord.",
    catch:
      "Someone has to keep the server running. Only direct messages are end-to-end encrypted. It began in February 2026, and its maker says most of the code was written by AI tools.",
    sources: [
      { label: "Website", href: "https://haven-app.com" },
      { label: "Guide", href: "https://github.com/ancsemi/Haven/blob/main/GUIDE.md" },
    ],
    cells: cells(`
      price t Free
      ads y
      open y AGPL-3.0
      host y The only way to use it
      fed n
      ePm y
      eRoom n
      eCall p Peer to peer by default
      threads y
      forums y
      polls y
      upload t 25 MB, the host can change it
      voice y
      video y
      screen y
      roles y
      automod p Link filtering
      audit y
      bots y
      hooks y
      web y
      desktop y
      android y
      ios p In testing`),
  },
  {
    id: "sharkord",
    name: "Sharkord",
    url: "https://sharkord.com",
    category: "community",
    about:
      "A light server for a group of friends, with text, voice, webcams and screen sharing. It runs from a single file, and plugins add things like music bots and a soundboard.",
    catch: "Its makers call it alpha and warn that updates may break things. There is no end-to-end encryption.",
    sources: [
      { label: "Website", href: "https://sharkord.com" },
      { label: "Source code", href: "https://github.com/Sharkord/sharkord" },
    ],
    cells: cells(`
      price t Free
      ads y
      open y MIT
      host y The only way to use it
      fed n
      ePm n
      eRoom n
      eCall n
      threads y
      forums n
      polls n
      upload t Set by the server
      voice y
      video y
      screen y
      roles y
      automod n
      audit n
      bots p Through plugins
      hooks n
      web y
      desktop y
      android p Web app
      ios p Web app`),
  },
  {
    id: "dcts",
    name: "DCTS",
    url: "https://dcts.community",
    category: "community",
    about:
      "A self-hosted chat server from Austria, started in 2023, with voice, screen sharing, themes and plugins. The desktop and Android apps include a separate encrypted messenger.",
    catch:
      "Direct messages are encrypted only when you use the desktop or Android app. Servers can find each other, but sharing things such as bans between them is still a plan.",
    sources: [
      { label: "Features", href: "https://dcts.community/features.html" },
      { label: "Source code", href: "https://github.com/hackthedev/dcts-shipping" },
    ],
    cells: cells(`
      price t Free
      ads y
      open y AGPL-3.0
      host y The only way to use it
      fed p Early
      ePm p Desktop and Android apps
      eRoom n
      eCall n
      threads u
      forums u
      polls n
      upload t Set by the server
      voice y
      video y
      screen y Up to 4K at 60 fps
      roles y
      automod p Anti-spam
      audit y
      bots p Through plugins
      hooks n
      web y
      desktop p Windows and Linux
      android y
      ios n`),
  },
  {
    id: "backspace",
    name: "Backspace",
    url: "https://github.com/TheZwiss/backspace",
    category: "community",
    about:
      "A self-hosted app that puts most of its effort into voice and screen sharing. You choose the codec, bitrate and frame rate. Friends, private messages and calls work between separate servers.",
    catch: "There is no end-to-end encryption, no bots or webhooks, and no threads. On phones it is a web app.",
    sources: [{ label: "Source code", href: "https://github.com/TheZwiss/backspace" }],
    cells: cells(`
      price t Free
      ads y
      open y AGPL-3.0
      host y The only way to use it
      fed y Friends, messages and calls
      ePm n
      eRoom n
      eCall n
      threads n
      forums n
      polls n
      upload t 100 MB
      voice y
      video y
      screen y Up to 4K at 120 fps
      roles y
      automod n
      audit y
      bots n
      hooks n
      web y
      desktop y
      android p Web app
      ios p Web app`),
  },
  {
    id: "armada",
    name: "Armada",
    url: "https://armada.buzz",
    category: "community",
    about:
      "Encrypted communities on Nostr, a network of independent relays. Your account is a key you hold, so there is no email and nobody can close it.",
    catch: "If you lose the key, you lose the account. It is new and small, and we could not confirm how much bots can do.",
    sources: [
      { label: "Source code", href: "https://github.com/soapbox-pub/armada" },
      { label: "Maker's comparison", href: "https://soapbox.pub/blog/best-discord-alternatives-2026" },
    ],
    cells: cells(`
      price t Free
      ads y
      open y AGPL-3.0
      host y Run your own relay
      fed y Nostr relays
      ePm y
      eRoom y
      eCall y
      threads y
      forums u
      polls y
      upload u
      voice y
      video y
      screen y
      roles y
      automod n
      audit y
      bots u
      hooks n
      web y
      desktop y
      android y
      ios y`),
  },
  {
    id: "flotilla",
    name: "Flotilla",
    url: "https://flotilla.social",
    category: "community",
    about:
      "Another Nostr app, where each relay is a community. It has rooms, threads, calls, calendars, polls and long articles.",
    catch: "Direct messages are encrypted but community rooms are not. As with Armada, you look after your own key.",
    sources: [
      { label: "Source code", href: "https://github.com/coracle-social/flotilla" },
      { label: "Encryption notes", href: "https://soapbox.pub/blog/best-discord-alternatives-2026" },
    ],
    cells: cells(`
      price t Free, paid hosting available
      ads y
      open y MIT
      host y Run your own relay
      fed y Nostr relays
      ePm y
      eRoom n
      eCall u
      threads y
      forums u
      polls y
      upload u
      voice y
      video y
      screen y
      roles y
      automod n
      audit u
      bots u
      hooks n
      web y
      desktop u
      android y
      ios y`),
  },
  {
    id: "teamspeak",
    name: "TeamSpeak",
    url: "https://teamspeak.com",
    category: "voice",
    about:
      "Voice servers for gamers since 2001. TeamSpeak 6 is in public beta and adds saved chat, one-to-one calls and screen sharing up to 4K.",
    catch:
      "There is no TeamSpeak 6 app for phones, only the older TeamSpeak 3 one. Screen shares go straight between people, so viewers can see your IP address. Chat history sits on TeamSpeak's servers even if you host the voice server.",
    sources: [
      { label: "Licensing", href: "https://teamspeak.com/en/features/licensing/" },
      { label: "TeamSpeak 6 beta status", href: "https://www.goteamspeak.com/teamspeak-6" },
    ],
    cells: cells(`
      price t Free up to 32 slots, paid above
      ads y
      open n
      host p Free up to 32 slots
      fed n
      ePm p Optional in private groups
      eRoom n
      eCall n
      threads n
      forums n
      polls n
      upload t 5 MB in chat
      voice y
      video y TeamSpeak 6 beta
      screen y 4K at 60 fps
      roles y
      automod n
      audit p Server log
      bots p Server queries
      hooks n
      web n
      desktop y
      android p TeamSpeak 3
      ios p TeamSpeak 3, $0.99`),
  },
  {
    id: "mumble",
    name: "Mumble",
    url: "https://www.mumble.info",
    category: "voice",
    about:
      "Free voice chat with very low delay, run by volunteers since 2005. It needs little from a server and can place voices around you by where people are in a game.",
    catch: "It does voice and little else. There is no video, screen sharing, file sharing or saved chat.",
    sources: [
      { label: "Website", href: "https://www.mumble.info" },
      { label: "Source code", href: "https://github.com/mumble-voip/mumble" },
    ],
    cells: cells(`
      price t Free
      ads y
      open y BSD-3-Clause
      host y Free, no limits
      fed n
      ePm n
      eRoom n
      eCall n
      threads n
      forums n
      polls n
      upload t No file sharing
      voice y
      video n
      screen n
      roles y Groups
      automod n
      audit p Server log
      bots p Server interface
      hooks n
      web n
      desktop y
      android p Third-party apps
      ios p Old app or third-party`),
  },
  {
    id: "slack",
    name: "Slack",
    url: "https://slack.com",
    category: "work",
    about: "Work chat owned by Salesforce, with threads, huddles and links to most office software.",
    catch:
      "You pay per person. The free plan shows 90 days of history, limits huddles to two people and allows 10 apps, which rules it out for most communities.",
    sources: [{ label: "Pricing", href: "https://slack.com/pricing" }],
    cells: cells(`
      price t Free plan, then paid per person
      ads y
      open n
      host n
      fed n Slack Connect only
      ePm n
      eRoom n
      eCall n
      threads y
      forums n
      polls p Through apps
      upload t 1 GB
      voice p Huddles
      video p 2 people on the free plan
      screen p 2 people on the free plan
      roles p Built-in roles
      automod n
      audit n Top plan only
      bots p 10 apps on the free plan
      hooks p 10 apps on the free plan
      web y
      desktop y Linux is in beta
      android y
      ios y`),
  },
  {
    id: "zulip",
    name: "Zulip",
    url: "https://zulip.com",
    category: "work",
    about:
      "Open source team chat where every message belongs to a topic. It suits open source projects and other groups that talk across time zones.",
    catch: "There are no voice rooms. Calls open in another app such as Jitsi or Zoom. Messages are not end-to-end encrypted.",
    sources: [
      { label: "Plans", href: "https://zulip.com/plans/" },
      { label: "Source code", href: "https://github.com/zulip/zulip" },
    ],
    cells: cells(`
      price t Free plan, then from $6.67 per person
      ads y
      open y Apache-2.0
      host y Free, no user limit
      fed n
      ePm n
      eRoom n
      eCall p Depends on the call app
      threads y Topics
      forums p Every channel has topics
      polls y
      upload t 10 MB
      voice n
      video p Through other apps
      screen p Through other apps
      roles p 5 built-in roles
      automod n
      audit p Not shown in the app
      bots y
      hooks y
      web y
      desktop y
      android y
      ios y`),
  },
  {
    id: "rocketchat",
    name: "Rocket.Chat",
    url: "https://www.rocket.chat",
    category: "work",
    about: "Team chat that companies and governments host themselves.",
    catch:
      "The free Community plan stops at 100 people online at once. Custom roles, the audit log and federation cost money.",
    sources: [
      { label: "Plans", href: "https://docs.rocket.chat/docs/our-plans" },
      { label: "Source code", href: "https://github.com/RocketChat/Rocket.Chat" },
    ],
    cells: cells(`
      price t Free plan, paid through sales
      ads y
      open p MIT, with closed parts
      host p Free up to 100 people online
      fed p Paid add-on
      ePm p Optional, off by default
      eRoom p Private rooms
      eCall p Depends on the call app
      threads y
      forums p Discussions
      polls p Through apps
      upload t 100 MB by default
      voice n
      video p Through other apps
      screen p Through other apps
      roles p Custom roles are paid
      automod p Word filter
      audit n Paid plans only
      bots y
      hooks y
      web y
      desktop y
      android y
      ios y`),
  },
  {
    id: "mattermost",
    name: "Mattermost",
    url: "https://mattermost.com",
    category: "work",
    about: "Self-hosted work chat for engineering, defense and government teams.",
    catch:
      "The free edition, Entry, shows only the last 10,000 messages. The open source Team Edition is meant for small teams. Group calls need a paid plan.",
    sources: [
      { label: "Editions", href: "https://docs.mattermost.com/product-overview/editions-and-offerings.html" },
      { label: "Calls", href: "https://docs.mattermost.com/end-user-guide/collaborate/make-calls.html" },
    ],
    cells: cells(`
      price t Free edition, paid through sales
      ads y
      open p Team Edition is MIT
      host y
      fed u
      ePm n
      eRoom n
      eCall u
      threads y
      forums n
      polls p Through a plugin
      upload t Set by the server
      voice n
      video u
      screen p One-to-one calls
      roles y
      automod n
      audit u
      bots y
      hooks y
      web y
      desktop y
      android y
      ios y`),
  },
  {
    id: "telegram",
    name: "Telegram",
    url: "https://telegram.org",
    category: "messenger",
    about: "A messenger with groups of up to 200,000 people, broadcast channels, a strong bot platform and 2 GB uploads.",
    catch:
      "Ordinary chats and groups are not end-to-end encrypted, only calls and one-to-one Secret Chats. You need a phone number, and big public channels show sponsored messages.",
    sources: [{ label: "FAQ", href: "https://telegram.org/faq" }],
    cells: cells(`
      price t Free, Premium varies by country
      ads n Sponsored messages
      open p Apps only
      host n
      fed n
      ePm p Secret Chats only
      eRoom n
      eCall y Up to 200 people
      threads p Topics in groups
      forums p Forum topics
      polls y
      upload t 2 GB
      voice p Video chats in groups
      video y
      screen y
      roles p Admins
      automod p Spam filter
      audit p Last 48 hours
      bots y
      hooks p Bot updates only
      web y
      desktop y
      android y
      ios y`),
  },
  {
    id: "signal",
    name: "Signal",
    url: "https://signal.org",
    category: "messenger",
    about: "A private messenger run by a nonprofit. Every message and call is end-to-end encrypted, with nothing to turn on.",
    catch: "It is made for people who already know each other. There are no channels or bots, and you need a phone number.",
    sources: [
      { label: "Website", href: "https://signal.org" },
      { label: "Support", href: "https://support.signal.org" },
    ],
    cells: cells(`
      price t Free, backups are $1.99 a month
      ads y
      open y AGPL-3.0
      host n Apps only use Signal's servers
      fed n
      ePm y Always on
      eRoom y Groups of up to 1,000
      eCall y Always on
      threads n
      forums n
      polls y Groups only
      upload t 100 MB
      voice n
      video y Up to 75 people
      screen p Desktop and Android
      roles p Admins and members
      automod n
      audit n
      bots n
      hooks n
      web n
      desktop y Needs a phone to set up
      android y
      ios y`),
  },
  {
    id: "jami",
    name: "Jami",
    url: "https://jami.net",
    category: "messenger",
    about:
      "A GNU project with no servers at all. Messages, calls and screen shares go straight between devices, always end-to-end encrypted, and you sign up without personal details.",
    catch: "It is for groups of contacts. We found no channels, roles or moderation tools of the kind Discord has.",
    sources: [
      { label: "Website", href: "https://jami.net" },
      { label: "Docs", href: "https://docs.jami.net" },
    ],
    cells: cells(`
      price t Free
      ads y
      open y GPL-3.0
      host y No server needed
      fed y Peer to peer
      ePm y Always on
      eRoom y Group chats
      eCall y Always on
      threads u
      forums u
      polls u
      upload t No limit
      voice p Rendezvous points
      video y
      screen y
      roles u
      automod u
      audit u
      bots u
      hooks u
      web p Preview
      desktop y
      android y
      ios y`),
  },
];

/** Apps people ask about that are not in the table, and why. */
export const OTHERS: { name: string; href: string; body: string }[] = [
  {
    name: "Guilded",
    href: "https://en.wikipedia.org/wiki/Guilded",
    body: "Closed. Roblox shut it down on December 19, 2025, and old links now go to Roblox Communities.",
  },
  {
    name: "Quiet",
    href: "https://github.com/TryQuiet/quiet",
    body: "Encrypted team chat with no servers. Devices connect to each other over Tor.",
  },
  {
    name: "Mezon",
    href: "https://github.com/mezonai/mezon",
    body: "A Discord-style app for teams with its code on GitHub.",
  },
  {
    name: "Movim",
    href: "https://movim.eu",
    body: "A web app for XMPP, the older open chat network. AGPL-3.0.",
  },
  {
    name: "SimpleX Chat",
    href: "https://simplex.chat",
    body: "A private messenger that gives you no user ID of any kind. AGPL-3.0.",
  },
  {
    name: "Session",
    href: "https://getsession.org",
    body: "A private messenger that sends messages through several relays to hide who is talking. GPL-3.0.",
  },
];
