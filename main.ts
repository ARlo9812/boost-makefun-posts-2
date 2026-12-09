/**
 * Boost make.fun's newest posts on X — entry program.
 *
 * The entry itself is four public posts on X (see POSTS.json), each one
 * quoting a different recent post from @makefunai. This program only
 * hands the list over: it copies POSTS.json from the repository root
 * into the output directory and exits.
 *
 * Run locally with Node 22+:
 *   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
 * In the grader the repository is read-only and MAKEFUN_OUTPUT_DIR
 * points at the writable output folder, so nothing is ever written
 * back into the repository. The output is byte-for-byte the same on
 * every run: no timestamps, no randomness, no network.
 */

import { chmodSync, copyFileSync, existsSync, mkdirSync } from 'node:fs';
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

mkdirSync(outDir, { recursive: true });
const target = path.join(outDir, 'POSTS.json');
copyFileSync(source, target);
// The grader reads the output as a different user, so the copy must be
// world-readable whatever mode it inherited from the repository.
try {
  chmodSync(target, 0o644);
} catch {
  // Leave the file as the platform made it.
}
console.log('POSTS.json copied to the output directory.');
