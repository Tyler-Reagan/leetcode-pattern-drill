const fn = (head) => {
    if (!head || !head.next) return

    let slow = head
    let fast = head.next
    while (fast && fast.next) {
        slow = slow.next
        fast = fast.next.next
    }

    let second = slow.next
    slow.next = null

    let prev = null
    while (second) {
        const nxt = second.next
        second.next = prev
        prev = second
        second = nxt
    }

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
