// One-Shot TypeScript Prompt Formula — make.fun Mini entry.
//
// Writes the reusable prompt formula to entry.txt: the text a developer
// pastes to an AI coding agent to ship a clean, zero-bug TypeScript app
// in a single pass. Node 22 runs TypeScript natively; stdlib only.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The formula itself: role, stack, layout, strict-typing rules, error
// handling, tests, a non-negotiable build/lint/test gate, a verification
// loop with proof, and a definition of done. [APP] is the one placeholder
// that adapts it to any project.
const FORMULA =
  "You are a senior TypeScript engineer. Build [APP] in TypeScript 5 + Node 22, strict mode, ESM. " +
  "Layout: src/ (one module per concern), tests/ mirroring src/, README with run instructions. " +
  "Rules: strict:true + noUncheckedIndexedAccess; no any, no @ts-ignore, no non-null assertions — " +
  "type every boundary: parse CLI args, env, JSON and HTTP responses with zod or hand-written validators, never cast. " +
  "Errors: every failure path returns a typed Result or throws a named Error; no silent catch, no console.log in library code. " +
  "Tests: vitest unit tests for every public function including edge cases. " +
  "Gate: npm run build && npm run lint && npm test must all pass with zero warnings before you stop. " +
  "Verify: run the app end-to-end from a fresh checkout and paste the exact commands plus their output as proof, " +
  "listing every assumption you made. " +
  "Done = builds clean, lints clean, tests green, README accurate.";

// The gate for this Mini is 1–1000 chars: refuse to write an entry.txt
// that would exceed it, so a too-long formula fails loudly here instead
// of silently failing the grader.
const MAX_FORMULA_CHARS = 1000;

function main(): void {
  if (FORMULA.length === 0 || FORMULA.length > MAX_FORMULA_CHARS) {
    console.error(
      `Formula is ${FORMULA.length} chars; the gate requires 1–${MAX_FORMULA_CHARS}.`,
    );
    process.exit(1);
  }
  // The grader sets MAKEFUN_OUTPUT_DIR; otherwise fall back to the
  // repository's own output/ directory.
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(import.meta.dirname, "output");
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), FORMULA, "utf8");
}

main();
