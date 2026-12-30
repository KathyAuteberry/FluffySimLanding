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

## Screenshots

WebP in `site/shots/`: `learn` (Learn Mode in the plugin), `web` (FluffySim Web in a browser) and `window` (the
`/fluffysim` window). The cards show `learn-close` and `web-close`, cut from the first two; a click opens the whole
picture, so make a new cut with every new picture. Taken alone with bots, without chat or other players' names. `shotSize` in `page.mjs` holds
their pixel sizes: change it together with a picture.

`site/preview/<code>.jpg` (1200x630) is what a chat shows for a link to the page: the title, the mascot and the arena
of that language. Make it again when one of them changes.

## FluffySim Web

Its address is `WEB` in `page.mjs`. In every `text/*.mjs`, `play.web.soon` says what it can't do yet, `play.web.points`
and `IN_WEB` which fights it has: change them when that changes.

## Publishing

Cloudflare Pages builds this repository: build command `node build.mjs`, output folder `site`. Every push to
`master` goes live, so look at every language in a browser first. The built page is committed too: build before
committing.
