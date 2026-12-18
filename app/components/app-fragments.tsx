"use client";

import Image from "next/image";
import { useEffect, useState, type ReactNode } from "react";
import {
  ArrowLeftRight,
  Ban,
  Check,
  Compass,
  Copy,
  FileText,
  Globe,
  Headphones,
  Link2,
  Megaphone,
  MessageSquare,
  MessagesSquare,
  Mic,
  MicOff,
  MonitorUp,
  Palette,
  PhoneOff,
  Plus,
  Send,
  Shield,
  ShieldCheck,
  SlidersHorizontal,
  SmilePlus,
  Terminal,
  Video,
  X,
} from "lucide-react";
import { clientTheme } from "@/app/components/preview/theme";
import {
  me,
  people,
  privateMessages,
  type Message,
  type PersonId,
  type Reaction,
} from "@/app/components/preview/preview-data";
import {
  ChevronDownIcon,
  Fa,
  HashIcon,
  SpeakerIcon,
} from "@/app/components/preview/icons";
import { EmojiText, emojiUrl } from "@/app/components/preview/twemoji";
import { Reveal } from "@/app/components/reveal";

const EMOJI_PROVIDERS = [
  { id: "twemoji", name: "Twemoji" },
  { id: "noto", name: "Noto" },
  { id: "openmoji", name: "OpenMoji" },
  { id: "native", name: "System" },
] as const;

type EmojiProviderId = (typeof EMOJI_PROVIDERS)[number]["id"];

const CDN = "https://strafe.chat/cdn/v1/emoji/";

function providerEmojiUrl(emoji: string, provider: EmojiProviderId): string {
  if (provider === "twemoji") return emojiUrl(emoji);
  const noVs = emoji.replace(/\uFE0F/g, "");
  const hex: string[] = [];
  for (const ch of noVs) hex.push(ch.codePointAt(0)!.toString(16));
  if (provider === "noto") {
    const padded = hex.map((h) => h.padStart(4, "0"));
    return `${CDN}noto/emoji_u${padded.join("_")}.svg`;
  }
  return `${CDN}openmoji/${hex.join("-").toUpperCase()}.svg`;
}

function ProviderEmoji({
  emoji,
  provider,
  size,
}: {
  emoji: string;
  provider: EmojiProviderId;
  size: number;
}) {
  if (provider === "native") {
    return <span style={{ fontSize: size }}>{emoji}</span>;
  }
  return (
    <Image
      src={providerEmojiUrl(emoji, provider)}
      alt={emoji}
      width={size}
      height={size}
      loading="eager"
      draggable={false}
      className="inline-block"
    />
  );
}

type FragmentProps = {
  title: string;
  description: string;
  icon: ReactNode;
  wide?: boolean;
  full?: boolean;
  row?: boolean;
  delay?: number;
  children: ReactNode;
};

function Fragment({
  title,
  description,
  icon,
  wide,
  full,
  row,
  delay,
  children,
}: FragmentProps) {
  const panelId = `fragment-${title.replace(/[^a-z]+/gi, "-").toLowerCase()}`;
  const span = full ? "md:col-span-12" : wide ? "md:col-span-7" : "md:col-span-5";
  return (
    <Reveal className={span} delay={delay}>
      <figure
        aria-labelledby={panelId}
        className="flex h-fit flex-col gap-2.5 rounded-2xl border border-white/10 bg-card/60 p-3 transition-colors hover:border-white/25"
      >
        <figcaption className="flex items-start gap-2.5">
          <span
            aria-hidden="true"
            className="grid size-8 shrink-0 place-items-center rounded-lg bg-white/6 text-primary"
          >
            {icon}
          </span>
          <span className="min-w-0">
            <h3 id={panelId} className="text-[13px] font-semibold text-foreground">
              {title}
            </h3>
            <p className="line-clamp-2 h-9 text-xs leading-snug text-muted-foreground">
              {description}
            </p>
          </span>
        </figcaption>
        <div
          className={`flex h-72 w-full overflow-hidden rounded-xl border border-white/5 text-left @container ${
            row ? "flex-row" : "flex-col"
          }`}
          style={clientTheme}
        >
          {children}
        </div>
      </figure>
    </Reveal>
  );
}

function PanelHeader({
  icon,
  label,
  chip,
}: {
  icon: ReactNode;
  label: string;
  chip?: string;
}) {
  return (
    <div className="flex items-center justify-between border-b border-white/5 px-4 py-2.5">
      <div className="flex items-center gap-2">
        <span className="text-muted-foreground [&>svg]:size-4">{icon}</span>
        <span className="text-sm font-semibold">{label}</span>
      </div>
      {chip && (
        <span className="flex items-center gap-1 rounded-full bg-primary/15 px-2 py-0.5 text-[11px] font-medium text-primary">
          <Fa name="lock" className="text-[9px]" />
          {chip}
        </span>
      )}
    </div>
  );
}

function AvatarImage({ id, size }: { id: PersonId; size: number }) {
  return (
    <Image
      src={`/avatars/default/${people[id].avatar}.png`}
      alt=""
      width={size}
      height={size}
      draggable={false}
      className="rounded-full"
    />
  );
}

function VoiceTile({
  id,
  speaking,
  muted,
  camera,
}: {
  id: PersonId;
  speaking?: boolean;
  muted?: boolean;
  camera?: boolean;
}) {
  return (
    <div
      className={`relative flex-1 overflow-hidden rounded-lg border transition-all duration-200 ${
        speaking ? "border-primary/40 ring-2 ring-primary/50" : "border-white/5"
      }`}
    >
      <div className="flex h-full items-center justify-center py-4">
        <AvatarImage id={id} size={56} />
      </div>
      <div className="absolute bottom-2 left-2 flex items-center gap-1.5 rounded-md bg-black/50 px-2 py-1">
        <span className="text-xs font-medium">{people[id].name}</span>
        {camera && <Video className="size-3 text-primary" />}
        {muted ? (
          <MicOff className="size-3.5 text-white/70" />
        ) : camera ? null : (
          <Mic className="size-3.5 text-primary" />
        )}
      </div>
    </div>
  );
}

function VoiceFragment() {
  const [micOn, setMicOn] = useState(true);
  const [deafened, setDeafened] = useState(false);
  const [screenOn, setScreenOn] = useState(false);
  const [cameraOn, setCameraOn] = useState(false);
  const [left, setLeft] = useState(false);

  const idleClass =
    "flex size-11 cursor-pointer items-center justify-center rounded-full bg-white/8 text-foreground/80 transition-all duration-150 hover:bg-white/15 [&>svg]:size-4";
  const onClass =
    "flex size-11 cursor-pointer items-center justify-center rounded-full bg-primary text-[hsl(220_12%_7%)] shadow-md shadow-primary/25 transition-all duration-150 [&>svg]:size-4";
  const offClass =
    "flex size-11 cursor-pointer items-center justify-center rounded-full bg-destructive/90 text-white shadow-md shadow-destructive/25 transition-all duration-150 [&>svg]:size-4";

  return (
    <>
      <PanelHeader
        icon={<SpeakerIcon />}
        label="Lounge"
        chip="Encrypted call"
      />
      {left ? (
        <div className="flex flex-1 flex-col items-center justify-center gap-3">
          <p className="text-sm text-muted-foreground">You left the room.</p>
          <button
            type="button"
            onClick={() => setLeft(false)}
            className="cursor-pointer rounded-full bg-primary px-5 py-2 text-sm font-medium text-[hsl(220_12%_7%)] transition-colors hover:bg-primary-hover"
          >
            Rejoin
          </button>
        </div>
      ) : (
        <>
          <div className="flex min-h-0 flex-1 items-stretch gap-3 p-4">
            <VoiceTile id="sam" speaking />
            <VoiceTile id="kai" muted />
            {cameraOn && <VoiceTile id={me} camera />}
          </div>
          <div className="flex items-center justify-center gap-2 px-4 pb-4">
            <button
              type="button"
              aria-pressed={micOn}
              aria-label={micOn ? "Mute yourself" : "Unmute yourself"}
              onClick={() => setMicOn((v) => !v)}
              className={micOn ? onClass : offClass}
            >
              {micOn ? <Mic /> : <MicOff />}
            </button>
            <button
              type="button"
              aria-pressed={deafened}
              aria-label={deafened ? "Undeafen" : "Deafen"}
              onClick={() => setDeafened((v) => !v)}
              className={deafened ? offClass : idleClass}
            >
              <Headphones />
            </button>
            <button
              type="button"
              aria-pressed={screenOn}
              aria-label="Share your screen"
              onClick={() => setScreenOn((v) => !v)}
              className={screenOn ? onClass : idleClass}
            >
              <MonitorUp />
            </button>
            <button
              type="button"
              aria-pressed={cameraOn}
              aria-label="Turn your camera on"
              onClick={() => setCameraOn((v) => !v)}
              className={cameraOn ? onClass : idleClass}
            >
              <Video />
            </button>
            <button
              type="button"
              aria-label="Disconnect"
              onClick={() => setLeft(true)}
              className="flex size-11 cursor-pointer items-center justify-center rounded-full bg-destructive/90 text-white shadow-md shadow-destructive/25 transition-all duration-150 [&>svg]:size-4"
            >
              <PhoneOff />
            </button>
          </div>
        </>
      )}
    </>
  );
}

function FederationFragment() {
  const [joined, setJoined] = useState(false);

  return (
    <>
      <PanelHeader icon={<Globe />} label="Add a space" />
      <div className="flex flex-1 flex-col justify-center gap-3 p-4">
        <div className="flex items-center gap-2.5 rounded-lg border border-white/10 bg-card/60 p-2.5">
          <span className="flex size-9 shrink-0 items-center justify-center rounded-md bg-primary/30 text-xs font-bold">
            K
          </span>
          <div className="min-w-0 flex-1">
            <div className="truncate text-sm font-medium">Kite Club</div>
            <div className="truncate font-mono text-[11px] text-muted-foreground">
              on fern.chat
            </div>
          </div>
          <button
            type="button"
            onClick={() => setJoined((v) => !v)}
            className={`flex cursor-pointer items-center gap-1 rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
              joined
                ? "border border-primary/40 bg-card/70 text-foreground"
                : "bg-primary text-[hsl(220_12%_7%)] hover:bg-primary-hover"
            }`}
          >
            {joined && (
              <Check className="size-3.5 text-primary" aria-hidden="true" />
            )}
            {joined ? "Joined" : "Join"}
          </button>
        </div>
        <div className="flex items-center gap-2.5 rounded-lg border border-white/5 bg-card/70 px-2.5 py-2">
          <AvatarImage id={me} size={24} />
          <span className="min-w-0 flex-1 truncate font-mono text-xs text-foreground/90">
            {people[me].name}@strafe.chat
          </span>
          <span className="size-2 rounded-full bg-primary" />
        </div>
        <p className="px-0.5 text-xs leading-relaxed text-muted-foreground">
          {joined
            ? "You're in. Kite Club lives on fern.chat, your account still lives here."
            : "Your account works on every instance. Join spaces wherever they live."}
        </p>
      </div>
    </>
  );
}

const PM_SNIPPET = privateMessages[0].messages;

const QUICK_REACTIONS = ["👍", "❤️", "🔥", "😂", "🎉", "👀"];

function MessageFragment() {
  const [reacted, setReacted] = useState<Record<string, boolean>>({});
  const [extras, setExtras] = useState<Record<number, Reaction[]>>({});
  const [pickerFor, setPickerFor] = useState<string | null>(null);
  const [replying, setReplying] = useState<number | null>(null);
  const [draft, setDraft] = useState("");
  const [sent, setSent] = useState<Message[]>([]);

  const messages = [...PM_SNIPPET, ...sent].map((m, i) => ({
    ...m,
    reactions: [...(m.reactions ?? []), ...(extras[i] ?? [])],
  }));
  const send = () => {
    const text = draft.trim();
    if (!text) return;
    setSent((m) => [
      ...m,
      {
        author: me,
        time: "9:41 AM",
        text: text.slice(0, 400),
        ...(replying !== null ? { replyTo: replying } : {}),
      },
    ]);
    setDraft("");
    setReplying(null);
  };
  const addReaction = (emoji: string, i: number) => {
    const target = messages[i];
    if (!target) {
      setPickerFor(null);
      return;
    }
    if ((target.reactions ?? []).some((r) => r.emoji === emoji)) {
      setReacted((s) => ({ ...s, [`pm:${i}:${emoji}`]: true }));
      setPickerFor(null);
      return;
    }
    const baseCount = PM_SNIPPET.length;
    if (i < baseCount) {
      setExtras((m) => ({
        ...m,
        [i]: [...(m[i] ?? []), { emoji, count: 1, mine: true }],
      }));
    } else {
      setSent((m) => {
        const idx = i - baseCount;
        const copy = [...m];
        const targetMessage = copy[idx];
        copy[idx] = {
          ...targetMessage,
          reactions: [...(targetMessage.reactions ?? []), { emoji, count: 1, mine: true }],
        };
        return copy;
      });
    }
    setPickerFor(null);
  };

  return (
    <>
      <header className="flex h-11 shrink-0 items-center gap-2 border-b border-white/5 px-3">
        <AvatarImage id="jun" size={24} />
        <span className="text-sm font-semibold">{people.jun.name}</span>
        <span className="flex items-center gap-1 rounded-full bg-primary/15 px-2 py-0.5 text-[11px] font-medium text-primary">
          <Fa name="lock" className="text-[9px]" />
          End-to-end encrypted
        </span>
      </header>
      <div className="flex min-h-0 flex-1 flex-col overflow-y-auto px-2 py-2">
        {messages.map((m, i) => {
          const pickerId = `pm:${i}`;
          return (
            <div key={i} className="group relative -mx-1 flex gap-2.5 rounded-md px-1 py-0.5">
              <div className="w-8 shrink-0 pt-0.5">
                <AvatarImage id={m.author} size={24} />
              </div>
              <div className="min-w-0 flex-1">
                {typeof m.replyTo === "number" && messages[m.replyTo] && (
                  <div className="relative mb-1 flex h-5 min-w-0 items-center gap-1.5 text-xs">
                    <span className="absolute top-2.5 -left-8.25 h-3 w-7 rounded-tl-md border-l-2 border-t-2 border-border" />
                    <AvatarImage id={messages[m.replyTo].author} size={16} />
                    <span className="shrink-0 font-semibold text-foreground/90">
                      {people[messages[m.replyTo].author].name}
                    </span>
                    <span className="truncate text-muted-foreground">
                      {messages[m.replyTo].text}
                    </span>
                  </div>
                )}
                <div className="flex items-baseline gap-2">
                  <span className="truncate text-sm font-semibold">{people[m.author].name}</span>
                  <span className="shrink-0 text-[11px] text-muted-foreground">{m.time}</span>
                </div>
                <p className="text-sm leading-relaxed wrap-break-word text-foreground/90">
                  <EmojiText text={m.text} />
                </p>
                {m.reactions.map((r) => {
                  const k = `pm:${i}:${r.emoji}`;
                  const mine = !!r.mine !== !!reacted[k];
                  const count = r.count + (reacted[k] ? (r.mine ? -1 : 1) : 0);
                  if (count <= 0) return null;
                  return (
                    <button
                      key={r.emoji}
                      type="button"
                      onClick={() => setReacted((s) => ({ ...s, [k]: !s[k] }))}
                      className={`mt-1 mr-1 flex h-6 items-center gap-1 rounded-full border px-1.5 text-xs transition-transform ${
                        mine
                          ? "reaction-pop border-primary/60 bg-primary/15 text-primary"
                          : "border-border/70 bg-card/40 text-foreground"
                      }`}
                    >
                      <EmojiText text={r.emoji} size={13} />
                      <span className="tabular-nums">{count}</span>
                    </button>
                  );
                })}
              </div>
              <div
                className={`absolute -top-2 right-2 z-10 ${
                  pickerFor === pickerId ? "flex" : "hidden group-hover:flex"
                } items-center gap-0.5 rounded-[10px] border border-border bg-popover p-0.5 shadow-xl shadow-black/40`}
              >
                {pickerFor === pickerId
                  ? QUICK_REACTIONS.map((e) => (
                      <button
                        key={e}
                        type="button"
                        aria-label={`React with ${e}`}
                        onClick={() => addReaction(e, i)}
                        className="flex size-7 cursor-pointer items-center justify-center rounded-md transition-transform hover:scale-110 hover:bg-accent"
                      >
                        <EmojiText key={`${e}-${pickerFor}`} text={e} size={16} />
                      </button>
                    ))
                  : (
                    <>
                      <button
                        type="button"
                        aria-label="Add a reaction"
                        onClick={() => setPickerFor(pickerId)}
                        className="flex size-7 cursor-pointer items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                      >
                        <SmilePlus className="size-4" />
                      </button>
                      <button
                        type="button"
                        aria-label="Reply"
                        onClick={() => setReplying(i)}
                        className="flex size-7 cursor-pointer items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                      >
                        <Fa name="reply" />
                      </button>
                    </>
                  )}
              </div>
            </div>
          );
        })}
      </div>
      <div className="shrink-0 px-2 pb-3">
        {replying !== null && (
          <div className="mb-1 flex items-center gap-2 rounded-t-[10px] border border-b-0 border-input bg-card/40 px-2.5 py-1 text-xs text-muted-foreground">
            <Fa name="reply" />
            <span>
              Reply to{" "}
              <span className="font-semibold text-foreground">
                {people[messages[replying]?.author ?? "jun"].name}
              </span>
            </span>
            <button
              type="button"
              aria-label="Cancel reply"
              onClick={() => setReplying(null)}
              className="ml-auto flex size-5 cursor-pointer items-center justify-center rounded text-muted-foreground hover:bg-accent hover:text-foreground"
            >
              <X className="size-3.5" />
            </button>
          </div>
        )}
        <div className="flex items-center gap-1 rounded-[10px] border border-input bg-card/40 px-1">
          <input
            type="text"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && send()}
            placeholder="Message jun"
            aria-label="Message input"
            className="min-w-0 flex-1 bg-transparent px-2 text-sm text-foreground outline-none placeholder:text-muted-foreground"
          />
          <button
            type="button"
            aria-label="Send message"
            onClick={send}
            className="flex size-7 shrink-0 cursor-pointer items-center justify-center rounded-full bg-primary text-[hsl(220_12%_7%)] transition-transform active:scale-90"
          >
            <Send className="size-3.5 -rotate-90" />
          </button>
        </div>
      </div>
    </>
  );
}

const THEMES = ["Dark", "Midnight", "Paper"] as const;

const DISCORD_PATH =
  "M216.856339,16.5966031 C200.285002,8.84328665 182.566144,3.2084988 164.041564,0 C161.766523,4.11318106 159.108624,9.64549908 157.276099,14.0464379 C137.583995,11.0849896 118.072967,11.0849896 98.7430163,14.0464379 C96.9108417,9.64549908 94.1925838,4.11318106 91.8971895,0 C73.3526068,3.2084988 55.6133949,8.86399117 39.0420583,16.6376612 C5.61752293,67.146514 -3.4433191,116.400813 1.08711069,164.955721 C23.2560196,181.510915 44.7403634,191.567697 65.8621325,198.148576 C71.0772151,190.971126 75.7283628,183.341335 79.7352139,175.300261 C72.104019,172.400575 64.7949724,168.822202 57.8887866,164.667963 C59.7209612,163.310589 61.5131304,161.891452 63.2445898,160.431257 C105.36741,180.133187 151.134928,180.133187 192.754523,160.431257 C194.506336,161.891452 196.298154,163.310589 198.110326,164.667963 C191.183787,168.842556 183.854737,172.420929 176.223542,175.320965 C180.230393,183.341335 184.861538,190.991831 190.096624,198.16893 C211.238746,191.588051 232.743023,181.531619 254.911949,164.955721 C260.227747,108.668201 245.831087,59.8662432 216.856339,16.5966031 Z M85.4738752,135.09489 C72.8290281,135.09489 62.4592217,123.290155 62.4592217,108.914901 C62.4592217,94.5396472 72.607595,82.7145587 85.4738752,82.7145587 C98.3405064,82.7145587 108.709962,94.5189427 108.488529,108.914901 C108.508531,123.290155 98.3405064,135.09489 85.4738752,135.09489 Z M170.525237,135.09489 C157.88039,135.09489 147.510584,123.290155 147.510584,108.914901 C147.510584,94.5396472 157.658606,82.7145587 170.525237,82.7145587 C183.391518,82.7145587 193.761324,94.5189427 193.539891,108.914901 C193.539891,123.290155 183.391518,135.09489 170.525237,135.09489 Z";

function DiscordIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 -28.5 256 256"
      aria-hidden="true"
      className={className}
      fill="#5865F2"
    >
      <path d={DISCORD_PATH} />
    </svg>
  );
}

const ROLE_PALETTE = ["#6a8fd4", "#c2678f", "#4f9d69", "#c8a24b"];

function RolesFragment() {
  const [roles, setRoles] = useState([
    { name: "Staff", color: "#6a8fd4", count: 3 },
    { name: "Mr. Bot", color: "#1c1e22", count: 1, bot: true },
    { name: "@everyone", color: "#8b8f8c", count: null },
  ]);
  const [selected, setSelected] = useState(1);
  const [newName, setNewName] = useState("");
  const [colorOpen, setColorOpen] = useState(false);
  const selectedRole = roles[selected];
  const isBase = selected === roles.length - 1 && selectedRole.count === null;

  const sidebar = [
    {
      label: "Playtesters",
      items: [
        "Overview",
        "System",
        "Discover",
        "Roles & permissions",
        "Emojis",
      ],
    },
    {
      label: "Moderation",
      items: ["Moderation", "Members", "Invites", "Bans", "Audit log"],
    },
  ];

  const addRole = () => {
    const name = newName.trim();
    if (!name || roles.some((r) => r.name === name)) return;
    const color = ROLE_PALETTE[roles.length % ROLE_PALETTE.length];
    setRoles((prev) => {
      const next = [...prev];
      next.splice(next.length - 1, 0, { name, color, count: 0 });
      return next;
    });
    setSelected(roles.length - 1);
    setNewName("");
  };

  const navIcon = (item: string) => {
    const map: Record<string, ReactNode> = {
      Overview: <SlidersHorizontal className="size-3" />,
      System: <Megaphone className="size-3" />,
      Discover: <Fa name="compass" className="text-[10px]" />,
      "Roles & permissions": <ShieldCheck className="size-3" />,
      Emojis: <Fa name="face-smile" className="text-[10px]" />,
      Moderation: <Shield className="size-3" />,
      Members: <Fa name="user-group" className="text-[10px]" />,
      Invites: <Link2 className="size-3" />,
      Bans: <Ban className="size-3" />,
      "Audit log": <FileText className="size-3" />,
    };
    return map[item];
  };

  return (
    <>
      <aside aria-label="Space settings" className="flex w-37 shrink-0 flex-col overflow-y-auto gap-1 border-r border-white/5 p-1.5">
        {sidebar.map((group) => (
          <div key={group.label}>
            <div className="px-1.5 pt-2 pb-1 text-[8px] font-semibold uppercase tracking-widest text-muted-foreground/70">
              {group.label}
            </div>
            {group.items.map((item) => {
              const active = item === "Roles & permissions";
              return (
                <div
                  key={item}
                  aria-current={active ? "page" : undefined}
                  className={`flex items-center gap-1.5 rounded-full px-2 py-0.75 text-[10px] ${
                    active ? "bg-primary/15 font-medium text-foreground" : "text-muted-foreground"
                  }`}
                >
                  <span className={active ? "text-primary" : "text-muted-foreground"}>
                    {navIcon(item)}
                  </span>
                  <span className="min-w-0 flex-1 truncate">{item}</span>
                </div>
              );
            })}
          </div>
        ))}
      </aside>

      <div className="relative flex min-w-0 flex-1 flex-col p-2.5">
        <span className="absolute top-1.5 left-2 text-[9px] text-muted-foreground/70">
          ESC to close
        </span>
        <button
          type="button"
          aria-label="Close settings"
          className="absolute top-1.5 right-1.5 flex size-5 cursor-pointer items-center justify-center rounded text-muted-foreground hover:bg-accent hover:text-foreground"
        >
          <X className="size-3" />
        </button>

        <div className="px-6 pt-1.5">
          <h4 className="text-sm font-semibold text-foreground">Roles & permissions</h4>
          <p className="truncate text-[10px] text-muted-foreground">
            Create roles, set what they can do, and decide who has them.
          </p>
        </div>

        <div className="grid min-h-0 flex-1 grid-cols-1 gap-1.5 px-2.5 pt-2 text-[12px] @sm:grid-cols-[3fr_4fr] @sm:gap-2">
          <div className="flex flex-col gap-1.5 min-h-0">
            <div className="text-[8px] font-semibold uppercase tracking-widest text-muted-foreground">Roles</div>
            <div className="rounded-lg bg-card/50 p-1">
              {roles.slice(0, -1).map((r) => {
                const idx = roles.indexOf(r);
                const active = selected === idx;
                return (
                  <button
                    key={r.name}
                    type="button"
                    onClick={() => setSelected(idx)}
                    aria-pressed={active}
                    className={`flex w-full cursor-pointer items-center gap-1.5 rounded-md px-1.5 py-1 text-start transition-colors ${
                      active ? "bg-background/80 shadow-inner" : "hover:bg-accent/60"
                    }`}
                  >
                    {active && (
                      <span className="grid w-2 shrink-0 grid-cols-2 gap-0.5" aria-hidden="true">
                        {[...Array(4)].map((_, d) => (
                          <span key={d} className="block size-0.5 rounded-full bg-muted-foreground/70" />
                        ))}
                      </span>
                    )}
                    <span className="size-2 shrink-0 rounded-full" style={{ background: r.color }} />
                    <span className="min-w-0 flex-1 truncate">{r.name}</span>
                    {r.bot && (
                      <span className="shrink-0 rounded bg-primary px-1 py-px text-[8px] font-semibold text-[hsl(220_12%_7%)]">
                        BOT
                      </span>
                    )}
                    {r.count !== null && (
                      <span className="shrink-0 font-mono text-[9px] text-muted-foreground">{r.count}</span>
                    )}
                  </button>
                );
              })}
              <div className="flex items-center gap-1.5 rounded-md px-1.5 py-1">
                <span className="size-2 shrink-0 rounded-full bg-foreground/70" />
                <span className="min-w-0 flex-1 truncate text-muted-foreground">@everyone</span>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <input
                type="text"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && addRole()}
                placeholder="New role name"
                aria-label="New role name"
                className="min-w-0 flex-1 rounded-md border border-input bg-background/60 px-1.5 py-1 text-[11px] text-foreground outline-none placeholder:text-muted-foreground focus:border-primary/50"
              />
              <button
                type="button"
                onClick={addRole}
                className="flex shrink-0 cursor-pointer items-center gap-0.5 rounded-md bg-primary px-1.5 py-1 text-[11px] font-medium text-[hsl(220_12%_7%)] transition-colors hover:bg-primary-hover"
              >
                <Plus className="size-3" />
                Add
              </button>
            </div>
          </div>

          <div className="hidden flex-col gap-1.5 min-h-0 @sm:flex">
            <div className="text-[11px] text-muted-foreground">
              Edit{" "}
              <span className="font-semibold text-primary">
                {selectedRole?.name === "@everyone" ? "everyone" : selectedRole?.name}
              </span>
            </div>
            <div className="flex items-center gap-1 rounded-md bg-primary/10 px-1.5 py-1 text-[9px] leading-snug text-foreground/80">
              <span className="text-primary" aria-hidden="true">
                <Fa name="circle-plus" className="text-[9px]" />
              </span>
              <span>
                A bot can only give out roles below its own. Drag it above the
                roles it should hand out.
              </span>
            </div>
            <div className="flex items-center gap-0.5">
              <span className="flex h-4.5 items-center rounded-full bg-white/8 px-2 text-[9px] font-medium text-foreground">
                Display
              </span>
              {["Permissions", "Members", "Room"].map((t) => (
                <span key={t} className="flex h-4.5 items-center px-1.5 text-[9px] text-muted-foreground">
                  {t}
                </span>
              ))}
            </div>
            <label className="text-[9px] text-muted-foreground">Role name</label>
            <input
              type="text"
              value={selectedRole?.name ?? ""}
              onChange={(e) => {
                if (isBase) return;
                setRoles((prev) =>
                  prev.map((r, idx) => (idx === selected ? { ...r, name: e.target.value } : r)),
                );
              }}
              aria-label="Role name"
              className="rounded-md border border-input bg-background/70 px-1.5 py-1 text-[11px] text-foreground outline-none focus:border-primary/50"
            />
            <label className="text-[9px] text-muted-foreground">Role color</label>
            <button
              type="button"
              onClick={() => setColorOpen((v) => !v)}
              aria-expanded={colorOpen}
              className="flex cursor-pointer items-center gap-1.5 rounded-md border border-input bg-background/70 px-1.5 py-1"
            >
              <span className="size-3 rounded-full" style={{ background: selectedRole?.color }} />
              <span className="font-mono text-[10px] text-muted-foreground">
                {selectedRole?.color}
              </span>
              <span className="ml-auto text-muted-foreground">
                <ChevronDownIcon className="size-3" />
              </span>
            </button>
            {colorOpen && (
              <div className="flex items-center gap-1 rounded-md border border-white/5 bg-background/80 px-1.5 py-1">
                {ROLE_PALETTE.map((c) => (
                  <button
                    key={c}
                    type="button"
                    aria-label={`Set color ${c}`}
                    onClick={() => {
                      if (isBase) return;
                      setRoles((prev) =>
                        prev.map((r, idx) => (idx === selected ? { ...r, color: c } : r)),
                      );
                    }}
                    className="grid size-4 cursor-pointer place-items-center rounded-full"
                  >
                    <span
                      aria-hidden="true"
                      className="size-2.5 rounded-full"
                      style={{ background: c }}
                    />
                  </button>
                ))}
                <span className="truncate font-mono text-[9px] text-muted-foreground">
                  {selectedRole?.color}
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

const FORUM_THREADS = [
  { tag: "Bug", tagColor: "#c2678f", tagColorLight: "#f2a9cb", title: "Voice crackles on Linux builds", replies: 6, author: "kai" },
  { tag: "Feedback", tagColor: "#c8a24b", tagColorLight: "#e6c98a", title: "Member list contrast could go up a step", replies: 11, author: "river" },
  { tag: "Guide", tagColor: "#4f9d69", tagColorLight: "#93d3a5", title: "Making a theme in about ten minutes", replies: 31, author: "tess" },
];

function ForumFragment() {
  return (
    <>
      <PanelHeader icon={<HashIcon />} label="feedback" chip="Forum" />
      <div className="grid min-h-0 flex-1 gap-2 p-3">
        {FORUM_THREADS.map((t) => (
          <button
            key={t.title}
            type="button"
            className="flex cursor-pointer items-center gap-2.5 rounded-lg border border-white/5 bg-card/50 px-3 py-2 text-left transition-colors hover:border-primary/30 hover:bg-card/80"
          >
            <span
              className="rounded-full px-2 py-0.5 text-[10px] font-semibold"
              style={{ background: `${t.tagColor}26`, color: t.tagColorLight }}
            >
              {t.tag}
            </span>
            <span className="min-w-0 flex-1 truncate text-[13px] font-medium">{t.title}</span>
            <AvatarImage id={t.author as PersonId} size={24} />
            <span className="shrink-0 font-mono text-[10px] text-muted-foreground">
              {t.replies} replies
            </span>
          </button>
        ))}
      </div>
    </>
  );
}

function BridgeFragment() {
  return (
    <>
      <header className="flex h-11 shrink-0 items-center gap-2 border-b border-white/5 px-3">
        <HashIcon />
        <span className="text-sm font-semibold">general</span>
        <span className="ml-auto flex items-center gap-1.5 rounded-full border border-white/10 bg-card/60 px-2 py-0.5 text-[11px] font-medium text-muted-foreground">
          <DiscordIcon className="h-3 w-3.5 shrink-0" />
          <ArrowLeftRight className="size-3 text-foreground/60" />
          <Image
            src="/favicon.ico"
            alt=""
            width={12}
            height={12}
            className="rounded-full"
          />
          <span className="text-primary">Linked</span>
        </span>
      </header>
      <div className="flex min-h-0 flex-1 flex-col justify-center gap-2 p-3 text-[13px]">
        <div className="flex items-center gap-2.5 rounded-lg border border-white/5 bg-card/40 px-2.5 py-2">
          <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-[#5865F2]/25">
            <DiscordIcon className="size-3" />
          </span>
          <p className="min-w-0 flex-1 truncate text-foreground/90">
            <span className="font-medium text-[#9aa8f5]">jellybean</span>
            <span className="text-muted-foreground"> from Discord:</span> anyone
            here from the server?
          </p>
        </div>
        <div className="flex items-center gap-2.5 rounded-lg border border-white/5 bg-card/40 px-2.5 py-2">
          <AvatarImage id="sam" size={24} />
          <p className="min-w-0 flex-1 truncate text-foreground/90">
            <span className="font-medium text-primary">sam</span>: of course, say
            hi over there too
          </p>
        </div>
        <div
          className="flex items-center justify-center gap-1.5 py-0.5"
          aria-hidden="true"
        >
          <span className="flex size-7 items-center justify-center rounded-md bg-[#5865F2]/20">
            <DiscordIcon className="size-4" />
          </span>
          <ArrowLeftRight className="size-3.5 text-foreground/60" />
          <span className="flex size-7 items-center justify-center rounded-md bg-primary/15">
            <Image
              src="/favicon.ico"
              alt=""
              width={16}
              height={16}
              className="rounded-md"
            />
          </span>
        </div>
      </div>
    </>
  );
}

function AppearanceFragment() {
  const [theme, setTheme] = useState(0);
  const [provider, setProvider] = useState(0);
  const [scale, setScale] = useState(100);
  const [css, setCss] = useState(":root {\n  --radius: 14px;\n}");
  const [radius, setRadius] = useState(14);

  const applyCss = (value: string) => {
    setCss(value);
    const match = value.match(/--radius:\s*(\d{1,3})px/);
    if (match) {
      setRadius(Math.min(40, Number(match[1])));
    }
  };

  const providerId = EMOJI_PROVIDERS[provider].id;

  return (
    <>
      <PanelHeader icon={<Palette />} label="Appearance" />
      <div className="flex flex-1 flex-col justify-center gap-2 p-3 text-[13px]">
        <div className="flex items-center justify-between rounded-lg bg-card/40 px-3 py-2">
          <span>{THEMES[theme]}</span>
          <div className="flex items-center gap-1.5">
            {["hsl(220 12% 12%)", "hsl(262 20% 34%)", "hsl(40 25% 90%)"].map(
              (color, i) => (
                <button
                  key={color}
                  type="button"
                  aria-label={`${THEMES[i]} theme`}
                  aria-pressed={theme === i}
                  onClick={() => setTheme(i)}
                  className="grid size-6 cursor-pointer place-items-center rounded-full"
                >
                  <span
                    aria-hidden="true"
                    className={`block size-4 rounded-full border border-white/20 transition-shadow ${
                      theme === i
                        ? "ring-2 ring-primary ring-offset-2 ring-offset-[hsl(220_12%_7%)]"
                        : "hover:ring-1 hover:ring-white/40"
                    }`}
                    style={{ background: color }}
                  />
                </button>
              ),
            )}
          </div>
        </div>
        <button
          type="button"
          onClick={() => setProvider((p) => (p + 1) % EMOJI_PROVIDERS.length)}
          className="flex cursor-pointer items-center justify-between rounded-lg bg-card/40 px-3 py-2 transition-colors hover:bg-card/70"
        >
          <span>Emoji set</span>
          <span className="flex items-center gap-1.5 text-foreground/90">
            <ProviderEmoji emoji="😀" provider={providerId} size={16} />
            {EMOJI_PROVIDERS[provider].name}
            <ChevronDownIcon className="size-3.5 text-muted-foreground" />
          </span>
        </button>
        <div className="flex items-center justify-between rounded-lg bg-card/40 px-3 py-2">
          <span>Font scale</span>
          <div className="flex items-center gap-2">
            <input
              type="range"
              min={80}
              max={130}
              value={scale}
              onChange={(e) => setScale(Number(e.target.value))}
              aria-label="Font scale"
              className="w-20"
              style={{ accentColor: "var(--color-primary)" }}
            />
            <span className="w-8 text-right font-mono text-[11px] text-muted-foreground">
              {scale}%
            </span>
          </div>
        </div>
        <textarea
          value={css}
          onChange={(e) => applyCss(e.target.value)}
          aria-label="Custom CSS"
          spellCheck={false}
          rows={3}
          className="rounded-lg border border-white/5 bg-background/60 px-3 py-2 font-mono text-[11px] leading-relaxed text-foreground/80 outline-none transition-colors focus:border-primary/50"
        />
      </div>
      <span
        aria-hidden="true"
        style={{ borderRadius: radius }}
        className="pointer-events-none absolute bottom-6 right-6 size-6 border-2 border-primary/60"
      />
    </>
  );
}

const BOT_CODE = [
  'import { Client } from "strafe.js";',
  "",
  "const client = new Client();",
  "",
  'client.on("ready", ({ user, spaces }) => {',
  "  console.log(`ready as ${user.username}, in ${spaces.length} spaces`);",
  "});",
  "",
  "client.login(process.env.STRAFE_TOKEN);",
].join("\n");

function BotFragment() {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 1800);
    return () => clearTimeout(timer);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(BOT_CODE);
    } catch {
      const box = document.createElement("textarea");
      box.value = BOT_CODE;
      document.body.appendChild(box);
      box.select();
      document.execCommand("copy");
      box.remove();
    }
    setCopied(true);
  };

  return (
    <>
      <div className="flex items-center gap-2 border-b border-white/5 bg-card/40 px-4 py-2">
        <Terminal className="size-3.5 text-muted-foreground" />
        <span className="font-mono text-xs text-muted-foreground">bot.js</span>
        <button
          type="button"
          onClick={copy}
          className="ml-auto flex cursor-pointer items-center gap-1 rounded-md px-2 py-1 text-xs text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
        >
          {copied ? (
            <Check className="size-3.5 text-primary" />
          ) : (
            <Copy className="size-3.5" />
          )}
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <div className="flex flex-1 flex-col justify-center overflow-x-auto p-4 font-mono text-[12px] leading-relaxed">
        <pre>
          <code className="block">
            <div className="text-foreground/90">
              <span className="text-primary">import</span> {"{ Client }"}{" "}
              <span className="text-primary">from</span>{" "}
              <span className="text-(--code-string)">
                &quot;strafe.js&quot;
              </span>
              ;
            </div>
            <div className="h-3" />
            <div className="text-foreground/90">
              <span className="text-primary">const</span> client ={" "}
              <span className="text-primary">new</span> Client();
            </div>
            <div className="h-3" />
            <div className="text-foreground/90">
              client.<span className="text-foreground/60">on</span>(
              <span className="text-(--code-string)">
                &quot;ready&quot;
              </span>
              , ({"{ user, spaces }"}) =&gt; {"{"}
            </div>
            <div className="text-foreground/90 ps-5">
              console.
              <span className="text-foreground">log</span>(
              <span className="text-(--code-string)">
                `ready as {"${user.username}"}, in {"${spaces.length}"} spaces`
              </span>
              );
            </div>
            <div className="text-foreground/90">{"});"}</div>
            <div className="h-3" />
            <div className="text-foreground/90">
              client.<span className="text-foreground/60">login</span>
              (process.env.STRAFE_TOKEN);
            </div>
          </code>
        </pre>
      </div>
      <div className="flex items-center gap-2 border-t border-white/5 px-4 py-3">
        <span className="rounded-md border border-white/10 px-2 py-0.5 text-xs text-muted-foreground">
          Gateway events
        </span>
        <span className="rounded-md border border-white/10 px-2 py-0.5 text-xs text-muted-foreground">
          REST + WebSocket
        </span>
        <a
          href="https://github.com/StrafeChat/strafe.js"
          target="_blank"
          rel="noreferrer"
          className="ml-auto font-mono text-xs text-primary hover:underline"
        >
          github.com/StrafeChat/strafe.js
        </a>
      </div>
    </>
  );
}

function DiscoverFragment() {
  const [query, setQuery] = useState("");
  const [joined, setJoined] = useState<string[]>([]);
  const listing = (name: string) =>
    DISCOVER_SPACES.find((s) => s.name === name);
  const shown = DISCOVER_SPACES.filter((s) =>
    [s.name, s.description, ...s.tags].join(" ").toLowerCase().includes(query.trim().toLowerCase()),
  );
  return (
    <>
      <div className="flex items-center gap-2 px-3 pt-2.5 text-[11px]">
        <span className="flex h-5 items-center rounded-full bg-accent px-2 font-medium text-foreground">
          Spaces
        </span>
        {["Bots", "Themes"].map((t) => (
          <span key={t} className="flex h-5 items-center px-1.5 text-muted-foreground">
            {t}
          </span>
        ))}
        <span className="ml-auto truncate text-[9px] text-muted-foreground">
          Administrators review every listing.
        </span>
      </div>
      <div className="px-3 pt-2">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by name, tagline or tag"
          aria-label="Search spaces"
          className="w-full rounded-md border border-input bg-background/60 px-2 py-1 text-[11px] text-foreground outline-none placeholder:text-muted-foreground focus:border-primary/50"
        />
      </div>
      <div className="flex flex-1 flex-col gap-1.5 p-2.5">
        {shown.map((s) => (
          <div
            key={s.name}
            className="flex min-w-0 items-center gap-2 rounded-lg border border-white/5 bg-card/50 p-1.5"
          >
            <span
              aria-hidden="true"
              className="grid h-10 w-16 shrink-0 place-items-center rounded-md text-[9px] font-bold text-white/80"
              style={{ background: s.banner }}
            >
              {s.wordmark}
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-[11px] font-semibold text-foreground">
                {s.name}
              </span>
              <span className="block truncate text-[9px] text-muted-foreground">
                {s.online} online · {s.members} members — {s.description}
              </span>
              <span className="mt-0.5 flex flex-wrap gap-0.5">
                {s.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded bg-white/6 px-1 text-[8px] text-muted-foreground"
                  >
                    {t}
                  </span>
                ))}
              </span>
            </span>
            <button
              type="button"
              aria-pressed={joined.includes(s.name)}
              onClick={() => {
                const space = listing(s.name);
                if (!space || joined.includes(space.name)) return;
                setJoined((prev) => [...prev, space.name]);
              }}
              className={`shrink-0 cursor-pointer rounded-md px-2 py-1 text-[10px] font-medium transition-colors ${
                joined.includes(s.name)
                  ? "border border-white/10 text-foreground"
                  : "bg-primary text-[hsl(220_12%_7%)] hover:bg-primary-hover"
              }`}
            >
              {joined.includes(s.name) ? "Open" : "Join"}
            </button>
          </div>
        ))}
        {shown.length === 0 && (
          <p className="grid flex-1 place-items-center text-[11px] text-muted-foreground">
            No spaces match. Clear the search to see every listing.
          </p>
        )}
      </div>
    </>
  );
}

type DiscoverSpace = {
  name: string;
  wordmark: string;
  banner: string;
  online: number;
  members: number;
  description: string;
  tags: string[];
};

const DISCOVER_SPACES: DiscoverSpace[] = [
  {
    name: "Night Market",
    wordmark: "MARKET",
    banner: "linear-gradient(135deg, #8a4b2a, #d98e4a)",
    online: 9,
    members: 71,
    description: "Late-night snacks, street food and market days.",
    tags: ["food", "snacks", "late-night"],
  },
  {
    name: "Pixel Foundry",
    wordmark: "PIXEL",
    banner: "linear-gradient(135deg, #1c2f63, #3f6fc2)",
    online: 1,
    members: 13,
    description: "Palettes, sprites and weekly dithering jams.",
    tags: ["art", "pixel", "design"],
  },
  {
    name: "Rail Society",
    wordmark: "RAIL",
    banner: "linear-gradient(135deg, #4a3b28, #8a6b45)",
    online: 2,
    members: 12,
    description: "Model railways and layouts, big and small.",
    tags: ["trains", "hobbies"],
  },
];

export function AppFragments() {
  return (
    <section aria-labelledby="fragments-heading" className="relative px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <h2 id="fragments-heading" className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Pieces of the real app
          </h2>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-12">
          <Fragment
            wide
            icon={<MessageSquare className="size-4" />}
            title="Private messages"
            description="PMs are end-to-end encrypted by default. Not even your own server can read this."
          >
            <MessageFragment />
          </Fragment>

          <Fragment
            delay={80}
            icon={<Headphones className="size-4" />}
            title="Voice & video"
            description="Calls are end-to-end encrypted on every platform. Noise suppression runs on your machine, not on a server."
          >
            <VoiceFragment />
          </Fragment>

          <Fragment
            row
            wide
            icon={<Shield className="size-4" />}
            title="Roles & permissions"
            description="Stack roles by precedence, color them, and set exactly what each one can do, per space and per room."
          >
            <RolesFragment />
          </Fragment>

          <Fragment
            delay={80}
            icon={<MessagesSquare className="size-4" />}
            title="Forum rooms"
            description="A forum room turns messages into tagged threads with reply counts, so long answers stay easy to find."
          >
            <ForumFragment />
          </Fragment>

          <Fragment
            icon={<Palette className="size-4" />}
            title="Make it yours"
            description="Themes, emoji sets, text size and custom CSS, same as the real settings page."
          >
            <AppearanceFragment />
          </Fragment>

          <Fragment
            delay={80}
            wide
            icon={<Compass className="size-4" />}
            title="Discover"
            description="Find spaces and bots on any instance. Search the directory, then join in one click."
          >
            <DiscoverFragment />
          </Fragment>

          <Fragment
            icon={<Link2 className="size-4" />}
            title="Bridges"
            description="Rooms can bridge to Discord and other platforms, and messages flow both ways."
          >
            <BridgeFragment />
          </Fragment>

          <Fragment
            delay={80}
            wide
            icon={<Globe className="size-4" />}
            title="Federation"
            description="Every instance keeps its own domain, and they all talk to each other."
          >
            <FederationFragment />
          </Fragment>

          <Fragment
            full
            delay={160}
            icon={<Terminal className="size-4" />}
            title="Bots & developers"
            description="The official library lives at github.com/StrafeChat/strafe.js. Create a bot under Settings, then Developers, and log it in like this."
          >
            <BotFragment />
          </Fragment>
        </div>
      </div>
    </section>
  );
}
