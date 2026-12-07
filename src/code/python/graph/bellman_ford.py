def bellman_ford(n: int, edges: list[tuple[int, int, int]], source: int) -> list[float] | None:  # edges = [(u, v, weight), ...]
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
