// Boost-posts entry for make.fun's "Boost make.fun's newest posts on X" bounty
// (Node 22, standard library only).
//
// The entry itself is the posts: up to 4 of your own posts on X, each one a quote
// of, or a direct reply to, a different one of make.fun's newest posts on
// x.com/makefunai, all from one public account, each carrying make.fun (or the
// @makefunai tag) and your play code in its own words. The house reads the
// addresses from POSTS.json in this repository and the reposts, quotes and likes
// of those posts from X. Nothing this program writes is scored.
//
// All this program has to do is hand POSTS.json to the output directory and exit
// 0. It reads the list, checks it parses and is non-empty, then writes the
// exact same bytes out, so what the grader sees is byte for byte what the
// repository holds.
//
// Run it outside the grader's container with:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

// The directory this file lives in is the repository root (the grader runs
// node /bot/main.ts), so POSTS.json sits right beside it.
const BOT_DIR = dirname(fileURLToPath(import.meta.url));
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const sourcePath = join(BOT_DIR, 'POSTS.json');
const targetPath = join(OUTPUT_DIR, 'POSTS.json');

let raw;
try {
  raw = readFileSync(sourcePath, 'utf8');
} catch (err) {
  console.error(`Could not read ${sourcePath}: ${(err as Error).message}`);
  process.exit(1);
}

let doc;
try {
  doc = JSON.parse(raw);
} catch (err) {
  console.error(`POSTS.json is not valid JSON: ${(err as Error).message}`);
  process.exit(1);
}

if (!doc || !Array.isArray(doc.posts) || doc.posts.length === 0) {
  console.error('POSTS.json must hold a non-empty "posts" array.');
  process.exit(1);
}

for (const address of doc.posts) {
  if (typeof address !== 'string' || !address.startsWith('https://')) {
    console.error(`Not a post address: ${String(address)}`);
    process.exit(1);
  }
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(targetPath, raw);
console.log(`Wrote ${doc.posts.length} post address(es) to ${targetPath}.`);
