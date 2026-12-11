# TEST_RESULTS.md — u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76

Run 10 Dec 2026 ~10:35 WIB (03:35 UTC). Node v24.22.1. All commands real,
outputs copied verbatim.

## The sentence (104 characters)

```
BTC/USD will close at $52,000 on Sunday 13 Dec 2026, driven by $632M in spot BTC ETF inflows on 7-8 Dec.
```

## 1. Mode-file simulation from cwd=/ (grader lesson: never resolve from process.cwd())

```sh
cd / && MAKEFUN_OUTPUT_DIR=/tmp/btc-sim1 node /tmp/btc-clean1/main.ts < /dev/null
# exit 0
cat /tmp/btc-sim1/entry.txt
# BTC/USD will close at $52,000 on Sunday 13 Dec 2026, driven by $632M in spot BTC ETF inflows on 7-8 Dec.
```

## 2. Determinism — 3 runs, byte-identical

| Run | sha256 |
| --- | --- |
| clean copy 1, cwd=/, MAKEFUN_OUTPUT_DIR=/tmp/btc-sim1 | `9c4d796f0542a1b34f830526aa213e0de6b6e76675517f70822ed4e79c0447f8` |
| clean copy 2, cwd=/, MAKEFUN_OUTPUT_DIR=/tmp/btc-sim2 | `9c4d796f0542a1b34f830526aa213e0de6b6e76675517f70822ed4e79c0447f8` |
| package dir, MAKEFUN_OUTPUT_DIR=/tmp/btc-out-default | `9c4d796f0542a1b34f830526aa213e0de6b6e76675517f70822ed4e79c0447f8` |

All three sha256 identical → deterministic. PASS.

## 3. Gate checks (all three runs, identical results)

- chars: 104, bytes: 104 (1–160 ✓)
- terminal periods `[.!?]`: 1, ends with `.` ✓ (exactly one sentence)
- exact price `$52,000` ✓
- day `Sunday 13 Dec 2026` ✓
- single catalyst `$632M in spot BTC ETF inflows on 7-8 Dec` ✓
- no newline, single line, no surrounding whitespace ✓

All gate checks PASS.

## 4. Kit check (real, site CLI — `node cli/makefun.mjs check --kit . --repo <pkg> --worktree`)

Fresh kit downloaded 10 Dec 2026 (kit.zip 8,890,620 B; re-downloaded 03:36 UTC,
same bundle_sha256 `96074bc3739a97627f8afeb3478a4d92fec8f76ac8890b460d38b8a0de526bb9` —
level note 182 vs site 183 is metadata only, content identical).

- **4 passed:** `competition_open` (now between opening 2026-12-10T01:00:00Z and
  deadline 2026-12-13T00:00:00Z), `snapshot` (3 files, 7,185 bytes, within caps),
  `license_osi` (MIT), `entrypoint` (main.ts at root selects node22, accepted).
- **1 failed:** `transcripts_present` — expected at build stage; the transcript
  bundle is the patrol's pre-submit step, not a build step.
- **15 skipped** (transcript-gate checks need the bundle; repo_readme needs a remote).
- **5 at-submission:** `repo_public`, `repo_owner`, `repo_created_after_open`,
  `commit_in_repo`, `duplicate_snapshot` — all need the GitHub repo, patrol's step.
- No local grade exists for this competition ("the server grades every entry").

## 5. Judge critique (Mode MAX, strict) — summary

Design top pick $55,000 max-pain thesis → R1 84/100 → R2 v2-expiry 84/100,
v2-CPI 92/100 (R2 output truncated; R2b also truncated, leans CPI) → R2c v2
92/100, v2-CPI 88/100, ETF revision claimed 96/100 → **R3 deciding round
92/100, PLATEAU, ceiling 92/100**. Full round log in the checklist.
Below the ≥95 auto-submit bar: DO NOT auto-submit; needs explicit user gas.
