// Stages the web app into ./www so Capacitor can copy it into the native shell.
// This is NOT a build step — no bundler, no transpile — it just mirrors the
// single-file app (index.html stays the source of truth at the repo root, so
// GitHub Pages keeps serving it). Run via `npm run sync:web`.
import { mkdirSync, copyFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const www = join(root, 'www');

// Files to mirror into www/. Add assets here if the app ever gains any.
const ASSETS = ['index.html'];

mkdirSync(www, { recursive: true });
for (const name of ASSETS) {
  const src = join(root, name);
  if (!existsSync(src)) {
    console.warn(`[copy-web] skip (missing): ${name}`);
    continue;
  }
  copyFileSync(src, join(www, name));
  console.log(`[copy-web] ${name} -> www/${name}`);
}
console.log('[copy-web] done');
