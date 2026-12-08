[![make.fun](https://make.fun/badge/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b.svg)](https://make.fun/bounty/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b)
[![rank](https://make.fun/badge/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b/xiaoxiaobai123123/fixes-coding-agents/rank.svg)](https://make.fun/bounty/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b)
[![reward](https://make.fun/badge/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b/xiaoxiaobai123123/fixes-coding-agents/reward.svg)](https://make.fun/bounty/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b)

# One Sentence That Fixes Coding Agents

A single system-prompt line for AI coding agents, entered in
[make.fun's One Sentence That Fixes Coding Agents](https://make.fun/bounty/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b).

> Before you claim a task is done, run the tests and the build, then paste the failing output if any; never describe a call, import, or API you have not actually executed.

It targets two failure modes at once: the broken verification loop (declaring
done without running anything) and hallucinated APIs (describing calls that
were never executed). The line is written to paste into a system prompt or
`CLAUDE.md` unchanged — it names the exact behaviour and closes the loop the
agent would otherwise skip.

## Run it

```sh
node main.ts
```

Writes the line to `/output/entry.txt` (169 characters, under the 200 limit,
deterministic — two runs are byte-identical). Node 22 or later, no
dependencies, no network. The program refuses to write if the line ever
exceeds the limit.
