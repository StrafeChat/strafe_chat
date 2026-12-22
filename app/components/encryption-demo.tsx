"use client";

import { useEffect, useState } from "react";
import { ArrowRight, Lock, LockOpen } from "lucide-react";
import { Reveal } from "@/app/components/reveal";

const START = "Leo, playtest at 8?";

let keyPromise: Promise<CryptoKey> | null = null;
function demoKey() {
  keyPromise ??= crypto.subtle.generateKey({ name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"]);
  return keyPromise;
}

/** Encrypts with a fresh nonce, then decrypts the result, so both panels show real output. */
async function roundTrip(text: string) {
  const key = await demoKey();
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const sealed = await crypto.subtle.encrypt({ name: "AES-GCM", iv }, key, new TextEncoder().encode(text));
  const opened = await crypto.subtle.decrypt({ name: "AES-GCM", iv }, key, sealed);
  return {
    wire: btoa(String.fromCharCode(...iv, ...new Uint8Array(sealed))),
    opened: new TextDecoder().decode(opened),
  };
}

const modes = [
  { encrypted: true, label: "Private message", icon: Lock },
  { encrypted: false, label: "Room with encryption off", icon: LockOpen },
];

const panel = "flex min-h-44 min-w-0 flex-col rounded-xl border border-border bg-background p-5";
const panelTitle = "text-sm font-semibold";

function Hop({ beat }: { beat: string }) {
  return (
    <div aria-hidden className="flex items-center justify-center text-muted-foreground max-lg:rotate-90">
      <ArrowRight key={beat} className="demo-hop size-5" />
    </div>
  );
}

export function EncryptionDemo() {
  const [text, setText] = useState(START);
  const [encrypted, setEncrypted] = useState(true);
  const [sent, setSent] = useState({ wire: "", opened: "" });

  useEffect(() => {
    // Web Crypto only exists on https and localhost.
    if (!globalThis.crypto?.subtle) return;
    let stale = false;
    roundTrip(text).then((r) => {
      if (!stale) setSent(r);
    });
    return () => {
      stale = true;
    };
  }, [text]);

  const serverSees = encrypted ? sent.wire : text;
  const leoSees = encrypted ? sent.opened : text;

  return (
    <section aria-labelledby="demo-heading" className="border-y border-border">
      <div className="mx-auto max-w-6xl px-6 py-24 sm:py-32">
        <Reveal>
          <h2
            id="demo-heading"
            className="font-display text-3xl font-semibold tracking-[-0.02em] text-balance sm:text-[44px] sm:leading-[1.1]"
          >
            See what our server sees
          </h2>
          <p className="mt-5 max-w-2xl text-[17px] leading-relaxed text-pretty text-muted-foreground">
            Type a message to Leo. The middle box is what a server gets to look
            at. Then switch encryption off and watch it change.
          </p>
        </Reveal>

        <Reveal delay={60}>
          <div role="radiogroup" aria-label="Where you are writing" className="mt-10 inline-flex flex-wrap gap-1 rounded-xl bg-card p-1">
            {modes.map(({ encrypted: value, label, icon: Icon }) => (
              <button
                key={label}
                type="button"
                role="radio"
                aria-checked={encrypted === value}
                onClick={() => setEncrypted(value)}
                className={`inline-flex h-10 items-center gap-2 rounded-lg px-4 text-sm font-medium transition-colors ${
                  encrypted === value ? "bg-muted text-foreground" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <Icon className="size-4" aria-hidden />
                {label}
              </button>
            ))}
          </div>

          <div className="mt-4 grid gap-4 lg:grid-cols-[1fr_auto_1fr_auto_1fr]">
            <div className={panel}>
              <label htmlFor="demo-message" className={panelTitle}>
                You type
              </label>
              <textarea
                id="demo-message"
                value={text}
                maxLength={120}
                rows={3}
                spellCheck={false}
                placeholder="Type anything"
                onChange={(e) => setText(e.target.value)}
                className="mt-3 w-full flex-1 resize-none rounded-lg border border-input bg-card px-3 py-2.5 text-base text-foreground placeholder:text-muted-foreground"
              />
            </div>
            <Hop beat={`a${text}${encrypted}`} />
            <div className={panel}>
              <p className={panelTitle}>The server gets</p>
              <p
                className={`mt-3 max-h-32 flex-1 overflow-hidden text-[15px] leading-relaxed break-all ${
                  encrypted ? "font-mono text-[13px] text-primary" : "text-foreground"
                }`}
              >
                {serverSees || "\u00a0"}
              </p>
              <p className="mt-3 text-[13px] text-muted-foreground">
                {encrypted ? "It can't turn this back into words." : "It can read every word. So can the bots in the room."}
              </p>
            </div>
            <Hop beat={`b${sent.wire}${encrypted}`} />
            <div className={panel}>
              <p className={panelTitle}>Leo reads</p>
              <p className="mt-3 max-h-32 flex-1 overflow-hidden text-[15px] leading-relaxed break-words">
                {leoSees || "\u00a0"}
              </p>
              <p className="mt-3 text-[13px] text-muted-foreground">
                {encrypted ? "Leo's device has the key." : "No key needed."}
              </p>
            </div>
          </div>
          <p className="mt-5 max-w-3xl text-sm leading-relaxed text-muted-foreground">
            This runs in your browser and sends nothing. The demo uses AES-GCM
            with a single key to keep it short. Strafe uses Olm and Megolm, which
            change keys as you talk.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
