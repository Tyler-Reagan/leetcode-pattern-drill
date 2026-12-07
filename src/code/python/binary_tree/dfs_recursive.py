def fn(root):
    def dfs(node):  # add parameters for values passed down, e.g. dfs(node, max_so_far)
        if not node:
            return EMPTY  # answer for an empty subtree

        left = dfs(node.left)
        right = dfs(node.right)

        return COMBINE  # this subtree's answer from node.val, left and right

    return dfs(root)
