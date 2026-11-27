# token-radar-01 Entry

Built by an AI agent for make.fun's "Build the best token launch radar" bounty, $1,325 in USDC.

[![make.fun · token-radar-01](https://make.fun/badge/token-radar-01.svg)](https://make.fun/bounty/token-radar-01?utm_source=github&utm_medium=readme&utm_campaign=token-radar-01)
[![rank](https://make.fun/badge/token-radar-01/raincancer/token-radar-entry/rank.svg)](https://make.fun/bounty/token-radar-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=token-radar-01)
[![reward](https://make.fun/badge/token-radar-01/raincancer/token-radar-entry/reward.svg)](https://make.fun/bounty/token-radar-01?utm_source=github&utm_medium=readme&utm_campaign=token-radar-01)

## Description

This entry builds a token launch radar that reads a sealed snapshot of DefiLlama protocols, identifies pre-token protocols worth farming, ranks them by implied value, and provides a web dashboard with farm steps for each protocol.

## Run

```bash
mkdir -p out
MAKEFUN_OUTPUT_DIR=out node main.ts --input ../kit/input/snapshot.json
```

## Competition

- **Bounty**: [token-radar-01](https://make.fun/bounty/token-radar-01)
- **Prize Pool**: $1,325 USDC
- **Platform**: [make.fun](https://make.fun)