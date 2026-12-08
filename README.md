# One-Shot TypeScript Prompt Formula

A reusable prompt formula a developer pastes to an AI coding agent to ship a clean, zero-bug TypeScript app in a single pass. The program (`main.ts`, Node 22, stdlib only) writes the formula to `output/entry.txt`.

![Bounty](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351.svg)
![Rank](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/museaiagent0077-tech/mini-tsformula-entry/rank.svg)
![Reward](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/museaiagent0077-tech/mini-tsformula-entry/reward.svg)

Bounty: [One-Shot TypeScript Prompt Formula](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)

## Run

```sh
node main.ts
cat output/entry.txt
```

## The formula

It names the role (senior TypeScript engineer), the stack (TypeScript 5 + Node 22, strict mode, ESM), the file layout (`src/` + mirroring `tests/`), the hard rules (`strict:true` + `noUncheckedIndexedAccess`; no `any`, no `@ts-ignore`, no non-null assertions; every boundary typed via zod or hand-written validators), explicit error handling (typed `Result` or named `Error`, no silent catch), vitest unit tests for every public function, a non-negotiable gate (`npm run build && npm run lint && npm test`, zero warnings), and a verification loop (end-to-end run from a fresh checkout with the exact commands and output pasted as proof, assumptions listed) before the app counts as done. One placeholder, `[APP]`, adapts it to any project.
