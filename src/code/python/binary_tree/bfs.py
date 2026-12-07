from collections import deque


def fn(root):
    if not root:
        return []

    queue = deque([root])
    ans = []

    while queue:
        level = []

        for _ in range(len(queue)):  # the queue holds exactly one level right now
            node = queue.popleft()
            level.append(node.val)
            if node.left:
                queue.append(node.left)
            if node.right:
                queue.append(node.right)

        ans.append(level)  # TODO: or whatever each level contributes

    return ans
