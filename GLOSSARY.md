# Glossary

**Pattern**
A reusable algorithmic approach that a LeetCode problem can be mapped to, such as two pointers or sliding window. The set of patterns is defined by this app's Pattern Finder and Reference.

**Pattern variant**
A specific form of a pattern that a problem's wording points to, such as sliding window with a variable size, or binary search on the answer. A pattern variant is what a leaf of the finder identifies. Several pattern variants can share one template.

**Template**
A code skeleton for a pattern, held in the repo in the supported languages. Not every pattern variant has one.

**Cue**
A phrase written like a LeetCode problem statement that signals a pattern, such as "sorted array, find a pair with sum X". Cues are the options a user chooses between.

**Supported language**
A programming language the app offers templates in. The list is shared by the whole app. A language is supported only once every template has a version in it, or is explicitly marked as not having one.

**Pattern finder**
The view of the app where a user identifies a pattern variant by answering a sequence of cue questions.

**Reference**
The view of the app that holds every pattern's recognition cues, time and space cost, and templates, organised by pattern and browsed freely rather than reached through the finder. It is the secondary view; the pattern finder is the front door.

**Leaf**
The end of a path in the finder's decision tree. A leaf is exactly one pattern variant.

**Drill run**
One attempt at the finder: a question is given, each check is answered until it is right, and the leaf's template is filled in. In code: `useFinderRun.ts`.

**Question (of a run)**
What a drill run is about: a random prompt from the prompt bank, or a LeetCode problem the user chooses by number or title. It stays in view for the whole run. In code: `Question` in `finder/drill.ts`, `QuestionPicker.tsx`.

**Right pick, wrong pick**
A pick is right when a leaf that answers the question can still be reached through it. A wrong pick is marked and the check stays open until the right one is made. A pick that leads only to a looser fit is also refused, with its own message. In code: `judge` in `finder/drill.ts`.

**Budget**
The 30 seconds a drill run is meant to fit within. Going past it is overtime; it does not end the run.

**Backtrack**
Returning to the previous question in a drill run. The clock keeps running.

**Path log**
The wide left column of the Flow view: one ruled row per answered check (step number, the question, the cue picked). Each row backtracks to that check. In code: `PathLog.tsx`, `styles.log`. On phones it gives way to the station-line dots row.

**Prompt bank**
Four original, short problem prompts per leaf (240 in all), worded so the cue is present and the technique is never named. A few prompts and problems are answered equally well by a second leaf; `promptAlsoFits` and `problemAlsoFits` list those. In code: `finder/bank.ts`.

**Fill in the template**
The last step of a drill run: the leaf's Python template with its load-bearing fragments left blank. The user types each one; wrong blanks are marked and must be retried. After a miss a blank's answer can be shown, but it still has to be typed. The fragments are hand-picked per template id and must be literal substrings of the source. In code: `FillTemplate.tsx`, `finder/cloze.ts`.

**Flow mode**
The default view of the pattern finder: the countdown, the question card and the path log. Keys work here (1-9, Enter, Backspace, Escape). In code: `mode === 'flow'` (`FinderMode` in `useFinderRun.ts`).

**Map mode**
The second view of the pattern finder, reached with the Flow | Map switch or key M. It shows every check and pattern as one chart with the run's path highlighted. Map mode pauses the clock and keeps the run; returning to Flow resumes it. Entering Map from idle never starts a clock. In code: `mode === 'map'`, rendered by `MapView.tsx` (desktop) and `MapOutline.tsx` (phones), with the chart in `MapCanvas.tsx` and the layout in `finder/graph.ts`.

**Inspect**
The read-only side panel in Map mode. It shows the check or pattern selected on the map: its options and where each leads, or a pattern's templates. Inspecting never answers a question and has no clock. In code: `Inspect` in `MapView.tsx`.
