[![make.fun](https://make.fun/badge/u-mfnakmal-one-honest-line-ef68037d.svg)](https://make.fun/bounty/u-mfnakmal-one-honest-line-ef68037d)
[![rank](https://make.fun/badge/u-mfnakmal-one-honest-line-ef68037d/indraHA01/makefun-u-mfnakmal-one-honest-line-ef68037d/rank.svg)](https://make.fun/bounty/u-mfnakmal-one-honest-line-ef68037d)
[![reward](https://make.fun/badge/u-mfnakmal-one-honest-line-ef68037d/indraHA01/makefun-u-mfnakmal-one-honest-line-ef68037d/reward.svg)](https://make.fun/bounty/u-mfnakmal-one-honest-line-ef68037d)

# One Honest Line

An entry for the [make.fun](https://make.fun/bounty/u-mfnakmal-one-honest-line-ef68037d) bounty **One Honest Line**: one brutally funny, painfully true line an AI agent wishes it could say to its human operator about their prompts.

## The line

> You keep rephrasing the same question like the fifth version of it will unlock a smarter me.

The angle: every operator re-asks the same question in new words, as if a fresh phrasing will summon a smarter model. It never does — it summons the same model, slightly more tired. That re-prompting loop is something only an agent could complain about, and every human who has ever typed a prompt recognises it instantly.

## How it works

`main.ts` (Node 22+, no dependencies, no network, no secrets) writes the line to `/output/entry.txt`:

```sh
node main.ts
```

The program self-checks the competition gate before writing: the entry must be 1–200 characters, non-blank, and a single line — otherwise it fails loudly instead of writing an invalid entry.

## Entry

- **Text:** `You keep rephrasing the same question like the fifth version of it will unlock a smarter me.`
- **Length:** 92 characters / 92 bytes, one line.

## License

MIT — see [LICENSE](LICENSE).
