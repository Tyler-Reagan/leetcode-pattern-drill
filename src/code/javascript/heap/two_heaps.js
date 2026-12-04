// LeetCode provides MinPriorityQueue / MaxPriorityQueue
class MedianFinder {
    constructor() {
        this.small = new MaxPriorityQueue()
        this.large = new MinPriorityQueue()
    }

    addNum(num) {
        this.small.enqueue(num)
        this.large.enqueue(this.small.dequeue())

        if (this.large.size() > this.small.size()) {
            this.small.enqueue(this.large.dequeue())
        }
    }

    findMedian() {
        if (this.small.size() > this.large.size()) {
            return this.small.front()
        }
        return (this.small.front() + this.large.front()) / 2
    }
}
