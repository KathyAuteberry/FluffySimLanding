// The page's markup. No words in here: they are in text/<language>.mjs.
import { fights } from './fights.mjs';

const REPO_URL = 'https://raw.githubusercontent.com/KathyAuteberry/plogons/refs/heads/master/mostly-harmless.json';
const DOCS = 'https://github.com/KathyAuteberry/FluffySim/blob/master/';
// The guides exist in English and Japanese.
const guides = (lang) => `${DOCS}docs/user-guide/${lang === 'ja' ? 'ja/' : ''}`;
const IN_WEB = ['fru', 'dmu'];
const WEB = 'https://play.fluffysim.net';
const SITE = 'https://www.fluffysim.net/';

// The usual spread: tanks north and south, healers west and east, melee south, ranged north.
const SEATS = [
  ['MT', 'tank', 0], ['ST', 'tank', 180], ['H1', 'healer', 270], ['H2', 'healer', 90],
  ['D1', 'dps', 225], ['D2', 'dps', 135], ['D3', 'dps', 315], ['D4', 'dps', 45],
];
// Without scripts. With them every visit starts on another seat, see below the arena.
const FIRST_SEAT = 'D3';
const at = (degrees, radius) => {
  const a = (degrees * Math.PI) / 180;
  return [Math.round(300 + Math.sin(a) * radius), Math.round(300 - Math.cos(a) * radius)];
};

function arena(t) {
  const marks = [['A', 0, 'a'], ['2', 45, 'b'], ['B', 90, 'b'], ['3', 135, 'c'], ['C', 180, 'c'], ['4', 225, 'd'], ['D', 270, 'd'], ['1', 315, 'a']];
  const waymark = ([name, angle, colour]) => {
    const [x, y] = at(angle, 262);
    return `<text class="mark mark-${colour}" x="${x}" y="${y + 9}">${name}</text>`;
  };
  const seat = ([name, role, angle]) => {
    const [x, y] = at(angle, 188);
    const [sx, sy] = at(angle, 62);
    const [ax, ay] = at(angle, 88);
    const [bx, by] = at(angle, 140);
    // Below its cat, but clear of the arrow in the north and of the waymarks in the south.
    const [lx, ly] = { 0: [x + 88, y - 7], 135: [x - 14, y + 68], 180: [x + 88, y + 12], 225: [x + 14, y + 68] }[angle] ?? [x, y + 68];
    return `<g class="seat ${role}" id="seat-${name}">
        <circle class="spread" cx="${x}" cy="${y}" r="50"/>
        <g class="guide"><path d="M${ax} ${ay}L${bx} ${by}" marker-end="url(#tip)"/><circle class="goal" cx="${x}" cy="${y}" r="45"/><circle class="timer" cx="${x}" cy="${y}" r="45" pathLength="100" transform="rotate(-90 ${x} ${y})"/></g>
        <g class="walk" style="--dx:${sx - x}px;--dy:${sy - y}px"><g transform="translate(${x} ${y})"><path class="cat" d="M-26-5-23-33-8-19Q0-22 8-19L23-33 26-5Q29 26 0 26-29 26-26-5Z"/><text y="9">${name}</text></g></g>
        <text class="you" x="${lx}" y="${ly}">${t.arena.you}</text>
      </g>`;
  };
  return `<form class="arena" autocomplete="off">
    <svg viewBox="0 0 600 600" role="img" aria-label="${t.arena.picture}">
      <defs>
        <radialGradient id="floor"><stop offset="0" stop-color="#3f58d6"/><stop offset="1" stop-color="#20246f"/></radialGradient>
        <marker id="tip" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="2.6" markerHeight="2.6" orient="auto"><path d="M0 0 10 5 0 10Z"/></marker>
      </defs>
      <circle cx="300" cy="300" r="296" class="rim"/>
      <circle cx="300" cy="300" r="284" fill="url(#floor)"/>
      <g class="lines"><circle cx="300" cy="300" r="236"/><circle cx="300" cy="300" r="140"/><path d="M300 64V536M64 300H536M133 133 467 467M467 133 133 467"/></g>
      ${marks.map(waymark).join('')}
      <circle class="danger" cx="300" cy="300" r="106"/>
      <g class="boss" transform="translate(300 300)"><path class="horn" d="M-30-18C-66-26-66-62-46-78-46-54-34-46-14-42ZM30-18C66-26 66-62 46-78 46-54 34-46 14-42Z"/><path d="M0-50C34-50 46-24 40 4 36 28 18 44 0 58-18 44-36 28-40 4-46-24-34-50 0-50Z"/><path class="eye" d="M-28-8-8 4-12 14Q-28 10-28-8ZM28-8 8 4 12 14Q28 10 28-8Z"/></g>
      ${SEATS.map(seat).join('\n      ')}
    </svg>
    <fieldset>
      <legend>${t.arena.pick}</legend>
      ${SEATS.map(([name, role]) => `<label class="${role}"><input type="radio" name="seat" value="${name}"${name === FIRST_SEAT ? ' checked' : ''}><span>${name}</span></label>`).join('')}
    </fieldset>
    <p>${t.arena.note}</p>
  </form>
  <script>
{
  // Right here, so that the first seat is never drawn and then swapped. Never the same seat twice in a row.
  let last = null;
  try { last = localStorage.getItem('seat'); } catch {}
  const seats = [...document.querySelectorAll('[name=seat]')].filter((s) => s.value !== last);
  const seat = seats[Math.floor(Math.random() * seats.length)];
  seat.checked = true;
  try { localStorage.setItem('seat', seat.value); } catch {}
}
</script>`;
}

const shotSize = { learn: [1700, 697], 'learn-close': [840, 630], web: [1990, 768], 'web-close': [760, 570], window: [779, 718] };

function shot(name, t, have, draft) {
  const [title, alt] = t.shots[name];
  // The window is readable as it is; the wide ones show a close-up and open whole, at full size.
  const wide = name !== 'window';
  const shownName = wide ? `${name}-close` : name;
  const [width, height] = shotSize[shownName];
  const picture = `<img src="{root}shots/${shownName}.webp" alt="${alt}" width="${width}" height="${height}" loading="lazy">`;
  const shown = wide ? `<a href="{root}shots/${name}.webp" title="${t.shots.enlarge}" data-size="${shotSize[name]}">${picture}</a>` : picture;
  if (have.has(name)) return `<figure class="shot">${shown}<figcaption>${title}</figcaption></figure>`;
  return !draft ? '' : `<figure class="shot todo"><div><b>${t.shots.todo}</b><span>shots/${name}.webp</span></div><figcaption>${title}</figcaption></figure>`;
}

function fight({ id, strategies, state }, t) {
  const f = t.fights;
  const { name, mechanics } = t.fightNames[id];
  const states = state.split(' ');
  const count = mechanics.reduce((n, [, list]) => n + list.length, 0);
  if (count !== states.length) throw new Error(`${t.lang}: ${id} has ${count} mechanics in the text and ${states.length} in fights.mjs`);
  const track = (strategy, i) => {
    const marks = states.map((s) => s[i]);
    const done = marks.filter((s) => s !== '-').length;
    return `<span class="track"><b>${f.strategy[strategy]}</b><span class="pips" aria-hidden="true">${done ? marks.map((s) => `<i class="s-${s === '-' ? 'n' : s}"></i>`).join('') : ''}</span><span class="count">${done ? f.summary(done, marks.length) : f.none}</span>${done ? `<small>${madeOf(i)}</small>` : ''}</span>`;
  };
  // What the total is made of, so that a row of alphas doesn't read as finished.
  const madeOf = (i) => ['v', 'p', 'a'].map((s) => [states.filter((x) => x[i] === s).length, f.state[s]])
    .filter(([n]) => n).map(([n, name]) => `${name} ${n}`).join(' · ');
  const tag = IN_WEB.includes(id) ? f.webSoon : '';
  let n = 0;
  const rows = mechanics.map(([phase, list]) => list.map((mechanic, i) => {
    const s = states[n++];
    return `${i ? '' : `<tr class="phase"><th scope="rowgroup" colspan="${1 + strategies.length}">${phase}</th></tr>`}<tr>${i ? '' : `<th class="side" scope="rowgroup" rowspan="${list.length}">${phase}</th>`}<td>${mechanic}${s.endsWith('L') ? ` <em>${f.learn}</em>` : ''}</td>${strategies.map((_, k) => `<td class="s s-${s[k] === '-' ? 'n' : s[k]}">${f.state[s[k]]}</td>`).join('')}</tr>`;
  }).join('')).map((r) => `<tbody>${r}</tbody>`).join('');
  return `<details class="fight">
      <summary><span class="name">${name}${tag ? `<small>${tag}</small>` : ''}</span><span class="tracks">${strategies.map(track).join('')}</span></summary>
      <div class="scroll"><table><thead><tr><th class="side" scope="col">${f.phase}</th><th scope="col">${f.mechanic}</th>${strategies.map((s) => `<th scope="col">${f.strategy[s]}</th>`).join('')}</tr></thead>${rows}</table></div>
    </details>`;
}

// Only the front page (English) chooses, so a link to /ja/ or /cs/ always opens what it says. It stands
// in the head, before anything is drawn. Arriving from another page of the site means that the switch was
// used, which still holds where the browser keeps no storage.
const choose = (codes) => `<script>
{
  const others = ${JSON.stringify(codes.filter((c) => c !== 'en'))};
  let chosen = null;
  try { chosen = localStorage.getItem('language'); } catch {}
  const cameBack = performance.getEntriesByType('navigation')[0]?.type === 'back_forward';
  if (!chosen && !document.referrer.startsWith(location.origin + '/'))
    chosen = navigator.languages.map((l) => l.toLowerCase().split('-')[0]).find((l) => l === 'en' || others.includes(l));
  if (others.includes(chosen) && !cameBack) {
    document.documentElement.style.display = 'none';
    location.replace(chosen + '/' + location.search + location.hash);
  }
}
</script>
`;

/** @param {{t: object, languages: {code: string, name: string, path: string}[], shots: Set<string>, draft: boolean}} options */
export function page({ t, languages, shots, draft }) {
  const list = (items) => items.map((x) => `<li>${x}</li>`).join('');
  const pair = ([title, body]) => `<li><h3>${title}</h3><p>${body}</p></li>`;
  const facts = (values) => `<dl class="facts">${t.play.facts.map((label, i) => `<div><dt>${label}</dt><dd>${values[i]}</dd></div>`).join('')}</dl>`;
  const start = `<a class="button" href="#install">${t.hero.plugin}</a><a class="button" href="${WEB}">${t.hero.web}</a>`;
  return `<!DOCTYPE html>
<html lang="${t.lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light dark">
${t.lang === 'en' ? choose(languages.map((l) => l.code)) : ''}<title>${t.title}</title>
<meta name="description" content="${t.description}">
<meta property="og:title" content="${t.title}">
<meta property="og:description" content="${t.description}">
<meta property="og:type" content="website">
<meta property="og:url" content="${SITE}${t.lang === 'en' ? '' : `${t.lang}/`}">
<meta property="og:image" content="${SITE}preview/${t.lang}.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
${languages.map((l) => `<link rel="alternate" hreflang="${l.code}" href="${SITE}${l.path}">`).join('\n')}
<link rel="alternate" hreflang="x-default" href="${SITE}">
<link rel="icon" href="{root}icon.png">
<link rel="stylesheet" href="{root}style.css">
</head>
<body>
<a class="skip" href="#main">${t.skip}</a>
<header class="band">
  <a class="brand" href="#main"><img src="{root}icon.png" alt="" width="40" height="40">FluffySim</a>
  <nav aria-label="${t.nav.label}">
    <a href="#play">${t.nav.play}</a><a href="#fights">${t.nav.fights}</a><a href="#install">${t.nav.install}</a><a href="#friends">${t.nav.friends}</a>
  </nav>
  <nav class="languages" aria-label="${t.nav.languages}">
    ${languages.map((l) => `<a href="{root}${l.path || './'}" lang="${l.code}" hreflang="${l.code}"${l.code === t.lang ? ' aria-current="true"' : ''}>${l.name}</a>`).join('')}
  </nav>
</header>
<main id="main">
<section class="hero band">
  <div>
    <img src="{root}fluffysim.webp" alt="" width="320" height="320">
    <h1>${t.hero.title}</h1>
    <p>${t.hero.lead}</p>
    <div class="actions">${start}</div>
    <p class="needs">${t.hero.needs}</p>
    <button class="send" type="button" id="send" data-done="${t.hero.sent}" hidden>${t.hero.send}</button>
  </div>
  ${arena(t)}
</section>

<section class="band" id="play">
  <h2>${t.play.title}</h2>
  <div class="ways">
    <article>
      ${shot('learn', t, shots, draft)}
      <h3>${t.play.plugin.name}</h3>
      <p>${t.play.plugin.where}</p>
      ${facts(t.play.plugin.facts)}
      <ul>${list(t.play.plugin.points)}</ul>
      <a class="button" href="#install">${t.play.plugin.action}</a>
      <a class="more" href="#server">${t.play.plugin.safe}</a>
    </article>
    <article class="web" id="web">
      ${shot('web', t, shots, draft)}
      <h3>${t.play.web.name}</h3>
      <p>${t.play.web.where}</p>
      <p class="soon">${t.play.web.soon}</p>
      ${facts(t.play.web.facts)}
      <ul>${list(t.play.web.points)}</ul>
      <a class="button" href="${WEB}">${t.play.web.start}</a>
      <a class="more" href="#web-files">${t.play.web.action}</a>
    </article>
  </div>
  <div class="together">
    <h3>${t.play.together.title}</h3>
    <p>${t.play.together.text}</p>
    <p>${t.play.together.needs}</p>
    <a class="button" href="#friends">${t.play.together.action}</a>
  </div>
</section>

<section class="band tint" id="learn">
  <h2>${t.modes.title}</h2>
  <p class="lead">${t.modes.lead}</p>
  <ol class="steps">${t.modes.steps.map(pair).join('')}</ol>
  <details><summary>${t.modes.moreTitle}</summary><dl>${t.modes.more.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl></details>
</section>

<section class="band" id="fights">
  <h2>${t.fights.title}</h2>
  <p class="lead">${t.fights.lead}</p>
  <ul class="key"><li>${t.fights.key}</li>${['v', 'p', 'a'].map((s) => `<li><i class="s-${s}"></i><span><b>${t.fights.state[s]}</b>: ${t.fights.stateHelp[s]}</span></li>`).join('')}<li><i class="s-n"></i><b>${t.fights.state['-']}</b></li></ul>
  <div class="fights">
    ${fights.map((f) => fight(f, t)).join('\n    ')}
  </div>
  <p>${t.fights.other} <a href="${guides(t.lang)}SUPPORTED-ENCOUNTERS.md">${t.fights.otherLink}</a></p>
</section>

<section class="band tint" id="install">
  <h2>${t.install.title}</h2>
  <p class="lead">${t.install.before} <a href="#server">${t.play.plugin.safe}</a></p>
  <p class="notice">${t.install.anomech}</p>
  <div class="split">
    <ol class="numbered">${t.install.steps.map((s, i) => `<li>${s}${i === 1 ? `<div class="address"><code id="repo">${REPO_URL}</code><button type="button" id="copy" data-done="${t.install.copied}" data-failed="${t.install.copyFailed}" aria-live="polite" hidden>${t.install.copy}</button></div>` : ''}</li>`).join('')}</ol>
    ${shot('window', t, shots, draft)}
  </div>
  <p class="notice">${t.install.leave}</p>
  <p><a class="tap" href="${guides(t.lang)}README.md">${t.install.guide}</a></p>
</section>

<section class="band" id="friends">
  <h2>${t.friends.title}</h2>
  <p class="lead">${t.friends.lead}</p>
  <ol class="steps three">${t.friends.steps.map(pair).join('')}</ol>
  <p>${t.friends.limits} <a href="${DOCS}AnoMech.Relay.Host/README.md">${t.friends.own}</a></p>
</section>

<section class="band tint" id="questions">
  <h2>${t.questions.title}</h2>
  ${t.questions.items.map(([id, q, a]) => `<details id="${id}"${id === 'web-files' ? ' open' : ''}><summary>${q}</summary><p>${a}</p></details>`).join('\n  ')}
</section>

<section class="closing band">
  <h2>${t.closing.title}</h2>
  <p>${t.closing.text}</p>
  <div class="actions">${start}</div>
</section>
</main>

<footer class="band">
  <p>${t.footer.credit}</p>
  <p>${t.footer.licence}</p>
  <p>${t.footer.legal} ${t.footer.privacy}</p>
</footer>
<dialog id="full"><img alt=""><button type="button" aria-label="${t.shots.close}"><svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="M5 5 19 19M19 5 5 19" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg></button></dialog>
<script>
for (const link of document.querySelectorAll('.languages a')) {
  link.onclick = () => {
    try { localStorage.setItem('language', link.hreflang); } catch {}
    link.hash = location.hash;
  };
}
const say = (button, text) => {
  button.dataset.label ??= button.textContent;
  button.textContent = text;
  clearTimeout(button.timer);
  button.timer = setTimeout(() => { button.textContent = button.dataset.label; }, 2500);
};
{
  // Only a convenience: the address can be selected and copied without it.
  const button = document.getElementById('copy');
  const address = document.getElementById('repo');
  button.hidden = false;
  button.onclick = async () => {
    try {
      await navigator.clipboard.writeText(address.textContent);
      say(button, button.dataset.done);
    } catch {
      getSelection().selectAllChildren(address);
      say(button, button.dataset.failed);
    }
  };
}
{
  // Neither version runs on a phone, so a phone can pass the page on.
  const button = document.getElementById('send');
  if (matchMedia('(pointer: coarse) and (hover: none)').matches && (navigator.share || navigator.clipboard)) {
    button.hidden = false;
    button.onclick = () => (navigator.share
      ? navigator.share({ title: document.title, url: location.href.split('#')[0] }).catch(() => {})
      : navigator.clipboard.writeText(location.href.split('#')[0]).then(() => say(button, button.dataset.done), () => {}));
  }
}
{
  // A link to an answer opens it.
  const open = () => {
    const target = document.getElementById(location.hash.slice(1));
    if (target?.matches('details')) target.open = true;
  };
  addEventListener('hashchange', open);
  for (const link of document.querySelectorAll('a[href^="#"]')) link.addEventListener('click', () => setTimeout(open));
  open();
}
{
  // Without it the link simply opens the picture.
  const full = document.getElementById('full');
  const picture = full.querySelector('img');
  for (const link of document.querySelectorAll('.shot a')) {
    link.onclick = (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey) return;
      event.preventDefault();
      const small = link.querySelector('img');
      picture.src = link.href;
      picture.alt = small.alt;
      [picture.width, picture.height] = link.dataset.size.split(',');
      full.showModal();
      full.scrollTo((full.scrollWidth - full.clientWidth) / 2, (full.scrollHeight - full.clientHeight) / 2);
    };
  }
  full.onclick = () => full.close();
}
</script>
</body>
</html>
`;
}
