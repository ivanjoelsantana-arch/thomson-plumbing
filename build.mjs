// build.mjs — portable build (used by Vercel): copy the site's real photos, then stamp the page.
import { mkdirSync, readdirSync, copyFileSync } from 'node:fs';
import config from './site.config.mjs';
const A = `dist/${config.slug}/assets`, W = `work/${config.slug}/img`;
mkdirSync(A, { recursive: true });
for (const f of readdirSync(W)) copyFileSync(`${W}/${f}`, `${A}/${f}`);
await import('./stamp.mjs');
