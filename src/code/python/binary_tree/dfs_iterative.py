def fn(root):  # in-order: left subtree, node, right subtree
    stack = []
    node = root
    ans = []

    while stack or node:
        while node:  # go as far left as possible
            stack.append(node)
            node = node.left

        node = stack.pop()
        ans.append(node.val)  # TODO: visit node; a BST yields values in sorted order
        node = node.right

    return ans
