// Template sources, in every supported language. Loaded on demand (see loadTemplateCode in
// templates.ts) so the ~190 kB of source text stays out of the entry chunk.
import type { Language } from './types'
import type { TemplateId } from './templates'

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

const code = (python: string, javascript: string, java: string, cpp: string): Record<Language, string> =>
    ({ python, javascript, java, cpp })

export const TEMPLATE_CODE: Record<TemplateId, Record<Language, string>> = {
    'backtracking': code(BacktrackingPY, BacktrackingJS, BacktrackingJAVA, BacktrackingCPP),
    'backtracking-dedupe': code(BacktrackingDedupePY, BacktrackingDedupeJS, BacktrackingDedupeJAVA, BacktrackingDedupeCPP),
    'backtracking-permutations': code(BacktrackingPermutationsPY, BacktrackingPermutationsJS, BacktrackingPermutationsJAVA, BacktrackingPermutationsCPP),
    'backtracking-pruning': code(BacktrackingPruningPY, BacktrackingPruningJS, BacktrackingPruningJAVA, BacktrackingPruningCPP),
    'binary-search': code(BinarySearchPY, BinarySearchJS, BinarySearchJAVA, BinarySearchCPP),
    'binary-search-greedy-maximum': code(BinarySearchGreedyMaximumPY, BinarySearchGreedyMaximumJS, BinarySearchGreedyMaximumJAVA, BinarySearchGreedyMaximumCPP),
    'binary-search-greedy-minimum': code(BinarySearchGreedyMinimumPY, BinarySearchGreedyMinimumJS, BinarySearchGreedyMinimumJAVA, BinarySearchGreedyMinimumCPP),
    'binary-search-left-insertion': code(BinarySearchLeftInsertionPY, BinarySearchLeftInsertionJS, BinarySearchLeftInsertionJAVA, BinarySearchLeftInsertionCPP),
    'binary-search-right-insertion': code(BinarySearchRightInsertionPY, BinarySearchRightInsertionJS, BinarySearchRightInsertionJAVA, BinarySearchRightInsertionCPP),
    'bit-tricks': code(BitTricksPY, BitTricksJS, BitTricksJAVA, BitTricksCPP),
    'bitmask-subsets': code(BitmaskSubsetsPY, BitmaskSubsetsJS, BitmaskSubsetsJAVA, BitmaskSubsetsCPP),
    'dp-01-knapsack': code(Dp01KnapsackPY, Dp01KnapsackJS, Dp01KnapsackJAVA, Dp01KnapsackCPP),
    'dp-bottom-up': code(DpBottomUpPY, DpBottomUpJS, DpBottomUpJAVA, DpBottomUpCPP),
    'dp-kadane': code(DpKadanePY, DpKadaneJS, DpKadaneJAVA, DpKadaneCPP),
    'dp-sequence-1d': code(DpSequence1dPY, DpSequence1dJS, DpSequence1dJAVA, DpSequence1dCPP),
    'dp-sequence-2d': code(DpSequence2dPY, DpSequence2dJS, DpSequence2dJAVA, DpSequence2dCPP),
    'dp-top-down': code(DpTopDownPY, DpTopDownJS, DpTopDownJAVA, DpTopDownCPP),
    'dp-unbounded-knapsack': code(DpUnboundedKnapsackPY, DpUnboundedKnapsackJS, DpUnboundedKnapsackJAVA, DpUnboundedKnapsackCPP),
    'ds-lru-cache': code(DsLruCachePY, DsLruCacheJS, DsLruCacheJAVA, DsLruCacheCPP),
    'ds-trie': code(DsTriePY, DsTrieJS, DsTrieJAVA, DsTrieCPP),
    'ds-union-find': code(DsUnionFindPY, DsUnionFindJS, DsUnionFindJAVA, DsUnionFindCPP),
    'ds-union-find-optimized': code(DsUnionFindOptimizedPY, DsUnionFindOptimizedJS, DsUnionFindOptimizedJAVA, DsUnionFindOptimizedCPP),
    'graph-bellman-ford': code(GraphBellmanFordPY, GraphBellmanFordJS, GraphBellmanFordJAVA, GraphBellmanFordCPP),
    'graph-bfs': code(GraphBfsPY, GraphBfsJS, GraphBfsJAVA, GraphBfsCPP),
    'graph-dfs-iterative': code(GraphDfsIterativePY, GraphDfsIterativeJS, GraphDfsIterativeJAVA, GraphDfsIterativeCPP),
    'graph-dfs-recursive': code(GraphDfsRecursivePY, GraphDfsRecursiveJS, GraphDfsRecursiveJAVA, GraphDfsRecursiveCPP),
    'graph-dijkstra': code(GraphDijkstraPY, GraphDijkstraJS, GraphDijkstraJAVA, GraphDijkstraCPP),
    'graph-kahn': code(GraphKahnPY, GraphKahnJS, GraphKahnJAVA, GraphKahnCPP),
    'graph-kruskal': code(GraphKruskalPY, GraphKruskalJS, GraphKruskalJAVA, GraphKruskalCPP),
    'graph-multi-source-bfs': code(GraphMultiSourceBfsPY, GraphMultiSourceBfsJS, GraphMultiSourceBfsJAVA, GraphMultiSourceBfsCPP),
    'graph-prim': code(GraphPrimPY, GraphPrimJS, GraphPrimJAVA, GraphPrimCPP),
    'greedy': code(GreedyPY, GreedyJS, GreedyJAVA, GreedyCPP),
    'hashmap-find-number-of-subarrays': code(HashmapFindNumberOfSubarraysPY, HashmapFindNumberOfSubarraysJS, HashmapFindNumberOfSubarraysJAVA, HashmapFindNumberOfSubarraysCPP),
    'hashmap-frequency': code(HashmapFrequencyPY, HashmapFrequencyJS, HashmapFrequencyJAVA, HashmapFrequencyCPP),
    'hashmap-sliding-window': code(HashmapSlidingWindowPY, HashmapSlidingWindowJS, HashmapSlidingWindowJAVA, HashmapSlidingWindowCPP),
    'heap-find-top-k-elements': code(HeapFindTopKElementsPY, HeapFindTopKElementsJS, HeapFindTopKElementsJAVA, HeapFindTopKElementsCPP),
    'heap-merge-k': code(HeapMergeKPY, HeapMergeKJS, HeapMergeKJAVA, HeapMergeKCPP),
    'heap-two-heaps': code(HeapTwoHeapsPY, HeapTwoHeapsJS, HeapTwoHeapsJAVA, HeapTwoHeapsCPP),
    'intervals-greedy-end': code(IntervalsGreedyEndPY, IntervalsGreedyEndJS, IntervalsGreedyEndJAVA, IntervalsGreedyEndCPP),
    'intervals-sweep': code(IntervalsSweepPY, IntervalsSweepJS, IntervalsSweepJAVA, IntervalsSweepCPP),
    'linkedlist-fast-and-slow-pointer': code(LinkedlistFastAndSlowPointerPY, LinkedlistFastAndSlowPointerJS, LinkedlistFastAndSlowPointerJAVA, LinkedlistFastAndSlowPointerCPP),
    'linkedlist-merge-sorted': code(LinkedlistMergeSortedPY, LinkedlistMergeSortedJS, LinkedlistMergeSortedJAVA, LinkedlistMergeSortedCPP),
    'linkedlist-reverse': code(LinkedlistReversePY, LinkedlistReverseJS, LinkedlistReverseJAVA, LinkedlistReverseCPP),
    'linkedlist-split-reverse-merge': code(LinkedlistSplitReverseMergePY, LinkedlistSplitReverseMergeJS, LinkedlistSplitReverseMergeJAVA, LinkedlistSplitReverseMergeCPP),
    'matrix-diagonals': code(MatrixDiagonalsPY, MatrixDiagonalsJS, MatrixDiagonalsJAVA, MatrixDiagonalsCPP),
    'matrix-rotate-transpose': code(MatrixRotateTransposePY, MatrixRotateTransposeJS, MatrixRotateTransposeJAVA, MatrixRotateTransposeCPP),
    'matrix-spiral': code(MatrixSpiralPY, MatrixSpiralJS, MatrixSpiralJAVA, MatrixSpiralCPP),
    'palindrome-expand-center': code(PalindromeExpandCenterPY, PalindromeExpandCenterJS, PalindromeExpandCenterJAVA, PalindromeExpandCenterCPP),
    'prefix-sum': code(PrefixSumPY, PrefixSumJS, PrefixSumJAVA, PrefixSumCPP),
    'queue-design': code(QueueDesignPY, QueueDesignJS, QueueDesignJAVA, QueueDesignCPP),
    'queue-monotonic-deque': code(QueueMonotonicDequePY, QueueMonotonicDequeJS, QueueMonotonicDequeJAVA, QueueMonotonicDequeCPP),
    'sliding-window': code(SlidingWindowPY, SlidingWindowJS, SlidingWindowJAVA, SlidingWindowCPP),
    'sliding-window-exactly-k': code(SlidingWindowExactlyKPY, SlidingWindowExactlyKJS, SlidingWindowExactlyKJAVA, SlidingWindowExactlyKCPP),
    'sort-bucket': code(SortBucketPY, SortBucketJS, SortBucketJAVA, SortBucketCPP),
    'sort-counting': code(SortCountingPY, SortCountingJS, SortCountingJAVA, SortCountingCPP),
    'sort-first': code(SortFirstPY, SortFirstJS, SortFirstJAVA, SortFirstCPP),
    'sort-merge': code(SortMergePY, SortMergeJS, SortMergeJAVA, SortMergeCPP),
    'sort-quick': code(SortQuickPY, SortQuickJS, SortQuickJAVA, SortQuickCPP),
    'stack-matching': code(StackMatchingPY, StackMatchingJS, StackMatchingJAVA, StackMatchingCPP),
    'stack-monotonic-decreasing': code(StackMonotonicDecreasingPY, StackMonotonicDecreasingJS, StackMonotonicDecreasingJAVA, StackMonotonicDecreasingCPP),
    'stack-monotonic-increasing': code(StackMonotonicIncreasingPY, StackMonotonicIncreasingJS, StackMonotonicIncreasingJAVA, StackMonotonicIncreasingCPP),
    'string-building': code(StringBuildingPY, StringBuildingJS, StringBuildingJAVA, StringBuildingCPP),
    'tree-bfs': code(TreeBfsPY, TreeBfsJS, TreeBfsJAVA, TreeBfsCPP),
    'tree-bst-walk': code(TreeBstWalkPY, TreeBstWalkJS, TreeBstWalkJAVA, TreeBstWalkCPP),
    'tree-dfs-global': code(TreeDfsGlobalPY, TreeDfsGlobalJS, TreeDfsGlobalJAVA, TreeDfsGlobalCPP),
    'tree-dfs-iterative': code(TreeDfsIterativePY, TreeDfsIterativeJS, TreeDfsIterativeJAVA, TreeDfsIterativeCPP),
    'tree-dfs-recursive': code(TreeDfsRecursivePY, TreeDfsRecursiveJS, TreeDfsRecursiveJAVA, TreeDfsRecursiveCPP),
    'two-pointers-fast-slow-inplace': code(TwoPointersFastSlowInplacePY, TwoPointersFastSlowInplaceJS, TwoPointersFastSlowInplaceJAVA, TwoPointersFastSlowInplaceCPP),
    'two-pointers-one-input': code(TwoPointersOneInputPY, TwoPointersOneInputJS, TwoPointersOneInputJAVA, TwoPointersOneInputCPP),
    'two-pointers-two-inputs': code(TwoPointersTwoInputsPY, TwoPointersTwoInputsJS, TwoPointersTwoInputsJAVA, TwoPointersTwoInputsCPP),
    'xor-cancel': code(XorCancelPY, XorCancelJS, XorCancelJAVA, XorCancelCPP),
}
