# strafe.chat

The website at [strafe.chat](https://strafe.chat): what Strafe is, the download page for the
desktop apps, and the privacy policy, terms and acceptable-use policy.

It is a static [Next.js](https://nextjs.org) site (`output: 'export'`) styled with Tailwind
CSS. There is no server: the download links are looked up in the browser from the
[desktop releases](https://github.com/StrafeChat/desktop/releases) on GitHub
(`app/lib/desktop-release.ts`), and fall back to the releases page if that lookup fails.

The chat app itself is not here; it lives in
[web.strafe.chat](https://github.com/StrafeChat/web.strafe.chat).

## Running it

```bash
npm ci
npm run dev       # http://localhost:3000
npm run build     # static site in out/
npm run lint
```

A push to `main` is deployed to strafe.chat.

## Layout

| Path | What |
| --- | --- |
| `app/page.tsx`, `app/components/` | The home page and its sections. |
| `app/download/` | The download page. |
| `app/privacy/`, `app/terms/`, `app/acceptable-use/` | Legal pages. |
| `app/lib/` | Release lookup, platform detection and other client helpers. |
| `app/globals.css` | Theme tokens. |
