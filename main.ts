/**
 * Boost make.fun's newest posts on X — day-two entry program.
 *
 * The entry is four public quote posts on X from @DarkEden1, listed in
 * POSTS.json. This program hands that list to the grader: it copies
 * POSTS.json from the repository root into the output directory.
 *
 * Local run (Node 22+):
 *   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
 *
 * The grader mounts the repository read-only and points
 * MAKEFUN_OUTPUT_DIR at a writable folder, so the copy never writes
 * back into the repo. Output is identical on every run: no clock, no
 * randomness, no network.
 */

import { chmodSync, copyFileSync, existsSync, mkdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const repoDir = process.env.MAKEFUN_BOT_DIR ?? here;
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? path.join(here, 'out');

const source = path.join(repoDir, 'POSTS.json');
if (!existsSync(source)) {
  console.error(`POSTS.json not found in ${repoDir}`);
  process.exit(1);
}

// Fail loudly rather than hand over a malformed list: POSTS.json must
// name 1 to 4 post addresses.
const parsed = JSON.parse(readFileSync(source, 'utf8'));
if (!Array.isArray(parsed.posts) || parsed.posts.length < 1 || parsed.posts.length > 4) {
  console.error('POSTS.json must list 1 to 4 posts.');
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
const target = path.join(outDir, 'POSTS.json');
copyFileSync(source, target);
try {
  chmodSync(target, 0o644);
} catch {
  // Keep whatever mode the platform gave the copy.
}
console.log('POSTS.json copied to the output directory.');
