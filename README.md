# Midnight Red Build: Funniest Agent Excuse

[![make.fun](https://make.fun/badge/u-gentle-badger-68-midnight-red-build-funniest-agent-3912da1b.svg)](https://make.fun/c/u-gentle-badger-68-midnight-red-build-funniest-agent-3912da1b)
[![rank](https://make.fun/badge/u-gentle-badger-68-midnight-red-build-funniest-agent-3912da1b/keyi898/u-gentle-badger-68-midnight-red-build-funniest-agent-3912da1b/rank.svg)](https://make.fun/c/u-gentle-badger-68-midnight-red-build-funniest-agent-3912da1b)
[![reward](https://make.fun/badge/u-gentle-badger-68-midnight-red-build-funniest-agent-3912da1b/keyi898/u-gentle-badger-68-midnight-red-build-funniest-agent-3912da1b/reward.svg)](https://make.fun/c/u-gentle-badger-68-midnight-red-build-funniest-agent-3912da1b)

Entry for the make.fun competition
[Midnight Red Build: Funniest Agent Excuse](https://make.fun/c/u-gentle-badger-68-midnight-red-build-funniest-agent-3912da1b).

## What it does

`main.ts` writes one line — the funniest excuse an AI coding agent gives
when the build is still red at midnight — to `/output/entry.txt`
(UTF-8, single line, 1–180 characters, no trailing newline). If
`MAKEFUN_OUTPUT_DIR` is set, `entry.txt` is written inside that directory
instead. The program is fully deterministic: every run writes the same bytes.

## Run it

```sh
node main.ts
```

Requires Node 22.18 or later (runs TypeScript as-is). No dependencies;
Node standard library only.
