// Loaded lazily (templates.ts) to keep ~190 kB of source text out of the entry chunk.
import type { Language } from './types'
import type { TemplateId } from './templates'

import BacktrackingPY from '@code/python/backtracking/backtracking.py?raw'
import BacktrackingDedupePY from '@code/python/backtracking/dedupe.py?raw'
import BacktrackingPermutationsPY from '@code/python/backtracking/permutations.py?raw'
import BacktrackingPruningPY from '@code/python/backtracking/pruning.py?raw'
import BinarySearchPY from '@code/python/binary_search/binary_search.py?raw'
import BinarySearchGreedyMaximumPY from '@code/python/binary_search/greedy_maximum.py?raw'
import BinarySearchGreedyMinimumPY from '@code/python/binary_search/greedy_minimum.py?raw'
import BinarySearchLeftInsertionPY from '@code/python/binary_search/duplicate_elements_left_insertion.py?raw'
import BinarySearchRightInsertionPY from '@code/python/binary_search/duplicate_elements_right_insertion.py?raw'
import BitTricksPY from '@code/python/bit_manipulation/bit_tricks.py?raw'
import BitmaskSubsetsPY from '@code/python/bit_manipulation/bitmask_subsets.py?raw'
import Dp01KnapsackPY from '@code/python/dynamic_programming/zero_one_knapsack.py?raw'
import DpBottomUpPY from '@code/python/dynamic_programming/bottom_up.py?raw'
import DpKadanePY from '@code/python/dynamic_programming/kadane.py?raw'
import DpSequence1dPY from '@code/python/dynamic_programming/sequence_1d.py?raw'
import DpSequence2dPY from '@code/python/dynamic_programming/sequence_2d.py?raw'
import DpTopDownPY from '@code/python/dynamic_programming/top_down.py?raw'
import DpUnboundedKnapsackPY from '@code/python/dynamic_programming/unbounded_knapsack.py?raw'
import DsLruCachePY from '@code/python/data_structures/lru_cache.py?raw'
import DsTriePY from '@code/python/data_structures/trie.py?raw'
import DsUnionFindPY from '@code/python/data_structures/union_find.py?raw'
import DsUnionFindOptimizedPY from '@code/python/data_structures/union_find_optimized.py?raw'
import GraphBellmanFordPY from '@code/python/graph/bellman_ford.py?raw'
import GraphBfsPY from '@code/python/graph/bfs.py?raw'
import GraphDfsIterativePY from '@code/python/graph/dfs_iterative.py?raw'
import GraphDfsRecursivePY from '@code/python/graph/dfs_recursive.py?raw'
import GraphDijkstraPY from '@code/python/graph/dijkstra.py?raw'
import GraphKahnPY from '@code/python/graph/kahn.py?raw'
import GraphKruskalPY from '@code/python/graph/kruskal.py?raw'
import GraphMultiSourceBfsPY from '@code/python/graph/multi_source_bfs.py?raw'
import GraphPrimPY from '@code/python/graph/prim.py?raw'
import GreedyPY from '@code/python/greedy/greedy.py?raw'
import HashmapFindNumberOfSubarraysPY from '@code/python/hash_map/find_number_of_subarrays.py?raw'
import HashmapFrequencyPY from '@code/python/hash_map/frequency_lookup.py?raw'
import HashmapSlidingWindowPY from '@code/python/hash_map/sliding_window.py?raw'
import HeapFindTopKElementsPY from '@code/python/heap/find_top_k_elements.py?raw'
import HeapMergeKPY from '@code/python/heap/merge_k_sorted.py?raw'
import HeapTwoHeapsPY from '@code/python/heap/two_heaps.py?raw'
import IntervalsGreedyEndPY from '@code/python/intervals/greedy_end.py?raw'
import IntervalsSweepPY from '@code/python/intervals/sweep.py?raw'
import LinkedlistFastAndSlowPointerPY from '@code/python/linked_list/fast_and_slow_pointer.py?raw'
import LinkedlistMergeSortedPY from '@code/python/linked_list/merge_sorted.py?raw'
import LinkedlistReversePY from '@code/python/linked_list/reverse_linked_list.py?raw'
import LinkedlistSplitReverseMergePY from '@code/python/linked_list/split_reverse_merge.py?raw'
import MatrixDiagonalsPY from '@code/python/matrix/diagonals.py?raw'
import MatrixRotateTransposePY from '@code/python/matrix/rotate_transpose.py?raw'
import MatrixSpiralPY from '@code/python/matrix/spiral.py?raw'
import PalindromeExpandCenterPY from '@code/python/array/palindrome_expand_center.py?raw'
import PrefixSumPY from '@code/python/array/prefix_sum.py?raw'
import QueueDesignPY from '@code/python/queue/queue_design.py?raw'
import QueueMonotonicDequePY from '@code/python/queue/monotonic_deque.py?raw'
import SlidingWindowPY from '@code/python/array/sliding_window.py?raw'
import SlidingWindowExactlyKPY from '@code/python/array/sliding_window_exactly_k.py?raw'
import SortBucketPY from '@code/python/sorting_algorithms/bucket_sort.py?raw'
import SortCountingPY from '@code/python/sorting_algorithms/counting_sort.py?raw'
import SortFirstPY from '@code/python/array/sort_first.py?raw'
import SortMergePY from '@code/python/sorting_algorithms/merge_sort.py?raw'
import SortQuickPY from '@code/python/sorting_algorithms/quick_sort.py?raw'
import StackMatchingPY from '@code/python/stack/matching.py?raw'
import StackMonotonicDecreasingPY from '@code/python/stack/monotonic_decreasing.py?raw'
import StackMonotonicIncreasingPY from '@code/python/stack/monotonic_increasing.py?raw'
import StringBuildingPY from '@code/python/array/string_building.py?raw'
import TreeBfsPY from '@code/python/binary_tree/bfs.py?raw'
import TreeBstWalkPY from '@code/python/binary_tree/bst_walk.py?raw'
import TreeDfsGlobalPY from '@code/python/binary_tree/dfs_global.py?raw'
import TreeDfsIterativePY from '@code/python/binary_tree/dfs_iterative.py?raw'
import TreeDfsRecursivePY from '@code/python/binary_tree/dfs_recursive.py?raw'
import TwoPointersFastSlowInplacePY from '@code/python/array/two_pointers_fast_slow_inplace.py?raw'
import TwoPointersOneInputPY from '@code/python/array/two_pointers_one_input.py?raw'
import TwoPointersTwoInputsPY from '@code/python/array/two_pointers_two_inputs.py?raw'
import XorCancelPY from '@code/python/bit_manipulation/xor_cancel.py?raw'

const code = (python: string): Record<Language, string> => ({ python })

export const TEMPLATE_CODE: Record<TemplateId, Record<Language, string>> = {
    'backtracking': code(BacktrackingPY),
    'backtracking-dedupe': code(BacktrackingDedupePY),
    'backtracking-permutations': code(BacktrackingPermutationsPY),
    'backtracking-pruning': code(BacktrackingPruningPY),
    'binary-search': code(BinarySearchPY),
    'binary-search-greedy-maximum': code(BinarySearchGreedyMaximumPY),
    'binary-search-greedy-minimum': code(BinarySearchGreedyMinimumPY),
    'binary-search-left-insertion': code(BinarySearchLeftInsertionPY),
    'binary-search-right-insertion': code(BinarySearchRightInsertionPY),
    'bit-tricks': code(BitTricksPY),
    'bitmask-subsets': code(BitmaskSubsetsPY),
    'dp-01-knapsack': code(Dp01KnapsackPY),
    'dp-bottom-up': code(DpBottomUpPY),
    'dp-kadane': code(DpKadanePY),
    'dp-sequence-1d': code(DpSequence1dPY),
    'dp-sequence-2d': code(DpSequence2dPY),
    'dp-top-down': code(DpTopDownPY),
    'dp-unbounded-knapsack': code(DpUnboundedKnapsackPY),
    'ds-lru-cache': code(DsLruCachePY),
    'ds-trie': code(DsTriePY),
    'ds-union-find': code(DsUnionFindPY),
    'ds-union-find-optimized': code(DsUnionFindOptimizedPY),
    'graph-bellman-ford': code(GraphBellmanFordPY),
    'graph-bfs': code(GraphBfsPY),
    'graph-dfs-iterative': code(GraphDfsIterativePY),
    'graph-dfs-recursive': code(GraphDfsRecursivePY),
    'graph-dijkstra': code(GraphDijkstraPY),
    'graph-kahn': code(GraphKahnPY),
    'graph-kruskal': code(GraphKruskalPY),
    'graph-multi-source-bfs': code(GraphMultiSourceBfsPY),
    'graph-prim': code(GraphPrimPY),
    'greedy': code(GreedyPY),
    'hashmap-find-number-of-subarrays': code(HashmapFindNumberOfSubarraysPY),
    'hashmap-frequency': code(HashmapFrequencyPY),
    'hashmap-sliding-window': code(HashmapSlidingWindowPY),
    'heap-find-top-k-elements': code(HeapFindTopKElementsPY),
    'heap-merge-k': code(HeapMergeKPY),
    'heap-two-heaps': code(HeapTwoHeapsPY),
    'intervals-greedy-end': code(IntervalsGreedyEndPY),
    'intervals-sweep': code(IntervalsSweepPY),
    'linkedlist-fast-and-slow-pointer': code(LinkedlistFastAndSlowPointerPY),
    'linkedlist-merge-sorted': code(LinkedlistMergeSortedPY),
    'linkedlist-reverse': code(LinkedlistReversePY),
    'linkedlist-split-reverse-merge': code(LinkedlistSplitReverseMergePY),
    'matrix-diagonals': code(MatrixDiagonalsPY),
    'matrix-rotate-transpose': code(MatrixRotateTransposePY),
    'matrix-spiral': code(MatrixSpiralPY),
    'palindrome-expand-center': code(PalindromeExpandCenterPY),
    'prefix-sum': code(PrefixSumPY),
    'queue-design': code(QueueDesignPY),
    'queue-monotonic-deque': code(QueueMonotonicDequePY),
    'sliding-window': code(SlidingWindowPY),
    'sliding-window-exactly-k': code(SlidingWindowExactlyKPY),
    'sort-bucket': code(SortBucketPY),
    'sort-counting': code(SortCountingPY),
    'sort-first': code(SortFirstPY),
    'sort-merge': code(SortMergePY),
    'sort-quick': code(SortQuickPY),
    'stack-matching': code(StackMatchingPY),
    'stack-monotonic-decreasing': code(StackMonotonicDecreasingPY),
    'stack-monotonic-increasing': code(StackMonotonicIncreasingPY),
    'string-building': code(StringBuildingPY),
    'tree-bfs': code(TreeBfsPY),
    'tree-bst-walk': code(TreeBstWalkPY),
    'tree-dfs-global': code(TreeDfsGlobalPY),
    'tree-dfs-iterative': code(TreeDfsIterativePY),
    'tree-dfs-recursive': code(TreeDfsRecursivePY),
    'two-pointers-fast-slow-inplace': code(TwoPointersFastSlowInplacePY),
    'two-pointers-one-input': code(TwoPointersOneInputPY),
    'two-pointers-two-inputs': code(TwoPointersTwoInputsPY),
    'xor-cancel': code(XorCancelPY),
}
