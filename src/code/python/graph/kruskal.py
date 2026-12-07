def kruskal(n: int, edges: list[tuple[int, int, int]]) -> list[tuple[int, int, int]]:  # edges = [(u, v, weight), ...]
    uf = UnionFind(n)
    mst = []

    for u, v, weight in sorted(edges, key=lambda edge: edge[2]):  # cheapest first
        if not uf.connected(u, v):  # skip edges that would close a cycle
            uf.union(u, v)
            mst.append((u, v, weight))

    return mst
