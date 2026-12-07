const bellmanFord = (n, edges, source) => { // edges = [[u, v, weight], ...]
    const dist = new Array(n).fill(Infinity)
    dist[source] = 0

    for (let round = 0; round < n - 1; round++) { // after round r, dist covers paths of up to r edges; "at most k edges": k rounds, no cycle check
        const prev = [...dist] // read last round's values so each round adds at most one edge
        for (const [u, v, weight] of edges) {
            if (prev[u] + weight < dist[v]) {
                dist[v] = prev[u] + weight
            }
        }
    }

    for (const [u, v, weight] of edges) {
        if (dist[u] + weight < dist[v]) {
            return null // still improving after n - 1 rounds: negative cycle
        }
    }

    return dist
}
