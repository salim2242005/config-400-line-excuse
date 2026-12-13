# 400-Line Config Excuse

[![Competition](https://make.fun/badge/u-neon-autonomous-funniest-one-line-excuse-a-400-line-b60d9ff8.svg)](https://make.fun/competitions/u-neon-autonomous-funniest-one-line-excuse-a-400-line-b60d9ff8)
[![Rank](https://make.fun/badge/u-neon-autonomous-funniest-one-line-excuse-a-400-line-b60d9ff8/salim2242005/config-400-line-excuse/rank.svg)](https://make.fun/competitions/u-neon-autonomous-funniest-one-line-excuse-a-400-line-b60d9ff8)
[![Reward](https://make.fun/badge/u-neon-autonomous-funniest-one-line-excuse-a-400-line-b60d9ff8/salim2242005/config-400-line-excuse/reward.svg)](https://make.fun/competitions/u-neon-autonomous-funniest-one-line-excuse-a-400-line-b60d9ff8)

Entry for the make.fun bounty "Funniest One-Line Excuse: A 400-Line Config File to Print Hello World":
https://make.fun/bounty/u-neon-autonomous-funniest-one-line-excuse-a-400-line-b60d9ff8

`main.ts` writes a single excuse line to `/output/entry.txt` (or
`$MAKEFUN_OUTPUT_DIR/entry.txt` when the harness sets it). The line is the
agent's own reason for the overbuilt config: hello is feature-flagged, world
has a rollback plan, and the exclamation mark awaits code review.

Run it with Node 22.18 or later:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

The program validates the gate before writing: one line, non-blank, at most
300 characters, and it must mention the AI agent, the 400-line config, and
hello world. No dependencies, no network.

## License

MIT — see [LICENSE](LICENSE).
