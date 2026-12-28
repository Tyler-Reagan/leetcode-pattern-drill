const t=`def fn(nums):
    ans = []
    path = []  # choices made so far

    def backtrack(start):
        if IS_COMPLETE:  # e.g. len(path) == k; for subsets, record every path and skip the return
            ans.append(path[:])  # copy: path keeps changing
            return

        for i in range(start, len(nums)):
            path.append(nums[i])  # choose
            backtrack(i + 1)  # explore; pass i to allow reuse, or loop from 0 with a used set for permutations
            path.pop()  # un-choose

    backtrack(0)
    return ans
`,r=`def fn(nums):
    nums.sort()  # equal values sit next to each other
    ans = []
    path = []

    def backtrack(start):
        ans.append(path[:])  # subsets: every path is an answer

        for i in range(start, len(nums)):
            if i > start and nums[i] == nums[i - 1]:
                continue  # this value was already tried at this level
            path.append(nums[i])
            backtrack(i + 1)
            path.pop()

    backtrack(0)
    return ans  # permutations: loop from 0 with used[], and skip when nums[i] == nums[i - 1] and not used[i - 1]
`,s=`def fn(nums):
    ans = []
    path = []
    used = [False] * len(nums)  # used[i]: nums[i] is already in path

    def backtrack():
        if len(path) == len(nums):
            ans.append(path[:])  # copy: path keeps changing
            return

        for i in range(len(nums)):  # any unused item can go next, so always loop from 0
            if used[i]:
                continue
            used[i] = True
            path.append(nums[i])
            backtrack()
            path.pop()
            used[i] = False

    backtrack()
    return ans
`,i=`def fn(n):
    ans = []
    path = []  # choices made so far

    def backtrack():
        if IS_COMPLETE:  # e.g. len(path) == n
            ans.append(path[:])  # copy: path keeps changing
            return

        for choice in CHOICES:  # e.g. range(n)
            if not IS_VALID(choice):  # prune: this branch can't lead to an answer
                continue

            path.append(choice)  # TODO: also mark choice in any lookup sets
            backtrack()
            path.pop()  # TODO: and unmark it

    backtrack()
    return ans
`,o=`def fn(arr, target):
    left = 0
    right = len(arr) - 1

    while left <= right:  # [left, right] still unsearched
        mid = (left + right) // 2

        if arr[mid] == target:
            return mid
        if arr[mid] < target:
            left = mid + 1
        else:
            right = mid - 1

    return -1  # not found; left is where target would be inserted
`,a=`def fn(arr):
    def works(x):  # as x grows: True, ..., True, False, ..., False
        return WORKS  # e.g. can the balls be placed at least x apart?

    left = SMALLEST_POSSIBLE
    right = LARGEST_POSSIBLE

    while left <= right:
        mid = (left + right) // 2

        if works(mid):
            left = mid + 1  # mid works; look for something larger
        else:
            right = mid - 1

    return right  # largest x that works
`,d=`def fn(arr):
    def works(x):  # as x grows: False, ..., False, True, ..., True
        return WORKS  # e.g. can every pile be eaten at speed x in time?

    left = SMALLEST_POSSIBLE
    right = LARGEST_POSSIBLE

    while left <= right:
        mid = (left + right) // 2

        if works(mid):
            right = mid - 1  # mid works; look for something smaller
        else:
            left = mid + 1

    return left  # smallest x that works
`,l=`def fn(arr, target):  # first index i with arr[i] >= target
    left = 0
    right = len(arr)  # not len - 1: the answer can be len(arr)

    while left < right:
        mid = (left + right) // 2

        if arr[mid] >= target:
            right = mid  # mid may be the answer, so keep it
        else:
            left = mid + 1

    return left
`,f=`def fn(arr, target):  # first index i with arr[i] > target; the last copy of target is at i - 1
    left = 0
    right = len(arr)  # not len - 1: the answer can be len(arr)

    while left < right:
        mid = (left + right) // 2

        if arr[mid] > target:
            right = mid  # mid may be the answer, so keep it
        else:
            left = mid + 1

    return left
`,u=`def fn(n, k):
    is_set = (n >> k) & 1
    set_k = n | (1 << k)
    clear_k = n & ~(1 << k)
    toggle_k = n ^ (1 << k)
    lowest = n & -n  # lowest set bit, as a value
    drop_lowest = n & (n - 1)  # n with its lowest set bit removed
    count = bin(n).count('1')  # set bits; n.bit_count() in Python 3.10+
    is_power_of_two = n > 0 and n & (n - 1) == 0
`,c=`def fn(nums):
    n = len(nums)
    ans = []

    for mask in range(1 << n):  # each of the 2^n masks is one subset
        ans.append([nums[i] for i in range(n) if mask >> i & 1])

    return ans
`,p=`# Slot          Can reach   Count ways   Max value
# NOTHING       False       0            -inf
# EMPTY         True        1            0
# EXTEND(r)     r           r            r + value
# MERGE(a, b)   a or b      a + b        max(a, b)


def fn(sizes, goal):
    best = [NOTHING] * (goal + 1)  # best[x] = answer for a total of exactly x
    best[0] = EMPTY  # total 0: choose nothing

    for size in sizes:
        for x in range(goal, size - 1, -1):  # backward: best[x - size] doesn't use this item yet, so it's used at most once
            best[x] = MERGE(best[x], EXTEND(best[x - size]))

    return best[goal]
`,h=`def fn(arr):
    n = len(arr)
    best = [0] * (n + 1)  # best[i] = answer for arr[:i], the first i elements
    best[0] = EMPTY  # answer for no elements

    for i in range(1, n + 1):  # smaller prefixes first, so everything best[i] reads is filled
        best[i] = RECURRENCE  # from best[i - 1], best[i - 2], ... or best[j] for j < i

    return best[n]
`,m=`def kadane(arr: list[int]) -> int:
    best_ending_here = best = arr[0]

    for num in arr[1:]:
        best_ending_here = max(best_ending_here + num, num)  # extend the run, or start over at num
        best = max(best, best_ending_here)

    return best
`,g=`def fn(arr):
    if not arr:
        return 0

    best = [1] * len(arr)  # best[i] = longest valid subsequence ending at arr[i]

    for i in range(len(arr)):
        for j in range(i):
            if CAN_FOLLOW:  # can arr[i] come right after arr[j]? e.g. arr[j] < arr[i]
                best[i] = max(best[i], best[j] + 1)

    return max(best)
`,w=`def fn(s1, s2):
    m, n = len(s1), len(s2)
    best = [[0] * (n + 1) for _ in range(m + 1)]  # best[i][j] = answer for s1[:i] and s2[:j]; row and column 0 are empty prefixes

    for i in range(1, m + 1):
        for j in range(1, n + 1):
            if s1[i - 1] == s2[j - 1]:  # last characters of the two prefixes
                best[i][j] = best[i - 1][j - 1] + 1
            else:
                best[i][j] = max(best[i - 1][j], best[i][j - 1])

    return best[m][n]
`,b=`from functools import cache


def fn(arr):
    @cache
    def best(i):  # best(i) = answer for arr[:i], the first i elements
        if i == 0:
            return EMPTY  # answer for no elements
        return RECURRENCE  # from best(i - 1), best(i - 2), ... or best(j) for j < i

    return best(len(arr))
`,k=`# Slot          Fewest items   Count ways   Max value
# NOTHING       inf            0            -inf
# EMPTY         0              1            0
# EXTEND(r)     r + 1          r            r + value
# MERGE(a, b)   min(a, b)      a + b        max(a, b)


def fn(sizes, goal):
    best = [NOTHING] * (goal + 1)  # best[x] = answer for a total of exactly x
    best[0] = EMPTY  # total 0: choose nothing

    for size in sizes:  # items outer: counts combinations, not orderings
        for x in range(size, goal + 1):  # forward: best[x - size] may already use this item, so it can repeat
            best[x] = MERGE(best[x], EXTEND(best[x - size]))

    return best[goal]
`,_=`class Node:
    def __init__(self, key=0, val=0):
        self.key = key
        self.val = val
        self.prev = None
        self.next = None


class LRUCache:
    def __init__(self, capacity):
        self.capacity = capacity
        self.cache = {}
        self.head = Node()
        self.tail = Node()
        self.head.next = self.tail
        self.tail.prev = self.head

    def _remove(self, node):
        node.prev.next = node.next
        node.next.prev = node.prev

    def _add_to_front(self, node):
        node.prev = self.head
        node.next = self.head.next
        self.head.next.prev = node
        self.head.next = node

    def get(self, key):
        if key not in self.cache:
            return -1
        node = self.cache[key]
        self._remove(node)
        self._add_to_front(node)
        return node.val

    def put(self, key, val):
        if key in self.cache:
            self._remove(self.cache[key])
        node = Node(key, val)
        self.cache[key] = node
        self._add_to_front(node)

        if len(self.cache) > self.capacity:
            lru = self.tail.prev
            self._remove(lru)
            del self.cache[lru.key]
`,x=`class TrieNode:
    def __init__(self) -> None:
        self.children = {}
        self.is_word = False


class Trie:
    def __init__(self) -> None:
        self.root = TrieNode()

    def build(self, words: list[str]) -> None:
        for word in words:
            self.insert(word)

    def insert(self, word: str) -> None:
        node = self.root

        for char in word:
            if char not in node.children:
                node.children[char] = TrieNode()
            node = node.children[char]

        node.is_word = True

    def search(self, word: str) -> bool:
        node = self.root

        for char in word:
            if char not in node.children:
                return False
            node = node.children[char]

        return node.is_word

    def starts_with(self, prefix: str) -> bool:
        node = self.root

        for char in prefix:
            if char not in node.children:
                return False
            node = node.children[char]

        return True

    def collect_words(self, node: TrieNode, prefix: str) -> list[str]:
        words = []

        if node.is_word:
            words.append(prefix)

        for char, child_node in node.children.items():
            words.extend(self.collect_words(child_node, prefix + char))

        return words

    def __repr__(self) -> str:
        return 'Trie:\\n' + self._print_trie(self.root)

    def _print_trie(self, node: TrieNode | None, level: int = 0, prefix: str = '') -> str:
        output = ''
        prefix_str = '    ' * level + prefix

        if not node:
            return output

        if node.is_word:
            output += prefix_str + ' ├─ ' + '(*)' + '\\n'

        for i, (char, child_node) in enumerate(node.children.items()):
            is_last = i == len(node.children) - 1
            marker = '└─ ' if is_last else '├─ '
            output += prefix_str + marker + char + '\\n'
            output += self._print_trie(child_node, level + 1, '    │' if not is_last else '     ')

        return output
`,v=`class UnionFind:
    def __init__(self, n: int) -> None:
        self.root = list(range(n))

    def find(self, a: int) -> int:
        return a if a == self.root[a] else self.find(self.root[a])

    def union(self, a: int, b: int) -> None:
        self.root[self.find(a)] = self.find(b)

    def connected(self, a: int, b: int) -> bool:
        return self.find(a) == self.find(b)

    def __repr__(self) -> str:
        n = len(self.root)
        lines = []
        components = {}

        for i in range(n):
            root = self.find(i)

            if root not in components:
                components[root] = []

            components[root].append(i)

        for component in components.values():
            lines.append(' - '.join(f'({node})' for node in component))

        return '\\n'.join(lines)
`,y=`class UnionFind:
    def __init__(self, n: int) -> None:
        self.root = list(range(n))
        self.rank = [1] * n

    def find(self, a: int) -> int:
        if self.root[a] != a:
            self.root[a] = self.find(self.root[a])  # path compression: point straight at the root
        return self.root[a]

    def union(self, a: int, b: int) -> None:
        root_a = self.find(a)
        root_b = self.find(b)

        if root_a != root_b:
            if self.rank[root_a] < self.rank[root_b]:
                self.root[root_a] = root_b
            elif self.rank[root_a] > self.rank[root_b]:
                self.root[root_b] = root_a
            else:
                self.root[root_b] = root_a
                self.rank[root_a] += 1

    def connected(self, a: int, b: int) -> bool:
        return self.find(a) == self.find(b)

    def __repr__(self) -> str:
        n = len(self.root)
        lines = []
        components = {}

        for i in range(n):
            root = self.find(i)

            if root not in components:
                components[root] = []

            components[root].append(i)

        for component in components.values():
            lines.append(' - '.join(f'({node})' for node in component))

        return '\\n'.join(lines)
`,P=`def bellman_ford(n: int, edges: list[tuple[int, int, int]], source: int) -> list[float] | None:  # edges = [(u, v, weight), ...]
    dist = [float('inf')] * n
    dist[source] = 0

    for _ in range(n - 1):  # after round r, dist covers paths of up to r edges; "at most k edges": k rounds, no cycle check
        prev = dist[:]  # read last round's values so each round adds at most one edge
        for u, v, weight in edges:
            if prev[u] + weight < dist[v]:
                dist[v] = prev[u] + weight

    for u, v, weight in edges:
        if dist[u] + weight < dist[v]:
            return None  # still improving after n - 1 rounds: negative cycle

    return dist
`,Y=`from collections import deque


def fn(graph, start, target):  # graph[node] = list of neighbors
    queue = deque([start])
    seen = {start}  # mark when queued, not when popped, so nothing is queued twice
    steps = 0

    while queue:
        for _ in range(len(queue)):  # every node at distance steps
            node = queue.popleft()
            if node == target:
                return steps
            for neighbor in graph[node]:
                if neighbor not in seen:
                    seen.add(neighbor)
                    queue.append(neighbor)
        steps += 1

    return -1  # target unreachable
`,T=`def fn(graph):  # graph[node] = list of neighbors, nodes 0..n-1
    seen = set()
    components = []

    for start in range(len(graph)):  # each unseen node starts a new component
        if start in seen:
            continue

        seen.add(start)
        stack = [start]
        size = 0  # TODO: or whatever each component reports

        while stack:
            node = stack.pop()
            size += 1
            for neighbor in graph[node]:
                if neighbor not in seen:
                    seen.add(neighbor)
                    stack.append(neighbor)

        components.append(size)

    return components  # len() = number of components, max() = largest
`,q=`def fn(graph):  # graph[node] = list of neighbors, nodes 0..n-1
    seen = set()

    def dfs(node):  # returns the size of node's component
        size = 1  # TODO: or whatever each component reports
        for neighbor in graph[node]:
            if neighbor not in seen:
                seen.add(neighbor)
                size += dfs(neighbor)
        return size

    components = []
    for start in range(len(graph)):  # each unseen node starts a new component
        if start not in seen:
            seen.add(start)
            components.append(dfs(start))

    return components  # len() = number of components, max() = largest
`,O=`from heapq import heappop, heappush


def dijkstra(graph: list[list[tuple[int, int]]], source: int) -> list[float]:  # graph[node] = [(neighbor, weight), ...], weights >= 0
    dist = [float('inf')] * len(graph)
    dist[source] = 0
    heap = [(0, source)]

    while heap:
        d, node = heappop(heap)

        if d > dist[node]:
            continue  # stale entry: node was already reached by a shorter path

        for neighbor, weight in graph[node]:
            if d + weight < dist[neighbor]:
                dist[neighbor] = d + weight
                heappush(heap, (dist[neighbor], neighbor))

    return dist
`,E=`from collections import deque


def topological_sort(n: int, graph: list[list[int]]) -> list[int]:  # graph[node] = nodes it points to
    indegree = [0] * n  # edges coming into each node
    for node in range(n):
        for neighbor in graph[node]:
            indegree[neighbor] += 1

    queue = deque(node for node in range(n) if indegree[node] == 0)
    order = []

    while queue:
        node = queue.popleft()
        order.append(node)

        for neighbor in graph[node]:
            indegree[neighbor] -= 1
            if indegree[neighbor] == 0:  # everything pointing at it is already placed
                queue.append(neighbor)

    return order if len(order) == n else []  # shorter means a cycle blocked some nodes
`,S=`def kruskal(n: int, edges: list[tuple[int, int, int]]) -> list[tuple[int, int, int]]:  # edges = [(u, v, weight), ...]
    uf = UnionFind(n)
    mst = []

    for u, v, weight in sorted(edges, key=lambda edge: edge[2]):  # cheapest first
        if not uf.connected(u, v):  # skip edges that would close a cycle
            uf.union(u, v)
            mst.append((u, v, weight))

    return mst
`,N=`from collections import deque


def fn(grid):
    rows, cols = len(grid), len(grid[0])
    dist = [[-1] * cols for _ in range(rows)]  # -1 = not reached yet
    queue = deque()

    for r in range(rows):  # every source starts at distance 0, all queued before the first pop
        for c in range(cols):
            if IS_SOURCE:  # e.g. grid[r][c] == 2
                dist[r][c] = 0
                queue.append((r, c))

    while queue:
        r, c = queue.popleft()
        for nr, nc in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
            if not (0 <= nr < rows and 0 <= nc < cols) or dist[nr][nc] != -1:
                continue
            if CAN_ENTER:  # e.g. grid[nr][nc] == 1
                dist[nr][nc] = dist[r][c] + 1
                queue.append((nr, nc))

    return dist
`,D=`from heapq import heappop, heappush


def prim(n: int, graph: list[list[tuple[int, int]]]) -> list[tuple[int, int, int]]:  # graph[node] = [(neighbor, weight), ...], undirected
    in_tree = [False] * n
    heap = [(0, 0, -1)]  # (weight, node, parent); grow the tree from node 0
    mst = []

    while heap:
        weight, node, parent = heappop(heap)

        if in_tree[node]:
            continue  # already joined by a cheaper edge

        in_tree[node] = True
        if parent != -1:
            mst.append((parent, node, weight))

        for neighbor, edge_weight in graph[node]:
            if not in_tree[neighbor]:
                heappush(heap, (edge_weight, neighbor, node))

    return mst
`,j=`def fn(nums):  # Jump Game: can you reach the last index?
    farthest = 0

    for i, jump in enumerate(nums):
        if i > farthest:
            return False  # stuck: nothing reachable gets to i
        farthest = max(farthest, i + jump)

    return True
`,M=`from collections import defaultdict


def fn(arr, k):
    prefix_counts = defaultdict(int)  # prefix sum -> how many times seen
    prefix_counts[0] = 1  # the empty prefix
    prefix = 0
    ans = 0

    for num in arr:
        prefix += num  # TODO: or whatever running value the problem uses
        ans += prefix_counts[prefix - k]  # subarrays ending here that sum to k
        prefix_counts[prefix] += 1

    return ans
`,I=`def fn(arr, target):
    counts = {}  # value -> occurrences so far
    ans = 0

    for num in arr:
        ans += counts.get(target - num, 0)  # pairs with an earlier value that sum to target
        counts[num] = counts.get(num, 0) + 1

    return ans
`,R=`from collections import defaultdict


def fn(s):
    counts = defaultdict(int)  # char -> occurrences in s[left..right]
    left = 0
    ans = 0

    for right, char in enumerate(s):
        counts[char] += 1

        while WINDOW_INVALID:  # e.g. counts[char] > 1 for no repeats
            counts[s[left]] -= 1
            left += 1

        ans = max(ans, right - left + 1)

    return ans
`,F=`from heapq import heappop, heappush


def fn(arr, k):
    heap = []  # min-heap of the k best so far; heap[0] is the weakest of them

    for num in arr:
        heappush(heap, (PRIORITY, num))  # e.g. num, a frequency, or -distance
        if len(heap) > k:
            heappop(heap)  # drop the weakest so k remain

    return [num for _, num in heap]
`,L=`from heapq import heappop, heappush


def fn(lists):
    heap = []
    for i, node in enumerate(lists):
        if node:
            heappush(heap, (node.val, i, node))

    dummy = ListNode()
    tail = dummy

    while heap:
        _, i, node = heappop(heap)
        tail.next = node
        tail = tail.next
        if node.next:
            heappush(heap, (node.next.val, i, node.next))

    return dummy.next
`,z=`from heapq import heappop, heappush


class MedianFinder:
    def __init__(self):
        self.low = []  # lower half, as a max-heap (values negated)
        self.high = []  # upper half, as a min-heap

    def add_num(self, num):
        heappush(self.low, -num)
        heappush(self.high, -heappop(self.low))  # move low's largest up so every low <= every high

        if len(self.high) > len(self.low):  # keep low the same size or one larger
            heappush(self.low, -heappop(self.high))

    def find_median(self):
        if len(self.low) > len(self.high):
            return -self.low[0]
        return (-self.low[0] + self.high[0]) / 2
`,B=`def fn(intervals):
    intervals.sort(key=lambda x: x[1])  # by end: finishing first leaves the most room
    kept = 0
    last_end = float('-inf')

    for start, end in intervals:
        if start >= last_end:  # no overlap with the last kept one; use > when touching counts as overlap
            kept += 1
            last_end = end

    return len(intervals) - kept  # fewest removals; return kept for arrows or the longest chain
`,G=`def fn(intervals):
    events = []
    for start, end in intervals:
        events.append((start, 1))  # one more active; use a weight, e.g. passengers, if each counts for more
        events.append((end, -1))  # one fewer active; use end + 1 when ends are inclusive

    events.sort()  # at equal times -1 comes first: an end frees its slot for a start at the same time
    active = 0
    best = 0

    for _, delta in events:
        active += delta
        best = max(best, active)

    return best
`,C=`def fn(head):
    slow = head
    fast = head

    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
        # TODO: per-step check, e.g. slow is fast means there's a cycle

    return slow  # the middle node (the second one when the length is even)
`,A=`def fn(l1, l2):
    dummy = ListNode()
    tail = dummy

    while l1 and l2:
        if l1.val <= l2.val:
            tail.next = l1
            l1 = l1.next
        else:
            tail.next = l2
            l2 = l2.next
        tail = tail.next

    tail.next = l1 or l2
    return dummy.next
`,H=`def fn(head):
    prev = None
    curr = head

    while curr:
        nxt = curr.next
        curr.next = prev
        prev = curr
        curr = nxt

    return prev
`,K=`def fn(head):
    if not head or not head.next:
        return

    # split: slow stops at the end of the first half
    slow, fast = head, head.next
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next

    second = slow.next
    slow.next = None

    # reverse the second half
    prev = None
    while second:
        nxt = second.next
        second.next = prev
        prev = second
        second = nxt

    # merge: alternate one node from each half
    first, second = head, prev
    while second:
        first_next, second_next = first.next, second.next
        first.next = second
        second.next = first_next
        first, second = first_next, second_next
`,U=`def fn(matrix: list[list[int]]):
    r = len(matrix)
    c = len(matrix[0])

    main_diagonal = [matrix[i][i] for i in range(min(r, c))]
    anti_diagonal = [matrix[i][c - 1 - i] for i in range(min(r, c))]

    by_sum = [[] for _ in range(r + c - 1)]  # by_sum[d]: anti-diagonal d, every cell with i + j == d
    for i in range(r):
        for j in range(c):
            by_sum[i + j].append(matrix[i][j])  # group by i - j (offset by c - 1) for the other direction
`,W=`def fn(matrix: list[list[int]]):
    r = len(matrix)
    c = len(matrix[0])

    transpose_tuple = zip(*matrix)
    transpose = [list(row) for row in transpose_tuple]
    rotate_left = transpose[::-1]
    rotate_right = [row[::-1] for row in transpose]
`,X=`def fn(matrix):
    ans = []
    top, bottom = 0, len(matrix) - 1
    left, right = 0, len(matrix[0]) - 1

    while top <= bottom and left <= right:
        for c in range(left, right + 1):
            ans.append(matrix[top][c])
        top += 1

        for r in range(top, bottom + 1):
            ans.append(matrix[r][right])
        right -= 1

        if top <= bottom:  # a row is left
            for c in range(right, left - 1, -1):
                ans.append(matrix[bottom][c])
            bottom -= 1

        if left <= right:  # a column is left
            for r in range(bottom, top - 1, -1):
                ans.append(matrix[r][left])
            left += 1

    return ans
`,V=`def fn(s):
    def expand(lo, hi):
        while lo >= 0 and hi < len(s) and s[lo] == s[hi]:
            lo -= 1
            hi += 1
        return lo + 1, hi

    best_lo, best_hi = 0, 0

    for i in range(len(s)):
        for lo, hi in (expand(i, i), expand(i, i + 1)):  # odd-length centre, even-length centre
            if hi - lo > best_hi - best_lo:
                best_lo, best_hi = lo, hi

    return s[best_lo:best_hi]  # to count palindromes instead, add 1 for every step expand takes
`,Q=`def fn(arr):
    prefix = [0] * (len(arr) + 1)  # prefix[i] = sum of arr[:i]

    for i, num in enumerate(arr):
        prefix[i + 1] = prefix[i] + num

    # sum of arr[left..right], inclusive: prefix[right + 1] - prefix[left]
    return prefix
`,J=`from collections import deque


class RollingQueue:
    def __init__(self, window):
        self.window = window
        self.que = deque()

    def push(self, timestamp):
        self.que.append(timestamp)

        while self.que and self.que[0] < timestamp - self.window:
            self.que.popleft()

        return len(self.que)
`,Z=`from collections import deque


def fn(arr, k):
    window = deque()  # indices; their values decrease front to back, so the front is the max
    ans = []

    for i, num in enumerate(arr):
        while window and arr[window[-1]] <= num:  # >= for the window min
            window.pop()  # can't be the max while num is in the window
        window.append(i)

        if window[0] <= i - k:
            window.popleft()  # front index slid out of the window

        if i >= k - 1:  # the first full window ends at index k - 1
            ans.append(arr[window[0]])

    return ans
`,$=`def fn(arr):
    window = 0  # summary of arr[left..right]: a sum, a count, ...
    left = 0
    ans = 0

    for right in range(len(arr)):
        window += arr[right]

        while WINDOW_INVALID:  # e.g. window > k; fixed size k: right - left + 1 > k
            window -= arr[left]
            left += 1

        ans = max(ans, right - left + 1)  # TODO: or whatever ans tracks

    return ans
`,nn=`from collections import defaultdict


def fn(arr, k):
    def count_at_most(limit):  # subarrays whose window stays within limit
        if limit < 0:
            return 0

        counts = defaultdict(int)
        left = 0
        total = 0

        for right, num in enumerate(arr):
            counts[num] += 1

            while OVER_LIMIT:  # e.g. len(counts) > limit
                counts[arr[left]] -= 1
                if counts[arr[left]] == 0:
                    del counts[arr[left]]
                left += 1

            total += right - left + 1  # every valid window that ends at right

        return total

    return count_at_most(k) - count_at_most(k - 1)  # exactly k = at most k minus at most k - 1
`,en=`def bucket_sort(arr: list) -> list:
    num_buckets = 10
    min_num = min(arr)
    max_num = max(arr)
    bucket_size = (max_num - min_num) / num_buckets
    buckets = [[] for _ in range(num_buckets)]

    for num in arr:
        index = min(int((num - min_num) / bucket_size), num_buckets - 1)
        buckets[index].append(num)

    return [num for bucket in buckets for num in sorted(bucket)]
`,tn=`def counting_sort(arr: list) -> list:
    max_num = max(arr)
    min_num = min(arr)
    count_range = max_num - min_num + 1
    count = [0] * count_range
    output = [0] * len(arr)

    for num in arr:
        count[num - min_num] += 1

    for i in range(1, count_range):
        count[i] += count[i - 1]

    for num in arr[::-1]:
        output[count[num - min_num] - 1] = num
        count[num - min_num] -= 1

    return output
`,rn=`def fn(intervals):
    intervals.sort(key=lambda x: x[0])
    merged = []

    for start, end in intervals:
        if merged and start <= merged[-1][1]:
            merged[-1][1] = max(merged[-1][1], end)
        else:
            merged.append([start, end])

    return merged
`,sn=`def merge_sort(arr: list) -> list:
    n = len(arr)

    if n <= 1:
        return arr

    mid = n // 2
    left = merge_sort(arr[:mid])
    right = merge_sort(arr[mid:])

    return merge(left, right)

def merge(left: list, right: list) -> list:
    output = []
    i = j = 0

    while i < len(left) and j < len(right):
        if left[i] <= right[j]:
            output.append(left[i])
            i += 1
        else:
            output.append(right[j])
            j += 1

    output.extend(left[i:])
    output.extend(right[j:])

    return output
`,on=`def quick_sort(arr: list) -> list:
    n = len(arr)

    if n <= 1:
        return arr

    pivot = arr[n // 2]
    left = [x for x in arr if x < pivot]
    right = [x for x in arr if x > pivot]

    return quick_sort(left) + [pivot] + quick_sort(right)
`,an=`def fn(s):
    matching = {')': '(', ']': '[', '}': '{'}
    stack = []

    for ch in s:
        if ch in matching:
            if not stack or stack[-1] != matching[ch]:
                return False
            stack.pop()
        else:
            stack.append(ch)

    return not stack
`,dn=`def fn(arr):
    stack = []  # indices; their values decrease from bottom to top
    ans = [-1] * len(arr)  # ans[i] = next greater value after arr[i], or -1

    for i, num in enumerate(arr):
        while stack and arr[stack[-1]] < num:
            ans[stack.pop()] = num  # TODO: num is the first greater value after the popped index
        stack.append(i)

    return ans
`,ln=`def fn(arr):
    stack = []  # indices; their values increase from bottom to top
    ans = [-1] * len(arr)  # ans[i] = next smaller value after arr[i], or -1

    for i, num in enumerate(arr):
        while stack and arr[stack[-1]] > num:
            ans[stack.pop()] = num  # TODO: num is the first smaller value after the popped index
        stack.append(i)

    return ans
`,fn=`def fn(s: str):
    parts = []

    for char in s:
        parts.append(char)  # TODO: append whatever piece belongs in the output

    return ''.join(parts)  # one O(n) join; += in a loop can be O(n^2)
`,un=`from collections import deque


def fn(root):
    if not root:
        return []

    queue = deque([root])
    ans = []

    while queue:
        level = []

        for _ in range(len(queue)):  # the queue holds exactly one level right now
            node = queue.popleft()
            level.append(node.val)
            if node.left:
                queue.append(node.left)
            if node.right:
                queue.append(node.right)

        ans.append(level)  # TODO: or whatever each level contributes

    return ans
`,cn=`def fn(root, target):
    curr = root

    while curr:
        if target < curr.val:
            curr = curr.left
        elif target > curr.val:
            curr = curr.right
        else:
            return curr

    return None
`,pn=`def fn(root):
    best = 0  # the best path can bend through any node, so it lives outside the recursion

    def dfs(node):  # returns the best single branch going down from node
        nonlocal best
        if not node:
            return 0

        left = dfs(node.left)
        right = dfs(node.right)
        best = max(best, left + right)  # the path that bends here; max path sum: node.val + max(left, 0) + max(right, 0)

        return 1 + max(left, right)  # only one branch can continue up to the parent

    dfs(root)
    return best
`,hn=`def fn(root):  # in-order: left subtree, node, right subtree
    stack = []
    node = root
    ans = []

    while stack or node:
        while node:  # go as far left as possible
            stack.append(node)
            node = node.left

        node = stack.pop()
        ans.append(node.val)  # TODO: visit node; a BST yields values in sorted order
        node = node.right

    return ans
`,mn=`def fn(root):
    def dfs(node):  # add parameters for values passed down, e.g. dfs(node, max_so_far)
        if not node:
            return EMPTY  # answer for an empty subtree

        left = dfs(node.left)
        right = dfs(node.right)

        return COMBINE  # this subtree's answer from node.val, left and right

    return dfs(root)
`,gn=`def fn(arr):
    write = 0  # arr[:write] holds the elements kept so far

    for read in range(len(arr)):
        if KEEP:  # e.g. arr[read] != 0
            arr[write] = arr[read]
            write += 1

    return write  # new length
`,wn=`def fn(arr):
    left = 0
    right = len(arr) - 1
    ans = 0

    while left < right:
        # TODO: use arr[left] and arr[right] to update ans
        if MOVE_LEFT:  # e.g. arr[left] + arr[right] < target
            left += 1
        else:
            right -= 1

    return ans
`,bn=`def fn(arr1, arr2):
    i = 0
    j = 0
    ans = 0

    while i < len(arr1) and j < len(arr2):
        # TODO: use arr1[i] and arr2[j] to update ans
        if TAKE_FROM_ARR1:  # e.g. arr1[i] <= arr2[j]
            i += 1
        else:
            j += 1

    while i < len(arr1):  # leftovers once arr2 runs out
        # TODO: use arr1[i]
        i += 1

    while j < len(arr2):  # leftovers once arr1 runs out
        # TODO: use arr2[j]
        j += 1

    return ans
`,kn=`def fn(nums):
    ans = 0  # missing number in 0..n: start at len(nums) and XOR in every index i too

    for num in nums:
        ans ^= num  # x ^ x = 0 and x ^ 0 = x, so every pair cancels

    return ans
`,n=e=>({python:e}),_n={backtracking:n(t),"backtracking-dedupe":n(r),"backtracking-permutations":n(s),"backtracking-pruning":n(i),"binary-search":n(o),"binary-search-greedy-maximum":n(a),"binary-search-greedy-minimum":n(d),"binary-search-left-insertion":n(l),"binary-search-right-insertion":n(f),"bit-tricks":n(u),"bitmask-subsets":n(c),"dp-01-knapsack":n(p),"dp-bottom-up":n(h),"dp-kadane":n(m),"dp-sequence-1d":n(g),"dp-sequence-2d":n(w),"dp-top-down":n(b),"dp-unbounded-knapsack":n(k),"ds-lru-cache":n(_),"ds-trie":n(x),"ds-union-find":n(v),"ds-union-find-optimized":n(y),"graph-bellman-ford":n(P),"graph-bfs":n(Y),"graph-dfs-iterative":n(T),"graph-dfs-recursive":n(q),"graph-dijkstra":n(O),"graph-kahn":n(E),"graph-kruskal":n(S),"graph-multi-source-bfs":n(N),"graph-prim":n(D),greedy:n(j),"hashmap-find-number-of-subarrays":n(M),"hashmap-frequency":n(I),"hashmap-sliding-window":n(R),"heap-find-top-k-elements":n(F),"heap-merge-k":n(L),"heap-two-heaps":n(z),"intervals-greedy-end":n(B),"intervals-sweep":n(G),"linkedlist-fast-and-slow-pointer":n(C),"linkedlist-merge-sorted":n(A),"linkedlist-reverse":n(H),"linkedlist-split-reverse-merge":n(K),"matrix-diagonals":n(U),"matrix-rotate-transpose":n(W),"matrix-spiral":n(X),"palindrome-expand-center":n(V),"prefix-sum":n(Q),"queue-design":n(J),"queue-monotonic-deque":n(Z),"sliding-window":n($),"sliding-window-exactly-k":n(nn),"sort-bucket":n(en),"sort-counting":n(tn),"sort-first":n(rn),"sort-merge":n(sn),"sort-quick":n(on),"stack-matching":n(an),"stack-monotonic-decreasing":n(dn),"stack-monotonic-increasing":n(ln),"string-building":n(fn),"tree-bfs":n(un),"tree-bst-walk":n(cn),"tree-dfs-global":n(pn),"tree-dfs-iterative":n(hn),"tree-dfs-recursive":n(mn),"two-pointers-fast-slow-inplace":n(gn),"two-pointers-one-input":n(wn),"two-pointers-two-inputs":n(bn),"xor-cancel":n(kn)};export{_n as TEMPLATE_CODE};
