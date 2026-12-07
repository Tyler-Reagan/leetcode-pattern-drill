def fn(head):
    slow = head
    fast = head

    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
        # TODO: per-step check, e.g. slow is fast means there's a cycle

    return slow  # the middle node (the second one when the length is even)
