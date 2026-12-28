const fn = (graph, start, target) => { // graph[node] = list of neighbors
    const queue = [start]
    let head = 0 // queue[head..] is what's still waiting
    const seen = new Set([start]) // mark when queued, not when popped, so nothing is queued twice
    let steps = 0

    while (head < queue.length) {
        const levelEnd = queue.length // every node at distance steps
        while (head < levelEnd) {
            const node = queue[head++]
            if (node === target) {
                return steps
            }
            for (const neighbor of graph[node]) {
                if (!seen.has(neighbor)) {
                    seen.add(neighbor)
                    queue.push(neighbor)
                }
            }
        }
        steps++
    }

    return -1 // target unreachable
}
