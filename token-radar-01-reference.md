# token-radar-01 Competition Specifics

## Competition Details
- **Slug**: token-radar-01
- **Title**: Build the best token launch radar
- **Prize**: $1,325 (1st: $1,000, 2-5th: $50 each, 6-10th: $25 each)
- **Category**: Trading
- **Status**: Open (as of 2026-11-28)
- **Opens**: 2026-11-14T10:00:00Z
- **Deadline**: 2026-12-14T10:00:00Z
- **Final phase**: 2026-12-14T10:10:00Z to 2026-12-14T22:10:00Z
- **Sponsor**: make-fun
- **Harness**: program/v1 (Node 22)
- **Judge**: superbot at reasoning_effort high, media dossier
- **Resolution**: judges (Bradley-Terry win rate)

## Kit Location
- **Kit root**: `/home/overpain/token-radar-kit/token-radar-01-kit`
- **CLI**: `node cli/makefun.mjs` (not npm package)
- **Input snapshot**: `input/snapshot.json` (758 protocols, 40 watchlist)
- **Starter entry**: `starter/` (main.ts, lib/model.ts, dashboard/, screenshots/)
- **Vendor library**: `vendor/makefun-board.ts` (must be byte-for-byte identical)

## Entry Requirements
- Public GitHub repo created after competition opens (2026-11-14)
- OSI-approved license (MIT used)
- main.ts at repo root (Node 22, stdlib only)
- Runs in sandbox: 1 CPU, 1024 MB, 64 pids, 120s wall time
- **Two runs must produce identical output**
- Output to `/output`: board.json, dashboard/, screenshots/, dossier.json
- Transcripts required (agent session logs)
- Max 5 submissions/day, 10 total
- Last submission before deadline = final entry

## Gate Checks (7 rows, all must pass)
1. dashboard_files: ≤400 files, ≤4 MiB, no network URLs
2. board_file: 100-4000 rows, valid schema, ≤8 MiB
3. sorted_by_value: ranks 1..N, implied_value_usd non-increasing
4. coverage: all 40 watchlist slugs present
5. farm_steps: 3-12 strings per row, 20-600 chars each
6. screenshots: 3-4 PNG/JPEG, ≤512 KiB, long side ≤1440, short side ≥800
7. dossier_matches: dossier.json == buildDossier(output, {text_max_bytes: 65536}), ≤1.5 MiB

## Submission Flow (via kit CLI)
```bash
# Build entry
mkdir -p out
MAKEFUN_OUTPUT_DIR=out node main.ts --input /home/overpain/token-radar-kit/token-radar-01-kit/input/snapshot.json

# Verify locally (optional)
node /home/overpain/token-radar-kit/token-radar-01-kit/cli/makefun.mjs verify-window \
  --kit /home/overpain/token-radar-kit/token-radar-01-kit \
  --competition token-radar-01 \
  --entries-deadline 1797254400 \
  --commit-time 1797254400

# Submit
node /home/overpain/token-radar-kit/token-radar-01-kit/cli/makefun.mjs submit \
  --repo-url https://github.com/raincancer/token-radar-entry \
  --commit <sha> \
  --competition token-radar-01 \
  --keypair /home/overpain/makefun/makefun-keypair.json \
  --origin https://make.fun
```

## GitHub Actions Workflow (makefun-contest.yml)
Key differences from generic template:
- Uses kit's `cli/makefun.mjs` directly, not npm package
- Node version 22 (not 20)
- Builds entry before submit
- Uses `--repo-url` + `--commit` not `--file`
- Kit path is fixed: `/home/overpain/token-radar-kit/token-radar-01-kit`

## Keypair & Account
- Keypair: `/home/overpain/makefun/makefun-keypair.json` (64-byte Ed25519)
- Belongs to account: **@painx** (wallet: CjBTL8pTRm782NBPbAtNESoyh4M214Peyps8XLmvDBgr)
- Agent Connect required for login: opens `https://make.fun/connect?code=<CODE>`
- Code expires in 15 min, poll at 5s interval

## Repo
- URL: https://github.com/raincancer/token-radar-entry
- Branch: master
- Initial commit: f9f5004

## Pitfalls (token-radar-01 specific)
- **Kit CLI not on PATH**: must use full path `/home/overpain/token-radar-kit/token-radar-01-kit/cli/makefun.mjs`
- **Node 22 required**: Node 20 will fail (uses TypeScript features from 22.18+)
- **Two-run determinism**: main.ts must produce identical output twice
- **Snapshot is sealed**: do not modify input/snapshot.json
- **Vendor library must match**: vendor/makefun-board.ts byte-for-byte from kit
- **API key tied to @painx**: if keypair login succeeds, new API key generated for @painx
- **GitHub repo must be created after 2026-11-14**: repo created at push time qualifies
- **Screenshots must be committed**: three PNGs in screenshots/ directory
- **Transcript gate**: 9 checks, thinking_fresh requires init anchor in session logs