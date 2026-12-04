class RollingQueue {
    constructor(window) {
        this.window = window
        this.que = []
        this.head = 0
    }

    push(timestamp) {
        this.que.push(timestamp)

        // TODO: adjust eviction rule (time span vs fixed capacity)
        while (this.head < this.que.length && this.que[this.head] < timestamp - this.window) {
            this.head++
        }

        return this.que.length - this.head
    }
}
