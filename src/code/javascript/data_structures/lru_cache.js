class Node {
    constructor(key = 0, val = 0) {
        this.key = key
        this.val = val
        this.prev = null
        this.next = null
    }
}

class LRUCache {
    constructor(capacity) {
        this.capacity = capacity
        this.cache = new Map()
        this.head = new Node()
        this.tail = new Node()
        this.head.next = this.tail
        this.tail.prev = this.head
    }

    _remove(node) {
        node.prev.next = node.next
        node.next.prev = node.prev
    }

    _addToFront(node) {
        node.prev = this.head
        node.next = this.head.next
        this.head.next.prev = node
        this.head.next = node
    }

    get(key) {
        if (!this.cache.has(key)) return -1
        const node = this.cache.get(key)
        this._remove(node)
        this._addToFront(node)
        return node.val
    }

    put(key, val) {
        if (this.cache.has(key)) {
            this._remove(this.cache.get(key))
        }
        const node = new Node(key, val)
        this.cache.set(key, node)
        this._addToFront(node)

        if (this.cache.size > this.capacity) {
            const lru = this.tail.prev
            this._remove(lru)
            this.cache.delete(lru.key)
        }
    }
}
