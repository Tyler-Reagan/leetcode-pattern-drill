const kahnTopologicalSort = (n, graph) => { // graph[node] = nodes it points to
    const indegree = new Array(n).fill(0) // edges coming into each node
    for (let node = 0; node < n; node++) {
        for (const neighbor of graph[node]) {
            indegree[neighbor]++
        }
    }

    const queue = []
    let head = 0 // queue[head..] is what's still waiting
    for (let node = 0; node < n; node++) {
        if (indegree[node] === 0) {
            queue.push(node)
        }
    }
    const order = []

    while (head < queue.length) {
        const node = queue[head++]
        order.push(node)

        for (const neighbor of graph[node]) {
            indegree[neighbor]--
            if (indegree[neighbor] === 0) { // everything pointing at it is already placed
                queue.push(neighbor)
            }
        }
    }

    return order.length === n ? order : [] // shorter means a cycle blocked some nodes
}
