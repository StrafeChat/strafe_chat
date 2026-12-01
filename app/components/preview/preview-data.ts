// Content for the landing page's preview of the Strafe client. Avatars are the client's
// default avatars (public/avatars/default/0-7.png); colours are role colours.

export type Status = "online" | "idle" | "dnd" | "offline";

export interface Person {
  name: string;
  avatar: number;
  status: Status;
  activity?: string;
}

export const people = {
  mira: { name: "mira", avatar: 4, status: "online" },
  alex: { name: "alex", avatar: 1, status: "online", activity: "Building the next release" },
  jun: { name: "jun", avatar: 0, status: "online" },
  noor: { name: "noor", avatar: 2, status: "idle" },
  sam: { name: "sam", avatar: 6, status: "online", activity: "In voice: Lounge" },
  river: { name: "river", avatar: 3, status: "dnd" },
  kai: { name: "kai", avatar: 7, status: "online" },
  tess: { name: "tess", avatar: 5, status: "offline" },
  ola: { name: "ola", avatar: 2, status: "offline" },
} satisfies Record<string, Person>;

export type PersonId = keyof typeof people;

/** Whoever is looking at the preview. */
export const me: PersonId = "mira";

export interface Reaction {
  emoji: string;
  count: number;
  mine?: boolean;
}

export interface Message {
  author: PersonId;
  time: string;
  text: string;
  /** Index of the message this one replies to, in the same room. */
  replyTo?: number;
  reactions?: Reaction[];
}

export interface Room {
  id: string;
  name: string;
  kind: "text" | "voice" | "announcement";
  unread?: boolean;
  /** Who is in a voice room. */
  inVoice?: PersonId[];
  topic?: string;
  messages?: Message[];
  /** Index of the first unread message, for the "New messages" line. */
  newFrom?: number;
}

export interface Section {
  name: string;
  rooms: Room[];
}

export interface Role {
  name: string;
  color: string;
  members: PersonId[];
}

export interface Space {
  id: string;
  name: string;
  initials: string;
  unread?: boolean;
  owner: PersonId;
  sections: Section[];
  /** Hoisted roles, highest first; everyone else is grouped by online/offline. */
  roles: Role[];
  members: PersonId[];
}

const team = "#4f9d69";
const mods = "#6a8fd4";
const design = "#c2678f";

export const spaces: Space[] = [
  {
    id: "community",
    name: "Strafe Community",
    initials: "SC",
    owner: "alex",
    roles: [
      { name: "Team", color: team, members: ["alex", "jun"] },
      { name: "Moderator", color: mods, members: ["noor"] },
    ],
    members: ["alex", "jun", "noor", "mira", "sam", "river", "kai", "tess", "ola"],
    sections: [
      {
        name: "Information",
        rooms: [
          {
            id: "welcome",
            name: "welcome",
            kind: "text",
            topic: "Start here",
            messages: [
              {
                author: "alex",
                time: "Today at 8:40 AM",
                text: "Welcome to the Strafe Community space! Read #announcements for what's new, and say hi in #general 👋",
                reactions: [{ emoji: "👋", count: 12, mine: true }],
              },
            ],
          },
          {
            id: "announcements",
            name: "announcements",
            kind: "announcement",
            unread: true,
            topic: "Releases and news",
            messages: [
              {
                author: "alex",
                time: "Today at 8:55 AM",
                text: "Strafe 1.7 is out: webhooks, bridges to other platforms, and message links that open right in the app. Update from the desktop app or grab it at strafe.chat/download.",
                reactions: [
                  { emoji: "🎉", count: 24 },
                  { emoji: "💚", count: 9, mine: true },
                ],
              },
            ],
          },
        ],
      },
      {
        name: "Chat",
        rooms: [
          {
            id: "general",
            name: "general",
            kind: "text",
            topic: "Hang out and talk about anything",
            newFrom: 7,
            messages: [
              { author: "river", time: "Today at 9:02 AM", text: "morning everyone ☀️" },
              {
                author: "sam",
                time: "Today at 9:03 AM",
                text: "just moved our whole friend group over. setup took like five minutes",
              },
              { author: "kai", time: "Today at 9:05 AM", text: "does voice work on linux now?" },
              {
                author: "jun",
                time: "Today at 9:06 AM",
                text: "Yep! The desktop app does end-to-end encrypted calls on Linux, and noise suppression runs on your own machine too",
                replyTo: 2,
              },
              {
                author: "noor",
                time: "Today at 9:08 AM",
                text: "and you can run your own instance and still talk to people on this one. federation is the best part honestly",
                reactions: [{ emoji: "🔥", count: 4 }],
              },
              { author: "noor", time: "Today at 9:08 AM", text: "no single company holding everyone's chats" },
              {
                author: "mira",
                time: "Today at 9:10 AM",
                text: "self-hosting it on a raspberry pi right now 👀",
              },
              {
                author: "alex",
                time: "Today at 9:12 AM",
                text: "love to see it. let us know how it goes!",
                reactions: [
                  { emoji: "🎉", count: 3 },
                  { emoji: "💚", count: 1, mine: true },
                ],
              },
            ],
          },
          {
            id: "showcase",
            name: "showcase",
            kind: "text",
            topic: "Show off what you made",
            messages: [
              {
                author: "tess",
                time: "Yesterday at 6:21 PM",
                text: "made a theme that matches my terminal setup, took about ten minutes",
                reactions: [{ emoji: "😍", count: 7 }],
              },
              {
                author: "kai",
                time: "Yesterday at 7:02 PM",
                text: "wrote a little bot with strafe.js that posts our CI results here. if you've used discord.js it's basically the same API",
              },
            ],
          },
          {
            id: "off-topic",
            name: "off-topic",
            kind: "text",
            unread: true,
            messages: [
              { author: "sam", time: "Today at 7:48 AM", text: "anyone else up way too early" },
              { author: "river", time: "Today at 7:50 AM", text: "never went to sleep 💀" },
            ],
          },
        ],
      },
      {
        name: "Voice",
        rooms: [
          { id: "lounge", name: "Lounge", kind: "voice", inVoice: ["sam", "kai"] },
          { id: "gaming", name: "Gaming", kind: "voice" },
        ],
      },
    ],
  },
  {
    id: "design",
    name: "Design Lab",
    initials: "DL",
    unread: true,
    owner: "mira",
    roles: [{ name: "Designers", color: design, members: ["mira", "tess"] }],
    members: ["mira", "tess", "jun", "river"],
    sections: [
      {
        name: "Studio",
        rooms: [
          {
            id: "critique",
            name: "critique",
            kind: "text",
            unread: true,
            newFrom: 1,
            messages: [
              { author: "tess", time: "Today at 10:14 AM", text: "posted the new onboarding screens, thoughts?" },
              {
                author: "jun",
                time: "Today at 10:20 AM",
                text: "the spacing on the second one is really nice. maybe a bit more contrast on the secondary button",
                reactions: [{ emoji: "👍", count: 2 }],
              },
            ],
          },
          { id: "inspiration", name: "inspiration", kind: "text", messages: [] },
          { id: "pairing", name: "Pairing", kind: "voice", inVoice: ["tess"] },
        ],
      },
    ],
  },
  {
    id: "owls",
    name: "Night Owls",
    initials: "NO",
    owner: "river",
    roles: [],
    members: ["river", "mira", "sam", "kai"],
    sections: [
      {
        name: "Text Rooms",
        rooms: [
          {
            id: "late-night",
            name: "late-night",
            kind: "text",
            messages: [
              { author: "river", time: "Today at 2:12 AM", text: "game night friday? same time as last week" },
              {
                author: "sam",
                time: "Today at 2:14 AM",
                text: "I'm in",
                reactions: [{ emoji: "🙋", count: 3, mine: true }],
              },
            ],
          },
          { id: "music", name: "music", kind: "text", messages: [] },
          { id: "hangout", name: "Hangout", kind: "voice" },
        ],
      },
    ],
  },
  {
    id: "oss",
    name: "Open Source",
    initials: "OS",
    owner: "jun",
    roles: [{ name: "Maintainers", color: team, members: ["jun"] }],
    members: ["jun", "mira", "kai", "noor"],
    sections: [
      {
        name: "Project",
        rooms: [
          {
            id: "contributing",
            name: "contributing",
            kind: "text",
            messages: [
              {
                author: "jun",
                time: "Monday at 4:30 PM",
                text: "Every Strafe repository is public. Grab an issue labelled good first issue and say hi here if you get stuck",
              },
            ],
          },
          { id: "releases", name: "releases", kind: "announcement", messages: [] },
        ],
      },
    ],
  },
];

export interface PrivateMessage {
  id: string;
  with: PersonId;
  unread?: boolean;
  messages: Message[];
}

export const privateMessages: PrivateMessage[] = [
  {
    id: "pm-jun",
    with: "jun",
    messages: [
      { author: "jun", time: "Today at 8:12 AM", text: "did the pi setup work?" },
      {
        author: "mira",
        time: "Today at 8:15 AM",
        text: "first try. the setup script asked me five questions and that was it",
      },
      {
        author: "jun",
        time: "Today at 8:16 AM",
        text: "nice. PMs are end-to-end encrypted by default, so not even your own server can read this 🔒",
        reactions: [{ emoji: "😎", count: 1, mine: true }],
      },
    ],
  },
  {
    id: "pm-sam",
    with: "sam",
    unread: true,
    messages: [{ author: "sam", time: "Today at 9:30 AM", text: "hop in the lounge when you're free?" }],
  },
  {
    id: "pm-noor",
    with: "noor",
    messages: [{ author: "noor", time: "Yesterday at 9:02 PM", text: "thanks for the invite!" }],
  },
];
