// Writes the static page into site/: `node build.mjs`, or `node build.mjs --draft` to mark
// the places of screenshots that don't exist yet. Needs only Node, no packages.
import { mkdir, readdir, writeFile } from 'node:fs/promises';
import { page } from './page.mjs';

const here = new URL('./', import.meta.url);
const order = ['ja', 'cs', 'en'];
const codes = (await readdir(new URL('text/', here))).filter((f) => f.endsWith('.mjs')).map((f) => f.slice(0, -4))
  .sort((a, b) => order.indexOf(a) - order.indexOf(b));
const texts = await Promise.all(codes.map(async (code) => (await import(`./text/${code}.mjs`)).default));
const languages = texts.map((t) => ({ code: t.lang, name: t.languageName, path: t.lang === 'en' ? '' : `${t.lang}/` }));
const shots = new Set((await readdir(new URL('site/shots/', here)).catch(() => [])).filter((f) => f.endsWith('.webp')).map((f) => f.slice(0, -5)));

for (const t of texts) {
  const root = t.lang === 'en' ? '' : '../';
  const html = page({ t, languages, shots, draft: process.argv.includes('--draft') }).replaceAll('{root}', root);
  if (/\bundefined\b/.test(html)) throw new Error(`text/${t.lang}.mjs lacks a text the page uses`);
  const folder = new URL(t.lang === 'en' ? 'site/' : `site/${t.lang}/`, here);
  await mkdir(folder, { recursive: true });
  await writeFile(new URL('index.html', folder), html);
  console.log(`${folder.pathname}index.html`);
}
