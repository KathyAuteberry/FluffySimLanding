# FluffySim's front page (fluffysim.net)

A static page that explains [FluffySim](https://github.com/KathyAuteberry/FluffySim) to players who don't know it.
It needs no server code and loads nothing from other sites.

- `text/en.mjs` has every word in English, `text/ja.mjs` and `text/cs.mjs` in Japanese and Czech. Change all three
  together. For another language, copy one to `text/<code>.mjs`, set `lang` and `languageName`, translate the values,
  add the code to `order` in `build.mjs` and build: the page appears as `site/<code>/` and in the language switch.
- `fights.mjs` says how far each mechanic is. It is copied from FluffySim's
  `docs/user-guide/SUPPORTED-ENCOUNTERS.md` (4.2.0), so update both it and the names in `text/` for a release.
- `page.mjs` is the markup, `site/style.css` the look. Edit those, never the built `index.html` files.

```bash
node build.mjs
```

The front page is English. On a first visit it sends a browser that prefers another of the languages to that page; the
switch at the top stores a choice, which wins from then on. A link straight to `/ja/` or `/cs/` always opens that page.
Look at the result through a server (`python3 -m http.server -d site`), because the switch leads to folders.

Screenshots that don't exist yet are left out. `node build.mjs --draft` marks their places; don't publish that one.

## Screenshots wanted

WebP, 1600×900, in `site/shots/`. Alone with bots, so no other player's name is in the picture; hide your own
name and the chat.

| File | What it should show |
|---|---|
| `learn.webp` | The plugin's Learn Mode in the middle of a mechanic: the ring on the ground, the arrow and the panel |
| `window.webp` | The `/fluffysim` window in an inn room, with a fight, role and strategy chosen |
| `web.webp` | FluffySim Web playing a Futures Rewritten mechanic, with the browser's frame visible |

## When FluffySim Web opens

In every `text/*.mjs`: `hero.web`, `play.web.soon` and the two `web-…` questions. In `page.mjs`: point the hero's
second button and the FluffySim Web card at its address.

## Publishing

Cloudflare Pages builds this repository: build command `node build.mjs`, output folder `site`. Every push to
`master` goes live, so look at every language in a browser first. The built page is committed too: build before
committing.
