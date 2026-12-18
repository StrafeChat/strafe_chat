import Image from "next/image";
import { Fragment } from "react";

const EMOJI_RE = /(\p{Extended_Pictographic}(?:\u200d\p{Extended_Pictographic}|\uFE0F|\u20E3)*)/gu;

export const EMOJI_CDN = "https://strafe.chat/cdn/v1/emoji/twemoji";

export function emojiCodepoints(emoji: string): string {
  const stripped = emoji.includes("\u200d") ? emoji : emoji.replace(/\uFE0F/g, "");
  const hex: string[] = [];
  for (const ch of stripped) hex.push(ch.codePointAt(0)!.toString(16));
  return hex.join("-").replace(/^1f441-(?:fe0f-)?200d-1f5e8(?:-fe0f)?$/, "1f441-200d-1f5e8");
}

export function emojiUrl(emoji: string): string {
  return `${EMOJI_CDN}/${emojiCodepoints(emoji)}.svg`;
}

export function Twemoji({
  emoji,
  size = 14,
  className,
}: {
  emoji: string;
  size?: number;
  className?: string;
}) {
  return (
    <Image
      src={emojiUrl(emoji)}
      alt={emoji}
      width={size}
      height={size}
      loading="eager"
      draggable={false}
      className={`inline-block align-[-0.12em] ${className ?? ""}`}
    />
  );
}

export function EmojiText({
  text,
  size = 14,
}: {
  text: string;
  size?: number;
}) {
  const parts = text.split(EMOJI_RE);
  return (
    <>
      {parts.map((part, i) =>
        i % 2 === 1 ? (
          <Twemoji key={`${part}-${i}`} emoji={part} size={size} />
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </>
  );
}
