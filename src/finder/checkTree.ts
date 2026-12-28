/**
 * Structural checks for the Pattern Finder decision tree.
 * Run with: pnpm dlx tsx src/finder/checkTree.ts
 */
import { buildGraph } from './graph'
import { ALL as PARETO } from '../pareto/problems'
import { edgeKey } from './path'
import { tree } from './tree'
import { REFERENCE_SECTIONS, itemKey } from '../reference/sections'
import { bank, problemAlsoFits, promptAlsoFits } from './bank'
import { CLOZE_KEYS } from './cloze'
import { allQuestions, judge } from './drill'

const MAX_QUESTIONS = 5

const EXPECTED_LEAVES: Record<string, string[]> = {
    'two-pointers-converging': ['two-pointers-one-input'],
    'two-pointers-two-inputs': ['two-pointers-two-inputs'],
    'two-pointers-fast-slow-inplace': ['two-pointers-fast-slow-inplace'],
    'sliding-window-fixed': ['sliding-window'],
    'sliding-window-variable': ['sliding-window'],
    'sliding-window-exactly-k': ['sliding-window-exactly-k'],
    'prefix-sum-range': ['prefix-sum'],
    'prefix-sum-hashmap': ['hashmap-find-number-of-subarrays'],
    'string-building': ['string-building'],
    'binary-search-classic': ['binary-search'],
    'binary-search-left-bound': ['binary-search-left-insertion'],
    'binary-search-right-bound': ['binary-search-right-insertion'],
    'binary-search-answer-minimize': ['binary-search-greedy-minimum'],
    'binary-search-answer-maximize': ['binary-search-greedy-maximum'],
    'sort-first': ['sort-first'],
    'hashmap-frequency': ['hashmap-frequency'],
    'hashmap-sliding-window': ['hashmap-sliding-window'],
    'stack-matching': ['stack-matching'],
    'monotonic-stack-increasing': ['stack-monotonic-increasing'],
    'monotonic-stack-decreasing': ['stack-monotonic-decreasing'],
    'monotonic-deque': ['queue-monotonic-deque'],
    'queue-design': ['queue-design'],
    'design-hashmap-linked-list': ['ds-lru-cache'],
    'heap-top-k': ['heap-find-top-k-elements'],
    'heap-merge-k': ['heap-merge-k'],
    'two-heaps': ['heap-two-heaps'],
    trie: ['ds-trie'],
    'linked-list-fast-slow': ['linkedlist-fast-and-slow-pointer'],
    'linked-list-reverse': ['linkedlist-reverse'],
    'linked-list-merge-sorted': ['linkedlist-merge-sorted'],
    'linked-list-split-reverse-merge': ['linkedlist-split-reverse-merge'],
    'tree-dfs-recursive': ['tree-dfs-recursive'],
    'tree-dfs-iterative': ['tree-dfs-iterative'],
    'tree-bfs': ['tree-bfs'],
    'bst-walk': ['tree-bst-walk'],
    'graph-dfs': ['graph-dfs-recursive', 'graph-dfs-iterative'],
    'graph-bfs-shortest-path': ['graph-bfs'],
    'multi-source-bfs': ['graph-multi-source-bfs'],
    'shortest-path-weighted': ['graph-dijkstra', 'graph-bellman-ford'],
    'topological-sort': ['graph-kahn'],
    'union-find': ['ds-union-find', 'ds-union-find-optimized'],
    mst: ['graph-kruskal', 'graph-prim'],
    backtracking: ['backtracking', 'bitmask-subsets'],
    'backtracking-pruning': ['backtracking-pruning'],
    'dp-top-down': ['dp-top-down'],
    'dp-bottom-up': ['dp-bottom-up'],
    'dp-kadane': ['dp-kadane'],
    'dp-unbounded-knapsack': ['dp-unbounded-knapsack'],
    'dp-01-knapsack': ['dp-01-knapsack'],
    'dp-sequences': ['dp-sequence-1d', 'dp-sequence-2d'],
    greedy: ['greedy'],
    'bit-manipulation': ['bit-tricks'],
    'xor-cancel': ['xor-cancel'],
    'intervals-greedy-end': ['intervals-greedy-end'],
    'intervals-max-overlap': ['intervals-sweep'],
    'palindrome-expand-center': ['palindrome-expand-center'],
    'tree-dfs-global': ['tree-dfs-global'],
    'backtracking-permutations': ['backtracking-permutations'],
    'backtracking-dedupe': ['backtracking-dedupe'],
    'matrix-traversal': ['matrix-spiral', 'matrix-rotate-transpose', 'matrix-diagonals'],
}

const errors: string[] = []
const warnings: string[] = []
const fail = (msg: string) => errors.push(msg)

const { rootId, nodes, leaves } = tree
const isNode = (id: string) => Object.prototype.hasOwnProperty.call(nodes, id)
const isLeaf = (id: string) => Object.prototype.hasOwnProperty.call(leaves, id)

if (!isNode(rootId)) fail(`rootId "${rootId}" is not a node`)

for (const [key, node] of Object.entries(nodes)) {
    if (node.id !== key) fail(`node key "${key}" has id "${node.id}"`)
    if (isLeaf(key)) fail(`id "${key}" is both a node and a leaf`)
    if (!node.question.trim()) fail(`node "${key}" has an empty question`)
    if (node.options.length < 2) fail(`node "${key}" has ${node.options.length} option(s); needs at least 2`)
    const seenCues = new Set<string>()
    for (const opt of node.options) {
        if (!isNode(opt.next) && !isLeaf(opt.next)) fail(`node "${key}" option "${opt.cue}" -> unknown "${opt.next}"`)
        if (!opt.cue.trim()) fail(`node "${key}" has an empty cue`)
        if (seenCues.has(opt.cue)) fail(`node "${key}" repeats cue "${opt.cue}"`)
        seenCues.add(opt.cue)
    }
}

const problemsByLc = new Map<number, { name: string; slug: string }>()
for (const [key, leaf] of Object.entries(leaves)) {
    if (leaf.id !== key) fail(`leaf key "${key}" has id "${leaf.id}"`)
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(key)) fail(`leaf id "${key}" is not kebab-case`)
    for (const field of ['name', 'pattern', 'summary'] as const) {
        if (!leaf[field].trim()) fail(`leaf "${key}" has empty ${field}`)
    }
    if (leaf.problems.length === 0) fail(`leaf "${key}" lists no common problems`)
    const seenLc = new Set<number>()
    for (const problem of leaf.problems) {
        if (seenLc.has(problem.lc)) fail(`leaf "${key}" lists LC ${problem.lc} twice`)
        seenLc.add(problem.lc)
        if (!problem.name.trim()) fail(`leaf "${key}" LC ${problem.lc} has an empty name`)
        if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(problem.slug)) fail(`leaf "${key}" LC ${problem.lc} slug "${problem.slug}" is not kebab-case`)
        const known = problemsByLc.get(problem.lc)
        if (known && (known.name !== problem.name || known.slug !== problem.slug)) {
            fail(`LC ${problem.lc} is listed with different names or slugs: "${known.name}" vs "${problem.name}"`)
        }
        problemsByLc.set(problem.lc, problem)
    }
}

// Every Pareto problem should be an example on at least one leaf, under the same name and slug.
{
    const listed = new Map<number, { name: string; slug: string }>()
    for (const leaf of Object.values(leaves)) for (const q of leaf.problems) listed.set(q.lc, q)
    for (const q of PARETO) {
        const got = listed.get(q.lc)
        if (!got) fail(`Pareto problem LC ${q.lc} "${q.name}" is not an example on any leaf`)
        else if (got.name !== q.name || got.slug !== q.slug) fail(`LC ${q.lc} differs from the Pareto set: "${got.name}"/${got.slug} vs "${q.name}"/${q.slug}`)
    }
}

for (const [id, templateIds] of Object.entries(EXPECTED_LEAVES)) {
    const leaf = leaves[id]
    if (!leaf) {
        fail(`expected leaf "${id}" is missing`)
        continue
    }
    const got = [...leaf.templateIds].sort().join(',')
    const want = [...templateIds].sort().join(',')
    if (got !== want) fail(`leaf "${id}" templateIds [${got}] != expected [${want}]`)
}
for (const id of Object.keys(leaves)) {
    if (!(id in EXPECTED_LEAVES)) warnings.push(`extra leaf not in the required list: "${id}"`)
}

// No item twice in a section (duplicate React keys and anchor ids); every leaf template has one home.
{
    const sectionIds = new Set<string>()
    const templateHomes = new Map<string, number>()
    for (const section of REFERENCE_SECTIONS) {
        if (sectionIds.has(section.id)) fail(`Reference section id "${section.id}" is used twice`)
        sectionIds.add(section.id)
        if (section.items.length === 0) fail(`Reference section "${section.id}" has no items`)
        const seen = new Set<string>()
        for (const item of section.items) {
            const key = itemKey(item)
            if (seen.has(key)) fail(`Reference section "${section.id}" lists "${key}" twice`)
            seen.add(key)
            if ('template' in item) templateHomes.set(item.template, (templateHomes.get(item.template) ?? 0) + 1)
        }
    }
    for (const leaf of Object.values(leaves)) {
        for (const id of leaf.templateIds) {
            const homes = templateHomes.get(id) ?? 0
            if (homes !== 1) fail(`leaf "${leaf.id}" template "${id}" appears in ${homes} Reference sections, want 1`)
        }
    }
}

const paths: string[][] = []
const reachedNodes = new Set<string>()
const reachedLeaves = new Set<string>()

function walk(id: string, path: string[]) {
    if (isLeaf(id)) {
        reachedLeaves.add(id)
        paths.push([...path, id])
        return
    }
    if (!isNode(id)) return // already reported as unknown
    if (path.includes(id)) {
        fail(`cycle: ${[...path, id].join(' -> ')}`)
        return
    }
    reachedNodes.add(id)
    for (const opt of nodes[id].options) walk(opt.next, [...path, id])
}
if (isNode(rootId)) walk(rootId, [])

for (const id of Object.keys(nodes)) if (!reachedNodes.has(id)) fail(`node "${id}" is unreachable from the root`)
for (const id of Object.keys(leaves)) if (!reachedLeaves.has(id)) fail(`leaf "${id}" is unreachable from the root`)

// A wrong pick blocks the run, so every question needs a right pick at every check it can reach.
{
    for (const id of Object.keys(leaves)) if (!bank[id]?.length) fail(`leaf "${id}" has no prompt in the bank`)
    for (const [key, ids] of Object.entries(promptAlsoFits)) {
        const [leafId, index] = key.split('/')
        if (!bank[leafId]?.[Number(index)]) fail(`promptAlsoFits "${key}" is not a prompt`)
        for (const id of ids) if (!isLeaf(id)) fail(`promptAlsoFits "${key}" names unknown leaf "${id}"`)
    }
    for (const [lc, ids] of Object.entries(problemAlsoFits)) {
        if (!problemsByLc.has(Number(lc))) fail(`problemAlsoFits ${lc} is not listed on a leaf`)
        for (const id of ids) if (!isLeaf(id)) fail(`problemAlsoFits ${lc} names unknown leaf "${id}"`)
    }
    for (const question of allQuestions) {
        const stuck = (id: string): boolean => {
            if (isLeaf(id)) return !question.leafIds.includes(id)
            const right = nodes[id].options.filter((opt) => judge(question, opt) === 'right')
            return right.length === 0 || right.some((opt) => stuck(opt.next))
        }
        if (stuck(rootId)) fail(`question "${question.text}" can get stuck before its pattern`)
    }
    for (const leaf of Object.values(leaves)) {
        if (!leaf.templateIds.some((id) => CLOZE_KEYS[id])) fail(`leaf "${leaf.id}" has no template with blanks`)
    }
}

// The Map draws this graph: it must mirror the tree and lay every box out without overlap.
const graph = buildGraph()
{
    const graphIds = new Map<string, number>()
    for (const n of graph.nodes) graphIds.set(n.id, (graphIds.get(n.id) ?? 0) + 1)
    for (const id of [...Object.keys(nodes), ...Object.keys(leaves)]) {
        const count = graphIds.get(id) ?? 0
        if (count !== 1) fail(`graph has ${count} nodes for "${id}" (want 1)`)
    }
    for (const id of graphIds.keys()) if (!isNode(id) && !isLeaf(id)) fail(`graph node "${id}" is not in the tree`)

    const edgeIds = new Set(graph.edges.map((e) => e.id))
    const wanted = new Set<string>()
    const incoming = new Set<string>()
    for (const node of Object.values(nodes)) {
        for (const opt of node.options) {
            wanted.add(edgeKey(node.id, opt.next))
            incoming.add(opt.next)
        }
    }
    for (const id of wanted) if (!edgeIds.has(id)) fail(`graph is missing edge "${id}"`)
    let optionCount = 0
    for (const node of Object.values(nodes)) optionCount += node.options.length
    let cueCount = 0
    for (const e of graph.edges) {
        if (!wanted.has(e.id)) fail(`graph has edge "${e.id}" that no option leads to`)
        if (!graphIds.has(e.source) || !graphIds.has(e.target)) fail(`graph edge "${e.id}" has an unknown end`)
        if (e.cues.length === 0) fail(`graph edge "${e.id}" has no cue`)
        cueCount += e.cues.length
    }
    if (cueCount !== optionCount) fail(`graph keeps ${cueCount} cues for ${optionCount} options`)
    for (const id of Object.keys(leaves)) if (!incoming.has(id)) fail(`leaf "${id}" has no edge leading to it in the graph`)
    for (const id of Object.keys(nodes)) {
        if (id !== rootId && !incoming.has(id)) fail(`node "${id}" has no edge leading to it in the graph`)
        if (id !== rootId && !graph.parents[id]) fail(`graph has no parents recorded for "${id}"`)
    }

    for (const n of graph.nodes) {
        if (![n.x, n.y, n.width, n.height].every(Number.isFinite)) fail(`graph node "${n.id}" has no finite position`)
    }
    for (let i = 0; i < graph.nodes.length; i++) {
        for (let j = i + 1; j < graph.nodes.length; j++) {
            const a = graph.nodes[i]
            const b = graph.nodes[j]
            const apart = a.x + a.width <= b.x || b.x + b.width <= a.x || a.y + a.height <= b.y || b.y + b.height <= a.y
            if (!apart) fail(`graph nodes "${a.id}" and "${b.id}" overlap`)
        }
    }
}

const questionsOn = (p: string[]) => p.length - 1
const maxDepth = paths.reduce((m, p) => Math.max(m, questionsOn(p)), 0)
const tooDeep = paths.filter((p) => questionsOn(p) > MAX_QUESTIONS)
for (const p of tooDeep) fail(`path has ${questionsOn(p)} questions (> ${MAX_QUESTIONS}): ${p.join(' -> ')}`)

// Shallowest path to each leaf: what a user who picks the most direct cues sees.
const minDepthByLeaf = new Map<string, number>()
for (const p of paths) {
    const leaf = p[p.length - 1]
    const d = questionsOn(p)
    if (!minDepthByLeaf.has(leaf) || d < minDepthByLeaf.get(leaf)!) minDepthByLeaf.set(leaf, d)
}

const histogram = (values: number[]) => {
    const counts = new Map<number, number>()
    for (const v of values) counts.set(v, (counts.get(v) ?? 0) + 1)
    return [...counts.entries()].sort((a, b) => a[0] - b[0]).map(([d, n]) => `${d} questions: ${n}`)
}

const optionCounts = Object.values(nodes).map((n) => n.options.length)
console.log('Pattern Finder tree check')
console.log(`  nodes:  ${Object.keys(nodes).length}`)
console.log(`  leaves: ${Object.keys(leaves).length}`)
console.log(`  graph: ${graph.nodes.length} nodes, ${graph.edges.length} edges`)
console.log(`  reference: ${REFERENCE_SECTIONS.length} sections, ${REFERENCE_SECTIONS.reduce((n, s) => n + s.items.length, 0)} items`)
console.log(`  root-to-leaf paths: ${paths.length}`)
console.log(`  options per node: min ${Math.min(...optionCounts)}, max ${Math.max(...optionCounts)}`)
console.log(`  max questions on any path: ${maxDepth} (cap ${MAX_QUESTIONS})`)
console.log('  depth distribution over all paths:')
for (const line of histogram(paths.map(questionsOn))) console.log(`    ${line}`)
console.log('  depth distribution of the shortest path to each leaf:')
for (const line of histogram([...minDepthByLeaf.values()])) console.log(`    ${line}`)

if (warnings.length) {
    console.log(`\nWarnings (${warnings.length}):`)
    for (const w of warnings) console.log(`  - ${w}`)
}

if (errors.length) {
    console.error(`\nFAILED with ${errors.length} error(s):`)
    for (const e of errors) console.error(`  - ${e}`)
    process.exit(1)
}
console.log('\nOK: all checks passed')
