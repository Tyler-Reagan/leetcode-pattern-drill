from heapq import heappop, heappush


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
