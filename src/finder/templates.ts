import { tree } from './tree'
import type { TemplateEntry } from './types'

import BacktrackingPY from '@code/python/backtracking/backtracking.py?raw'
import BacktrackingJS from '@code/javascript/backtracking/backtracking.js?raw'
import BacktrackingJAVA from '@code/java/backtracking/backtracking.java?raw'
import BacktrackingCPP from '@code/cpp/backtracking/backtracking.cpp?raw'
import BacktrackingDedupePY from '@code/python/backtracking/dedupe.py?raw'
import BacktrackingDedupeJS from '@code/javascript/backtracking/dedupe.js?raw'
import BacktrackingDedupeJAVA from '@code/java/backtracking/dedupe.java?raw'
import BacktrackingDedupeCPP from '@code/cpp/backtracking/dedupe.cpp?raw'
import BacktrackingPermutationsPY from '@code/python/backtracking/permutations.py?raw'
import BacktrackingPermutationsJS from '@code/javascript/backtracking/permutations.js?raw'
import BacktrackingPermutationsJAVA from '@code/java/backtracking/permutations.java?raw'
import BacktrackingPermutationsCPP from '@code/cpp/backtracking/permutations.cpp?raw'
import BacktrackingPruningPY from '@code/python/backtracking/pruning.py?raw'
import BacktrackingPruningJS from '@code/javascript/backtracking/pruning.js?raw'
import BacktrackingPruningJAVA from '@code/java/backtracking/pruning.java?raw'
import BacktrackingPruningCPP from '@code/cpp/backtracking/pruning.cpp?raw'
import BinarySearchPY from '@code/python/binary_search/binary_search.py?raw'
import BinarySearchJS from '@code/javascript/binary_search/binary_search.js?raw'
import BinarySearchJAVA from '@code/java/binary_search/binary_search.java?raw'
import BinarySearchCPP from '@code/cpp/binary_search/binary_search.cpp?raw'
import BinarySearchGreedyMaximumPY from '@code/python/binary_search/greedy_maximum.py?raw'
import BinarySearchGreedyMaximumJS from '@code/javascript/binary_search/greedy_maximum.js?raw'
import BinarySearchGreedyMaximumJAVA from '@code/java/binary_search/greedy_maximum.java?raw'
import BinarySearchGreedyMaximumCPP from '@code/cpp/binary_search/greedy_maximum.cpp?raw'
import BinarySearchGreedyMinimumPY from '@code/python/binary_search/greedy_minimum.py?raw'
import BinarySearchGreedyMinimumJS from '@code/javascript/binary_search/greedy_minimum.js?raw'
import BinarySearchGreedyMinimumJAVA from '@code/java/binary_search/greedy_minimum.java?raw'
import BinarySearchGreedyMinimumCPP from '@code/cpp/binary_search/greedy_minimum.cpp?raw'
import BinarySearchLeftInsertionPY from '@code/python/binary_search/duplicate_elements_left_insertion.py?raw'
import BinarySearchLeftInsertionJS from '@code/javascript/binary_search/duplicate_elements_left_insertion.js?raw'
import BinarySearchLeftInsertionJAVA from '@code/java/binary_search/duplicate_elements_left_insertion.java?raw'
import BinarySearchLeftInsertionCPP from '@code/cpp/binary_search/duplicate_elements_left_insertion.cpp?raw'
import BinarySearchRightInsertionPY from '@code/python/binary_search/duplicate_elements_right_insertion.py?raw'
import BinarySearchRightInsertionJS from '@code/javascript/binary_search/duplicate_elements_right_insertion.js?raw'
import BinarySearchRightInsertionJAVA from '@code/java/binary_search/duplicate_elements_right_insertion.java?raw'
import BinarySearchRightInsertionCPP from '@code/cpp/binary_search/duplicate_elements_right_insertion.cpp?raw'
import BitTricksPY from '@code/python/bit_manipulation/bit_tricks.py?raw'
import BitTricksJS from '@code/javascript/bit_manipulation/bit_tricks.js?raw'
import BitTricksJAVA from '@code/java/bit_manipulation/bit_tricks.java?raw'
import BitTricksCPP from '@code/cpp/bit_manipulation/bit_tricks.cpp?raw'
import BitmaskSubsetsPY from '@code/python/bit_manipulation/bitmask_subsets.py?raw'
import BitmaskSubsetsJS from '@code/javascript/bit_manipulation/bitmask_subsets.js?raw'
import BitmaskSubsetsJAVA from '@code/java/bit_manipulation/bitmask_subsets.java?raw'
import BitmaskSubsetsCPP from '@code/cpp/bit_manipulation/bitmask_subsets.cpp?raw'
import Dp01KnapsackPY from '@code/python/dynamic_programming/zero_one_knapsack.py?raw'
import Dp01KnapsackJS from '@code/javascript/dynamic_programming/zero_one_knapsack.js?raw'
import Dp01KnapsackJAVA from '@code/java/dynamic_programming/zero_one_knapsack.java?raw'
import Dp01KnapsackCPP from '@code/cpp/dynamic_programming/zero_one_knapsack.cpp?raw'
import DpBottomUpPY from '@code/python/dynamic_programming/bottom_up.py?raw'
import DpBottomUpJS from '@code/javascript/dynamic_programming/bottom_up.js?raw'
import DpBottomUpJAVA from '@code/java/dynamic_programming/bottom_up.java?raw'
import DpBottomUpCPP from '@code/cpp/dynamic_programming/bottom_up.cpp?raw'
import DpKadanePY from '@code/python/dynamic_programming/kadane.py?raw'
import DpKadaneJS from '@code/javascript/dynamic_programming/kadane.js?raw'
import DpKadaneJAVA from '@code/java/dynamic_programming/kadane.java?raw'
import DpKadaneCPP from '@code/cpp/dynamic_programming/kadane.cpp?raw'
import DpSequence1dPY from '@code/python/dynamic_programming/sequence_1d.py?raw'
import DpSequence1dJS from '@code/javascript/dynamic_programming/sequence_1d.js?raw'
import DpSequence1dJAVA from '@code/java/dynamic_programming/sequence_1d.java?raw'
import DpSequence1dCPP from '@code/cpp/dynamic_programming/sequence_1d.cpp?raw'
import DpSequence2dPY from '@code/python/dynamic_programming/sequence_2d.py?raw'
import DpSequence2dJS from '@code/javascript/dynamic_programming/sequence_2d.js?raw'
import DpSequence2dJAVA from '@code/java/dynamic_programming/sequence_2d.java?raw'
import DpSequence2dCPP from '@code/cpp/dynamic_programming/sequence_2d.cpp?raw'
import DpTopDownPY from '@code/python/dynamic_programming/top_down.py?raw'
import DpTopDownJS from '@code/javascript/dynamic_programming/top_down.js?raw'
import DpTopDownJAVA from '@code/java/dynamic_programming/top_down.java?raw'
import DpTopDownCPP from '@code/cpp/dynamic_programming/top_down.cpp?raw'
import DpUnboundedKnapsackPY from '@code/python/dynamic_programming/unbounded_knapsack.py?raw'
import DpUnboundedKnapsackJS from '@code/javascript/dynamic_programming/unbounded_knapsack.js?raw'
import DpUnboundedKnapsackJAVA from '@code/java/dynamic_programming/unbounded_knapsack.java?raw'
import DpUnboundedKnapsackCPP from '@code/cpp/dynamic_programming/unbounded_knapsack.cpp?raw'
import DsLruCachePY from '@code/python/data_structures/lru_cache.py?raw'
import DsLruCacheJS from '@code/javascript/data_structures/lru_cache.js?raw'
import DsLruCacheJAVA from '@code/java/data_structures/lru_cache.java?raw'
import DsLruCacheCPP from '@code/cpp/data_structures/lru_cache.cpp?raw'
import DsTriePY from '@code/python/data_structures/trie.py?raw'
import DsTrieJS from '@code/javascript/data_structures/trie.js?raw'
import DsTrieJAVA from '@code/java/data_structures/trie.java?raw'
import DsTrieCPP from '@code/cpp/data_structures/trie.cpp?raw'
import DsUnionFindPY from '@code/python/data_structures/union_find.py?raw'
import DsUnionFindJS from '@code/javascript/data_structures/union_find.js?raw'
import DsUnionFindJAVA from '@code/java/data_structures/union_find.java?raw'
import DsUnionFindCPP from '@code/cpp/data_structures/union_find.cpp?raw'
import DsUnionFindOptimizedPY from '@code/python/data_structures/union_find_optimized.py?raw'
import DsUnionFindOptimizedJS from '@code/javascript/data_structures/union_find_optimized.js?raw'
import DsUnionFindOptimizedJAVA from '@code/java/data_structures/union_find_optimized.java?raw'
import DsUnionFindOptimizedCPP from '@code/cpp/data_structures/union_find_optimized.cpp?raw'
import GraphBellmanFordPY from '@code/python/graph/bellman_ford.py?raw'
import GraphBellmanFordJS from '@code/javascript/graph/bellman_ford.js?raw'
import GraphBellmanFordJAVA from '@code/java/graph/bellman_ford.java?raw'
import GraphBellmanFordCPP from '@code/cpp/graph/bellman_ford.cpp?raw'
import GraphBfsPY from '@code/python/graph/bfs.py?raw'
import GraphBfsJS from '@code/javascript/graph/bfs.js?raw'
import GraphBfsJAVA from '@code/java/graph/bfs.java?raw'
import GraphBfsCPP from '@code/cpp/graph/bfs.cpp?raw'
import GraphDfsIterativePY from '@code/python/graph/dfs_iterative.py?raw'
import GraphDfsIterativeJS from '@code/javascript/graph/dfs_iterative.js?raw'
import GraphDfsIterativeJAVA from '@code/java/graph/dfs_iterative.java?raw'
import GraphDfsIterativeCPP from '@code/cpp/graph/dfs_iterative.cpp?raw'
import GraphDfsRecursivePY from '@code/python/graph/dfs_recursive.py?raw'
import GraphDfsRecursiveJS from '@code/javascript/graph/dfs_recursive.js?raw'
import GraphDfsRecursiveJAVA from '@code/java/graph/dfs_recursive.java?raw'
import GraphDfsRecursiveCPP from '@code/cpp/graph/dfs_recursive.cpp?raw'
import GraphDijkstraPY from '@code/python/graph/dijkstra.py?raw'
import GraphDijkstraJS from '@code/javascript/graph/dijkstra.js?raw'
import GraphDijkstraJAVA from '@code/java/graph/dijkstra.java?raw'
import GraphDijkstraCPP from '@code/cpp/graph/dijkstra.cpp?raw'
import GraphKahnPY from '@code/python/graph/kahn.py?raw'
import GraphKahnJS from '@code/javascript/graph/kahn.js?raw'
import GraphKahnJAVA from '@code/java/graph/kahn.java?raw'
import GraphKahnCPP from '@code/cpp/graph/kahn.cpp?raw'
import GraphKruskalPY from '@code/python/graph/kruskal.py?raw'
import GraphKruskalJS from '@code/javascript/graph/kruskal.js?raw'
import GraphKruskalJAVA from '@code/java/graph/kruskal.java?raw'
import GraphKruskalCPP from '@code/cpp/graph/kruskal.cpp?raw'
import GraphMultiSourceBfsPY from '@code/python/graph/multi_source_bfs.py?raw'
import GraphMultiSourceBfsJS from '@code/javascript/graph/multi_source_bfs.js?raw'
import GraphMultiSourceBfsJAVA from '@code/java/graph/multi_source_bfs.java?raw'
import GraphMultiSourceBfsCPP from '@code/cpp/graph/multi_source_bfs.cpp?raw'
import GraphPrimPY from '@code/python/graph/prim.py?raw'
import GraphPrimJS from '@code/javascript/graph/prim.js?raw'
import GraphPrimJAVA from '@code/java/graph/prim.java?raw'
import GraphPrimCPP from '@code/cpp/graph/prim.cpp?raw'
import GreedyPY from '@code/python/greedy/greedy.py?raw'
import GreedyJS from '@code/javascript/greedy/greedy.js?raw'
import GreedyJAVA from '@code/java/greedy/greedy.java?raw'
import GreedyCPP from '@code/cpp/greedy/greedy.cpp?raw'
import HashmapFindNumberOfSubarraysPY from '@code/python/hash_map/find_number_of_subarrays.py?raw'
import HashmapFindNumberOfSubarraysJS from '@code/javascript/hash_map/find_number_of_subarrays.js?raw'
import HashmapFindNumberOfSubarraysJAVA from '@code/java/hash_map/find_number_of_subarrays.java?raw'
import HashmapFindNumberOfSubarraysCPP from '@code/cpp/hash_map/find_number_of_subarrays.cpp?raw'
import HashmapFrequencyPY from '@code/python/hash_map/frequency_lookup.py?raw'
import HashmapFrequencyJS from '@code/javascript/hash_map/frequency_lookup.js?raw'
import HashmapFrequencyJAVA from '@code/java/hash_map/frequency_lookup.java?raw'
import HashmapFrequencyCPP from '@code/cpp/hash_map/frequency_lookup.cpp?raw'
import HashmapSlidingWindowPY from '@code/python/hash_map/sliding_window.py?raw'
import HashmapSlidingWindowJS from '@code/javascript/hash_map/sliding_window.js?raw'
import HashmapSlidingWindowJAVA from '@code/java/hash_map/sliding_window.java?raw'
import HashmapSlidingWindowCPP from '@code/cpp/hash_map/sliding_window.cpp?raw'
import HeapFindTopKElementsPY from '@code/python/heap/find_top_k_elements.py?raw'
import HeapFindTopKElementsJS from '@code/javascript/heap/find_top_k_elements.js?raw'
import HeapFindTopKElementsJAVA from '@code/java/heap/find_top_k_elements.java?raw'
import HeapFindTopKElementsCPP from '@code/cpp/heap/find_top_k_elements.cpp?raw'
import HeapMergeKPY from '@code/python/heap/merge_k_sorted.py?raw'
import HeapMergeKJS from '@code/javascript/heap/merge_k_sorted.js?raw'
import HeapMergeKJAVA from '@code/java/heap/merge_k_sorted.java?raw'
import HeapMergeKCPP from '@code/cpp/heap/merge_k_sorted.cpp?raw'
import HeapTwoHeapsPY from '@code/python/heap/two_heaps.py?raw'
import HeapTwoHeapsJS from '@code/javascript/heap/two_heaps.js?raw'
import HeapTwoHeapsJAVA from '@code/java/heap/two_heaps.java?raw'
import HeapTwoHeapsCPP from '@code/cpp/heap/two_heaps.cpp?raw'
import IntervalsGreedyEndPY from '@code/python/intervals/greedy_end.py?raw'
import IntervalsGreedyEndJS from '@code/javascript/intervals/greedy_end.js?raw'
import IntervalsGreedyEndJAVA from '@code/java/intervals/greedy_end.java?raw'
import IntervalsGreedyEndCPP from '@code/cpp/intervals/greedy_end.cpp?raw'
import IntervalsSweepPY from '@code/python/intervals/sweep.py?raw'
import IntervalsSweepJS from '@code/javascript/intervals/sweep.js?raw'
import IntervalsSweepJAVA from '@code/java/intervals/sweep.java?raw'
import IntervalsSweepCPP from '@code/cpp/intervals/sweep.cpp?raw'
import LinkedlistFastAndSlowPointerPY from '@code/python/linked_list/fast_and_slow_pointer.py?raw'
import LinkedlistFastAndSlowPointerJS from '@code/javascript/linked_list/fast_and_slow_pointer.js?raw'
import LinkedlistFastAndSlowPointerJAVA from '@code/java/linked_list/fast_and_slow_pointer.java?raw'
import LinkedlistFastAndSlowPointerCPP from '@code/cpp/linked_list/fast_and_slow_pointer.cpp?raw'
import LinkedlistMergeSortedPY from '@code/python/linked_list/merge_sorted.py?raw'
import LinkedlistMergeSortedJS from '@code/javascript/linked_list/merge_sorted.js?raw'
import LinkedlistMergeSortedJAVA from '@code/java/linked_list/merge_sorted.java?raw'
import LinkedlistMergeSortedCPP from '@code/cpp/linked_list/merge_sorted.cpp?raw'
import LinkedlistReversePY from '@code/python/linked_list/reverse_linked_list.py?raw'
import LinkedlistReverseJS from '@code/javascript/linked_list/reverse_linked_list.js?raw'
import LinkedlistReverseJAVA from '@code/java/linked_list/reverse_linked_list.java?raw'
import LinkedlistReverseCPP from '@code/cpp/linked_list/reverse_linked_list.cpp?raw'
import LinkedlistSplitReverseMergePY from '@code/python/linked_list/split_reverse_merge.py?raw'
import LinkedlistSplitReverseMergeJS from '@code/javascript/linked_list/split_reverse_merge.js?raw'
import LinkedlistSplitReverseMergeJAVA from '@code/java/linked_list/split_reverse_merge.java?raw'
import LinkedlistSplitReverseMergeCPP from '@code/cpp/linked_list/split_reverse_merge.cpp?raw'
import MatrixDiagonalsPY from '@code/python/matrix/diagonals.py?raw'
import MatrixDiagonalsJS from '@code/javascript/matrix/diagonals.js?raw'
import MatrixDiagonalsJAVA from '@code/java/matrix/diagonals.java?raw'
import MatrixDiagonalsCPP from '@code/cpp/matrix/diagonals.cpp?raw'
import MatrixRotateTransposePY from '@code/python/matrix/rotate_transpose.py?raw'
import MatrixRotateTransposeJS from '@code/javascript/matrix/rotate_transpose.js?raw'
import MatrixRotateTransposeJAVA from '@code/java/matrix/rotate_transpose.java?raw'
import MatrixRotateTransposeCPP from '@code/cpp/matrix/rotate_transpose.cpp?raw'
import MatrixSpiralPY from '@code/python/matrix/spiral.py?raw'
import MatrixSpiralJS from '@code/javascript/matrix/spiral.js?raw'
import MatrixSpiralJAVA from '@code/java/matrix/spiral.java?raw'
import MatrixSpiralCPP from '@code/cpp/matrix/spiral.cpp?raw'
import PalindromeExpandCenterPY from '@code/python/array/palindrome_expand_center.py?raw'
import PalindromeExpandCenterJS from '@code/javascript/array/palindrome_expand_center.js?raw'
import PalindromeExpandCenterJAVA from '@code/java/array/palindrome_expand_center.java?raw'
import PalindromeExpandCenterCPP from '@code/cpp/array/palindrome_expand_center.cpp?raw'
import PrefixSumPY from '@code/python/array/prefix_sum.py?raw'
import PrefixSumJS from '@code/javascript/array/prefix_sum.js?raw'
import PrefixSumJAVA from '@code/java/array/prefix_sum.java?raw'
import PrefixSumCPP from '@code/cpp/array/prefix_sum.cpp?raw'
import QueueDesignPY from '@code/python/queue/queue_design.py?raw'
import QueueDesignJS from '@code/javascript/queue/queue_design.js?raw'
import QueueDesignJAVA from '@code/java/queue/queue_design.java?raw'
import QueueDesignCPP from '@code/cpp/queue/queue_design.cpp?raw'
import QueueMonotonicDequePY from '@code/python/queue/monotonic_deque.py?raw'
import QueueMonotonicDequeJS from '@code/javascript/queue/monotonic_deque.js?raw'
import QueueMonotonicDequeJAVA from '@code/java/queue/monotonic_deque.java?raw'
import QueueMonotonicDequeCPP from '@code/cpp/queue/monotonic_deque.cpp?raw'
import SlidingWindowPY from '@code/python/array/sliding_window.py?raw'
import SlidingWindowJS from '@code/javascript/array/sliding_window.js?raw'
import SlidingWindowJAVA from '@code/java/array/sliding_window.java?raw'
import SlidingWindowCPP from '@code/cpp/array/sliding_window.cpp?raw'
import SlidingWindowExactlyKPY from '@code/python/array/sliding_window_exactly_k.py?raw'
import SlidingWindowExactlyKJS from '@code/javascript/array/sliding_window_exactly_k.js?raw'
import SlidingWindowExactlyKJAVA from '@code/java/array/sliding_window_exactly_k.java?raw'
import SlidingWindowExactlyKCPP from '@code/cpp/array/sliding_window_exactly_k.cpp?raw'
import SortBucketPY from '@code/python/sorting_algorithms/bucket_sort.py?raw'
import SortBucketJS from '@code/javascript/sorting_algorithms/bucket_sort.js?raw'
import SortBucketJAVA from '@code/java/sorting_algorithms/bucket_sort.java?raw'
import SortBucketCPP from '@code/cpp/sorting_algorithms/bucket_sort.cpp?raw'
import SortCountingPY from '@code/python/sorting_algorithms/counting_sort.py?raw'
import SortCountingJS from '@code/javascript/sorting_algorithms/counting_sort.js?raw'
import SortCountingJAVA from '@code/java/sorting_algorithms/counting_sort.java?raw'
import SortCountingCPP from '@code/cpp/sorting_algorithms/counting_sort.cpp?raw'
import SortFirstPY from '@code/python/array/sort_first.py?raw'
import SortFirstJS from '@code/javascript/array/sort_first.js?raw'
import SortFirstJAVA from '@code/java/array/sort_first.java?raw'
import SortFirstCPP from '@code/cpp/array/sort_first.cpp?raw'
import SortMergePY from '@code/python/sorting_algorithms/merge_sort.py?raw'
import SortMergeJS from '@code/javascript/sorting_algorithms/merge_sort.js?raw'
import SortMergeJAVA from '@code/java/sorting_algorithms/merge_sort.java?raw'
import SortMergeCPP from '@code/cpp/sorting_algorithms/merge_sort.cpp?raw'
import SortQuickPY from '@code/python/sorting_algorithms/quick_sort.py?raw'
import SortQuickJS from '@code/javascript/sorting_algorithms/quick_sort.js?raw'
import SortQuickJAVA from '@code/java/sorting_algorithms/quick_sort.java?raw'
import SortQuickCPP from '@code/cpp/sorting_algorithms/quick_sort.cpp?raw'
import StackMatchingPY from '@code/python/stack/matching.py?raw'
import StackMatchingJS from '@code/javascript/stack/matching.js?raw'
import StackMatchingJAVA from '@code/java/stack/matching.java?raw'
import StackMatchingCPP from '@code/cpp/stack/matching.cpp?raw'
import StackMonotonicDecreasingPY from '@code/python/stack/monotonic_decreasing.py?raw'
import StackMonotonicDecreasingJS from '@code/javascript/stack/monotonic_decreasing.js?raw'
import StackMonotonicDecreasingJAVA from '@code/java/stack/monotonic_decreasing.java?raw'
import StackMonotonicDecreasingCPP from '@code/cpp/stack/monotonic_decreasing.cpp?raw'
import StackMonotonicIncreasingPY from '@code/python/stack/monotonic_increasing.py?raw'
import StackMonotonicIncreasingJS from '@code/javascript/stack/monotonic_increasing.js?raw'
import StackMonotonicIncreasingJAVA from '@code/java/stack/monotonic_increasing.java?raw'
import StackMonotonicIncreasingCPP from '@code/cpp/stack/monotonic_increasing.cpp?raw'
import StringBuildingPY from '@code/python/array/string_building.py?raw'
import StringBuildingJS from '@code/javascript/array/string_building.js?raw'
import StringBuildingJAVA from '@code/java/array/string_building.java?raw'
import StringBuildingCPP from '@code/cpp/array/string_building.cpp?raw'
import TreeBfsPY from '@code/python/binary_tree/bfs.py?raw'
import TreeBfsJS from '@code/javascript/binary_tree/bfs.js?raw'
import TreeBfsJAVA from '@code/java/binary_tree/bfs.java?raw'
import TreeBfsCPP from '@code/cpp/binary_tree/bfs.cpp?raw'
import TreeBstWalkPY from '@code/python/binary_tree/bst_walk.py?raw'
import TreeBstWalkJS from '@code/javascript/binary_tree/bst_walk.js?raw'
import TreeBstWalkJAVA from '@code/java/binary_tree/bst_walk.java?raw'
import TreeBstWalkCPP from '@code/cpp/binary_tree/bst_walk.cpp?raw'
import TreeDfsGlobalPY from '@code/python/binary_tree/dfs_global.py?raw'
import TreeDfsGlobalJS from '@code/javascript/binary_tree/dfs_global.js?raw'
import TreeDfsGlobalJAVA from '@code/java/binary_tree/dfs_global.java?raw'
import TreeDfsGlobalCPP from '@code/cpp/binary_tree/dfs_global.cpp?raw'
import TreeDfsIterativePY from '@code/python/binary_tree/dfs_iterative.py?raw'
import TreeDfsIterativeJS from '@code/javascript/binary_tree/dfs_iterative.js?raw'
import TreeDfsIterativeJAVA from '@code/java/binary_tree/dfs_iterative.java?raw'
import TreeDfsIterativeCPP from '@code/cpp/binary_tree/dfs_iterative.cpp?raw'
import TreeDfsRecursivePY from '@code/python/binary_tree/dfs_recursive.py?raw'
import TreeDfsRecursiveJS from '@code/javascript/binary_tree/dfs_recursive.js?raw'
import TreeDfsRecursiveJAVA from '@code/java/binary_tree/dfs_recursive.java?raw'
import TreeDfsRecursiveCPP from '@code/cpp/binary_tree/dfs_recursive.cpp?raw'
import TwoPointersFastSlowInplacePY from '@code/python/array/two_pointers_fast_slow_inplace.py?raw'
import TwoPointersFastSlowInplaceJS from '@code/javascript/array/two_pointers_fast_slow_inplace.js?raw'
import TwoPointersFastSlowInplaceJAVA from '@code/java/array/two_pointers_fast_slow_inplace.java?raw'
import TwoPointersFastSlowInplaceCPP from '@code/cpp/array/two_pointers_fast_slow_inplace.cpp?raw'
import TwoPointersOneInputPY from '@code/python/array/two_pointers_one_input.py?raw'
import TwoPointersOneInputJS from '@code/javascript/array/two_pointers_one_input.js?raw'
import TwoPointersOneInputJAVA from '@code/java/array/two_pointers_one_input.java?raw'
import TwoPointersOneInputCPP from '@code/cpp/array/two_pointers_one_input.cpp?raw'
import TwoPointersTwoInputsPY from '@code/python/array/two_pointers_two_inputs.py?raw'
import TwoPointersTwoInputsJS from '@code/javascript/array/two_pointers_two_inputs.js?raw'
import TwoPointersTwoInputsJAVA from '@code/java/array/two_pointers_two_inputs.java?raw'
import TwoPointersTwoInputsCPP from '@code/cpp/array/two_pointers_two_inputs.cpp?raw'
import XorCancelPY from '@code/python/bit_manipulation/xor_cancel.py?raw'
import XorCancelJS from '@code/javascript/bit_manipulation/xor_cancel.js?raw'
import XorCancelJAVA from '@code/java/bit_manipulation/xor_cancel.java?raw'
import XorCancelCPP from '@code/cpp/bit_manipulation/xor_cancel.cpp?raw'

// time and space are the standard bounds for the template as written; letters other than n are named in the string.
const entry = (title: string, time: string, space: string, python: string, javascript: string, java: string, cpp: string): TemplateEntry =>
    ({ title, time, space, code: { python, javascript, java, cpp } })

export const TEMPLATES = {
    'backtracking': entry('backtracking: subsets and combinations', 'O(n·2ⁿ)', 'O(n) recursion, excluding the output', BacktrackingPY, BacktrackingJS, BacktrackingJAVA, BacktrackingCPP),
    'backtracking-dedupe': entry('backtracking: skip duplicates', 'O(n·2ⁿ)', 'O(n) recursion, excluding the output', BacktrackingDedupePY, BacktrackingDedupeJS, BacktrackingDedupeJAVA, BacktrackingDedupeCPP),
    'backtracking-permutations': entry('backtracking: permutations', 'O(n·n!)', 'O(n) recursion, excluding the output', BacktrackingPermutationsPY, BacktrackingPermutationsJS, BacktrackingPermutationsJAVA, BacktrackingPermutationsCPP),
    'backtracking-pruning': entry('backtracking with pruning', 'O(bᵈ) worst case, b = choices per step, d = depth', 'O(d)', BacktrackingPruningPY, BacktrackingPruningJS, BacktrackingPruningJAVA, BacktrackingPruningCPP),
    'binary-search': entry('binary search', 'O(log n)', 'O(1)', BinarySearchPY, BinarySearchJS, BinarySearchJAVA, BinarySearchCPP),
    'binary-search-greedy-maximum': entry('binary search on answer: maximum that works', 'O(n log R), R = answer range', 'O(1)', BinarySearchGreedyMaximumPY, BinarySearchGreedyMaximumJS, BinarySearchGreedyMaximumJAVA, BinarySearchGreedyMaximumCPP),
    'binary-search-greedy-minimum': entry('binary search on answer: minimum that works', 'O(n log R), R = answer range', 'O(1)', BinarySearchGreedyMinimumPY, BinarySearchGreedyMinimumJS, BinarySearchGreedyMinimumJAVA, BinarySearchGreedyMinimumCPP),
    'binary-search-left-insertion': entry('duplicate elements, left-most insertion point', 'O(log n)', 'O(1)', BinarySearchLeftInsertionPY, BinarySearchLeftInsertionJS, BinarySearchLeftInsertionJAVA, BinarySearchLeftInsertionCPP),
    'binary-search-right-insertion': entry('duplicate elements, right-most insertion point', 'O(log n)', 'O(1)', BinarySearchRightInsertionPY, BinarySearchRightInsertionJS, BinarySearchRightInsertionJAVA, BinarySearchRightInsertionCPP),
    'bit-tricks': entry('bit tricks: test, set, clear, toggle, count', 'O(1)', 'O(1)', BitTricksPY, BitTricksJS, BitTricksJAVA, BitTricksCPP),
    'bitmask-subsets': entry('bitmask subsets', 'O(n·2ⁿ)', 'O(n) per subset, excluding the output', BitmaskSubsetsPY, BitmaskSubsetsJS, BitmaskSubsetsJAVA, BitmaskSubsetsCPP),
    'dp-01-knapsack': entry('0/1 knapsack', 'O(n·T), T = target total', 'O(T)', Dp01KnapsackPY, Dp01KnapsackJS, Dp01KnapsackJAVA, Dp01KnapsackCPP),
    'dp-bottom-up': entry('DP bottom-up', 'O(states × work per state)', 'O(states)', DpBottomUpPY, DpBottomUpJS, DpBottomUpJAVA, DpBottomUpCPP),
    'dp-kadane': entry('Kadane (max-sum subarray)', 'O(n)', 'O(1)', DpKadanePY, DpKadaneJS, DpKadaneJAVA, DpKadaneCPP),
    'dp-sequence-1d': entry('1D sequence DP (LIS)', 'O(n²)', 'O(n)', DpSequence1dPY, DpSequence1dJS, DpSequence1dJAVA, DpSequence1dCPP),
    'dp-sequence-2d': entry('2D two-sequence DP (LCS)', 'O(m·n)', 'O(m·n)', DpSequence2dPY, DpSequence2dJS, DpSequence2dJAVA, DpSequence2dCPP),
    'dp-top-down': entry('DP top-down', 'O(states × work per state)', 'O(states)', DpTopDownPY, DpTopDownJS, DpTopDownJAVA, DpTopDownCPP),
    'dp-unbounded-knapsack': entry('unbounded knapsack', 'O(n·T), T = target total', 'O(T)', DpUnboundedKnapsackPY, DpUnboundedKnapsackJS, DpUnboundedKnapsackJAVA, DpUnboundedKnapsackCPP),
    'ds-lru-cache': entry('LRU cache (hash map + doubly linked list)', 'O(1) per get and put', 'O(capacity)', DsLruCachePY, DsLruCacheJS, DsLruCacheJAVA, DsLruCacheCPP),
    'ds-trie': entry('trie', 'O(L) per insert or lookup, L = word length', 'O(total characters)', DsTriePY, DsTrieJS, DsTrieJAVA, DsTrieCPP),
    'ds-union-find': entry('union find', 'O(n) per operation worst case', 'O(n)', DsUnionFindPY, DsUnionFindJS, DsUnionFindJAVA, DsUnionFindCPP),
    'ds-union-find-optimized': entry('union find optimized (path compression + rank)', 'O(α(n)) per operation, effectively O(1)', 'O(n)', DsUnionFindOptimizedPY, DsUnionFindOptimizedJS, DsUnionFindOptimizedJAVA, DsUnionFindOptimizedCPP),
    'graph-bellman-ford': entry('Bellman-Ford (shortest path)', 'O(V·E)', 'O(V)', GraphBellmanFordPY, GraphBellmanFordJS, GraphBellmanFordJAVA, GraphBellmanFordCPP),
    'graph-bfs': entry('BFS (shortest path, unweighted)', 'O(V + E)', 'O(V)', GraphBfsPY, GraphBfsJS, GraphBfsJAVA, GraphBfsCPP),
    'graph-dfs-iterative': entry('DFS (iterative)', 'O(V + E)', 'O(V)', GraphDfsIterativePY, GraphDfsIterativeJS, GraphDfsIterativeJAVA, GraphDfsIterativeCPP),
    'graph-dfs-recursive': entry('DFS (recursive)', 'O(V + E)', 'O(V)', GraphDfsRecursivePY, GraphDfsRecursiveJS, GraphDfsRecursiveJAVA, GraphDfsRecursiveCPP),
    'graph-dijkstra': entry('Dijkstra (shortest path)', 'O((V + E) log V)', 'O(V + E)', GraphDijkstraPY, GraphDijkstraJS, GraphDijkstraJAVA, GraphDijkstraCPP),
    'graph-kahn': entry('Kahn (topological sort)', 'O(V + E)', 'O(V)', GraphKahnPY, GraphKahnJS, GraphKahnJAVA, GraphKahnCPP),
    'graph-kruskal': entry('Kruskal (MST)', 'O(E log E)', 'O(V)', GraphKruskalPY, GraphKruskalJS, GraphKruskalJAVA, GraphKruskalCPP),
    'graph-multi-source-bfs': entry('multi-source BFS', 'O(V + E)', 'O(V)', GraphMultiSourceBfsPY, GraphMultiSourceBfsJS, GraphMultiSourceBfsJAVA, GraphMultiSourceBfsCPP),
    'graph-prim': entry('Prim (MST)', 'O(E log V)', 'O(V + E)', GraphPrimPY, GraphPrimJS, GraphPrimJAVA, GraphPrimCPP),
    'greedy': entry('greedy (single-pass exchange)', 'O(n), or O(n log n) with a sort', 'O(1)', GreedyPY, GreedyJS, GreedyJAVA, GreedyCPP),
    'hashmap-find-number-of-subarrays': entry('prefix sum + hash map: count subarrays with an exact total', 'O(n)', 'O(n)', HashmapFindNumberOfSubarraysPY, HashmapFindNumberOfSubarraysJS, HashmapFindNumberOfSubarraysJAVA, HashmapFindNumberOfSubarraysCPP),
    'hashmap-frequency': entry('hash map: frequency & complement lookup', 'O(n)', 'O(n)', HashmapFrequencyPY, HashmapFrequencyJS, HashmapFrequencyJAVA, HashmapFrequencyCPP),
    'hashmap-sliding-window': entry('sliding window with a hash map of counts', 'O(n)', 'O(k), k = distinct values in the window', HashmapSlidingWindowPY, HashmapSlidingWindowJS, HashmapSlidingWindowJAVA, HashmapSlidingWindowCPP),
    'heap-find-top-k-elements': entry('heap: top k elements', 'O(n log k)', 'O(k)', HeapFindTopKElementsPY, HeapFindTopKElementsJS, HeapFindTopKElementsJAVA, HeapFindTopKElementsCPP),
    'heap-merge-k': entry('heap: merge K sorted lists', 'O(N log k), N = total nodes', 'O(k)', HeapMergeKPY, HeapMergeKJS, HeapMergeKJAVA, HeapMergeKCPP),
    'heap-two-heaps': entry('two heaps (running median)', 'O(log n) per add, O(1) per median', 'O(n)', HeapTwoHeapsPY, HeapTwoHeapsJS, HeapTwoHeapsJAVA, HeapTwoHeapsCPP),
    'intervals-greedy-end': entry('intervals: greedy by end', 'O(n log n)', 'O(1) beyond the sort', IntervalsGreedyEndPY, IntervalsGreedyEndJS, IntervalsGreedyEndJAVA, IntervalsGreedyEndCPP),
    'intervals-sweep': entry('intervals: sweep line, most at once', 'O(n log n)', 'O(n)', IntervalsSweepPY, IntervalsSweepJS, IntervalsSweepJAVA, IntervalsSweepCPP),
    'linkedlist-fast-and-slow-pointer': entry('fast and slow pointer', 'O(n)', 'O(1)', LinkedlistFastAndSlowPointerPY, LinkedlistFastAndSlowPointerJS, LinkedlistFastAndSlowPointerJAVA, LinkedlistFastAndSlowPointerCPP),
    'linkedlist-merge-sorted': entry('merge two sorted lists', 'O(n + m)', 'O(1)', LinkedlistMergeSortedPY, LinkedlistMergeSortedJS, LinkedlistMergeSortedJAVA, LinkedlistMergeSortedCPP),
    'linkedlist-reverse': entry('reverse linked list', 'O(n)', 'O(1)', LinkedlistReversePY, LinkedlistReverseJS, LinkedlistReverseJAVA, LinkedlistReverseCPP),
    'linkedlist-split-reverse-merge': entry('split, reverse second half, merge', 'O(n)', 'O(1)', LinkedlistSplitReverseMergePY, LinkedlistSplitReverseMergeJS, LinkedlistSplitReverseMergeJAVA, LinkedlistSplitReverseMergeCPP),
    'matrix-diagonals': entry('diagonals / anti-diagonals', 'O(r·c)', 'O(r·c)', MatrixDiagonalsPY, MatrixDiagonalsJS, MatrixDiagonalsJAVA, MatrixDiagonalsCPP),
    'matrix-rotate-transpose': entry('rotate / transpose', 'O(r·c)', 'O(r·c); O(1) when square and done in place', MatrixRotateTransposePY, MatrixRotateTransposeJS, MatrixRotateTransposeJAVA, MatrixRotateTransposeCPP),
    'matrix-spiral': entry('spiral order (four boundaries)', 'O(r·c)', 'O(1) beyond the output', MatrixSpiralPY, MatrixSpiralJS, MatrixSpiralJAVA, MatrixSpiralCPP),
    'palindrome-expand-center': entry('palindromes: expand around centre', 'O(n²)', 'O(1)', PalindromeExpandCenterPY, PalindromeExpandCenterJS, PalindromeExpandCenterJAVA, PalindromeExpandCenterCPP),
    'prefix-sum': entry('prefix sum', 'O(n) to build, O(1) per query', 'O(n)', PrefixSumPY, PrefixSumJS, PrefixSumJAVA, PrefixSumCPP),
    'queue-design': entry('rolling queue (expire by window)', 'O(1) amortised per call', 'O(window)', QueueDesignPY, QueueDesignJS, QueueDesignJAVA, QueueDesignCPP),
    'queue-monotonic-deque': entry('monotonic deque (sliding window max)', 'O(n)', 'O(k), k = window size', QueueMonotonicDequePY, QueueMonotonicDequeJS, QueueMonotonicDequeJAVA, QueueMonotonicDequeCPP),
    'sliding-window': entry('sliding window', 'O(n)', 'O(1)', SlidingWindowPY, SlidingWindowJS, SlidingWindowJAVA, SlidingWindowCPP),
    'sliding-window-exactly-k': entry('sliding window: exactly K', 'O(n)', 'O(k)', SlidingWindowExactlyKPY, SlidingWindowExactlyKJS, SlidingWindowExactlyKJAVA, SlidingWindowExactlyKCPP),
    'sort-bucket': entry('bucket sort', 'O(n + k) average, O(n²) worst', 'O(n + k)', SortBucketPY, SortBucketJS, SortBucketJAVA, SortBucketCPP),
    'sort-counting': entry('counting sort', 'O(n + k), k = value range', 'O(n + k)', SortCountingPY, SortCountingJS, SortCountingJAVA, SortCountingCPP),
    'sort-first': entry('sort first, then scan (merge intervals)', 'O(n log n)', 'O(n)', SortFirstPY, SortFirstJS, SortFirstJAVA, SortFirstCPP),
    'sort-merge': entry('merge sort', 'O(n log n)', 'O(n)', SortMergePY, SortMergeJS, SortMergeJAVA, SortMergeCPP),
    'sort-quick': entry('quick sort', 'O(n log n) average, O(n²) worst', 'O(n) as written (O(log n) in place)', SortQuickPY, SortQuickJS, SortQuickJAVA, SortQuickCPP),
    'stack-matching': entry('stack: matching and saved state', 'O(n)', 'O(n)', StackMatchingPY, StackMatchingJS, StackMatchingJAVA, StackMatchingCPP),
    'stack-monotonic-decreasing': entry('monotonic decreasing stack', 'O(n)', 'O(n)', StackMonotonicDecreasingPY, StackMonotonicDecreasingJS, StackMonotonicDecreasingJAVA, StackMonotonicDecreasingCPP),
    'stack-monotonic-increasing': entry('monotonic increasing stack', 'O(n)', 'O(n)', StackMonotonicIncreasingPY, StackMonotonicIncreasingJS, StackMonotonicIncreasingJAVA, StackMonotonicIncreasingCPP),
    'string-building': entry('efficient string building', 'O(n)', 'O(n)', StringBuildingPY, StringBuildingJS, StringBuildingJAVA, StringBuildingCPP),
    'tree-bfs': entry('BFS (level order)', 'O(n)', 'O(w), w = widest level', TreeBfsPY, TreeBfsJS, TreeBfsJAVA, TreeBfsCPP),
    'tree-bst-walk': entry('BST walk (search / insert / LCA)', 'O(h), h = tree height', 'O(1) iterative', TreeBstWalkPY, TreeBstWalkJS, TreeBstWalkJAVA, TreeBstWalkCPP),
    'tree-dfs-global': entry('DFS with a global answer (best path anywhere)', 'O(n)', 'O(h), h = tree height', TreeDfsGlobalPY, TreeDfsGlobalJS, TreeDfsGlobalJAVA, TreeDfsGlobalCPP),
    'tree-dfs-iterative': entry('DFS (iterative, in-order)', 'O(n)', 'O(h), h = tree height', TreeDfsIterativePY, TreeDfsIterativeJS, TreeDfsIterativeJAVA, TreeDfsIterativeCPP),
    'tree-dfs-recursive': entry('DFS (recursive)', 'O(n)', 'O(h), h = tree height', TreeDfsRecursivePY, TreeDfsRecursiveJS, TreeDfsRecursiveJAVA, TreeDfsRecursiveCPP),
    'two-pointers-fast-slow-inplace': entry('two pointers: read/write in place', 'O(n)', 'O(1)', TwoPointersFastSlowInplacePY, TwoPointersFastSlowInplaceJS, TwoPointersFastSlowInplaceJAVA, TwoPointersFastSlowInplaceCPP),
    'two-pointers-one-input': entry('two pointers: one input, opposite ends', 'O(n)', 'O(1)', TwoPointersOneInputPY, TwoPointersOneInputJS, TwoPointersOneInputJAVA, TwoPointersOneInputCPP),
    'two-pointers-two-inputs': entry('two pointers: two inputs, exhaust both', 'O(n + m)', 'O(1)', TwoPointersTwoInputsPY, TwoPointersTwoInputsJS, TwoPointersTwoInputsJAVA, TwoPointersTwoInputsCPP),
    'xor-cancel': entry('XOR cancellation (single number)', 'O(n)', 'O(1)', XorCancelPY, XorCancelJS, XorCancelJAVA, XorCancelCPP),
} satisfies Record<string, TemplateEntry>

export type TemplateId = keyof typeof TEMPLATES

export function getTemplate(id: TemplateId): TemplateEntry {
    return TEMPLATES[id]
}

export function getTemplates(leafId: string): TemplateEntry[] {
    const leaf = tree.leaves[leafId]
    if (!leaf) return []
    return leaf.templateIds
        .map((id) => (id in TEMPLATES ? TEMPLATES[id as TemplateId] : undefined))
        .filter((t): t is TemplateEntry => Boolean(t))
}
