const fn = (graph) => { // graph[node] = list of neighbors, nodes 0..n-1
    const seen = new Set()
    const components = []

    for (let start = 0; start < graph.length; start++) { // each unseen node starts a new component
        if (seen.has(start)) {
            continue
        }

        seen.add(start)
        const stack = [start]
        let size = 0 // TODO: or whatever each component reports

        while (stack.length) {
            const node = stack.pop()
            size++
            for (const neighbor of graph[node]) {
                if (!seen.has(neighbor)) {
                    seen.add(neighbor)
                    stack.push(neighbor)
                }
            }
        }

        components.push(size)
    }

    return components // length = number of components, Math.max(...) = largest
}
