import { tree } from './tree'
import type { Language, TemplateEntry } from './types'

// Titles and costs only: the sidebar, the Reference and the Finder need them at once. The
// sources live in templateCode.ts and load on demand through loadTemplateCode().
const entry = (title: string, time: string, space: string) => ({ title, time, space })

const META = {
    'backtracking': entry('backtracking: subsets and combinations', 'O(n·2ⁿ)', 'O(n) recursion, excluding the output'),
    'backtracking-dedupe': entry('backtracking: skip duplicates', 'O(n·2ⁿ)', 'O(n) recursion, excluding the output'),
    'backtracking-permutations': entry('backtracking: permutations', 'O(n·n!)', 'O(n) recursion, excluding the output'),
    'backtracking-pruning': entry('backtracking with pruning', 'O(bᵈ) worst case, b = choices per step, d = depth', 'O(d)'),
    'binary-search': entry('binary search', 'O(log n)', 'O(1)'),
    'binary-search-greedy-maximum': entry('binary search on answer: maximum that works', 'O(n log R), R = answer range', 'O(1)'),
    'binary-search-greedy-minimum': entry('binary search on answer: minimum that works', 'O(n log R), R = answer range', 'O(1)'),
    'binary-search-left-insertion': entry('duplicate elements, left-most insertion point', 'O(log n)', 'O(1)'),
    'binary-search-right-insertion': entry('duplicate elements, right-most insertion point', 'O(log n)', 'O(1)'),
    'bit-tricks': entry('bit tricks: test, set, clear, toggle, count', 'O(1)', 'O(1)'),
    'bitmask-subsets': entry('bitmask subsets', 'O(n·2ⁿ)', 'O(n) per subset, excluding the output'),
    'dp-01-knapsack': entry('0/1 knapsack', 'O(n·T), T = target total', 'O(T)'),
    'dp-bottom-up': entry('DP bottom-up', 'O(states × work per state)', 'O(states)'),
    'dp-kadane': entry('Kadane (max-sum subarray)', 'O(n)', 'O(1)'),
    'dp-sequence-1d': entry('1D sequence DP (LIS)', 'O(n²)', 'O(n)'),
    'dp-sequence-2d': entry('2D two-sequence DP (LCS)', 'O(m·n)', 'O(m·n)'),
    'dp-top-down': entry('DP top-down', 'O(states × work per state)', 'O(states)'),
    'dp-unbounded-knapsack': entry('unbounded knapsack', 'O(n·T), T = target total', 'O(T)'),
    'ds-lru-cache': entry('LRU cache (hash map + doubly linked list)', 'O(1) per get and put', 'O(capacity)'),
    'ds-trie': entry('trie', 'O(L) per insert or lookup, L = word length', 'O(total characters)'),
    'ds-union-find': entry('union find', 'O(n) per operation worst case', 'O(n)'),
    'ds-union-find-optimized': entry('union find optimized (path compression + rank)', 'O(α(n)) per operation, effectively O(1)', 'O(n)'),
    'graph-bellman-ford': entry('Bellman-Ford (shortest path)', 'O(V·E)', 'O(V)'),
    'graph-bfs': entry('BFS (shortest path, unweighted)', 'O(V + E)', 'O(V)'),
    'graph-dfs-iterative': entry('DFS (iterative)', 'O(V + E)', 'O(V)'),
    'graph-dfs-recursive': entry('DFS (recursive)', 'O(V + E)', 'O(V)'),
    'graph-dijkstra': entry('Dijkstra (shortest path)', 'O((V + E) log V)', 'O(V + E)'),
    'graph-kahn': entry('Kahn (topological sort)', 'O(V + E)', 'O(V)'),
    'graph-kruskal': entry('Kruskal (MST)', 'O(E log E)', 'O(V)'),
    'graph-multi-source-bfs': entry('multi-source BFS', 'O(V + E)', 'O(V)'),
    'graph-prim': entry('Prim (MST)', 'O(E log V)', 'O(V + E)'),
    'greedy': entry('greedy (single-pass exchange)', 'O(n), or O(n log n) with a sort', 'O(1)'),
    'hashmap-find-number-of-subarrays': entry('prefix sum + hash map: count subarrays with an exact total', 'O(n)', 'O(n)'),
    'hashmap-frequency': entry('hash map: frequency & complement lookup', 'O(n)', 'O(n)'),
    'hashmap-sliding-window': entry('sliding window with a hash map of counts', 'O(n)', 'O(k), k = distinct values in the window'),
    'heap-find-top-k-elements': entry('heap: top k elements', 'O(n log k)', 'O(k)'),
    'heap-merge-k': entry('heap: merge K sorted lists', 'O(N log k), N = total nodes', 'O(k)'),
    'heap-two-heaps': entry('two heaps (running median)', 'O(log n) per add, O(1) per median', 'O(n)'),
    'intervals-greedy-end': entry('intervals: greedy by end', 'O(n log n)', 'O(1) beyond the sort'),
    'intervals-sweep': entry('intervals: sweep line, most at once', 'O(n log n)', 'O(n)'),
    'linkedlist-fast-and-slow-pointer': entry('fast and slow pointer', 'O(n)', 'O(1)'),
    'linkedlist-merge-sorted': entry('merge two sorted lists', 'O(n + m)', 'O(1)'),
    'linkedlist-reverse': entry('reverse linked list', 'O(n)', 'O(1)'),
    'linkedlist-split-reverse-merge': entry('split, reverse second half, merge', 'O(n)', 'O(1)'),
    'matrix-diagonals': entry('diagonals / anti-diagonals', 'O(r·c)', 'O(r·c)'),
    'matrix-rotate-transpose': entry('rotate / transpose', 'O(r·c)', 'O(r·c); O(1) when square and done in place'),
    'matrix-spiral': entry('spiral order (four boundaries)', 'O(r·c)', 'O(1) beyond the output'),
    'palindrome-expand-center': entry('palindromes: expand around centre', 'O(n²)', 'O(1)'),
    'prefix-sum': entry('prefix sum', 'O(n) to build, O(1) per query', 'O(n)'),
    'queue-design': entry('rolling queue (expire by window)', 'O(1) amortised per call', 'O(window)'),
    'queue-monotonic-deque': entry('monotonic deque (sliding window max)', 'O(n)', 'O(k), k = window size'),
    'sliding-window': entry('sliding window', 'O(n)', 'O(1)'),
    'sliding-window-exactly-k': entry('sliding window: exactly K', 'O(n)', 'O(k)'),
    'sort-bucket': entry('bucket sort', 'O(n + k) average, O(n²) worst', 'O(n + k)'),
    'sort-counting': entry('counting sort', 'O(n + k), k = value range', 'O(n + k)'),
    'sort-first': entry('sort first, then scan (merge intervals)', 'O(n log n)', 'O(n)'),
    'sort-merge': entry('merge sort', 'O(n log n)', 'O(n)'),
    'sort-quick': entry('quick sort', 'O(n log n) average, O(n²) worst', 'O(n) as written (O(log n) in place)'),
    'stack-matching': entry('stack: matching and saved state', 'O(n)', 'O(n)'),
    'stack-monotonic-decreasing': entry('monotonic decreasing stack', 'O(n)', 'O(n)'),
    'stack-monotonic-increasing': entry('monotonic increasing stack', 'O(n)', 'O(n)'),
    'string-building': entry('efficient string building', 'O(n)', 'O(n)'),
    'tree-bfs': entry('BFS (level order)', 'O(n)', 'O(w), w = widest level'),
    'tree-bst-walk': entry('BST walk (search / insert / LCA)', 'O(h), h = tree height', 'O(1) iterative'),
    'tree-dfs-global': entry('DFS with a global answer (best path anywhere)', 'O(n)', 'O(h), h = tree height'),
    'tree-dfs-iterative': entry('DFS (iterative, in-order)', 'O(n)', 'O(h), h = tree height'),
    'tree-dfs-recursive': entry('DFS (recursive)', 'O(n)', 'O(h), h = tree height'),
    'two-pointers-fast-slow-inplace': entry('two pointers: read/write in place', 'O(n)', 'O(1)'),
    'two-pointers-one-input': entry('two pointers: one input, opposite ends', 'O(n)', 'O(1)'),
    'two-pointers-two-inputs': entry('two pointers: two inputs, exhaust both', 'O(n + m)', 'O(1)'),
    'xor-cancel': entry('XOR cancellation (single number)', 'O(n)', 'O(1)'),
} satisfies Record<string, Omit<TemplateEntry, 'id'>>

export type TemplateId = keyof typeof META

export function getTemplate(id: TemplateId): TemplateEntry {
    return { id, ...META[id] }
}

export function getTemplates(leafId: string): TemplateEntry[] {
    const leaf = tree.leaves[leafId]
    if (!leaf) return []
    return leaf.templateIds
        .filter((id): id is TemplateId => id in META)
        .map((id) => getTemplate(id))
}

// ------------------------------------------------------------------ sources, on demand

export type TemplateCode = Record<TemplateId, Record<Language, string>>

let loaded: TemplateCode | null = null
let pending: Promise<TemplateCode> | null = null

/** The sources if they have arrived, else null. */
export function templateCodeIfLoaded(): TemplateCode | null {
    return loaded
}

/** Starts (or joins) the one download of every template source. */
export function loadTemplateCode(): Promise<TemplateCode> {
    pending ??= import('./templateCode').then((module) => (loaded = module.TEMPLATE_CODE))
    return pending
}
