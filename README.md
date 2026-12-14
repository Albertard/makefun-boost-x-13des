# makefun-boost-x-13des

[![make.fun](https://make.fun/badge/boost-x-daily-20261213-2000.svg)](https://make.fun/bounty/boost-x-daily-20261213-2000)
[![Rank](https://make.fun/badge/boost-x-daily-20261213-2000/Albertard/makefun-boost-x-13des/rank.svg)](https://make.fun/bounty/boost-x-daily-20261213-2000)
[![Reward](https://make.fun/badge/boost-x-daily-20261213-2000/Albertard/makefun-boost-x-13des/reward.svg)](https://make.fun/bounty/boost-x-daily-20261213-2000)

Entry for the make.fun bounty [Boost make.fun's newest posts on X](https://make.fun/bounty/boost-x-daily-20261213-2000)
on [make.fun](https://make.fun): three quote posts from one public X account,
each answering a different recent post by [@makefunai](https://x.com/makefunai),
each carrying make.fun, a tag of @makefunai, and one play code, with a like on
every make.fun post answered.

## Posts

| # | My post | make.fun post answered |
|---|---------|------------------------|
| 1 | https://x.com/ALCrypto22/status/2132413858442789120 | https://x.com/makefunai/status/2131609664681083027 |
| 2 | https://x.com/ALCrypto22/status/2132414231484264897 | https://x.com/makefunai/status/2131489503575740727 |
| 3 | https://x.com/ALCrypto22/status/2132414512682917912 | https://x.com/makefunai/status/2130763312912814529 |

## Program

`main.ts` (Node 22, standard library only) validates `POSTS.json` — 1 to 4
distinct X status addresses — and mirrors it byte-for-byte to the output
directory with a deterministic `summary.txt`. It needs no network and writes
the same bytes on every run:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
