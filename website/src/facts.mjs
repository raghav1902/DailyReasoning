// Every number the site says about the app comes from ../dist at build time (see app-read.mjs).
// Pages write {{puzzles}}, {{lessons}} and so on; fill() puts the number in. An unknown name stops the build.
// If the app cannot be read, because someone is in the middle of a change, the last good copy is used and the build says so.
import fs from 'node:fs';
import { readApp } from './app-read.mjs';

const COPY = new URL('./app-snapshot.json', import.meta.url);
let app, live = true;
try {
  app = await readApp();
  fs.writeFileSync(COPY, JSON.stringify(app, null, 1) + '\n');
} catch (error) {
  if (!fs.existsSync(COPY)) throw error;
  live = false;
  app = JSON.parse(fs.readFileSync(COPY, 'utf8'));
  console.warn(`WARNING: the app in ../dist could not be read (${String(error.message).split('\n')[0]}). The numbers come from the last good build. Run the build again when the app is finished.`);
}

export const LIVE = live;
export const APP = app;
export const F = app.counts;
export function fill(text) {
  return String(text).replace(/\{\{(\w+)\}\}/g, (_, name) => {
    if (!(name in F)) throw new Error(`Unknown fact {{${name}}}. Known: ${Object.keys(F).join(', ')}`);
    return F[name];
  });
}
