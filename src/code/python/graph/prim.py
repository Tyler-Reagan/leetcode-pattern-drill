from heapq import heappop, heappush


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
