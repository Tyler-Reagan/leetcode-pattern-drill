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


const prim = (n, graph) => { // graph[node] = [[neighbor, weight], ...], undirected
    const inTree = new Array(n).fill(false)
    const heap = new MinHeap()
    heap.push([0, 0, -1]) // [weight, node, parent]; grow the tree from node 0
    const mst = []

    while (heap.size() > 0) {
        const [weight, node, parent] = heap.pop()

        if (inTree[node]) {
            continue // already joined by a cheaper edge
        }

        inTree[node] = true
        if (parent !== -1) {
            mst.push([parent, node, weight])
        }

        for (const [neighbor, edgeWeight] of graph[node]) {
            if (!inTree[neighbor]) {
                heap.push([edgeWeight, neighbor, node])
            }
        }
    }

    return mst
}
