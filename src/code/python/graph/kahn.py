from collections import deque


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
