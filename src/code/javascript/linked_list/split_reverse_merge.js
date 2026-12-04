const fn = (head) => {
    if (!head || !head.next) return

    // 1. find middle and split into two halves
    let slow = head
    let fast = head.next
    while (fast && fast.next) {
        slow = slow.next
        fast = fast.next.next
    }

    let second = slow.next
    slow.next = null

    // 2. reverse the second half
    let prev = null
    while (second) {
        const nxt = second.next
        second.next = prev
        prev = second
        second = nxt
    }

    // 3. interleave (or compare) first and reversed second
    let first = head
    second = prev
    while (second) {
        const tmp1 = first.next
        const tmp2 = second.next
        first.next = second
        second.next = tmp1
        first = tmp1
        second = tmp2
    }
}
