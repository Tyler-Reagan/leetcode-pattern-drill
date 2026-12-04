// LeetCode provides MinPriorityQueue / MaxPriorityQueue
const fn = (lists) => {
    const heap = new MinPriorityQueue((node) => node.val)
    for (const node of lists) {
        if (node) heap.enqueue(node)
    }

    const dummy = new ListNode()
    let tail = dummy

    while (!heap.isEmpty()) {
        const node = heap.dequeue()
        tail.next = node
        tail = tail.next
        if (node.next) heap.enqueue(node.next)
    }

    return dummy.next
}
