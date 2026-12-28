# Council memo — improving Pattern Finder Map for pattern recognition

**Question:** What changes to the Map view would most improve its efficacy teaching pattern recognition for LeetCode-style DSA problems?
**Scope:** Map teaching efficacy only; stateless product constraints in `PRODUCT.md` (no stored attempts/history, 30s Flow budget, 60 leaves, four languages, phone outline, keyboard-first). No implementation in the memo itself.

## Synthesized shortlist (ranked)

1. **Make the map contrast at the decision point — sibling/near-miss visibility.**
   - **Map framing (DeepSeek, highest-leverage pick):** on open/pan, fit the current check **plus its option targets** (or for a leaf, parents + sibling targets), not just one node. `src/components/PatternFinder/MapCanvas.tsx`.
   - **Leaf sibling foils (Opus, highest-leverage pick; Gemini endorses):** under each `Reached from` parent in `LeafBody` / `ReachedFrom`, list that check's other options as "not this: `<cue>` → `<leaf>`". Uses existing `buildGraph().parents` and `tree.nodes`; no new data. `src/components/PatternFinder/MapView.tsx`. Phone `MapOutline` needs the same treatment.
2. **Put cues on the map — fix `graph.ts` first.** Opus caught a correctness gap: `src/finder/graph.ts` drops `option.cue` **and** dedupes edges by `source>target`, so multiple cues to one target collapse (e.g. `q-pointers` has 3 cues → `two-pointers-converging`; `q-prefix` 2 → `prefix-sum-range`). Keep `cues[]` per edge; render cue labels only on path edges + inspected node's out-edges (truncate; avoid clutter on 8-option checks).
3. **Recognition-first leaf Inspect (Gemini's pick; accepted by Opus and DeepSeek).** `LeafBody` renders templates before `Reached from` in a 320–420px column; collapse Templates behind a disclosure and lead with root-to-leaf cue chains + sibling foils, then template time/space. Apply parity in `MapOutline`.
4. **Inspect↔canvas linkage + keyboard navigation.** Hover/focus an option row highlights its edge/target (must work on focus, not hover-only). Map handles only `M`, and `inspect` doesn't pan, so keyboard users can inspect off-screen nodes with no pan. Meets keyboard-first.
5. **Pattern-family highlight / spotlight.** Inspecting a leaf highlights all leaves sharing its `pattern` across subtrees, showing one family behind several surface stories.

**Dropped/deferred:** `CommonProblems` in Map leaf Inspect (low-leverage duplicate); fork/LCA diff and LC jump (Gemini only); whole-tree masking.

## Cross-exam outcomes

- **C1 mid-run spoiler — unresolved, owner decision.** Gemini and DeepSeek want destinations for the *current unanswered check* hidden behind a reveal. Opus: the glossary contract is **not** violated — `GLOSSARY.md:43-46` says Inspect shows "its options and where each leads"; "never answers a question" means it doesn't pick/mutate `run.steps`. Gemini's caveat: hiding `Target` alone doesn't stop the leak because canvas leaf boxes and auto-opened `MapOutline` items display descendant leaf names — a whole-map mask would be needed to truly close it. Opus keeps: don't mask the map; narrow mitigation is owner-gated.
- **C2 `CommonProblems` — resolved:** omit or subordinate; no one called it harmful.
- **C3 leaf hierarchy — resolved:** collapse template tabs (they are tabs, one language at a time — "four languages expanded" was overstated), put cue chain/foils first. Accepted by Opus and Gemini; DeepSeek refined, noting sibling foils are a new surface and suggesting neighborhood framing be tested first.

## Agreement / dispute counts

- 3/3 agree cues must be visible on the map and siblings must be contrasted.
- 1 unresolved dispute that affects the recommendation (masking policy); otherwise converged.
- Highest-leverage pick differs by model — Opus: leaf foils; Gemini: recognition-first leaf Inspect; DeepSeek: local-decision framing on open. Supervisor synthesis: they are three faces of one change (**show the competing cues and destinations at the decision point**), with framing as the cheapest first slice and foils as the higher-content follow-up.

## Roster, context, evidence

- No `council-*` profiles installed → fallback roster per skill.
- `oracle` — `claude-code/claude-opus-5-5`, context **fork** (parent-chat aware). Pass 1 `34d569d5-55ed-4d19-bd6c-ad8621aca7dd`, Pass 2 `1bd42c5a-78af-4dbc-900c-fb8b067718ac`.
- `reviewer` — `opencode-go/gemini-4-argon`, context runtime-default (likely fresh, unverified). Pass 1 `969cfa34-5bc7-4abe-b42a-2d8bd58efea4`, Pass 2 `efd2fcfd-abb3-4aed-af22-c45353a958be`.
- `reviewer` — `deepseek/deepseek-flash`, context runtime-default. Pass 1 `48879b5e-1a74-43f7-8d5f-14a81e6a5595`, Pass 2 `ef8aff64-7e37-4fa9-9c7b-f072cb1f48d7`.
- Pass cap 2; two async workflows: `2a3caf3b-f16a-4600-a209-854bc6759976` (Pass 1), `768bd9f7-baa5-4293-9e3a-98754b806d2e` (Pass 2). First launch `7666364e-3861-4ae3-9d7b-392824bfe6ad` failed script validation (`params.context must be a JSON value; received undefined`) and was relaunched with the field omitted.
- Code facts are verified from source; learning-impact ranking is expert judgment — there is no usage data in the repo (`PRODUCT.md`).

## Confidence and change triggers

- **Confidence:** medium-high on code findings; medium on learning ranking.
- **Would change the decision:** usage evidence that Map is opened mostly post-run (deprioritize masking, elevate cue-chain/foils); evidence errors cluster at top-level family choice rather than sibling variants (elevate family spotlight/overview clustering over foils); a legibility check showing neighborhood fit is unreadable at normal zoom (cap zoom or fit path+siblings only).

## Implementation status on this branch

- Implemented: neighborhood framing on open/current change; sibling foils in leaf Inspect; edge `cues[]` retained in `graph.ts`; cue labels on path edges and inspected out-edges; templates collapsed behind disclosure in Map Inspect and phone outline; pattern-family highlight while a leaf is inspected; Inspect option hover/focus highlights its destination and edge on the chart.
- Deferred: mid-run destination masking (owner decision), `CommonProblems` in Map, fork/LCA diff, LC jump, keyboard map stepping.
