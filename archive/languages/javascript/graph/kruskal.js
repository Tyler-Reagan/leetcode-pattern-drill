const kruskalMst = (n, edges) => { // edges = [[u, v, weight], ...]
    const uf = new UnionFind(n)
    const mst = []

    for (const [u, v, weight] of [...edges].sort((a, b) => a[2] - b[2])) { // cheapest first
        if (!uf.connected(u, v)) { // skip edges that would close a cycle
            uf.union(u, v)
            mst.push([u, v, weight])
        }
    }

    return mst
}
