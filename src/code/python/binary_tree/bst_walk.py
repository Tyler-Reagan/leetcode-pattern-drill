def fn(root, target):
    curr = root

    while curr:
        if target < curr.val:
            curr = curr.left
        elif target > curr.val:
            curr = curr.right
        else:
            return curr

    return None
