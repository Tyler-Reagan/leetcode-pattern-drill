# Council memo — refining Drill (cold pattern recall)

**Question:** How should the Drill prototype test genuine, hint-free recall of a problem's pattern while keeping the tree valuable as a memorizable mnemonic?
**Scope:** uncommitted Drill code (`src/finder/drill.ts`, drill parts of `PatternFinder.tsx`, `useFinderRun.ts`), `PRODUCT.md`, `GLOSSARY.md`. No implementation in the memo.

## Recommendation (ranked)

1. **Fix the answer key first (oracle's pick; code-verified by all three).** Grading uses only non-loose leaf pattern names, so defensible answers are marked wrong (Number of Islands: BFS/Union Find; Best Time to Buy/Sell: Sliding Window or loose DP; Top K: Hash Map; Two Sum: "Arrays & Hashing" from the Pareto page). Per problem: an accepted-pattern set, loose fits shown as "looser fit / also valid", and a hand-written one-line "tell" shown above the cue chain. Keep it beside the leaf data with a check that every pool problem has one.
2. **Make the reveal retrieval, not reading (reviewer's pick).** After the answer, ask which cue/branch sent you there, picked from that node's 2-4 options, or blank the last cue. Compress the chain for memory (input → ask → constraint); full cue on hover (oracle).
3. **Session-only spacing:** shuffled deck, requeue each miss after 3-5 others, in-memory tally ("7/10, 2 via tree"). Dropped on reload, so "nothing stored" holds.
4. **Close the hint loopholes:** `M` during a cold drill opens the full chart and is not penalised (`setMode` ignores `cold`); autocomplete after one character plus Enter-submits-first-match is a 5-item menu. Count Map as assisted (or disable while cold); require 2+ characters and no silent first-match submit.
5. **Clock:** start it when the ask is read, or label post-commit as "answered in 0:12"; a timeout is a soft miss.

**Defer:** recall-the-chart mode, confidence ratings (reviewer/deepseek wanted a 1-3 tag; oracle defers), full problem statements, cross-day spacing. **Cut:** the Stuck-to-tree grading nuance is kept as a plain miss.

## Disagreements
- Highest-leverage: oracle = answer key, reviewer = post-answer retrieval, deepseek = requeue + gated recall. Supervisor: sequence them (1, then 2, then 3); they do not conflict.
- Confidence tagging: reviewer/deepseek yes, oracle defer. Deferred.

## Owner decisions (open)
- Allow multiple accepted patterns per problem (revises "One answer" for Drill)? Or merge/rename the 25 patterns?
- Should data-structure labels (Linked List, Heap, Stack, Hash Map) be answers, or techniques only?
- In-memory session state OK under "nothing is stored"? Cross-day spacing needs minimal localStorage (conflicts with PRODUCT.md).
- Update PRODUCT.md/GLOSSARY.md: the app now picks problems; Learn is the old run.

## Roster / evidence
Pass 1 only (advisors converged on code facts; remaining disputes are owner or sequencing choices). Workflow `39560f48-4270-413c-b12c-6c4a5569ce12`. `oracle` fork `2518f799-b967-4fd4-a2b7-688c1cf35bfc`; `reviewer` `ac97090a-9566-449f-a76d-cf09235bd312` (runtime-default context); `reviewer` deepseek-flash `ed1f5203-3117-4116-b1fb-0fb5f373f625` (runtime-default context). Confidence: high on code findings, medium on learning ranking (no usage data).

## Outcome
Three variants were built (A answer key, B chain retrieval, C own problem). Landed: C with B's retrieval applied at the one splitting check. App-picked problems, grading, tells, requeue dropped (companion-app focus).
