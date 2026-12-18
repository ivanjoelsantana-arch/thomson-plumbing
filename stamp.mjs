// stamp.mjs — stamps site.config.mjs onto the engine -> dist/<slug>/index.html
import config from './site.config.mjs';
import { page as spine } from './templates/spine.mjs';
import { page as cursor } from './templates/cursor.mjs';
import { page as thomson } from './templates/thomson.mjs';
import { mkdirSync, writeFileSync, copyFileSync } from 'node:fs';
const c = { ...config, img: true };
mkdirSync(`dist/${c.slug}`, { recursive: true });
const tpl = c.template === 'thomson' ? thomson : (c.style === 'C' ? cursor : spine);
writeFileSync(`dist/${c.slug}/index.html`, tpl(c));
// engine lives INSIDE the site folder so dist/<slug>/ is fully self-contained and deploys as-is
mkdirSync(`dist/${c.slug}/_shared`, { recursive: true });
copyFileSync('engine/premium2.css', `dist/${c.slug}/_shared/premium2.css`);
copyFileSync('engine/premium2.js', `dist/${c.slug}/_shared/premium2.js`);
if (c.template === 'thomson') {
  mkdirSync(`dist/${c.slug}/assets`, { recursive: true });
  copyFileSync('templates/thomson/site.css', `dist/${c.slug}/assets/site.css`);
  copyFileSync('templates/thomson/site.js', `dist/${c.slug}/assets/site.js`);
}
console.log(`stamped dist/${c.slug}/index.html`);
