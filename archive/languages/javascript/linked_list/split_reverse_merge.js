const fn = (head) => {
    if (!head || !head.next) return

    // split: slow stops at the end of the first half
    let slow = head
    let fast = head.next
    while (fast && fast.next) {
        slow = slow.next
        fast = fast.next.next
    }

    let second = slow.next
    slow.next = null

    // reverse the second half
    let prev = null
    while (second) {
        const nxt = second.next
        second.next = prev
        prev = second
        second = nxt
    }

    // merge: alternate one node from each half
    let first = head
    second = prev
    while (second) {
        const firstNext = first.next
        const secondNext = second.next
        first.next = second
        second.next = firstNext
        first = firstNext
        second = secondNext
    }
}
