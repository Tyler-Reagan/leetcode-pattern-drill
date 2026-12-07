from collections import deque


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
