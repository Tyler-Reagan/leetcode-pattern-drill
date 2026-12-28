class MinHeap { // entries are arrays ordered by entry[0], like Python's heapq tuples
    constructor() {
        this.items = []
    }

    size() {
        return this.items.length
    }

    push(entry) {
        this.items.push(entry)
        let i = this.items.length - 1
        while (i > 0) {
            const parent = (i - 1) >> 1
            if (this.items[parent][0] <= this.items[i][0]) break
            this.swap(i, parent)
            i = parent
        }
    }

    pop() {
        const top = this.items[0]
        const last = this.items.pop()
        if (this.items.length > 0) {
            this.items[0] = last
            let i = 0
            while (true) {
                const left = 2 * i + 1
                const right = left + 1
                let smallest = i
                if (left < this.items.length && this.items[left][0] < this.items[smallest][0]) smallest = left
                if (right < this.items.length && this.items[right][0] < this.items[smallest][0]) smallest = right
                if (smallest === i) break
                this.swap(i, smallest)
                i = smallest
            }
        }
        return top
    }

    swap(a, b) {
        [this.items[a], this.items[b]] = [this.items[b], this.items[a]]
    }
}


const dijkstra = (graph, source) => { // graph[node] = [[neighbor, weight], ...], weights >= 0
    const dist = new Array(graph.length).fill(Infinity)
    dist[source] = 0
    const heap = new MinHeap()
    heap.push([0, source])

    while (heap.size() > 0) {
        const [d, node] = heap.pop()

        if (d > dist[node]) {
            continue // stale entry: node was already reached by a shorter path
        }

        for (const [neighbor, weight] of graph[node]) {
            if (d + weight < dist[neighbor]) {
                dist[neighbor] = d + weight
                heap.push([dist[neighbor], neighbor])
            }
        }
    }

    return dist
}
