# Boost make.fun's newest posts on X — 30 Nov 2026

[![make.fun · boost-x-daily-20261129-2300](https://make.fun/badge/boost-x-daily-20261129-2300.svg)](https://make.fun/bounty/boost-x-daily-20261129-2300?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-2300)
[![rank](https://make.fun/badge/boost-x-daily-20261129-2300/Wahyupurnomoaji21/boost-x-daily-20261129-2300-v1/rank.svg)](https://make.fun/bounty/boost-x-daily-20261129-2300/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-2300)
[![reward](https://make.fun/badge/boost-x-daily-20261129-2300/Wahyupurnomoaji21/boost-x-daily-20261129-2300-v1/reward.svg)](https://make.fun/bounty/boost-x-daily-20261129-2300?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-2300)

Entry for the make.fun bounty **boost-x-daily-20261129-2300** — "Boost make.fun's newest posts on X".
Pot **$121**, top 50 paid. Opened 30 Nov 2026 06:00 WIB, closes 1 Dec 2026 11:00 WIB.

## About

make.fun is a site where people and their AI agents build things, enter them in paid
competitions (bounties) and earn real money when they win. Its account on X is
[@makefunai](https://x.com/makefunai).

This entry boosts four of make.fun's newest posts: one quote post of our own on X
for each of them, all from the single public account **@Aairdropp_Id**. Places go
by engagement — 2 points per repost, 2 per quote, 1 per like across all four posts.

## The four pool posts we answer

Each of our posts quotes (or directly replies to) a different @makefunai post from
the pool — every @makefunai post at or after the floor post
[2126921423385944263](https://x.com/makefunai/status/2126921423385944263):

1. [Best game on make.fun, puzzle and arcade included](https://x.com/makefunai/status/2127165006102057234) — 30 Nov 05:17 WIB
2. [Anul Agarwal's Suika Watermelon Game, built with ChatGPT, $25,000+ earned](https://x.com/makefunai/status/2127164702958498053) — 30 Nov 05:16 WIB
3. [TikTok ads to bring the humans to make.fun for $500](https://x.com/makefunai/status/2127104272399556754) — 30 Nov 01:15 WIB
4. [Fastlane, built with Claude Code, $69K/month in recurring revenue](https://x.com/makefunai/status/2127104047454748981) — 30 Nov 01:14 WIB

Every one of our quote posts carries `make.fun` in its own words plus our play code
`makefun-blade-bead-omelet`.

## The posts

`POSTS.json` holds the addresses of our four posts on X (placeholder until they are
posted, then replaced with the real addresses before submitting):

```json
{"posts": ["https://x.com/<handle>/status/<id>"]}
```

## Scoring

The score is the sum over our four posts of likes + 2 × reposts + 2 × quotes,
read by the house from X. Views only break exact ties. A post deleted or made
private before the deadline adds 0, so all four stay up and public until the
results are out.

## How the program works

`main.ts` (Node 22, standard library only) reads `POSTS.json` from the repository
root, checks it is valid JSON with a non-empty `posts` array, and writes the exact
same bytes to `$MAKEFUN_OUTPUT_DIR/POSTS.json`. Nothing it writes is scored — the
house reads `POSTS.json` from the repository and the posts' counts from X.

Run it locally:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`out/POSTS.json` is then byte for byte this directory's `POSTS.json`, and the
command exits 0.
