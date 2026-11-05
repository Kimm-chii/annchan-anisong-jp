# AnnChan's Room

Website for AnnChan, an anisong singer and streamer: latest covers, a short about section, diary entries, a letter form and links to her channels.

## Stack

- React 19, TypeScript and Vite
- Tailwind CSS 4
- Motion for animation, Lucide for icons

## Run it

```
npm install
npm run dev      # http://localhost:3000
npm run build    # output in dist/
npm run lint     # type check
```

## Where things live

- `src/data.ts`: the site's copy, links and diary entries
- `src/components/`: one file per section (Hero, About, Music, Community, Navbar, Footer, IntroSplash)
- `src/lib/youtubeFeed.ts`: latest videos and Shorts from the YouTube feed Worker
- `src/lib/turnstile.ts`: the spam check on the letter form
- `workers/annchan-messages.js`: Cloudflare Worker that checks each letter and passes it on
- `public/`: images and the share preview

## Live data

- **Videos:** a Cloudflare Worker serves the channel's latest uploads. Cards link out to YouTube. If the feed is down, the page links to the channel instead.
- **Letters:** form → Worker (Turnstile, honeypot, origin check, ping cleaning) → n8n → Discord.
