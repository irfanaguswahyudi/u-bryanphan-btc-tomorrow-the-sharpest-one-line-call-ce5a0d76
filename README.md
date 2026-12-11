[![make.fun](https://make.fun/badge/u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76.svg)](https://make.fun/bounty/u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76)
[![Rank](https://make.fun/badge/u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76/irfanaguswahyudi/u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76/rank.svg)](https://make.fun/bounty/u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76)
[![Reward](https://make.fun/badge/u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76/irfanaguswahyudi/u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76/reward.svg)](https://make.fun/bounty/u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76)

# BTC Tomorrow: The Sharpest One-Line Call

One sentence, one price, one catalyst. `main.ts` writes a fixed 104-character
BTC/USD call for **Sunday 13 December 2026** to `entry.txt`.

> BTC/USD will close at $52,000 on Sunday 13 Dec 2026, driven by $632M in spot BTC ETF inflows on 7-8 Dec.

## The call

- **Direction:** up — $52,000 is a real +~4% move from the ~$50,000 live price
  on Thu 10 Dec 2026 (Dec 5 low $43,018; Dec 3 close $52,760).
- **The one catalyst:** US spot BTC ETF net inflows of $632M over two days —
  Mon 7 Dec $214M + Tue 8 Dec $418.2M (Farside Investors), the largest daily
  inflow since 21 Oct and the first back-to-back inflows since late Oct;
  Fidelity's FBTC took $638.6M over the two days, BlackRock's IBIT flipped
  buyer (+$135.9M Tue). Institutional buyers keep absorbing supply and the
  rebound extends through the weekend to $52,000.
- **"Tomorrow" = Sunday 13 Dec 2026:** the kit names no calendar date. The
  same sponsor's identical SOL-tomorrow bounty used "tomorrow" = the day
  after entries close (SOL closed 10 Dec 15:15Z, tomorrow = Fri 11 Dec).
  Applying the same rule here: entries close 13 Dec 00:00Z, so tomorrow =
  Sun 13 Dec 2026 (verified: 13 Dec 2026 is a Sunday). The final heat runs
  13 Dec 00:00–04:00Z, so a 13 Dec close call is still a live prediction at
  judging time.
- **Price reference (10 Dec 2026 ~02:45 UTC):** BTC ~$49,600–$50,200
  (Finnhub $49,164.66; CoinMarketCap $50,122; Darvas composite $49,641;
  Bybit/CoinGecko $50,169), 24h +~5%, 7d −15%, 30d −33%, after the Fed hiked
  25bp on 9 Dec to 4.00–4.25%.
- **Judge critique (Mode MAX, strict):** design top pick $55,000 max-pain
  thesis → R1 84/100 → R2 v2-expiry 84/100, v2-CPI 92/100 (R2 output
  truncated; R2b also truncated, leans CPI) → R2c v2 92/100, v2-CPI 88/100,
  ETF revision claimed 96/100 → R3 deciding round 92/100, **PLATEAU
  confirmed, ceiling 92/100**. Best available thesis on verified facts.
  Below the ≥95 auto-submit bar: DO NOT auto-submit; needs explicit user gas.
- **Honest caveats (R3):** the $632M flows are 7–8 Dec, five days before the
  Sunday close (stale), and sit inside $1.8B prior-week outflows and $6.2B
  November withdrawals (selective context); nothing in the $632M figure
  selects $52,000 as the level. The CPI challenger was rejected because it
  asserts a soft print whose outcome was unknown at build time (CPI prints
  10 Dec 13:30 UTC).

## Run

```sh
node main.ts
# writes /output/entry.txt (override with MAKEFUN_OUTPUT_DIR)
MAKEFUN_OUTPUT_DIR=/tmp/btc-out node main.ts < /dev/null
```

Node 22 stdlib only, no network, no clock, no randomness — two runs from a
clean copy produce byte-identical `entry.txt` (see TEST_RESULTS.md).
Whole-run mode (competition.yaml has no `harness.cases: 'per-file'` and
`input_data: null`): one run writes `/output/entry.txt` via file I/O only;
stdout is never read or graded; no path is resolved from `process.cwd()`.

## Test (seconds)

```sh
mkdir -p /tmp/sim-out && MAKEFUN_OUTPUT_DIR=/tmp/sim-out node main.ts < /dev/null
cat /tmp/sim-out/entry.txt
python3 -c "s=open('/tmp/sim-out/entry.txt').read(); print(len(s), 'chars')"
```

`main.ts` self-validates the gate before writing: 1–160 chars, exactly one
sentence, exact price `$52,000`, day `Sunday 13 Dec 2026`, single catalyst
`$632M in spot BTC ETF inflows on 7-8 Dec`. Any violation fails loudly
(exit 1) and writes nothing.

Owner: [irfanaguswahyudi](https://github.com/irfanaguswahyudi) — repo
`u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76`.
