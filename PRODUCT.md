# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Someone grinding LeetCode who opens the Pattern Finder alongside a problem and tries to name its pattern in 30 seconds or less. They are mid-session, often tired, repeating the exercise many times, so speed and low friction matter more than discovery. The user usually supplies the problem themselves (Guess first, Lookup); Drill is the one place the app picks a prompt, from its own bank, so it can mark the answer. The app never tracks problems or attempts.

## Product Purpose
Train pattern recognition under a clock. The Pattern Finder is a decision tree of cue questions (written like LeetCode problem statements) that lands on exactly one pattern variant and its code template. Success is a user who can name the pattern, and reach for the right template, faster and without the tree over time.

## Positioning
The timed decision tree is the mechanism: recognition is trained under a 30-second budget, not browsed. The Reference view (the former cheatsheet) is supporting material for looking up what the Finder just identified. A static pattern list or cheatsheet cannot truthfully make this claim.

## Operating Context
Used beside a LeetCode problem in another tab or window, in repeated short runs. A drill run starts the countdown at the root and ends at a leaf or on reset; going over the budget is overtime and does not end the run. Backtracking is allowed and the clock keeps running. Templates exist in Python only for now (other languages are parked in `archive/`).

## Capabilities and Constraints
- Three views: Pattern Finder (default, front door), Pareto Set (the curator's 49 core problems, grouped by pattern, each linked out to LeetCode; a fixed list, not tracked) and Reference (every pattern's cues, cost and templates, organised to mirror the Finder).
- Drill: from the idle screen (key D) the app serves one of 240 original prompts (4 per leaf, `src/finder/bank.ts`), worded so the cue is present but the technique is never named. The user types the pattern from memory (suggestions only from two characters, no menu), then sees right or wrong at once, the variant, the cue chain and a recall card. No score, tally, queue or history. Map is locked until the guess is made.
- Recall card (cloze): the leaf's Python template with 2 or 3 load-bearing fragments blanked (`src/finder/cloze.ts`, hand-picked per template, each a literal substring of the source). Click or press 1-9 to reveal one, R for all; no grading. Shown after a Drill answer and in Lookup.
- Lookup: the idle screen takes an LC number or title for the problem the user is on and returns its best-fit variant, looser fits, the cue chain, the recall card and the template. It covers the problems listed on leaves (about 186); a miss offers the tree walk.
- Guess first: from the idle screen the user names the pattern they expect (typed, no menu) before the tree runs; the result compares the guess with the tree and, if they differ, asks which cue at the splitting check leads to the guess. Nothing is graded or stored; Map is locked until the guess is made.
- Finder: 60 leaves, at most 5 questions per path; all 60 leaves have solution templates (TEMPLATE-TODO.md).
- Stateless: nothing about a run is stored. Only the selected language and the theme choice persist, in localStorage.
- Static site deployed from the committed `docs/` build to GitHub Pages under `/leetcode-pattern-drill/`.
- No router, no backend, no accounts.
- Terms are defined in GLOSSARY.md (pattern, pattern variant, template, cue, leaf, drill run, budget, backtrack, reference, supported language).
- Undecided and out of scope for now: LeetCode integration (importing problems or random sets to drill against), Go support, run history.

## Brand Commitments
Name: Pattern Drill. Wordmark only, no logo mark. Dark by default, following the system theme, with light supported and a remembered toggle. The look should read as focused and calm, not as a developer-tool costume. The repo is derived from jwl-7's MIT-licensed leetcode-cheatsheet; its notice stays in LICENSE.

## Evidence on Hand
Real content only: the decision tree in `src/finder/tree.ts`, templates in `src/code/`. There are no users, testimonials, benchmarks or usage numbers, and none may be invented.

## Product Principles
- Speed over exploration: every extra tap or glance costs the 30 seconds.
- One answer: a run ends at exactly one pattern variant, never a list.
- The clock is a coach, not a punishment: overtime is shown, not enforced.
- Reference serves the Finder, not the other way around.
- Nothing is stored about the user's attempts.

## Accessibility & Inclusion
Keyboard-first: the drill must be fully operable without a mouse, since users are typing code beside it. Readable contrast in both themes and respect for reduced motion.
