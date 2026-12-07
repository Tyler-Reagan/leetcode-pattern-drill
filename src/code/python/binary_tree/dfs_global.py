def fn(root):
    best = 0  # the best path can bend through any node, so it lives outside the recursion

    def dfs(node):  # returns the best single branch going down from node
        nonlocal best
        if not node:
            return 0

        left = dfs(node.left)
        right = dfs(node.right)
        best = max(best, left + right)  # the path that bends here; max path sum: node.val + max(left, 0) + max(right, 0)

        return 1 + max(left, right)  # only one branch can continue up to the parent

    dfs(root)
    return best
