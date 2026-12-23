import Image from "next/image";
import { Article, postMetadata } from "../article";
import { getPost } from "../posts";

const post = getPost("now-in-germany");
export const metadata = postMetadata(post);

export default function NowInGermany() {
  return (
    <Article
      post={post}
      media={
        <video
          controls
          playsInline
          preload="none"
          poster={post.cover.src}
          width={1920}
          height={1080}
          aria-label="A 32 second animation with music and no speech. The Strafe turtle swims from the United States to Germany, then a map shows which parts of the world use each region."
          className="aspect-video h-auto w-full rounded-2xl border border-border bg-card"
        >
          <source src="/blog/now-in-germany/video-1.mp4" type="video/mp4" />
        </video>
      }
    >
      <p>
        strafe.chat now runs from two places: St. Louis in the United States, and Germany. If you
        are in Europe, Africa or the Middle East, you now connect to Germany. Everyone else
        connects to St. Louis, as before.
      </p>
      <p>
        It is still one Strafe. Your account, spaces, friends and messages are the same whichever
        one you land on, and there is nothing to set up.
      </p>

      <h2>What gets faster</h2>
      <p>
        Until now, everything you did in Europe went to St. Louis and back. We measured that trip
        between our two servers at 107 milliseconds, before the server does any work. Opening the
        app or switching rooms can take several of those trips in a row.
      </p>
      <p>
        Germany has its own copy of the app, the database and your uploads, so loading rooms,
        history and pictures no longer has to cross the Atlantic.
      </p>
      <p>
        Sending a message gains less. Before a message goes out, a second data center has to
        confirm it, and for Germany that one is in the United States.
      </p>

      <figure>
        <Image
          src="/blog/now-in-germany/map-1.webp"
          alt="World map. Europe, Russia, Africa and the Middle East are green and connect to Germany. The Americas, the rest of Asia and Oceania are blue and connect to St. Louis."
          width={1600}
          height={692}
          className="w-full rounded-xl border border-border"
        />
        <figcaption>Green connects to Germany, blue connects to St. Louis.</figcaption>
      </figure>

      <h2>Calls</h2>
      <p>
        A call runs in the region of the first person who joins it, and everyone after that
        connects to the same place. A call between friends in Europe now stays in Europe if one of
        them starts it. Calls are end-to-end encrypted in both regions, as they were before.
      </p>

      <h2>If one goes down</h2>
      <p>
        Both regions are checked every minute. If one stops answering, the people using it are
        sent to the other, which should take a minute or two. The app reconnects by itself. A call
        running in the region that failed will drop, and you will have to start it again.
      </p>

      <h2>Where your data is</h2>
      <p>
        Both regions hold a full copy of the database and uploads. A third server on the US East
        Coast holds another copy, so that losing one location does not lose your messages. It does
        not serve the app.
      </p>
      <p>
        That means connecting to Germany does not keep your data only in Germany. Private messages
        between people are end-to-end encrypted by default, so none of the three servers can read
        those.
      </p>
      <p>
        Cloudflare, which already sits in front of strafe.chat, picks your region from your rough
        location. It sets one cookie so you stay in the same region between requests.
      </p>

      <h2>See which one you are on</h2>
      <p>
        Open Settings and look at the bottom of the sidebar. During a call, the connection info
        shows the region the call runs in.
      </p>

      <h2>If you host your own instance</h2>
      <p>
        Nothing changes. One server is still all you need, and{" "}
        <a href="https://github.com/StrafeChat/deploy" target="_blank" rel="noreferrer">
          the setup
        </a>{" "}
        is the same.
      </p>
      <p>
        If something feels slower than it did last week, tell us in{" "}
        <a href="https://strafe.chat/invite/strafe">the Strafe space</a> and say which region you
        are on.
      </p>
    </Article>
  );
}
