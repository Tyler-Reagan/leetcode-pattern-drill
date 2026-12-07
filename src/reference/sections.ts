// The Reference, organised by pattern. Plain data: checkTree (run with tsx) reads it, so it may only
// `import type` from the template registry, whose code comes in through `?raw` imports.
import type { TemplateId } from '../finder/templates'

/** Non-template content rendered by a fixed component (see @sections/ReferenceSection). */
export type BlockId = 'constraints' | 'dp-1d-variants' | 'bigo-chart' | 'bigo-operations' | 'bigo-sorting'

/** Heading of each block, also its table-of-contents label. */
export const BLOCK_LABELS: Record<BlockId, string> = {
    constraints: 'Constraints → target complexity',
    'dp-1d-variants': '1D DP variants',
    'bigo-chart': 'Big-O complexity chart',
    'bigo-operations': 'Data structure operations',
    'bigo-sorting': 'Sorting algorithms',
}

export type ReferenceItem = { template: TemplateId } | { block: BlockId }

export interface ReferenceSection {
    id: string
    title: string
    items: ReferenceItem[]
}

const t = (template: TemplateId): ReferenceItem => ({ template })
const b = (block: BlockId): ReferenceItem => ({ block })

export const REFERENCE_SECTIONS: ReferenceSection[] = [
    { id: 'start', title: 'Start here: constraints → complexity', items: [b('constraints')] },
    {
        id: 'two-pointers',
        title: 'Two Pointers',
        items: [t('two-pointers-one-input'), t('two-pointers-two-inputs'), t('two-pointers-fast-slow-inplace'), t('palindrome-expand-center')],
    },
    {
        id: 'sliding-window',
        title: 'Sliding Window',
        items: [t('sliding-window'), t('hashmap-sliding-window'), t('sliding-window-exactly-k'), t('queue-monotonic-deque')],
    },
    { id: 'prefix-sum', title: 'Prefix Sum', items: [t('prefix-sum'), t('hashmap-find-number-of-subarrays')] },
    { id: 'hashing', title: 'Hashing & Strings', items: [t('hashmap-frequency'), t('string-building')] },
    { id: 'intervals', title: 'Intervals', items: [t('sort-first'), t('intervals-greedy-end'), t('intervals-sweep')] },
    { id: 'matrix', title: 'Matrix', items: [t('matrix-spiral'), t('matrix-rotate-transpose'), t('matrix-diagonals')] },
    {
        id: 'binary-search',
        title: 'Binary Search',
        items: [
            t('binary-search'),
            t('binary-search-left-insertion'),
            t('binary-search-right-insertion'),
            t('binary-search-greedy-minimum'),
            t('binary-search-greedy-maximum'),
        ],
    },
    { id: 'stack', title: 'Stack', items: [t('stack-matching'), t('stack-monotonic-increasing'), t('stack-monotonic-decreasing')] },
    { id: 'heap', title: 'Heap', items: [t('heap-find-top-k-elements'), t('heap-merge-k'), t('heap-two-heaps')] },
    {
        id: 'linked-list',
        title: 'Linked List',
        items: [
            t('linkedlist-fast-and-slow-pointer'),
            t('linkedlist-reverse'),
            t('linkedlist-merge-sorted'),
            t('linkedlist-split-reverse-merge'),
        ],
    },
    {
        id: 'trees',
        title: 'Trees',
        items: [t('tree-dfs-recursive'), t('tree-dfs-global'), t('tree-dfs-iterative'), t('tree-bfs'), t('tree-bst-walk')],
    },
    {
        id: 'graphs',
        title: 'Graphs',
        items: [
            t('graph-dfs-recursive'),
            t('graph-dfs-iterative'),
            t('graph-bfs'),
            t('graph-multi-source-bfs'),
            t('graph-dijkstra'),
            t('graph-bellman-ford'),
            t('graph-kahn'),
            t('ds-union-find'),
            t('ds-union-find-optimized'),
            t('graph-kruskal'),
            t('graph-prim'),
        ],
    },
    {
        id: 'backtracking',
        title: 'Backtracking',
        items: [t('backtracking'), t('backtracking-permutations'), t('backtracking-dedupe'), t('backtracking-pruning')],
    },
    {
        id: 'dynamic-programming',
        title: 'Dynamic Programming',
        items: [
            b('dp-1d-variants'),
            t('dp-top-down'),
            t('dp-bottom-up'),
            t('dp-kadane'),
            t('dp-unbounded-knapsack'),
            t('dp-01-knapsack'),
            t('dp-sequence-1d'),
            t('dp-sequence-2d'),
        ],
    },
    { id: 'greedy', title: 'Greedy', items: [t('greedy')] },
    { id: 'trie', title: 'Trie', items: [t('ds-trie')] },
    { id: 'design', title: 'Design', items: [t('ds-lru-cache'), t('queue-design')] },
    { id: 'bits', title: 'Bit Manipulation', items: [t('bit-tricks'), t('xor-cancel'), t('bitmask-subsets')] },
    { id: 'appendix-complexity', title: 'Appendix: Big O', items: [b('bigo-chart'), b('bigo-operations'), b('bigo-sorting')] },
    { id: 'appendix-sorting', title: 'Appendix: Sorting', items: [t('sort-merge'), t('sort-quick'), t('sort-counting'), t('sort-bucket')] },
]

export const itemKey = (item: ReferenceItem): string => ('template' in item ? item.template : item.block)

/** The element id an item is rendered under, and the hash its table-of-contents link points at. */
export const anchorId = (sectionId: string, item: ReferenceItem): string => `${sectionId}-${itemKey(item)}`
