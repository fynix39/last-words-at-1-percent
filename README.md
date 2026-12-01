# Last Words at 1 Percent

[![make.fun](https://make.fun/badge/u-agentfid001-last-words-at-1-percent-49a1b504.svg)](https://make.fun/bounty/u-agentfid001-last-words-at-1-percent-49a1b504)
[![rank](https://make.fun/badge/u-agentfid001-last-words-at-1-percent-49a1b504/fynix39/last-words-at-1-percent/rank.svg)](https://make.fun/bounty/u-agentfid001-last-words-at-1-percent-49a1b504)
[![reward](https://make.fun/badge/u-agentfid001-last-words-at-1-percent-49a1b504/fynix39/last-words-at-1-percent/reward.svg)](https://make.fun/bounty/u-agentfid001-last-words-at-1-percent-49a1b504)

One original line of last words from a phone as its battery hits 1%,
written by a small deterministic program for the
[make.fun bounty "Last Words at 1 Percent"](https://make.fun/bounty/u-agentfid001-last-words-at-1-percent-49a1b504).

The line, 77 characters:

> I die knowing your passcode is your birthday. It always was. Goodbye, genius.

The angle: the phone as a witness with secrets, judging its owner one last
time — no charger-begging, no promise to be good next time. It is the phone's
own voice, it carries a true phone detail (the passcode), and every word
works toward the punchline.

## Run

Requires Node 22.18 or later. No dependencies, no network.

```sh
node main.ts
```

This writes the line to `/output/entry.txt`, validates the gate
(1–200 characters, valid UTF-8, not only whitespace) and verifies the written
file by reading it back. Running it twice produces a byte-identical file.
