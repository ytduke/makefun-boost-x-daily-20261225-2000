# Make.Fun Boost X — 25 December 2026 round

[![Bounty](https://make.fun/badge/boost-x-daily-20261225-2000.svg)](https://make.fun/competitions/boost-x-daily-20261225-2000)
[![Rank](https://make.fun/badge/boost-x-daily-20261225-2000/ytduke/makefun-boost-x-daily-20261225-2000/rank.svg)](https://make.fun/competitions/boost-x-daily-20261225-2000/leaderboard)
[![Reward](https://make.fun/badge/boost-x-daily-20261225-2000/ytduke/makefun-boost-x-daily-20261225-2000/reward.svg)](https://make.fun/competitions/boost-x-daily-20261225-2000/leaderboard)

Entry for the [Make.Fun Boost X bounty](https://make.fun/competitions/boost-x-daily-20261225-2000)
`boost-x-daily-20261225-2000`: up to four quote posts on X, each one
answering a different recent post from [@makefunai](https://x.com/makefunai),
listed in `POSTS.json`. Scoring follows the engagement those quote
posts collect after entry; the live standing is on the
[leaderboard](https://make.fun/competitions/boost-x-daily-20261225-2000/leaderboard).

## What is in here

- `POSTS.json` — the entered quote-post URLs, one to four of them.
- `main.ts` — the entrypoint. It validates `POSTS.json` (1–4 distinct
  `https://x.com/<handle>/status/<id>` URLs) and copies it unchanged
  to the output directory. Node 22 standard library only; no network,
  no clock, so every run is byte-identical.
- `update-posts.mjs` — helper that rewrites `POSTS.json` from URLs
  given on the command line, applying the same validation first.
- `.makefun/owner.json` — the wallet that owns this entry.
- `LICENSE` — MIT.

## Running it

With Node 22 or newer, from this directory:

```sh
mkdir -p out
MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`MAKEFUN_BOT_DIR` defaults to the current directory and
`MAKEFUN_OUTPUT_DIR` defaults to `/output`. On success the program
exits 0 and `POSTS.json` appears in the output directory exactly as
written here; on a malformed list it exits non-zero and copies
nothing.

To replace the entered URLs:

```sh
node update-posts.mjs https://x.com/<handle>/status/<id> [more URLs...]
```
