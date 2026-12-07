const fn = (graph) => { // graph[node] = list of neighbors, nodes 0..n-1
    const seen = new Set()

    const dfs = (node) => { // returns the size of node's component
        let size = 1 // TODO: or whatever each component reports
        for (const neighbor of graph[node]) {
            if (!seen.has(neighbor)) {
                seen.add(neighbor)
                size += dfs(neighbor)
            }
        }
        return size
    }

    const components = []
    for (let start = 0; start < graph.length; start++) { // each unseen node starts a new component
        if (!seen.has(start)) {
            seen.add(start)
            components.push(dfs(start))
        }
    }

    return components // length = number of components, Math.max(...) = largest
}
