// Load-bearing fragments of each Python template, left blank for the user to fill in. Each is a literal
// substring of the source; the first occurrence is the one blanked.
export const CLOZE_KEYS: Record<string, string[]> = {
    'backtracking': ["for i in range(start, len(nums))", "backtrack(i + 1)", "path.pop()"],
    'backtracking-dedupe': ["i > start and", "nums[i] == nums[i - 1]:", "backtrack(i + 1)"],
    'backtracking-permutations': ["len(path) == len(nums)", "used[i] = True", "used[i] = False"],
    'backtracking-pruning': ["if not IS_VALID(choice):", "path.append(choice)", "path.pop()"],
    'binary-search': ["left <= right", "left = mid + 1", "right = mid - 1"],
    'binary-search-greedy-maximum': ["while left <= right", "left = mid + 1", "return right"],
    'binary-search-greedy-minimum': ["left <= right", "right = mid - 1", "left = mid + 1"],
    'binary-search-left-insertion': ["left < right", "right = mid", "left = mid + 1"],
    'binary-search-right-insertion': ["while left < right", "if arr[mid] > target:", "right = mid"],
    'bit-tricks': ["(n >> k) & 1", "lowest = n & -n", "n & (n - 1)"],
    'bitmask-subsets': ["1 << n", "mask >> i & 1"],
    'dp-01-knapsack': ["best[0] = EMPTY", "range(goal, size - 1, -1)", "EXTEND(best[x - size])"],
    'dp-bottom-up': ["for i in range(1, n + 1):", "best[0] = EMPTY", "best[i] = RECURRENCE"],
    'dp-kadane': ["for num in arr[1:]", "max(best_ending_here + num, num)", "best = max(best, best_ending_here)"],
    'dp-sequence-1d': ["best = [1] * len(arr)", "for j in range(i):", "best[i] = max(best[i], best[j] + 1)"],
    'dp-sequence-2d': ["if s1[i - 1] == s2[j - 1]:", "best[i][j] = best[i - 1][j - 1] + 1", "best[i - 1][j], best[i][j - 1]"],
    'dp-top-down': ["if i == 0:", "return EMPTY", "return RECURRENCE"],
    'dp-unbounded-knapsack': ["best[0] = EMPTY", "range(size, goal + 1)", "EXTEND(best[x - size])"],
    'ds-lru-cache': ["node.prev.next = node.next", "node.next.prev = node.prev", "lru = self.tail.prev"],
    'ds-trie': ["if char not in node.children:", "node = node.children[char]", "return node.is_word"],
    'ds-union-find': ["a == self.root[a]", "self.root[self.find(a)] = self.find(b)", "self.find(a) == self.find(b)"],
    'ds-union-find-optimized': ["self.root[a] = self.find(self.root[a])", "self.rank[root_a] < self.rank[root_b]", "self.rank[root_a] += 1"],
    'graph-bellman-ford': ["range(n - 1)", "prev[u] + weight < dist[v]", "dist[u] + weight < dist[v]"],
    'graph-bfs': ["for _ in range(len(queue)):", "if neighbor not in seen:", "seen.add(neighbor)"],
    'graph-dfs-iterative': ["seen.add(start)", "node = stack.pop()", "seen.add(neighbor)"],
    'graph-dfs-recursive': ["if neighbor not in seen:", "seen.add(neighbor)", "size += dfs(neighbor)"],
    'graph-dijkstra': ["dist[source] = 0", "if d > dist[node]:", "d + weight < dist[neighbor]"],
    'graph-kahn': ["indegree[neighbor] -= 1", "indegree[neighbor] == 0", "return order if len(order) == n else []"],
    'graph-kruskal': ["sorted(edges, key=lambda edge: edge[2])", "if not uf.connected(u, v):", "uf.union(u, v)"],
    'graph-multi-source-bfs': ["dist[r][c] = 0", "dist[nr][nc] != -1", "dist[nr][nc] = dist[r][c] + 1"],
    'graph-prim': ["weight, node, parent = heappop(heap)", "if in_tree[node]:", "parent != -1"],
    'greedy': ["if i > farthest:", "farthest = max(farthest, i + jump)"],
    'hashmap-find-number-of-subarrays': ["prefix_counts[0] = 1", "ans += prefix_counts[prefix - k]", "prefix_counts[prefix] += 1"],
    'hashmap-frequency': ["ans += counts.get(target - num, 0)", "counts[num] = counts.get(num, 0) + 1"],
    'hashmap-sliding-window': ["while WINDOW_INVALID:", "counts[s[left]] -= 1", "max(ans, right - left + 1)"],
    'heap-find-top-k-elements': ["heappush(heap, (PRIORITY, num))", "if len(heap) > k:", "heappop(heap)"],
    'heap-merge-k': ["tail.next = node", "tail = tail.next", "(node.next.val, i, node.next)"],
    'heap-two-heaps': ["heappush(self.high, -heappop(self.low))", "len(self.high) > len(self.low)", "heappush(self.low, -heappop(self.high))"],
    'intervals-greedy-end': ["intervals.sort(key=lambda x: x[1])", "if start >= last_end:", "return len(intervals) - kept"],
    'intervals-sweep': ["events.sort()", "active += delta", "events.append((end, -1))"],
    'linkedlist-fast-and-slow-pointer': ["while fast and fast.next:", "slow = slow.next", "fast = fast.next.next"],
    'linkedlist-merge-sorted': ["while l1 and l2:", "if l1.val <= l2.val:", "tail.next = l1 or l2"],
    'linkedlist-reverse': ["nxt = curr.next", "curr.next = prev", "prev = curr"],
    'linkedlist-split-reverse-merge': ["slow = slow.next", "second.next = prev", "second = nxt"],
    'matrix-diagonals': ["matrix[i][c - 1 - i]", "range(r + c - 1)", "by_sum[i + j].append(matrix[i][j])"],
    'matrix-rotate-transpose': ["transpose_tuple = zip(*matrix)", "rotate_left = transpose[::-1]", "[row[::-1] for row in transpose]"],
    'matrix-spiral': ["while top <= bottom and left <= right:", "if top <= bottom:", "if left <= right:"],
    'palindrome-expand-center': ["lo >= 0 and hi < len(s)", "return lo + 1, hi", "hi - lo > best_hi - best_lo"],
    'prefix-sum': ["prefix = [0] * (len(arr) + 1)", "prefix[i + 1] = prefix[i] + num"],
    'queue-design': ["self.que.append(timestamp)", "self.que[0] < timestamp - self.window", "self.que.popleft()"],
    'queue-monotonic-deque': ["arr[window[-1]] <= num", "window[0] <= i - k", "if i >= k - 1:"],
    'sliding-window': ["window += arr[right]", "window -= arr[left]", "max(ans, right - left + 1)"],
    'sliding-window-exactly-k': ["limit < 0", "right - left + 1", "count_at_most(k) - count_at_most(k - 1)"],
    'sort-bucket': ["(max_num - min_num) / num_buckets", "int((num - min_num) / bucket_size)", "num_buckets - 1"],
    'sort-counting': ["count[i] += count[i - 1]", "for num in arr[::-1]:", "count_range = max_num - min_num + 1"],
    'sort-first': ["intervals.sort(key=lambda x: x[0])", "if merged and start <= merged[-1][1]:", "max(merged[-1][1], end)"],
    'sort-merge': ["if n <= 1:", "mid = n // 2", "left[i] <= right[j]"],
    'sort-quick': ["n <= 1", "x < pivot", "x > pivot"],
    'stack-matching': ["stack[-1] != matching[ch]", "stack.pop()", "return not stack"],
    'stack-monotonic-decreasing': ["arr[stack[-1]] < num", "ans[stack.pop()] = num", "stack.append(i)"],
    'stack-monotonic-increasing': ["while stack and arr[stack[-1]] > num:", "ans[stack.pop()] = num", "stack.append(i)"],
    'string-building': ["parts.append(char)", "return ''.join(parts)"],
    'tree-bfs': ["for _ in range(len(queue)):", "queue.append(node.left)", "queue.append(node.right)"],
    'tree-bst-walk': ["if target < curr.val:", "curr = curr.left", "curr = curr.right"],
    'tree-dfs-global': ["best = max(best, left + right)", "return 1 + max(left, right)", "return 0"],
    'tree-dfs-iterative': ["node = node.left", "node = node.right", "node = stack.pop()"],
    'tree-dfs-recursive': ["if not node:", "return EMPTY", "return COMBINE"],
    'two-pointers-fast-slow-inplace': ["arr[write] = arr[read]", "write += 1", "return write"],
    'two-pointers-one-input': ["while left < right:", "left += 1", "right -= 1"],
    'two-pointers-two-inputs': ["i < len(arr1) and j < len(arr2)", "if TAKE_FROM_ARR1:", "while i < len(arr1):"],
    'xor-cancel': ["ans ^= num", "ans = 0"],
}

export interface Blank {
    start: number
    end: number
}

/** Where each fragment sits in the source, in reading order. */
export function blanksIn(code: string, keys: string[]): Blank[] {
    return keys
        .map((key) => ({ start: code.indexOf(key), end: code.indexOf(key) + key.length }))
        .filter((blank) => blank.start >= 0)
        .sort((a, b) => a.start - b.start)
}

// Spacing, quote style and a closing colon are not what the blank is testing.
const normalise = (code: string) => code
    .trim()
    .replace(/:$/, '')
    .replace(/"/g, "'")
    .replace(/\s+/g, ' ')
    .replace(/ ?([^\w ]) ?/g, '$1')
    .trim()

export const sameCode = (typed: string, answer: string) => normalise(typed) === normalise(answer)
