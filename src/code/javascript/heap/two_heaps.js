// LeetCode provides MinPriorityQueue / MaxPriorityQueue
class MedianFinder {
    constructor() {
        this.low = new MaxPriorityQueue() // lower half
        this.high = new MinPriorityQueue() // upper half
    }

    addNum(num) {
        this.low.enqueue(num)
        this.high.enqueue(this.low.dequeue()) // move low's largest up so every low <= every high

        if (this.high.size() > this.low.size()) { // keep low the same size or one larger
            this.low.enqueue(this.high.dequeue())
        }
    }

    findMedian() {
        if (this.low.size() > this.high.size()) {
            return this.low.front()
        }
        return (this.low.front() + this.high.front()) / 2
    }
}
