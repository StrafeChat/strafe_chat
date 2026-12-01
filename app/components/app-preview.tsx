"use client";

import { Fragment, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import {
  me,
  people,
  privateMessages,
  spaces,
  type Message,
  type PersonId,
  type Room,
  type Space,
  type Status,
} from "@/app/components/preview/preview-data";
import { ChevronDownIcon, Fa, HashIcon, HouseIcon, PlusIcon, SpeakerIcon, type FaName } from "@/app/components/preview/icons";

/*
 * A working miniature of the Strafe client. It is laid out at the client's own size (the
 * desktop window it mirrors is 1280x820) with the client's own measurements, theme tokens and
 * default avatars, then scaled to fit the page, so it looks like the app rather than a
 * drawing of it.
 */

const WIDTH = 1280;
const HEIGHT = 820;

// The client's theme (web.strafe.chat src/index.css), scoped to the preview so the landing
// page keeps its own.
const clientTheme = {
  "--color-background": "hsl(220 12% 7%)",
  "--color-foreground": "hsl(210 20% 96%)",
  "--color-card": "hsl(220 10% 10%)",
  "--color-popover": "hsl(220 10% 11%)",
  "--color-primary": "hsl(142 32% 46%)",
  "--color-primary-foreground": "hsl(150 25% 97%)",
  "--color-muted": "hsl(220 8% 16%)",
  "--color-muted-foreground": "hsl(215 14% 72%)",
  "--color-accent": "hsl(220 10% 17%)",
  "--color-border": "hsl(220 8% 20%)",
  "--color-input": "hsl(220 8% 16%)",
  "--color-ring": "hsl(142 32% 50%)",
  fontFamily: 'system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
} as CSSProperties;

const statusColor: Record<Status, string> = {
  online: "bg-primary",
  idle: "bg-yellow-500",
  dnd: "bg-red-500",
  offline: "bg-muted-foreground",
};

const statusLabel: Record<Status, string> = {
  online: "Online",
  idle: "Idle",
  dnd: "Do Not Disturb",
  offline: "Offline",
};

type View = { kind: "space"; spaceId: string; roomId: string } | { kind: "pms"; pmId: string };

function firstTextRoom(space: Space): Room {
  return space.sections.flatMap((s) => s.rooms).find((r) => r.kind !== "voice")!;
}

function Avatar({ id, size, status, ring = "ring-card" }: { id: PersonId; size: number; status?: Status; ring?: string }) {
  const person = people[id];
  return (
    <span className="relative inline-flex shrink-0" style={{ width: size, height: size }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`/avatars/default/${person.avatar}.png`}
        alt=""
        width={size}
        height={size}
        draggable={false}
        className="size-full rounded-full object-cover"
      />
      {status && (
        <span
          className={`absolute -right-0.5 -bottom-0.5 rounded-full ring-[3px] ${ring} ${statusColor[status]}`}
          style={{ width: size * 0.34, height: size * 0.34 }}
        />
      )}
    </span>
  );
}

/** Message text with the client's #room and @user pills. */
function Body({ text, onRoom }: { text: string; onRoom: (name: string) => void }) {
  const parts = text.split(/(#[a-z][a-z-]*|@[a-z]+)/g);
  return (
    <>
      {parts.map((part, i) => {
        if (/^#[a-z]/.test(part)) {
          return (
            <button
              key={i}
              type="button"
              onClick={() => onRoom(part.slice(1))}
              className="cursor-pointer rounded bg-primary/20 px-1 py-0.5 font-medium text-primary transition-colors hover:bg-primary/35 hover:underline"
            >
              <HashIcon className="mr-0.5 -mt-0.5 inline size-3.5" />
              {part.slice(1)}
            </button>
          );
        }
        if (/^@[a-z]/.test(part) && part.slice(1) in people) {
          return (
            <span key={i} className="rounded bg-primary/20 px-1 py-0.5 font-medium text-primary">
              {part}
            </span>
          );
        }
        return <Fragment key={i}>{part}</Fragment>;
      })}
    </>
  );
}

function Divider({ label, accent }: { label: string; accent?: boolean }) {
  return (
    <div className={`flex items-center gap-3 ${accent ? "py-2" : "py-3"}`}>
      <div className={`h-px flex-1 ${accent ? "bg-primary/60" : "bg-border"}`} />
      <span
        className={
          accent
            ? "shrink-0 text-xs font-semibold tracking-wide text-primary uppercase"
            : "shrink-0 text-xs text-muted-foreground"
        }
      >
        {label}
      </span>
      <div className={`h-px flex-1 ${accent ? "bg-primary/60" : "bg-border"}`} />
    </div>
  );
}

function HeaderButton({ icon, label, active, onClick }: { icon: FaName; label: string; active?: boolean; onClick?: () => void }) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={onClick}
      className={`flex size-8 items-center justify-center rounded-md text-[15px] transition-colors ${
        active ? "bg-accent text-foreground" : "text-muted-foreground hover:bg-accent/60 hover:text-foreground"
      }`}
    >
      <Fa name={icon} />
    </button>
  );
}

export function AppPreview() {
  const outer = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.8);
  const [view, setView] = useState<View>({ kind: "space", spaceId: "community", roomId: "general" });
  const [lastRoom, setLastRoom] = useState<Record<string, string>>({ community: "general" });
  const [membersOpen, setMembersOpen] = useState(true);
  const [read, setRead] = useState<Set<string>>(new Set(["general"]));
  const [sent, setSent] = useState<Record<string, Message[]>>({});
  const [draft, setDraft] = useState("");
  const [reacted, setReacted] = useState<Record<string, boolean>>({});

  useLayoutEffect(() => {
    const el = outer.current;
    if (!el) return;
    const fit = () => setScale(el.clientWidth / WIDTH);
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const space = view.kind === "space" ? spaces.find((s) => s.id === view.spaceId)! : null;
  const room = space && view.kind === "space" ? space.sections.flatMap((s) => s.rooms).find((r) => r.id === view.roomId)! : null;
  const pm = view.kind === "pms" ? privateMessages.find((p) => p.id === view.pmId)! : null;
  const key = view.kind === "space" ? view.roomId : view.pmId;
  const messages = [...(room?.messages ?? pm?.messages ?? []), ...(sent[key] ?? [])];
  const newFrom = room?.newFrom;

  const openSpace = (s: Space) => {
    const roomId = lastRoom[s.id] ?? firstTextRoom(s).id;
    setView({ kind: "space", spaceId: s.id, roomId });
    setRead((r) => new Set(r).add(roomId));
  };
  const openRoom = (r: Room) => {
    if (!space || r.kind === "voice") return;
    setView({ kind: "space", spaceId: space.id, roomId: r.id });
    setLastRoom((m) => ({ ...m, [space.id]: r.id }));
    setRead((s) => new Set(s).add(r.id));
  };
  const openRoomByName = (name: string) => {
    for (const s of spaces) {
      const r = s.sections.flatMap((x) => x.rooms).find((x) => x.name === name && x.kind !== "voice");
      if (r) {
        setView({ kind: "space", spaceId: s.id, roomId: r.id });
        setLastRoom((m) => ({ ...m, [s.id]: r.id }));
        setRead((x) => new Set(x).add(r.id));
        return;
      }
    }
  };
  const openPm = (id: string) => {
    setView({ kind: "pms", pmId: id });
    setRead((s) => new Set(s).add(id));
  };
  const send = () => {
    const text = draft.trim();
    if (!text) return;
    setSent((m) => ({ ...m, [key]: [...(m[key] ?? []), { author: me, time: "Today at 9:41 AM", text: text.slice(0, 400) }] }));
    setDraft("");
  };
  const spaceUnread = (s: Space) => s.sections.some((sec) => sec.rooms.some((r) => r.unread && !read.has(r.id)));

  const placeholder = room ? `Message #${room.name}` : pm ? `Message @${people[pm.with].name}` : "";

  return (
    <div ref={outer} className="relative w-full" style={{ aspectRatio: `${WIDTH} / ${HEIGHT + 36}` }}>
      <div
        className="strafe-client-preview absolute top-0 left-0 cursor-default overflow-hidden rounded-[14px] border border-white/10 text-left shadow-2xl shadow-black/60 select-none"
        style={{ ...clientTheme, width: WIDTH, height: HEIGHT + 36, transform: `scale(${scale})`, transformOrigin: "top left" }}
      >
        {/* Window chrome */}
        <div className="flex h-9 items-center gap-2 border-b border-border bg-[hsl(220_12%_6%)] px-4">
          <span className="size-3 rounded-full bg-[#ff5f57]/80" />
          <span className="size-3 rounded-full bg-[#febc2e]/80" />
          <span className="size-3 rounded-full bg-[#28c840]/80" />
          <span className="flex-1 text-center text-xs text-muted-foreground">Strafe</span>
          <span className="w-[52px]" />
        </div>

        <div className="relative flex text-foreground" style={{ height: HEIGHT }}>
          {/* The client's backdrop: solid theme background, one soft brand glow at the top. */}
          <div className="pointer-events-none absolute inset-0 bg-background" />
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 80% 45% at 50% -5%, color-mix(in srgb, var(--color-primary), transparent 86%) 0%, transparent 65%)",
            }}
          />

          {/* Space rail */}
          <aside className="relative flex w-[72px] shrink-0 flex-col items-center gap-2 border-r border-border bg-card/70 py-3 backdrop-blur-xl">
            <RailItem label="Private Messages" active={view.kind === "pms"} unread={privateMessages.some((p) => p.unread && !read.has(p.id))} onClick={() => openPm(privateMessages[0].id)}>
              <HouseIcon />
            </RailItem>
            <div className="mx-auto h-px w-8 bg-border" />
            {spaces.map((s) => (
              <RailItem
                key={s.id}
                label={s.name}
                space
                active={view.kind === "space" && view.spaceId === s.id}
                unread={spaceUnread(s)}
                onClick={() => openSpace(s)}
              >
                {s.initials}
              </RailItem>
            ))}
            <RailItem label="Create a space">
              <PlusIcon />
            </RailItem>
            <RailItem label="Discover">
              <Fa name="compass" className="text-[20px]" />
            </RailItem>
          </aside>

          {/* Rooms or private messages */}
          <aside className="relative flex w-[240px] shrink-0 flex-col border-r border-border bg-card/70 backdrop-blur-xl">
            {space ? (
              <>
                <div className="flex h-12 shrink-0 items-center gap-2 border-b border-border px-3">
                  <span className="flex size-6 shrink-0 items-center justify-center rounded-md bg-primary/30 text-[10px] font-semibold">
                    {space.initials}
                  </span>
                  <span className="min-w-0 flex-1 truncate text-[15px] font-semibold">{space.name}</span>
                  <ChevronDownIcon className="size-4 text-muted-foreground" />
                </div>
                <div className="min-h-0 flex-1 overflow-y-auto px-3 py-2">
                  {space.sections.map((section) => (
                    <div key={section.name} className="mb-2">
                      <div className="flex items-center gap-1 px-0.5 pt-2.5 pb-1 text-muted-foreground">
                        <ChevronDownIcon className="size-3" />
                        <span className="truncate text-[11px] font-semibold tracking-wider uppercase">{section.name}</span>
                      </div>
                      <div className="mt-0.5 space-y-0.5">
                        {section.rooms.map((r) => {
                          const active = room?.id === r.id;
                          const unread = r.unread && !read.has(r.id) && !active;
                          return (
                            <div key={r.id}>
                              <button
                                type="button"
                                onClick={() => openRoom(r)}
                                className={`relative flex h-8 w-full min-w-0 items-center gap-2 rounded-md px-2 text-start text-sm transition-colors ${
                                  active
                                    ? "bg-primary/15 text-foreground"
                                    : "text-muted-foreground hover:bg-accent/50 hover:text-foreground"
                                }`}
                              >
                                {unread && <span className="pointer-events-none absolute top-1/2 -left-3 h-2 w-1 -translate-y-1/2 rounded-r-full bg-foreground" />}
                                {r.kind === "voice" ? (
                                  <SpeakerIcon className="size-4 text-muted-foreground" />
                                ) : r.kind === "announcement" ? (
                                  <span className="flex size-4 items-center justify-center text-[12px] text-muted-foreground">
                                    <Fa name="bell" />
                                  </span>
                                ) : (
                                  <HashIcon className="size-4 text-muted-foreground" />
                                )}
                                <span className={`min-w-0 flex-1 truncate ${unread ? "font-semibold text-foreground" : ""}`}>{r.name}</span>
                              </button>
                              {r.inVoice && (
                                <div className="mt-0.5 mb-1 space-y-0.5 ps-8">
                                  {r.inVoice.map((id) => (
                                    <div key={id} className="flex h-7 items-center gap-2 rounded-md px-1 text-[13px] text-muted-foreground">
                                      <Avatar id={id} size={20} />
                                      <span className="truncate">{people[id].name}</span>
                                    </div>
                                  ))}
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              </>
            ) : (
              <>
                <div className="flex h-12 shrink-0 items-center border-b border-border px-3">
                  <div className="flex h-7 w-full items-center rounded-md bg-background/60 px-2 text-xs text-muted-foreground">
                    Find or start a conversation
                  </div>
                </div>
                <div className="min-h-0 flex-1 overflow-y-auto px-3 py-2">
                  <div className="flex h-10 items-center gap-3 rounded-md px-2 text-sm text-muted-foreground">
                    <Fa name="user-group" className="text-[15px]" />
                    <span>Friends</span>
                  </div>
                  <div className="px-0.5 pt-3 pb-1 text-[11px] font-semibold tracking-wider text-muted-foreground uppercase">Private Messages</div>
                  <div className="space-y-0.5">
                    {privateMessages.map((p) => {
                      const active = pm?.id === p.id;
                      const unread = p.unread && !read.has(p.id) && !active;
                      return (
                        <button
                          key={p.id}
                          type="button"
                          onClick={() => openPm(p.id)}
                          className={`relative flex h-[42px] w-full items-center gap-3 rounded-md px-2 text-start text-sm transition-colors ${
                            active ? "bg-primary/15 text-foreground" : "text-muted-foreground hover:bg-accent/50 hover:text-foreground"
                          }`}
                        >
                          {unread && <span className="pointer-events-none absolute top-1/2 -left-3 h-2 w-1 -translate-y-1/2 rounded-r-full bg-foreground" />}
                          <Avatar id={p.with} size={32} status={people[p.with].status} />
                          <span className={`truncate ${unread ? "font-semibold text-foreground" : ""}`}>{people[p.with].name}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </>
            )}

            {/* You */}
            <div className="flex h-[60px] shrink-0 items-center gap-2 border-t border-border bg-card/60 px-2">
              <div className="flex min-w-0 flex-1 items-center gap-2 rounded-md p-1.5 hover:bg-accent/50">
                <Avatar id={me} size={32} status="online" />
                <div className="min-w-0 leading-tight">
                  <div className="truncate text-sm font-semibold">{people[me].name}</div>
                  <div className="truncate text-xs text-muted-foreground">Online</div>
                </div>
              </div>
              <button type="button" aria-label="Settings" className="flex size-8 items-center justify-center rounded-md text-[15px] text-muted-foreground hover:bg-accent/60 hover:text-foreground">
                <Fa name="gear" />
              </button>
            </div>
          </aside>

          {/* The room */}
          <main className="relative flex min-w-0 flex-1 flex-col">
            <header className="flex h-12 shrink-0 items-center justify-between gap-3 border-b border-border bg-card/70 px-4 backdrop-blur-xl">
              <div className="flex min-w-0 flex-1 items-center gap-2 overflow-hidden">
                {room ? (
                  <>
                    <span className="text-[15px] text-muted-foreground">
                      <Fa name={room.kind === "announcement" ? "bell" : "hashtag"} />
                    </span>
                    <span className="truncate text-base font-semibold">{room.name}</span>
                    {room.topic && (
                      <>
                        <span className="mx-1 h-5 w-px shrink-0 bg-border" />
                        <span className="truncate text-sm text-muted-foreground">{room.topic}</span>
                      </>
                    )}
                  </>
                ) : (
                  pm && (
                    <>
                      <Avatar id={pm.with} size={24} status={people[pm.with].status} />
                      <span className="truncate text-base font-semibold">{people[pm.with].name}</span>
                      <span className="flex items-center gap-1 rounded-full bg-primary/15 px-2 py-0.5 text-[11px] font-medium text-primary">
                        <Fa name="lock" className="text-[9px]" />
                        End-to-end encrypted
                      </span>
                    </>
                  )
                )}
              </div>
              <div className="flex shrink-0 items-center gap-1">
                <HeaderButton icon="bell" label="Notification settings" />
                {room && <HeaderButton icon="comments" label="Threads" />}
                <HeaderButton icon="thumbtack" label="Pinned messages" />
                {room && <HeaderButton icon="user-group" label={membersOpen ? "Hide members" : "Show members"} active={membersOpen} onClick={() => setMembersOpen((o) => !o)} />}
                <div className="relative ms-1">
                  <span className="pointer-events-none absolute top-1/2 left-2.5 -translate-y-1/2 text-[11px] text-muted-foreground">
                    <Fa name="magnifying-glass" />
                  </span>
                  <div className="flex h-7 w-36 items-center rounded-md border border-border bg-background/60 ps-7 text-xs text-muted-foreground">Search</div>
                </div>
              </div>
            </header>

            <div className="flex min-h-0 flex-1">
              <div className="flex min-w-0 flex-1 flex-col">
                {/* column-reverse keeps the list pinned to its newest message, as the client does */}
                <div className="flex min-h-0 flex-1 flex-col-reverse overflow-y-auto select-text">
                  <div className="flex flex-col gap-2 p-4 pb-1">
                    {room ? (
                      <div className="pb-2">
                        <h3 className="text-2xl font-bold">Welcome to #{room.name}!</h3>
                        <p className="mt-1 text-sm text-muted-foreground">
                          This is the start of the <span className="font-semibold text-foreground">#{room.name}</span> room.
                        </p>
                      </div>
                    ) : (
                      pm && (
                        <div className="pb-2">
                          <Avatar id={pm.with} size={80} />
                          <h3 className="mt-3 text-2xl font-bold">{people[pm.with].name}</h3>
                          <p className="mt-1 text-sm text-muted-foreground">
                            This is the beginning of your private messages with <span className="font-semibold text-foreground">{people[pm.with].name}</span>.
                            Only the two of you can read them.
                          </p>
                        </div>
                      )
                    )}
                    {messages.length > 0 && <Divider label="December 1, 2026" />}
                    {messages.map((m, i) => {
                      const prev = messages[i - 1];
                      const grouped = prev && prev.author === m.author && prev.time === m.time && i !== newFrom && m.replyTo === undefined;
                      const roleColor = space?.roles.find((r) => r.members.includes(m.author))?.color;
                      const reply = m.replyTo !== undefined ? messages[m.replyTo] : undefined;
                      return (
                        <Fragment key={i}>
                          {i === newFrom && <Divider label="New messages" accent />}
                          <div className={`group relative -mx-2 flex gap-3 rounded-md px-2 py-0.5 transition-colors hover:bg-muted/40 ${grouped ? "-mt-1.5" : "mt-4"}`}>
                            <div className="w-10 shrink-0">
                              {!grouped && (
                                <div className={reply ? "pt-6" : ""}>
                                  <Avatar id={m.author} size={40} />
                                </div>
                              )}
                            </div>
                            <div className="min-w-0 flex-1">
                              {reply && (
                                <div className="relative mb-1 flex h-5 min-w-0 items-center gap-1.5 text-xs">
                                  <span className="absolute top-2.5 -left-[33px] h-3 w-[28px] rounded-tl-md border-t-2 border-l-2 border-border" />
                                  <Avatar id={reply.author} size={16} />
                                  <span className="shrink-0 font-semibold text-foreground/90" style={{ color: space?.roles.find((r) => r.members.includes(reply.author))?.color }}>
                                    {people[reply.author].name}
                                  </span>
                                  <span className="truncate text-muted-foreground">{reply.text}</span>
                                </div>
                              )}
                              {!grouped && (
                                <div className="mb-0.5 flex items-baseline gap-2">
                                  <span className="truncate text-sm font-semibold hover:underline" style={{ color: roleColor }}>
                                    {people[m.author].name}
                                  </span>
                                  <span className="shrink-0 text-[13px] text-muted-foreground">{m.time}</span>
                                </div>
                              )}
                              <p className="text-sm leading-relaxed break-words text-foreground/90">
                                <Body text={m.text} onRoom={openRoomByName} />
                              </p>
                              {m.reactions && (
                                <div className="mt-1 flex flex-wrap gap-1">
                                  {m.reactions.map((r) => {
                                    const k = `${key}:${i}:${r.emoji}`;
                                    const mine = r.mine !== !!reacted[k];
                                    const count = r.count + (reacted[k] ? (r.mine ? -1 : 1) : 0);
                                    if (count <= 0) return null;
                                    return (
                                      <button
                                        key={r.emoji}
                                        type="button"
                                        onClick={() => setReacted((s) => ({ ...s, [k]: !s[k] }))}
                                        className={`flex h-6 items-center gap-1 rounded-full border px-1.5 text-xs transition-colors ${
                                          mine ? "border-primary/60 bg-primary/15 text-primary" : "border-border/70 bg-card/40 text-foreground hover:bg-accent/60"
                                        }`}
                                      >
                                        <span className="text-[13px] leading-none">{r.emoji}</span>
                                        <span className="leading-none tabular-nums">{count}</span>
                                      </button>
                                    );
                                  })}
                                </div>
                              )}
                            </div>
                          </div>
                        </Fragment>
                      );
                    })}
                  </div>
                </div>

                {/* Composer */}
                <div className="relative shrink-0 px-4 pt-2 pb-4">
                  <div className="flex min-h-12 items-center gap-1 rounded-[14px] border border-input bg-card/40 px-2">
                    <ComposerButton icon="circle-plus" label="Attach files" />
                    <input
                      type="text"
                      value={draft}
                      onChange={(e) => setDraft(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && send()}
                      placeholder={placeholder}
                      aria-label={placeholder}
                      className="min-w-0 flex-1 bg-transparent px-1 text-[15px] text-foreground outline-none placeholder:text-muted-foreground"
                    />
                    <ComposerButton icon="face-smile" label="Emoji" />
                    <ComposerButton icon="film" label="GIF" />
                    <ComposerButton icon="microphone" label="Record a voice message" />
                  </div>
                </div>
              </div>

              {/* Members */}
              {room && space && membersOpen && <MemberList space={space} />}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}

function RailItem({
  label,
  active,
  unread,
  space,
  onClick,
  children,
}: {
  label: string;
  active?: boolean;
  unread?: boolean;
  space?: boolean;
  onClick?: () => void;
  children: ReactNode;
}) {
  return (
    <div className="group relative flex min-h-12 w-full items-center justify-center">
      <span
        className={`pointer-events-none absolute top-1/2 left-0 w-1 -translate-y-1/2 rounded-r-full bg-foreground transition-all duration-200 ${
          active ? "h-10" : unread ? "h-2 group-hover:h-5" : "h-5 opacity-0 group-hover:opacity-100"
        }`}
      />
      <button
        type="button"
        aria-label={label}
        title={label}
        onClick={onClick}
        className={`relative flex size-12 items-center justify-center text-sm font-semibold transition-all duration-200 ${
          active ? "rounded-[16px]" : "rounded-[24px] hover:rounded-[16px]"
        } ${
          space
            ? "bg-primary/30 text-foreground hover:bg-primary/40"
            : active
              ? "bg-primary/30 text-foreground"
              : "text-muted-foreground hover:bg-primary/20 hover:text-foreground"
        }`}
      >
        {children}
      </button>
    </div>
  );
}

function ComposerButton({ icon, label }: { icon: FaName; label: string }) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      className="flex size-8 shrink-0 items-center justify-center rounded-md text-[17px] text-muted-foreground transition-colors hover:text-foreground"
    >
      <Fa name={icon} />
    </button>
  );
}

function MemberList({ space }: { space: Space }) {
  const placed = new Set<PersonId>();
  const groups: { label: string; color?: string; members: PersonId[] }[] = [];
  for (const role of space.roles) {
    const online = role.members.filter((m) => people[m].status !== "offline" && !placed.has(m));
    online.forEach((m) => placed.add(m));
    if (online.length) groups.push({ label: role.name, color: role.color, members: online });
  }
  const rest = space.members.filter((m) => !placed.has(m));
  const online = rest.filter((m) => people[m].status !== "offline");
  const offline = rest.filter((m) => people[m].status === "offline");
  if (online.length) groups.push({ label: "Online", members: online });
  if (offline.length) groups.push({ label: "Offline", members: offline });
  const colorOf = (id: PersonId) => space.roles.find((r) => r.members.includes(id))?.color;

  return (
    <aside className="flex w-60 shrink-0 flex-col overflow-hidden border-l border-border bg-card/70 backdrop-blur-xl">
      <div className="min-h-0 flex-1 space-y-4 overflow-y-auto p-2 pt-3">
        {groups.map((g) => (
          <div key={g.label}>
            <div className="px-2 pb-1 text-[11px] font-semibold tracking-wider text-muted-foreground uppercase">
              {g.label} — {g.members.length}
            </div>
            <div className="space-y-0.5">
              {g.members.map((id) => {
                const p = people[id];
                const off = p.status === "offline";
                return (
                  <div key={id} className={`flex h-[42px] items-center gap-3 rounded-md px-2 hover:bg-accent/50 ${off ? "opacity-40" : ""}`}>
                    <Avatar id={id} size={32} status={off ? undefined : p.status} />
                    <div className="min-w-0 flex-1 leading-tight">
                      <div className="flex items-center gap-1 text-sm font-medium">
                        <span className="truncate" style={{ color: colorOf(id) }}>
                          {p.name}
                        </span>
                        {space.owner === id && (
                          <span title="Space owner" className="text-[11px] text-yellow-500">
                            <Fa name="crown" />
                          </span>
                        )}
                      </div>
                      {!off && "activity" in p && p.activity && <div className="truncate text-xs text-muted-foreground">{p.activity}</div>}
                      {!off && !("activity" in p && p.activity) && p.status !== "online" && (
                        <div className="truncate text-xs text-muted-foreground">{statusLabel[p.status]}</div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </aside>
  );
}
